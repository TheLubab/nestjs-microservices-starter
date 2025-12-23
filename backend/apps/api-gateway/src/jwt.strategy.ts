import { Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { env } from './env';
import type { Request } from 'express';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
	constructor() {
		super({
			jwtFromRequest: (req: Request) => {
				let token = null;
				if (req && req.cookies) {
					token = req.cookies[env.AUTH_COOKIE];
				}
				return token;
			},
			ignoreExpiration: false,

			// This secret must match what the Auth Service uses to SIGN the token
			secretOrKey: env.JWT_SECRET,
		});
	}

	async validate(payload: any) {
		return { userId: payload.sub, email: payload.email };
	}
}
