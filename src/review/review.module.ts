import { Module } from '@nestjs/common';
import { ReviewController } from './review.controller';
import { ReviewService } from './review.service';
import { S3Module } from '../s3/s3.module';
import { ElasticsearchModule } from '../elasticsearch/elasticsearch.module';

@Module({
  imports: [S3Module, ElasticsearchModule],
  controllers: [ReviewController],
  providers: [ReviewService],
})
export class ReviewModule {}
