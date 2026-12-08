import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest'; // <--- FIXED IMPORT
import { AppModule } from '../src/app.module';

describe('Auth & Role Guards (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
    app.setGlobalPrefix('api');
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('/api/books (POST) - Fails without token (401)', () => {
    return request(app.getHttpServer())
      .post('/api/books')
      .send({ title: 'Test Book' })
      .expect(401);
  });
});