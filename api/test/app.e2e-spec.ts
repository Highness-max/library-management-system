import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from './../src/app.module';

describe('Library API (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    
    // We must apply the same global settings as main.ts for the test to be accurate
    app.setGlobalPrefix('api');
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  // --- TESTING THE RISKIEST LOGIC: ROLE GUARDS ---

  it('should fail with 401 Unauthorized when trying to create a book without a token', () => {
    return request(app.getHttpServer())
      .post('/api/books')
      .send({ 
        title: 'Test Book', 
        author: 'Test Author',
        isbn: '1234567890',
        totalCopies: 5,
        genreId: 1
      })
      .expect(401); // 401 means the JwtAuthGuard blocked it
  });

  it('should allow public access to the books list (GET)', () => {
    return request(app.getHttpServer())
      .get('/api/books')
      .expect(200); // 200 means the public route works
  });
});