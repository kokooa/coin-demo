import { Router } from 'express';
import { authenticate } from '../middlewares/auth.middleware';

const router = Router();

// 모든 계좌 라우트는 인증 필요
router.use(authenticate);

// GET /api/v1/accounts/me - 내 계좌 조회
router.get('/me', (_req, res) => {
    res.status(501).json({ message: 'Not implemented yet' });
});

// POST /api/v1/accounts - 계좌 생성
router.post('/', (_req, res) => {
    res.status(501).json({ message: 'Not implemented yet' });
});

// GET /api/v1/accounts/me/portfolio - 포트폴리오 조회
router.get('/me/portfolio', (_req, res) => {
    res.status(501).json({ message: 'Not implemented yet' });
});

// GET /api/v1/accounts/me/transactions - 거래 내역 조회
router.get('/me/transactions', (_req, res) => {
    res.status(501).json({ message: 'Not implemented yet' });
});

export default router;
