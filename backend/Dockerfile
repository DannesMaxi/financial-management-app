FROM node:18-alpine AS builder
WORKDIR /usr/src/app

# Copiar package.json y package-lock.json (si existe)
COPY package*.json ./

# Instalar dependencias de build: si existe package-lock.json usar npm ci, si no npm install
RUN set -eux; \
  if [ -f package-lock.json ]; then \
    npm ci --silent --no-audit --no-fund; \
  else \
    npm install --silent --no-audit --no-fund; \
  fi

# Copiar código y compilar
COPY tsconfig.json ./
COPY src ./src
RUN npm run build

# Stage final: instalar solo dependencias de producción (omit dev) y copiar dist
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

EXPOSE 3000
CMD ["node", "dist/app.js"]