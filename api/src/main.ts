import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  
  app.setGlobalPrefix('api');
  
  // Allow your live Vercel frontend to talk to this backend
  app.enableCors({
    origin: [
      'http://localhost:5173', 
    
      'https://library-management-system-nu-lac.vercel.app'
    ],
    credentials: true,
  });

  app.useGlobalPipes(new ValidationPipe({ 
    whitelist: true, 
    transform: true, 
  }));

  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  Logger.log(`🚀 API running on http://localhost:${port}/api`, 'Bootstrap');
}
bootstrap();