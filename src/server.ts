import { createServer } from 'http';
import { Server } from 'socket.io';
import app from './app';
import { config } from './config';
import { prisma } from './config/prisma';
import { redis } from './config/redis';
import { initSocketHandlers } from './socket';

const httpServer = createServer(app);

// ─── Socket.io 설정 ──────────────────────────────────────────────────────────
// Socket.io는 http 서버 위에서 동작 (WebSocket + polling fallback)
const io = new Server(httpServer, {
    cors: {
        origin: config.cors.origin,
        methods: ['GET', 'POST'],
        credentials: true,
    },
});

// 소켓 이벤트 핸들러 초기화
initSocketHandlers(io);

// ─── 서버 시작 ───────────────────────────────────────────────────────────────
const start = async (): Promise<void> => {
    try {
        // DB 연결 확인
        await prisma.$connect();
        console.info('✅ PostgreSQL connected');

        // Redis 연결은 config/redis.ts에서 자동 처리

        httpServer.listen(config.server.port, () => {
            console.info(`🚀 Server running on port ${config.server.port} [${config.server.nodeEnv}]`);
        });
    } catch (error) {
        console.error('❌ Failed to start server:', error);
        process.exit(1);
    }
};

// ─── Graceful Shutdown ───────────────────────────────────────────────────────
// 서버 종료 시 DB/Redis 연결을 안전하게 닫음
const shutdown = async (): Promise<void> => {
    console.info('🔄 Shutting down gracefully...');
    await prisma.$disconnect();
    redis.disconnect();
    process.exit(0);
};

process.on('SIGTERM', () => void shutdown());
process.on('SIGINT', () => void shutdown());

void start();
