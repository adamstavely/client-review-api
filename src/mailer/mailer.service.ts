import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailerService {
  private transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  async sendReminder(to: string, reviewId: string) {
    const url = \`\${process.env.REVIEW_BASE_URL}/review/\${reviewId}\`;
    const extUrl = \`\${process.env.REVIEW_BASE_URL}/admin/\${reviewId}/extend\`;
    const msg = {
      from: process.env.SMTP_FROM,
      to,
      subject: 'Your review link is expiring soon',
      text: \`Your review link will expire in 15 days. Visit: \${url} or extend it: \${extUrl}\`,
    };
    await this.transporter.sendMail(msg);
  }
}
