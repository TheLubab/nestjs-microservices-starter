import { Module } from '@nestjs/common';
import { UserServiceController } from './user-service.controller';
import { UserServiceService } from './user-service.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { env } from './env';
import { User } from './user.entity'

@Module({
	imports: [
		TypeOrmModule.forRoot({
			type: "postgres",
			host: env.POSTGRES_HOST,
			port: env.POSTGRES_PORT,
			username: env.POSTGRES_USER,
			password: env.POSTGRES_PASSWORD,
			database: env.POSTGRES_DB,
			autoLoadEntities: true,
			synchronize: true, // FIX: This automatically creates tables, need better way
		}),
		TypeOrmModule.forFeature([User]),
	],
	controllers: [UserServiceController],
	providers: [UserServiceService],
})
export class UserServiceModule { }
