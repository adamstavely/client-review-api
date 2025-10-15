import { Injectable, Inject } from '@nestjs/common';
import { ElasticsearchService } from '../elasticsearch/elasticsearch.service';
import { S3Service } from '../s3/s3.service';
import { ReviewDocument } from '../types/review.interface';

@Injectable()
export class AdminService {
  constructor(
    @Inject('ElasticsearchService')
    private readonly elastic: ElasticsearchService,
    @Inject('S3Service')
    private readonly s3Service: S3Service,
  ) {}

  async list(expired: boolean) {
    const body = {
      query: { term: { expired: expired } },
      size: 1000,
    };
    const results = await this.elastic.search('review_links', body);
    return results.hits.hits.map((h: any) => h._source);
  }

  async remove(id: string) {
    const doc = await this.elastic.getDocument('review_links', id);
    const versions = (doc._source as ReviewDocument).versions || [];
    for (const v of versions) {
      await this.s3Service.deleteFile(v.s3Key);
    }
    await this.elastic.deleteDocument('review_links', id);
    return { deleted: id };
  }

  async extend(id: string) {
    const doc = await this.elastic.getDocument('review_links', id);
    if ((doc._source as ReviewDocument).extended) return { message: 'Already extended.' };
    const newExp = new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString();
    return this.elastic.updateDocument('review_links', id, { expiresAt: newExp, extended: true });
  }

  async override(id: string, days: number) {
    const newExp = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();
    return this.elastic.updateDocument('review_links', id, { expiresAt: newExp });
  }

  async batchDelete(ids: string[]) {
    for (const id of ids) await this.remove(id);
    return { deleted: ids.length };
  }
}
