import { Module } from '@nestjs/common';
import { ElasticsearchService } from './elasticsearch.service';
import { ElasticsearchMockService } from './elasticsearch-mock.service';

const useMock = process.env.NODE_ENV === 'development' && !process.env.ELASTICSEARCH_URL;

@Module({
  providers: [
    {
      provide: 'ElasticsearchService',
      useClass: useMock ? ElasticsearchMockService : ElasticsearchService,
    },
  ],
  exports: ['ElasticsearchService'],
})
export class ElasticsearchModule {}