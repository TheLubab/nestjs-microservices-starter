import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

export const env = createEnv({
	server: {
		PORT: z.string().transform(n => parseInt(n, 10)).optional().default(3000),

		GOOGLE_CLIENT_ID: z.string().min(1),
		GOOGLE_CLIENT_SECRET: z.string().min(1),
		GOOGLE_CALLBACK_URL: z.url(),

		REDIS_HOST: z.string().min(1).optional().default("redis"),
		REDIS_PORT: z.coerce.number().optional().default(6379),

		JWT_SECRET: z.string().min(12),

		AUTH_COOKIE: z.string().optional().default("auth-cookie"),
		COOKIE_SECURE: z.coerce.boolean().optional().default(false),
		COOKIE_SAMESITE: z.enum(["lax", "strict", "none"]).optional().default("lax"),
		COOKIE_MAX_AGE: z.coerce.number().optional().default(60 * 60 * 1000), // 1h

		AUTH_SUCCESS_URL: z.url(),
		LOGOUT_SUCCESS_URL: z.url(),
		FRONTEND_URL: z.string().url(),
	},
	runtimeEnv: process.env,
});
