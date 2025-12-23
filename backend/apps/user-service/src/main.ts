import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { UserServiceModule } from './user-service.module';
import { env } from './env';

async function bootstrap() {
	const app = await NestFactory.createMicroservice<MicroserviceOptions>(
		UserServiceModule,
		{
			transport: Transport.REDIS,
			options: {
				host: env.REDIS_HOST,
				port: env.REDIS_PORT,
			}
		},
	);
	await app.listen();
}
bootstrap();
