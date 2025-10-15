import { Module } from '@nestjs/common';
import { S3Service } from './s3.service';
import { S3MockService } from './s3-mock.service';

const useMock = process.env.NODE_ENV === 'development' && !process.env.S3_BUCKET;

@Module({
  providers: [
    {
      provide: 'S3Service',
      useClass: useMock ? S3MockService : S3Service,
    },
  ],
  exports: ['S3Service'],
})
export class S3Module {}