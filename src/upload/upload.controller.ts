import { Controller, Post, Body } from '@nestjs/common';
import { UploadService } from './upload.service';
import { CreateUploadDto } from './dto/create-upload.dto';

@Controller('upload')
export class UploadController {
  constructor(private readonly uploadService: UploadService) {}

  @Post()
  async handleUpload(@Body() dto: CreateUploadDto) {
    return this.uploadService.handleUpload(dto);
  }
}
