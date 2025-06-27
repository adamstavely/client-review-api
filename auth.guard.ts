import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class AdminAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const token = request.headers['x-admin-token'];
    if (token !== process.env.ADMIN_TOKEN) {
      throw new UnauthorizedException('Invalid admin token.');
    }
    return true;
  }
}
