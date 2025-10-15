import { Injectable, Inject } from '@nestjs/common';
import { S3Service } from '../s3/s3.service';
import { ElasticsearchService } from '../elasticsearch/elasticsearch.service';
import { CreateUploadDto } from './dto/create-upload.dto';
import * as bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class UploadService {
  constructor(
    @Inject('S3Service')
    private readonly s3Service: S3Service,
    @Inject('ElasticsearchService')
    private readonly elastic: ElasticsearchService,
  ) {}

  async handleUpload(dto: CreateUploadDto) {
    const id = uuidv4();
    const versionId = uuidv4();
    const s3Key = `uploads/${id}/${dto.filename}`;

    const uploadUrl = this.s3Service.getSignedUploadUrl(s3Key);
    const expiresAt = new Date(Date.now() + 45 * 24 * 60 * 60 * 1000);

    const body = {
      id,
      filename: dto.filename,
      s3Key,
      passwordHash: dto.password ? await bcrypt.hash(dto.password, 10) : null,
      createdAt: new Date(),
      expiresAt,
      expired: false,
      extended: false,
      versions: [
        {
          id: versionId,
          label: 'v1',
          s3Key,
        },
      ],
    };

    await this.elastic.indexDocument('review_links', id, body);

    return { uploadUrl, reviewId: id, versionId };
  }
}
