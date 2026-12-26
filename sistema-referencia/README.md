# Quadro de Avisos — sistema de referência

Sistema **pronto** usado nos laboratórios de Implementação de Software. A disciplina não ensina a programá-lo: ensina a levá-lo até a produção e mantê-lo lá. Se o sistema do seu grupo ainda não cumpre o [contrato](../docs/contrato-do-sistema.md), use este como plano B.

| Parte | O que é |
|---|---|
| `api/` | API HTTP em Node.js 24 + TypeScript (Express 5), PostgreSQL via `pg` |
| `db/migrations/` | Migrations em SQL puro, aplicadas com o [dbmate](https://github.com/amacneil/dbmate) |
| `db/seeds.sql` | Dados de exemplo (só para desenvolvimento e homologação) |
| `web/` | SPA estática (Vite + TypeScript) que consome a API |
| `compose.yaml` | O ambiente de desenvolvimento: Postgres, migrations, API e SPA |

## Rodar

```bash
docker compose up --build
# API: http://localhost:3000/health   SPA: http://localhost:8080
```

## O que a API oferece

| Rota | Para quê |
|---|---|
| `GET /health` | *Liveness*: o processo está vivo. Responde a versão em execução |
| `GET /ready` | *Readiness*: pronto para receber tráfego (banco acessível e não está desligando) |
| `GET /metrics` | Métricas no formato Prometheus (requisições por rota e código, latência) |
| `GET /avisos` | Lista os avisos publicados |
| `GET /avisos/:id` | Um aviso |
| `POST /avisos` | Publica um aviso (exige `Authorization: Bearer $ADMIN_TOKEN`) |

## Configuração (variáveis de ambiente)

| Variável | Obrigatória | Padrão | Descrição |
|---|:-:|---|---|
| `DATABASE_URL` | sim | — | `postgres://usuario:senha@host:5432/banco` |
| `ADMIN_TOKEN` | sim | — | Segredo de quem publica avisos (mínimo 32 caracteres) |
| `PORT` | não | `3000` | Porta HTTP |
| `APP_ENV` | não | `desenvolvimento` | `desenvolvimento`, `homologacao` ou `producao` |
| `VERSAO` | não | `dev` | Versão em execução (preenchida no build da imagem) |
| `DRENAGEM_MS` | não | `5000` | Ao receber SIGTERM, quanto tempo responder "não pronto" antes de fechar |
| `CORS_ORIGEM` | não | `http://localhost:8080` | Endereço da SPA autorizado a chamar a API |
| `ADMIN_TOKEN_ANTERIOR` | não | — | Durante a rotação do segredo, o valor antigo continua aceito |
| `SIMULAR_ERRO_PCT` | não | `0` | **Botão de laboratório:** % de respostas 500 nas rotas `/avisos` |
| `SIMULAR_LATENCIA_MS` | não | `0` | **Botão de laboratório:** atraso artificial nas rotas `/avisos` |
| `DATABASE_SSL` | não | `false` | `true` para exigir TLS na conexão com o banco |
