import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}
/*
GET
POST
PUT
DELETE

  */
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
