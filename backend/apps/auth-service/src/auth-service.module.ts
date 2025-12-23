import { Module } from '@nestjs/common';
import { AuthServiceController } from './auth-service.controller';
import { AuthServiceService } from './auth-service.service';
import { JwtModule } from "@nestjs/jwt"
import { env } from './env';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
	imports: [
		JwtModule.register({
			secret: env.JWT_SECRET,
			signOptions: { expiresIn: '1h' },
		}),
		ClientsModule.register([
			{
				name: 'USER_SERVICE',
				transport: Transport.REDIS,
				options: {
					host: env.REDIS_HOST,
					port: env.REDIS_PORT,
				},
			},
		]),
	],
	controllers: [AuthServiceController],
	providers: [AuthServiceService],
})
export class AuthServiceModule { }
