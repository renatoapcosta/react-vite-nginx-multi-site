FROM node:20-alpine AS builder

WORKDIR /app
COPY app1/package*.json ./
RUN npm install
COPY app1/ ./
RUN npm run build

FROM nginx:1.29.6-alpine

COPY app1/nginx.conf /etc/nginx/conf.d/default.conf
RUN rm -rf /usr/share/nginx/html/*
COPY --from=builder /app/dist /usr/share/nginx/html/app1

EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]
