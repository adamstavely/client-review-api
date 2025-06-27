import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { TasksService } from './tasks.service';
import { ElasticsearchModule } from '../elasticsearch/elasticsearch.module';
import { S3Module } from '../s3/s3.module';
import { MailerModule } from '../mailer/mailer.module';

@Module({
  imports: [ScheduleModule.forRoot(), ElasticsearchModule, S3Module, MailerModule],
  providers: [TasksService],
})
export class TasksModule {}
