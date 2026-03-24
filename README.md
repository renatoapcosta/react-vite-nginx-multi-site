# React + Vite + NGINX + Reverse Proxy

Projeto com 4 sites React + Vite servidos por NGINX estático e um NGINX com HTTPS atuando como proxy reverso.

## Endereços

### Acesso direto aos serviços
- http://localhost:8081/app1
- http://localhost:8082/app2
- http://localhost:8083/
- http://localhost:8084/auth/app4

### Acesso via proxy reverso HTTPS
- https://localhost:8443/
- https://localhost:8443/health
- https://localhost:8443/app1
- https://localhost:8443/app2
- https://localhost:8443/app3
- https://localhost:8443/app4

## Estrutura

- `app1/` -> app publicado em `/app1`
- `app2/` -> app publicado em `/app2`
- `app3/` -> app publicado na raiz `/`
- `app4/` -> app publicado em `/auth/app4`
- `proxy/` -> NGINX HTTPS com proxy reverso para os quatro apps

## Como subir

```bash
docker compose up --build -d
```

## Como validar

```bash
curl http://localhost:8081/app1
curl http://localhost:8082/app2
curl http://localhost:8083/
curl http://localhost:8084/auth/app4
curl -k https://localhost:8443/
curl -k https://localhost:8443/health
curl -k https://localhost:8443/app1
curl -k https://localhost:8443/app2
curl -k https://localhost:8443/app3
curl -k https://localhost:8443/app4
```

## Observações técnicas

- `app1` e `app2` usam `base` do Vite fixo no subpath.
- `app3` e `app4` usam `base: './'` para funcionar tanto direto quanto atrás do proxy em outro path.
- O proxy mantém os serviços acessíveis diretamente nas portas 8081, 8082, 8083 e 8084.
- O certificado HTTPS é autoassinado e gerado no build da imagem do proxy, adequado para ambiente local.
