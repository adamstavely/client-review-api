import { Injectable } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { ElasticsearchService } from '../elasticsearch/elasticsearch.service';
import { S3Service } from '../s3/s3.service';
import { MailerService } from '../mailer/mailer.service';

@Injectable()
export class TasksService {
  constructor(
    private readonly elastic: ElasticsearchService,
    private readonly s3: S3Service,
    private readonly mailer: MailerService,
  ) {}

  @Cron('0 2 * * *') // Daily at 2 AM
  async handleCleanup() {
    const now = new Date().toISOString();
    const day30 = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
    const soon = new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString();

    // 1. Expire links
    const expired = await this.elastic.search('review_links', {
      query: { bool: { must: [{ term: { expired: false } }, { range: { expiresAt: { lt: now } } }] } },
      size: 1000,
    });
    for (const hit of expired.body.hits.hits) {
      await this.elastic.updateDocument('review_links', hit._id, { expired: true });
    }

    // 2. Cleanup links expired >30 days ago
    const stale = await this.elastic.search('review_links', {
      query: { bool: { must: [{ term: { expired: true } }, { range: { expiresAt: { lt: day30 } } }] } },
      size: 1000,
    });
    for (const hit of stale.body.hits.hits) {
      const doc = hit._source;
      for (const v of doc.versions || []) {
        await this.s3.deleteFile(v.s3Key);
      }
      await this.elastic.deleteDocument('review_links', hit._id);
    }

    // 3. Send reminders
    const reminderCandidates = await this.elastic.search('review_links', {
      query: {
        bool: {
          must: [
            { term: { extended: false } },
            { range: { expiresAt: { gt: now, lt: soon } } },
          ],
        },
      },
      size: 1000,
    });
    for (const hit of reminderCandidates.body.hits.hits) {
      const doc = hit._source;
      if (process.env.NOTIFY_EMAIL) {
        await this.mailer.sendReminder(process.env.NOTIFY_EMAIL, doc.id);
      }
    }
  }
}
