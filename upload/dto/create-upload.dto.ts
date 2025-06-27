import { IsString, IsOptional } from 'class-validator';

export class CreateUploadDto {
  @IsString()
  filename: string;

  @IsOptional()
  @IsString()
  password?: string;
}
