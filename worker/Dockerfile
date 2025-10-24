FROM node:18-alpine AS builder
WORKDIR /usr/src/app

COPY package*.json ./

RUN set -eux; \
  if [ -f package-lock.json ]; then \
    npm ci --silent --no-audit --no-fund; \
  else \
    npm install --silent --no-audit --no-fund; \
  fi

COPY tsconfig.json ./
COPY src ./src
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /usr/src/app

COPY package*.json ./
RUN set -eux; \
  if [ -f package-lock.json ]; then \
    npm ci --omit=dev --silent --no-audit --no-fund; \
  else \
    npm install --omit=dev --silent --no-audit --no-fund; \
  fi

COPY --from=builder /usr/src/app/dist ./dist

# Ajusta el path si tu build genera otro archivo
CMD ["node", "dist/worker.js"]