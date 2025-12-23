import { Controller, Get, Inject, Put, Req, Res, UseGuards } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { AuthGuard } from '@nestjs/passport';
import { lastValueFrom } from "rxjs"
import type { Request, Response } from 'express';
import { env } from './env';

@Controller()
export class ApiGatewayController {
	constructor(
		@Inject("USER_SERVICE") private readonly userClient: ClientProxy,
		@Inject("AUTH_SERVICE") private readonly authClient: ClientProxy,
	) { }

	@Get("auth/login/google")
	@UseGuards(AuthGuard('google'))
	async googleAuth() { }

	@Get("auth/validate/google")
	@UseGuards(AuthGuard('google'))
	async googleAuthRedirect(@Req() req: Request, @Res() res: Response) {
		const authResponse = await lastValueFrom(this.authClient.send({ cmd: "login" }, req.user));

		res.cookie(env.AUTH_COOKIE, authResponse.accessToken, {
			httpOnly: true,
			secure: env.COOKIE_SECURE,
			sameSite: env.COOKIE_SAMESITE,
			maxAge: env.COOKIE_MAX_AGE,
		});

		return res.redirect(env.AUTH_SUCCESS_URL)
	}

	@Get("auth/logout")
	logout(@Res() res: Response) {
		res.clearCookie(env.AUTH_COOKIE, {
			httpOnly: true,
			secure: env.COOKIE_SECURE,
			sameSite: env.COOKIE_SAMESITE,
		});

		return res.redirect(env.LOGOUT_SUCCESS_URL);
	}

	@Get("user/profile")
	@UseGuards(AuthGuard('jwt'))
	getUserProfile(@Req() req) {
		return this.userClient.send({ cmd: "get_user_profile" }, { email: req.user.email })
	}

	@Put("user/profile")
	@UseGuards(AuthGuard('jwt'))
	putUserProfile(@Req() req) {
		// NOTE: "email:" should come after ...req.bady, otherwise req.body.email can override it
		return this.userClient.send({ cmd: "put_user_profile" }, { ...req.body, email: req.user.email, })
	}
}
