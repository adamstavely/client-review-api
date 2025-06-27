import { Injectable } from '@nestjs/common';
import { S3 } from 'aws-sdk';

@Injectable()
export class S3Service {
  private readonly s3 = new S3();

  getSignedUploadUrl(key: string): string {
    return this.s3.getSignedUrl('putObject', {
      Bucket: process.env.S3_BUCKET,
      Key: key,
      Expires: 900,
    });
  }

  getSignedDownloadUrl(key: string): string {
    return this.s3.getSignedUrl('getObject', {
      Bucket: process.env.S3_BUCKET,
      Key: key,
      Expires: 900,
    });
  }

  async deleteFile(key: string): Promise<void> {
    await this.s3.deleteObject({ Bucket: process.env.S3_BUCKET, Key: key }).promise();
  }
}
