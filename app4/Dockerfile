FROM node:20-alpine AS builder

WORKDIR /app
COPY app4/package*.json ./
RUN npm install
COPY app4/ ./
RUN npm run build

FROM nginx:1.29.6-alpine

COPY app4/nginx.conf /etc/nginx/conf.d/default.conf
RUN rm -rf /usr/share/nginx/html/* && mkdir -p /usr/share/nginx/html/auth/app4
COPY --from=builder /app/dist /usr/share/nginx/html/auth/app4

EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]
