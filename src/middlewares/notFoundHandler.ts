import { Request, Response } from 'express';

export const notFoundHandler = (_req: Request, res: Response): void => {
    res.status(404).json({
        success: false,
        message: '요청한 리소스를 찾을 수 없습니다',
    });
};
