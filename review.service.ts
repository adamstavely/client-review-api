import { Injectable } from '@nestjs/common';
import { ElasticsearchService } from '../elasticsearch/elasticsearch.service';
import { S3Service } from '../s3/s3.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class ReviewService {
  constructor(
    private readonly elastic: ElasticsearchService,
    private readonly s3Service: S3Service,
  ) {}

  async validateAccess(id: string, password?: string) {
    try {
      const doc = await this.elastic.getDocument('review_links', id);
      const data = doc.body._source;
      if (!data.passwordHash) return true;
      if (!password) return false;
      return await bcrypt.compare(password, data.passwordHash);
    } catch {
      return false;
    }
  }

  async getReviewInfo(id: string) {
    const doc = await this.elastic.getDocument('review_links', id);
    const data = doc.body._source;
    return {
      filename: data.filename,
      expiresAt: data.expiresAt,
      versions: data.versions.map(v => ({ id: v.id, label: v.label })),
    };
  }

  async getVersionSignedUrl(id: string, versionId: string) {
    const doc = await this.elastic.getDocument('review_links', id);
    const data = doc.body._source;
    const version = data.versions.find(v => v.id === versionId);
    return { url: this.s3Service.getSignedDownloadUrl(version.s3Key) };
  }
}
