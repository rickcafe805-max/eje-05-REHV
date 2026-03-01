import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'HOLA MUNDO DE LAS APIS con NESTJS';
  }
}
