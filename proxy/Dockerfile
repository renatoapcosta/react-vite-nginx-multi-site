FROM nginx:1.29.6-alpine

RUN apk add --no-cache openssl \
    && mkdir -p /etc/nginx/certs \
    && openssl req -x509 -nodes -days 365 \
       -newkey rsa:2048 \
       -keyout /etc/nginx/certs/localhost.key \
       -out /etc/nginx/certs/localhost.crt \
       -subj "/C=BR/ST=SP/L=Sao Paulo/O=Local Dev/OU=IT/CN=localhost"

COPY proxy/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 8443
CMD ["nginx", "-g", "daemon off;"]
