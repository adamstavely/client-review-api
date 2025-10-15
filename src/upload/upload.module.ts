import { Module } from '@nestjs/common';
import { UploadController } from './upload.controller';
import { UploadService } from './upload.service';
import { S3Module } from '../s3/s3.module';
import { ElasticsearchModule } from '../elasticsearch/elasticsearch.module';

@Module({
  imports: [S3Module, ElasticsearchModule],
  controllers: [UploadController],
  providers: [UploadService],
})
export class UploadModule {}
