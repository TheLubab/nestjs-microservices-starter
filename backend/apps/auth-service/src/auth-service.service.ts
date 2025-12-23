import { Inject, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt'
import { ClientProxy } from '@nestjs/microservices';
import { lastValueFrom } from 'rxjs';

@Injectable()
export class AuthServiceService {
	constructor(
		private readonly jwtService: JwtService,
		@Inject('USER_SERVICE') private readonly userClient: ClientProxy
	) { }

	async login(user: any) {
		const dbUser = await lastValueFrom(
			this.userClient.send({ cmd: 'find_or_create' }, user)
		);

		const payload = {
			email: dbUser.email,
			sub: dbUser.id
		};

		return {
			accessToken: this.jwtService.sign(payload),
			user: dbUser
		};
	}
}
