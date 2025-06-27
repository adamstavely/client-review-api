import { Injectable, OnModuleInit } from '@nestjs/common';
import { Client } from '@elastic/elasticsearch';

@Injectable()
export class ElasticsearchService implements OnModuleInit {
  private client: Client;

  onModuleInit() {
    this.client = new Client({ node: process.env.ELASTICSEARCH_URL });
  }

  getClient(): Client {
    return this.client;
  }

  async indexDocument(index: string, id: string, body: any) {
    await this.client.index({ index, id, body, refresh: true });
  }

  async getDocument(index: string, id: string) {
    return this.client.get({ index, id });
  }

  async updateDocument(index: string, id: string, doc: any) {
    return this.client.update({ index, id, body: { doc }, refresh: true });
  }

  async deleteDocument(index: string, id: string) {
    return this.client.delete({ index, id, refresh: true });
  }

  async search(index: string, query: any) {
    return this.client.search({ index, body: query });
  }
}
