import { Server, Socket } from 'socket.io';

export const initSocketHandlers = (io: Server): void => {
    io.on('connection', (socket: Socket) => {
        console.info(`🔌 Client connected: ${socket.id}`);

        // 특정 코인 시세 구독
        // 클라이언트가 'subscribe' 이벤트로 원하는 코인 목록을 전달
        socket.on('subscribe', (symbols: string[]) => {
            symbols.forEach((symbol) => {
                void socket.join(`ticker:${symbol}`);
            });
            console.info(`📡 ${socket.id} subscribed to: ${symbols.join(', ')}`);
        });

        // 구독 해제
        socket.on('unsubscribe', (symbols: string[]) => {
            symbols.forEach((symbol) => {
                void socket.leave(`ticker:${symbol}`);
            });
        });

        socket.on('disconnect', () => {
            console.info(`🔌 Client disconnected: ${socket.id}`);
        });
    });
};

// 시세 데이터를 구독 중인 클라이언트에게 브로드캐스트
export const broadcastTicker = (io: Server, symbol: string, data: unknown): void => {
    io.to(`ticker:${symbol}`).emit('ticker', data);
};
