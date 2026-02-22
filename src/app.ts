import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { config } from './config';
import { errorHandler } from './middlewares/errorHandler';
import { notFoundHandler } from './middlewares/notFoundHandler';
import authRoutes from './routes/auth.routes';
import accountRoutes from './routes/account.routes';
import orderRoutes from './routes/order.routes';
import marketRoutes from './routes/market.routes';

const app = express();

// ─── 보안 미들웨어 ───────────────────────────────────────────────────────────
// helmet: HTTP 헤더를 보안적으로 설정 (XSS, clickjacking 등 방어)
app.use(helmet());

// cors: 허용된 출처에서만 API 요청 가능하도록 제한
app.use(cors({ origin: config.cors.origin, credentials: true }));

// ─── 요청 파싱 ───────────────────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── 로깅 ────────────────────────────────────────────────────────────────────
// morgan: HTTP 요청/응답 로그 출력 (개발 환경에서는 상세 로그)
if (config.server.nodeEnv === 'development') {
    app.use(morgan('dev'));
} else {
    app.use(morgan('combined'));
}

// ─── 헬스체크 ────────────────────────────────────────────────────────────────
app.get('/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ─── API 라우터 ──────────────────────────────────────────────────────────────
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/accounts', accountRoutes);
app.use('/api/v1/orders', orderRoutes);
app.use('/api/v1/market', marketRoutes);

// ─── 에러 핸들러 (반드시 라우터 뒤에 위치) ──────────────────────────────────
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
