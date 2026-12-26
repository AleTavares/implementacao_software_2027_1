# Contrato do sistema

Nesta disciplina cada grupo implanta o **próprio sistema**. Para que os laboratórios funcionem com qualquer linguagem ou framework, o sistema precisa cumprir o contrato abaixo. Ele é verificado na **Aula 01**; o que faltar entra no plano de trabalho do grupo (e, se for muito, o grupo usa o [sistema de referência](../sistema-referencia/) como plano B).

> O contrato pede **pouco código** e muito comportamento observável. Quase tudo se verifica com `curl` e `docker`.

## Obrigatório

| # | Item | Como verificar | Por que (aula) |
|:-:|---|---|---|
| C1 | **Um serviço HTTP** (API ou aplicação web) que sobe com um comando | `docker compose up` ou equivalente, documentado no README | todas |
| C2 | **Verificação de vida** (*liveness*): uma rota que responde 200 sem depender do banco | `curl -i localhost:PORTA/health` | 02, 08 |
| C3 | **Verificação de prontidão** (*readiness*): uma rota que responde 503 quando o banco não responde | pare o banco e `curl -i .../ready` | 08, 09 |
| C4 | **A versão em execução** visível (na rota de saúde, num cabeçalho ou numa rota própria), lida de uma variável de ambiente | `curl .../health` mostra a versão | 01, 03, 11 |
| C5 | **Configuração por variáveis de ambiente**: endereço do banco, segredos e porta. Nada disso no código | `grep` no repositório não encontra senha | 04 |
| C6 | **Banco relacional com migrations versionadas** no repositório (Flyway, Liquibase, Alembic, Prisma, dbmate, Django, EF Core, Knex…), aplicáveis por comando | o comando de migração cria o banco do zero | 06, 07 |
| C7 | **Logs na saída padrão** (de preferência em JSON), nunca só em arquivo | `docker logs` mostra as requisições | 02, 14 |
| C8 | **Desligamento gracioso**: ao receber `SIGTERM`, para de aceitar trabalho novo, termina o que está em andamento e sai | `docker stop` leva alguns segundos e o log mostra o desligamento | 02, 08 |
| C9 | **Testes automatizados** que rodam por um comando | `npm test`, `pytest`, `mvn test`… | 03, 11 |

## Desejável

| # | Item | Por que (aula) |
|:-:|---|---|
| D1 | **Métricas** no formato Prometheus (`/metrics`): requisições por código e latência | 09, 14 |
| D2 | **Front-end separado** (SPA) que lê o endereço da API em tempo de execução, não no build | 03, 13 |
| D3 | Um **segredo da aplicação** (token, chave de sessão) além da senha do banco | 04 |

## O sistema do grupo não cumpre?

Faltar algum item **não** impede o grupo de usar o próprio sistema: na Aula 01 o grupo registra o que falta no checklist de produção e quem vai resolver. As mudanças típicas são pequenas e o [sistema de referência](../sistema-referencia/api/src/) mostra um jeito de fazer cada uma:

| Falta | Onde ver no sistema de referência |
|---|---|
| C2, C3 | `app.ts`, rotas `/health` e `/ready` |
| C4 | `config.ts` (`VERSAO`) e a rota `/health` |
| C8 | `servidor.ts`, função `desligar` |
| D1 | `app.ts`, `prom-client` |
| D2 | `web/index.html` e `web/public/config.js` |

> Se a lista de faltas for grande (mais de três itens obrigatórios), converse com o professor: o grupo pode começar com o sistema de referência e trocar pelo próprio sistema no projeto final.
