import { Controller, Get, Param, Query, UnauthorizedException } from '@nestjs/common';
import { ReviewService } from './review.service';

@Controller('review')
export class ReviewController {
  constructor(private readonly reviewService: ReviewService) {}

  @Get(':id')
  async getReview(@Param('id') id: string, @Query('password') password?: string) {
    const valid = await this.reviewService.validateAccess(id, password);
    if (!valid) throw new UnauthorizedException('Invalid password or access denied.');
    return this.reviewService.getReviewInfo(id);
  }

  @Get(':id/version/:versionId')
  async getVersionUrl(@Param('id') id: string, @Param('versionId') versionId: string) {
    return this.reviewService.getVersionSignedUrl(id, versionId);
  }
}
