import { Router } from 'express';
import { authenticate } from '../middlewares/auth.middleware';

const router = Router();

router.use(authenticate);

// POST /api/v1/orders - 주문 생성 (매수/매도)
router.post('/', (_req, res) => {
    res.status(501).json({ message: 'Not implemented yet' });
});

// GET /api/v1/orders - 내 주문 목록 조회
router.get('/', (_req, res) => {
    res.status(501).json({ message: 'Not implemented yet' });
});

// DELETE /api/v1/orders/:id - 주문 취소
router.delete('/:id', (_req, res) => {
    res.status(501).json({ message: 'Not implemented yet' });
});

export default router;
