import { NestFactory } from '@nestjs/core';
import { ApiGatewayModule } from './api-gateway.module';
import cookieParser from 'cookie-parser';
import { env } from './env';

async function bootstrap() {
	const app = await NestFactory.create(ApiGatewayModule);

	app.use(cookieParser());

	app.enableCors({
		origin: env.FRONTEND_URL,
		credentials: true,
	});

	await app.listen(env.PORT);
}
bootstrap();
