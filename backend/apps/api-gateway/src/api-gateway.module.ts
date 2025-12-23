import { Module } from '@nestjs/common';
import { ApiGatewayController } from './api-gateway.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { GoogleStrategy } from './google.strategy';
import { env } from './env';
import { JwtStrategy } from './jwt.strategy';

@Module({
	imports: [
		ClientsModule.register([
			{
				name: "USER_SERVICE",
				transport: Transport.REDIS,
				options: {
					host: env.REDIS_HOST,
					port: env.REDIS_PORT,
				}
			},
			{
				name: "AUTH_SERVICE",
				transport: Transport.REDIS,
				options: {
					host: env.REDIS_HOST,
					port: env.REDIS_PORT,
				}
			},
		])
	],
	controllers: [ApiGatewayController],
	providers: [GoogleStrategy, JwtStrategy],
})
export class ApiGatewayModule { }
