FROM node:24-alpine AS builder

WORKDIR /builder-folder

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build


FROM node:24-alpine AS runner

WORKDIR /app

ENV LOG_LEVEL=http

COPY --from=builder /builder-folder/dist ./dist
COPY --from=builder /builder-folder/package*.json ./

RUN npm ci --omit=dev

CMD ["node", "dist/index.js"]
