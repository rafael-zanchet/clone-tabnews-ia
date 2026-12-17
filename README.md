# Rafael

Pagina simples desenvolvida com Next.js que apresenta o nome **Rafael** centralizado na tela.

## Tecnologias

- Next.js 16
- React 19
- CSS global
- App Router

## Como executar

Instale as dependencias:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Acesse `http://localhost:3000` no navegador.

## Banco de dados local

Copie `.env.example` para `.env.development` e configure uma senha local:

```bash
cp .env.example .env.development
```

Inicie o PostgreSQL 19.0 no Docker:

```bash
docker compose up -d
```

O banco fica disponivel em `localhost:5432`; as credenciais estao em
`.env.development`. Os dados persistem no volume `postgres_data`. Para parar o
banco sem apagar os dados, execute `docker compose down`.

A rota `GET /api/v1/status` retorna a data/hora atual e informacoes do banco.
Os testes E2E usam o servidor de producao e o PostgreSQL real; inicie o banco
com `docker compose up -d` antes de executar `npm test`.
Em deployments Preview da Vercel, `DATABASE_URL` tem prioridade sobre as
variaveis `POSTGRES_*` e a conexao usa SSL. Sem `DATABASE_URL`, sao usadas as
credenciais locais acima.

## Scripts

- `npm run dev`: inicia o servidor de desenvolvimento
- `npm run build`: gera a versao de producao
- `npm test`: gera o build, testa a home e uma rota inexistente no servidor de producao e encerra o servidor
- `npm start`: inicia o servidor de producao
