import { Controller, Get, Delete, Post, Param, Query, Body, Headers, UnauthorizedException } from '@nestjs/common';
import { AdminService } from './admin.service';

@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  private validate(headers: any) {
    if (headers['x-admin-token'] !== process.env.ADMIN_TOKEN) {
      throw new UnauthorizedException('Invalid admin token.');
    }
  }

  @Get()
  async list(@Query('expired') expired: string, @Headers() headers) {
    this.validate(headers);
    return this.adminService.list(expired === 'true');
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @Headers() headers) {
    this.validate(headers);
    return this.adminService.remove(id);
  }

  @Post(':id/extend')
  async extend(@Param('id') id: string, @Headers() headers) {
    this.validate(headers);
    return this.adminService.extend(id);
  }

  @Post(':id/override')
  async override(@Param('id') id: string, @Body('days') days: number, @Headers() headers) {
    this.validate(headers);
    return this.adminService.override(id, days);
  }

  @Post('batch-delete')
  async batchDelete(@Body('ids') ids: string[], @Headers() headers) {
    this.validate(headers);
    return this.adminService.batchDelete(ids);
  }
}
