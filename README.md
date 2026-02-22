# coin-kokooa 🪙

실시간 코인 모의투자 플랫폼 백엔드 API

## 기술 스택

| 분류 | 기술 |
|---|---|
| Runtime | Node.js v24 + TypeScript |
| Framework | Express.js |
| ORM | Prisma 7 |
| Database | PostgreSQL 16 |
| Cache / 실시간 | Redis 7 |
| WebSocket | Socket.io |
| 인증 | JWT (Access + Refresh Token) |
| 테스트 | Jest + ts-jest |
| 코드 품질 | ESLint + Prettier |
| 인프라 | Docker + Docker Compose |

## 프로젝트 구조

```
coin-kokooa/
├── src/
│   ├── config/          # 환경변수, DB, Redis 설정
│   ├── controllers/     # 요청/응답 처리
│   ├── services/        # 비즈니스 로직
│   ├── repositories/    # DB 쿼리 레이어
│   ├── middlewares/     # 인증, 에러 핸들링
│   ├── routes/          # API 라우터
│   ├── socket/          # Socket.io 이벤트 핸들러
│   ├── utils/           # 공통 유틸리티
│   ├── types/           # TypeScript 타입 정의
│   ├── app.ts           # Express 앱 설정
│   └── server.ts        # 서버 진입점
├── prisma/
│   └── schema.prisma    # DB 스키마
├── prisma.config.ts     # Prisma 설정 (Prisma 7.x)
├── docker-compose.yml
├── Dockerfile
└── .env.example
```

## 빠른 시작

### 1. 환경변수 설정
```bash
cp .env.example .env
# .env 파일을 열어 DATABASE_URL, JWT_SECRET 등 설정
```

### 2. Docker로 DB 실행
```bash
docker-compose up -d postgres redis
```

### 3. DB 마이그레이션
```bash
npm run prisma:migrate
```

### 4. 개발 서버 실행
```bash
npm run dev
```

## API 엔드포인트

| Method | URL | 설명 | 인증 |
|---|---|---|---|
| POST | /api/v1/auth/register | 회원가입 | ❌ |
| POST | /api/v1/auth/login | 로그인 | ❌ |
| POST | /api/v1/auth/refresh | 토큰 갱신 | ❌ |
| POST | /api/v1/auth/logout | 로그아웃 | ✅ |
| GET | /api/v1/accounts/me | 내 계좌 조회 | ✅ |
| POST | /api/v1/accounts | 계좌 생성 | ✅ |
| GET | /api/v1/accounts/me/portfolio | 포트폴리오 | ✅ |
| GET | /api/v1/accounts/me/transactions | 거래 내역 | ✅ |
| POST | /api/v1/orders | 주문 (매수/매도) | ✅ |
| GET | /api/v1/orders | 내 주문 목록 | ✅ |
| DELETE | /api/v1/orders/:id | 주문 취소 | ✅ |
| GET | /api/v1/market/tickers | 전체 시세 | ❌ |
| GET | /api/v1/market/tickers/:symbol | 특정 시세 | ❌ |

## WebSocket 이벤트

| 이벤트 | 방향 | 설명 |
|---|---|---|
| `subscribe` | Client → Server | 코인 시세 구독 |
| `unsubscribe` | Client → Server | 구독 해제 |
| `ticker` | Server → Client | 실시간 시세 데이터 |

## 주요 npm 스크립트

```bash
npm run dev              # 개발 서버 (nodemon)
npm run build            # TypeScript 빌드
npm run test             # 테스트 실행
npm run test:coverage    # 커버리지 포함 테스트
npm run lint             # ESLint 검사
npm run format           # Prettier 포맷팅
npm run prisma:migrate   # DB 마이그레이션
npm run prisma:studio    # Prisma Studio (DB GUI)
```
