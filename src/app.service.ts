import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'example';
  }

  getHealth(): { status: string; code: number; message: string } {
    return { status: 'healthy', code: 200, message: 'OK' };
  } 
}
