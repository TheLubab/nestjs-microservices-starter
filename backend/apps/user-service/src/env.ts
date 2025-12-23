import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

export const env = createEnv({
	server: {
		REDIS_HOST: z.string().min(1).optional().default("redis"),
		REDIS_PORT: z.string().transform(n => parseInt(n, 10)).optional().default(6379),

		POSTGRES_HOST: z.string().min(1).optional().default("postgres"),
		POSTGRES_PORT: z
			.string()
			.transform((n) => parseInt(n, 10))
			.optional()
			.default(5432),
		POSTGRES_USER: z.string().min(1),
		POSTGRES_PASSWORD: z.string().min(1),
		POSTGRES_DB: z.string().min(1),
	},
	runtimeEnv: process.env,
});
