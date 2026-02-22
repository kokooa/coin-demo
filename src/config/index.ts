import 'dotenv/config';

export const config = {
    server: {
        port: parseInt(process.env.PORT ?? '3000', 10),
        nodeEnv: process.env.NODE_ENV ?? 'development',
    },
    database: {
        url: process.env.DATABASE_URL ?? '',
    },
    redis: {
        host: process.env.REDIS_HOST ?? 'localhost',
        port: parseInt(process.env.REDIS_PORT ?? '6379', 10),
        password: process.env.REDIS_PASSWORD ?? undefined,
    },
    jwt: {
        secret: process.env.JWT_SECRET ?? 'fallback-secret',
        expiresIn: process.env.JWT_EXPIRES_IN ?? '7d',
        refreshSecret: process.env.JWT_REFRESH_SECRET ?? 'fallback-refresh-secret',
        refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN ?? '30d',
    },
    upbit: {
        wsUrl: process.env.UPBIT_WS_URL ?? 'wss://api.upbit.com/websocket/v1',
    },
    cors: {
        origin: process.env.CORS_ORIGIN ?? 'http://localhost:3001',
    },
} as const;
