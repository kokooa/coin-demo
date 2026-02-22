# ─── 빌드 스테이지 ───────────────────────────────────────────────────────────
FROM node:24-alpine AS builder

WORKDIR /app

# 패키지 파일 먼저 복사 (레이어 캐싱 최적화)
COPY package*.json ./
COPY prisma ./prisma/

RUN npm ci --only=production && \
    npm install --save-dev typescript && \
    npx prisma generate

COPY . .
RUN npm run build

# ─── 프로덕션 스테이지 ───────────────────────────────────────────────────────
FROM node:24-alpine AS production

WORKDIR /app

# 보안: root가 아닌 node 유저로 실행
USER node

COPY --from=builder --chown=node:node /app/dist ./dist
COPY --from=builder --chown=node:node /app/node_modules ./node_modules
COPY --from=builder --chown=node:node /app/package.json ./
COPY --from=builder --chown=node:node /app/prisma ./prisma

EXPOSE 3000

CMD ["node", "dist/server.js"]
