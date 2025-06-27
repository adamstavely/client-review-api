import { Module } from '@nestjs/common';
import { UploadModule } from './upload/upload.module';
import { ReviewModule } from './review/review.module';
import { AdminModule } from './admin/admin.module';
import { S3Module } from './s3/s3.module';
import { MailerModule } from './mailer/mailer.module';
import { TasksModule } from './tasks/tasks.module';
import { ElasticsearchModule } from './elasticsearch/elasticsearch.module';

@Module({
  imports: [
    UploadModule,
    ReviewModule,
    AdminModule,
    S3Module,
    MailerModule,
    TasksModule,
    ElasticsearchModule,
  ],
})
export class AppModule {}
