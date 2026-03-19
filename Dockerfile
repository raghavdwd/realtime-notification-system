FROM node:20-alpine AS frontend-build

RUN corepack enable
WORKDIR /app/frontend

COPY frontend/package.json frontend/pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY frontend/ ./
RUN pnpm build

FROM node:20-alpine AS backend-build

RUN corepack enable
WORKDIR /app/backend

COPY backend/package.json backend/pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY backend/ ./
RUN pnpm build

FROM node:20-alpine AS runtime

RUN corepack enable
WORKDIR /app/backend

ENV NODE_ENV=production

COPY --from=backend-build /app/backend/package.json ./package.json
COPY --from=backend-build /app/backend/node_modules ./node_modules
COPY --from=backend-build /app/backend/dist ./dist
COPY --from=frontend-build /app/frontend/dist ./public

EXPOSE 3000

CMD ["node", "dist/server.js"]