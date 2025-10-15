import { Injectable, OnModuleInit } from '@nestjs/common';
import { Client } from '@elastic/elasticsearch';

@Injectable()
export class ElasticsearchService implements OnModuleInit {
  private client: Client;

  onModuleInit() {
    const elasticsearchUrl = process.env.ELASTICSEARCH_URL || 'http://localhost:9200';
    try {
      this.client = new Client({ node: elasticsearchUrl });
      console.log(`Elasticsearch client initialized with URL: ${elasticsearchUrl}`);
    } catch (error) {
      console.warn(`Failed to initialize Elasticsearch client: ${error.message}`);
      console.warn('API will run in limited mode without Elasticsearch');
    }
  }

  getClient(): Client {
    return this.client;
  }

  async indexDocument(index: string, id: string, body: any) {
    if (!this.client) {
      throw new Error('Elasticsearch client not initialized');
    }
    await this.client.index({ index, id, body, refresh: true });
  }

  async getDocument(index: string, id: string) {
    if (!this.client) {
      throw new Error('Elasticsearch client not initialized');
    }
    return this.client.get({ index, id });
  }

  async updateDocument(index: string, id: string, doc: any) {
    if (!this.client) {
      throw new Error('Elasticsearch client not initialized');
    }
    return this.client.update({ index, id, body: { doc }, refresh: true });
  }

  async deleteDocument(index: string, id: string) {
    if (!this.client) {
      throw new Error('Elasticsearch client not initialized');
    }
    return this.client.delete({ index, id, refresh: true });
  }

  async search(index: string, query: any) {
    if (!this.client) {
      throw new Error('Elasticsearch client not initialized');
    }
    return this.client.search({ index, body: query });
  }
}
