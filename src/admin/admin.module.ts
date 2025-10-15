import { Module } from '@nestjs/common';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';
import { S3Module } from '../s3/s3.module';
import { ElasticsearchModule } from '../elasticsearch/elasticsearch.module';

@Module({
  imports: [S3Module, ElasticsearchModule],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}
