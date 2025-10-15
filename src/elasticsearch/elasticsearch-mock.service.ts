import { Injectable } from '@nestjs/common';
import { ReviewDocument } from '../types/review.interface';

@Injectable()
export class ElasticsearchMockService {
  private documents: Map<string, any> = new Map();

  async indexDocument(index: string, id: string, body: any) {
    console.log(`Mock: Indexing document ${id} in index ${index}`);
    this.documents.set(id, body);
    return { _id: id, result: 'created' };
  }

  async getDocument(index: string, id: string) {
    console.log(`Mock: Getting document ${id} from index ${index}`);
    const doc = this.documents.get(id);
    if (!doc) {
      throw new Error('Document not found');
    }
    return { _source: doc, _id: id };
  }

  async updateDocument(index: string, id: string, doc: any) {
    console.log(`Mock: Updating document ${id} in index ${index}`);
    const existing = this.documents.get(id);
    if (!existing) {
      throw new Error('Document not found');
    }
    const updated = { ...existing, ...doc };
    this.documents.set(id, updated);
    return { _id: id, result: 'updated' };
  }

  async deleteDocument(index: string, id: string) {
    console.log(`Mock: Deleting document ${id} from index ${index}`);
    const existed = this.documents.has(id);
    this.documents.delete(id);
    return { _id: id, result: existed ? 'deleted' : 'not_found' };
  }

  async search(index: string, query: any) {
    console.log(`Mock: Searching index ${index} with query:`, JSON.stringify(query, null, 2));
    
    const results = Array.from(this.documents.entries()).map(([id, doc]) => ({
      _id: id,
      _source: doc,
    }));

    return {
      hits: {
        total: { value: results.length },
        hits: results,
      },
    };
  }
}
