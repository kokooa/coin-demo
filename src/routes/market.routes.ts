import { Router } from 'express';

const router = Router();

// GET /api/v1/market/tickers - 전체 코인 시세 조회 (REST, 캐시 활용)
router.get('/tickers', (_req, res) => {
    res.status(501).json({ message: 'Not implemented yet' });
});

// GET /api/v1/market/tickers/:symbol - 특정 코인 시세 조회
router.get('/tickers/:symbol', (_req, res) => {
    res.status(501).json({ message: 'Not implemented yet' });
});

export default router;
