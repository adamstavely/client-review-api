import { Module } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { ElasticsearchModule } from '../elasticsearch/elasticsearch.module';
import { S3Module } from '../s3/s3.module';
import { MailerModule } from '../mailer/mailer.module';

@Module({
  imports: [ElasticsearchModule, S3Module, MailerModule],
  providers: [TasksService],
})
export class TasksModule {}