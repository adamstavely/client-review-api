import { Injectable } from '@nestjs/common';

@Injectable()
export class S3MockService {
  private files: Map<string, any> = new Map();

  getSignedUploadUrl(key: string): string {
    console.log(`Mock: Generating signed upload URL for key: ${key}`);
    return `https://mock-s3.amazonaws.com/upload?key=${encodeURIComponent(key)}&expires=900`;
  }

  getSignedDownloadUrl(key: string): string {
    console.log(`Mock: Generating signed download URL for key: ${key}`);
    return `https://mock-s3.amazonaws.com/download?key=${encodeURIComponent(key)}&expires=900`;
  }

  async deleteFile(key: string): Promise<void> {
    console.log(`Mock: Deleting file with key: ${key}`);
    this.files.delete(key);
  }

  async uploadFile(key: string, data: any): Promise<void> {
    console.log(`Mock: Uploading file with key: ${key}`);
    this.files.set(key, data);
  }

  async getFile(key: string): Promise<any> {
    console.log(`Mock: Getting file with key: ${key}`);
    return this.files.get(key);
  }
}
