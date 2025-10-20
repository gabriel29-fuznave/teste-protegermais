# Proteger+ com Docker e Admin Automático

## Rodar localmente

1. Instale Docker e Docker Compose
2. Dentro da pasta do projeto, execute:
```
docker compose up --build
```
3. Usuário admin criado automaticamente:
- Email: admin@proteger.com
- Senha: 123456

## Acessar
- Frontend: http://localhost:5173
- Backend (teste): http://localhost:4000/health

Banco de dados SQLite está dentro do container backend.