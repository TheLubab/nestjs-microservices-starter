import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

export const env = createEnv({
	server: {
		REDIS_HOST: z.string().min(1).optional().default("redis"),
		REDIS_PORT: z.string().transform(n => parseInt(n, 10)).optional().default(6379),

		JWT_SECRET: z.string().min(12),
	},
	runtimeEnv: process.env,
});
