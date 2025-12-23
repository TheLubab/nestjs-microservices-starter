import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AuthServiceModule } from './auth-service.module';
import { env } from './env';

async function bootstrap() {
	const app = await NestFactory.createMicroservice<MicroserviceOptions>(
		AuthServiceModule,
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
