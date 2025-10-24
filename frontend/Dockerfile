FROM node:18-alpine AS builder
WORKDIR /app

# Copia package.json y package-lock.json
COPY package*.json ./

# Instala dependencias (fallback legacy peer deps)
RUN set -eux; \
    if [ -f package-lock.json ]; then \
      npm ci --silent --no-audit --no-fund; \
    else \
      npm install --silent --no-audit --no-fund || npm install --silent --no-audit --no-fund --legacy-peer-deps; \
    fi

# Copia el resto del código
COPY . .

# Evita error OpenSSL con react-scripts en Node 18
ENV NODE_OPTIONS=--openssl-legacy-provider

# Construye la app (debe generar /app/build para CRA)
RUN npm run build

# Stage final: nginx para servir build
FROM nginx:stable-alpine
# Copia build (Create React App) al directorio estático de nginx
COPY --from=builder /app/build /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]