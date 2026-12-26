# Laboratório — Aula 01: Do repositório à produção

> **Duração:** ~1h35 · **Ambiente:** seu computador (Docker, Git, GitHub CLI) + GitHub
> **Resultado:** o repositório do grupo criado, com a sua branch, e o seu repositório de laboratório; o sistema verificado contra o contrato; a versão `v1.0.0` com changelog, tag e GitHub Release; a mesma imagem rodando como duas releases; uma reversão **ensaiada e cronometrada**; a spec de release e o checklist de produção.

O roteiro é executado no **Quadro de Avisos**, o [sistema de referência](../sistema-referencia/). Em cada parte, um quadro **No sistema do grupo** diz o que adaptar. Faça primeiro no Quadro de Avisos (para ver funcionando) e depois no sistema do grupo (é o TF).

---

## Parte 1 — O repositório do grupo e a sua branch

Um integrante do grupo cria o repositório (uma vez só):

```bash
gh repo create implantacao-NOME-DO-GRUPO --public --clone
cd implantacao-NOME-DO-GRUPO
# o sistema do grupo vai para a raiz; grupo sem sistema pronto copia o de referência:
cp -r ../implementacao_software_2027_1/sistema-referencia/. .
git add . && git commit -m "chore: sistema do grupo" && git push -u origin main
gh repo edit --add-topic unifaat-implantacao
```

Os colegas entram como colaboradores (**Settings → Collaborators**), e **cada um** clona:

```bash
gh repo clone DONO/implantacao-NOME-DO-GRUPO
```

> Os TFs do semestre são entregues **nesse projeto**: cada TF é um Pull Request seu para a `main`, com a sua parte do trabalho, revisado por um colega. A organização completa está em [docs/repositorio-do-grupo.md](../docs/repositorio-do-grupo.md).

E o **seu** repositório de laboratório, com o Quadro de Avisos (é onde rodam todos os laboratórios; as tags `v1.0.0`, `v1.0.1`… e as imagens publicadas a partir da Aula 03 são suas e não colidem com as dos colegas):

```bash
cd ..
gh repo create quadro-SEU-RA --public --clone
cd quadro-SEU-RA
cp -r ../implementacao_software_2027_1/sistema-referencia/. .
git add . && git commit -m "chore: Quadro de Avisos, sistema de referência" && git push -u origin main
```

---

## Parte 2 — O sistema no ar e o contrato

Suba o sistema e carregue os dados de exemplo:

```bash
docker compose up -d --build
docker compose exec -T db psql -U quadro -q < db/seeds.sql
curl -s localhost:3000/health
curl -s localhost:3000/avisos | head -c 120; echo
```

```text
{"status":"ok","versao":"dev","ambiente":"desenvolvimento"}
{"total":3,"avisos":[{"id":1,"titulo":"Bem-vindo ao Quadro","texto":"Este é o sistema de referência da disciplina.","c
```

A SPA está em <http://localhost:8080>.

O [contrato do sistema](../docs/contrato-do-sistema.md) tem itens que se verificam olhando o comportamento do sistema. Este script faz isso: para o banco e vê se a prontidão cai; para a aplicação e vê se ela sai direito. Crie `scripts/verificar-contrato.sh`:

```bash
#!/bin/sh
# Verifica os itens OBSERVÁVEIS do contrato do sistema (docs/contrato-do-sistema.md da disciplina)
# num sistema que sobe com Docker Compose. Rode da raiz do repositório, com o sistema no ar:
#   docker compose up -d --build
#   ./scripts/verificar-contrato.sh
# Ajuste às rotas e aos serviços do SEU sistema pelas variáveis abaixo, por exemplo:
#   URL=http://localhost:8000 SAUDE=/healthz PRONTO=/readyz APP=backend BANCO=postgres ./scripts/verificar-contrato.sh
set -u
URL=${URL:-http://localhost:3000}
SAUDE=${SAUDE:-/health}
PRONTO=${PRONTO:-/ready}
APP=${APP:-api}
BANCO=${BANCO:-db}
VERSAO_ESPERADA=${VERSAO_ESPERADA:-}

ok=0; falhas=0
passou() { echo "  [ok]    $1"; ok=$((ok + 1)); }
falhou() { echo "  [FALHA] $1"; falhas=$((falhas + 1)); }
codigo() { curl -s -o /dev/null -w '%{http_code}' --max-time 3 "$URL$1"; }
espera() { # espera até a rota $1 responder o código $2 (no máximo $3 segundos)
  i=0; while [ "$(codigo "$1")" != "$2" ] && [ "$i" -lt "$3" ]; do sleep 1; i=$((i + 1)); done
  [ "$(codigo "$1")" = "$2" ]
}

echo "Contrato do sistema em $URL (serviço $APP, banco $BANCO)"

echo "C2 vida"
if [ "$(codigo "$SAUDE")" = 200 ]; then passou "$SAUDE responde 200"; else falhou "$SAUDE não responde 200"; fi

echo "C4 versão"
corpo=$(curl -s --max-time 3 "$URL$SAUDE")
if [ -n "$VERSAO_ESPERADA" ]; then
  case "$corpo" in *"$VERSAO_ESPERADA"*) passou "a versão $VERSAO_ESPERADA aparece em $SAUDE" ;;
                   *) falhou "a versão $VERSAO_ESPERADA NÃO aparece em $SAUDE: $corpo" ;; esac
else
  echo "  [?]     defina VERSAO_ESPERADA para conferir; $SAUDE respondeu: $corpo"
fi

echo "C3 prontidão (o banco vai ser parado por alguns segundos)"
if espera "$PRONTO" 200 5; then passou "$PRONTO responde 200 com o banco no ar"; else falhou "$PRONTO não responde 200 com o banco no ar"; fi
docker compose stop "$BANCO" >/dev/null 2>&1
if espera "$PRONTO" 503 10; then passou "$PRONTO responde 503 sem o banco"; else falhou "$PRONTO não responde 503 sem o banco (respondeu $(codigo "$PRONTO"))"; fi
if [ "$(codigo "$SAUDE")" = 200 ]; then passou "$SAUDE continua 200 sem o banco (não reinicia a aplicação à toa)"; else falhou "$SAUDE caiu junto com o banco"; fi
docker compose start "$BANCO" >/dev/null 2>&1
if espera "$PRONTO" 200 30; then passou "$PRONTO volta a 200 quando o banco volta"; else falhou "$PRONTO não voltou a 200 em 30 s"; fi

echo "C7 logs"
if docker compose logs --no-log-prefix --tail 20 "$APP" 2>/dev/null | grep -q '^{'; then passou "logs na saída padrão, em JSON"
elif [ -n "$(docker compose logs --tail 5 "$APP" 2>/dev/null)" ]; then echo "  [~]     logs na saída padrão, mas não em JSON"; ok=$((ok + 1))
else falhou "nenhum log na saída padrão"; fi

echo "C8 desligamento gracioso (o serviço $APP vai ser parado e religado)"
inicio=$(date +%s)
docker compose stop -t 30 "$APP" >/dev/null 2>&1
fim=$(date +%s)
saida=$(docker inspect "$(docker compose ps -a -q "$APP" | head -1)" --format '{{.State.ExitCode}}')
if [ "$saida" = 0 ]; then passou "saiu com código 0 depois do SIGTERM, em $((fim - inicio)) s"
elif [ "$saida" = 137 ]; then falhou "foi MORTO depois de 30 s (código 137): o processo ignora o SIGTERM"
else falhou "saiu com código $saida depois do SIGTERM, em $((fim - inicio)) s: o desligamento não terminou bem"; fi
docker compose start "$APP" >/dev/null 2>&1
espera "$SAUDE" 200 60 >/dev/null || echo "  (atenção: $APP não voltou em 60 s)"

echo
echo "Resultado: $ok ok, $falhas falha(s). C1, C5, C6 e C9 são verificados no checklist (docs/checklist-producao.md)."
[ "$falhas" = 0 ]
```

```bash
chmod +x scripts/verificar-contrato.sh
./scripts/verificar-contrato.sh
```

```text
Contrato do sistema em http://localhost:3000 (serviço api, banco db)
C2 vida
  [ok]    /health responde 200
C4 versão
  [?]     defina VERSAO_ESPERADA para conferir; /health respondeu: {"status":"ok","versao":"dev","ambiente":"desenvolvimento"}
C3 prontidão (o banco vai ser parado por alguns segundos)
  [ok]    /ready responde 200 com o banco no ar
  [ok]    /ready responde 503 sem o banco
  [ok]    /health continua 200 sem o banco (não reinicia a aplicação à toa)
  [ok]    /ready volta a 200 quando o banco volta
C7 logs
  [ok]    logs na saída padrão, em JSON
C8 desligamento gracioso (o serviço api vai ser parado e religado)
  [FALHA] saiu com código 1 depois do SIGTERM, em 1 s: o desligamento não terminou bem

Resultado: 6 ok, 1 falha(s). C1, C5, C6 e C9 são verificados no checklist (docs/checklist-producao.md).
```

O C8 falha mesmo no sistema de referência, cujo código **trata** o `SIGTERM` (veja `api/src/servidor.ts`). O log mostra o porquê:

```bash
docker compose logs api | grep 'npm error' | head -3
```

```text
api-1  | npm error path /app
api-1  | npm error command failed
api-1  | npm error signal SIGTERM
```

Quem recebe o sinal é o `npm`, que o Dockerfile pôs para rodar o servidor (`CMD ["npm", "start"]`). Ele encerra o processo filho e sai com erro, sem esperar a drenagem. O código está certo; o **empacotamento** está errado. É o assunto da Aula 02: anote no checklist.

> **Achado na preparação desta aula.** A primeira versão do sistema de referência também falhava no **C3**: com o banco parado, a API inteira caía (`000`, não `503`). A biblioteca `pg` emite um evento `error` quando o banco derruba as conexões ociosas, e sem um tratador o Node encerra o processo. A correção é uma linha (`banco.on("error", …)` em `servidor.ts`). Se o sistema do seu grupo cair junto com o banco, procure o equivalente na biblioteca dele.

> **No sistema do grupo.** Ajuste as variáveis do script às rotas e aos nomes dos serviços do seu `compose.yaml`, por exemplo: `URL=http://localhost:8000 SAUDE=/healthz PRONTO=/readyz APP=backend BANCO=postgres ./scripts/verificar-contrato.sh`. Rota que não existe vira item do checklist (Parte 7).

---

## Parte 3 — Os ambientes

Crie `docs/ambientes.md`. Ele diz onde cada ambiente vai existir, quem implanta, de onde vem o artefato e o que **pode** ser diferente entre eles:

```
# Ambientes do Quadro de Avisos

| | Desenvolvimento | Homologação | Produção |
|---|---|---|---|
| **Para quê** | Programar e testar na máquina | Ensaiar a release igual à produção, com dados que não são de ninguém | Atender os usuários |
| **Onde** | `docker compose up` na máquina do aluno | Kubernetes local (kind) a partir da Aula 08; AWS a partir da Aula 10 | AWS (Learner Lab) a partir da Aula 10 |
| **Quem implanta** | Quem está programando | O pipeline, a cada merge na `main` (Aula 11) | O pipeline, a partir de uma tag de versão, com aprovação (Aula 11) |
| **Artefato** | Construído na hora | A imagem do commit, publicada no registro | **A mesma** imagem que passou pela homologação |
| **Dados** | Seed (`db/seeds.sql`) | Seed ou cópia **anonimizada** da produção (Aula 07) | Reais |
| **Segredos** | Valores de exemplo no `compose.yaml` | Secrets Manager, valores próprios | Secrets Manager, valores próprios, acesso restrito |
| **Banco** | PostgreSQL 17 em contêiner | PostgreSQL 17 | PostgreSQL 17 (RDS) |

## Paridade

O que **tem** de ser igual entre homologação e produção: a imagem (mesmo *digest*), a versão do PostgreSQL, as migrations, as variáveis de configuração que existem (só os valores mudam).

O que pode ser diferente, e por quê: o tamanho das máquinas (custo), os dados (LGPD), os segredos (isolamento: vazar a homologação não pode abrir a produção).
```

Por enquanto só o desenvolvimento existe. A homologação e a produção aparecem nas Aulas 08 a 13.

---

## Parte 4 — A versão tem nome

### 4.1 O changelog

Crie `CHANGELOG.md` no formato *Keep a Changelog*. A seção `[Não lançado]` recebe as mudanças conforme elas entram; na release, ela vira a seção da versão:

```
# Changelog

Todas as mudanças relevantes deste sistema ficam aqui. O formato segue o [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e as versões seguem o [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [Não lançado]

## [1.0.0] - 2027-02-03

Primeira versão de produção do Quadro de Avisos.

### Adicionado
- Publicação de avisos por quem tem o token de administração (`POST /avisos`).
- Lista e consulta de avisos (`GET /avisos`, `GET /avisos/:id`).
- Verificações de vida (`/health`, com a versão em execução) e de prontidão (`/ready`).
- Métricas no formato Prometheus (`/metrics`).
- SPA que lista os avisos e mostra a versão da API.

[Não lançado]: https://github.com/DONO/implantacao-NOME-DO-GRUPO/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/DONO/implantacao-NOME-DO-GRUPO/releases/tag/v1.0.0
```

### 4.2 A versão em execução

A API do Quadro já lê a versão da variável `VERSAO` e a mostra em `/health`. Falta alguém preencher essa variável, e cada versão virar uma imagem com nome. No `compose.yaml`, no serviço `api`:

```yaml
  api:
    build: ./api
    # cada versão vira uma imagem com nome: é o que permite voltar para a anterior (Aula 01)
    image: quadro-api:${VERSAO:-dev}
    environment:
      DATABASE_URL: postgres://quadro:quadro@db:5432/quadro
      ADMIN_TOKEN: desenvolvimento-token-com-32-caracteres
      APP_ENV: desenvolvimento
      # a versão vem de fora (Aula 01): VERSAO=$(git describe --tags) docker compose up -d
      VERSAO: ${VERSAO:-dev}
      # botão de laboratório: fabrica uma release com defeito (0 = desligado)
      SIMULAR_ERRO_PCT: ${SIMULAR_ERRO_PCT:-0}
```

O `compose.yaml` completo fica assim:

```yaml
# Ambiente de DESENVOLVIMENTO do Quadro de Avisos.
#   docker compose up --build
# API em http://localhost:3000, SPA em http://localhost:8080
name: quadro
services:
  db:
    image: postgres:17-alpine
    environment:
      POSTGRES_USER: quadro
      POSTGRES_PASSWORD: quadro
      POSTGRES_DB: quadro
    ports: ["127.0.0.1:5432:5432"]
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U quadro"]
      interval: 2s
      retries: 20
    volumes: [dados:/var/lib/postgresql/data]

  migracao:
    image: ghcr.io/amacneil/dbmate:2.39.0
    environment:
      DATABASE_URL: postgres://quadro:quadro@db:5432/quadro?sslmode=disable
    volumes: [./db:/db]
    command: ["--no-dump-schema", "--wait", "up"]
    depends_on:
      db: { condition: service_healthy }

  api:
    build: ./api
    # cada versão vira uma imagem com nome: é o que permite voltar para a anterior (Aula 01)
    image: quadro-api:${VERSAO:-dev}
    environment:
      DATABASE_URL: postgres://quadro:quadro@db:5432/quadro
      ADMIN_TOKEN: desenvolvimento-token-com-32-caracteres
      APP_ENV: desenvolvimento
      # a versão vem de fora (Aula 01): VERSAO=$(git describe --tags) docker compose up -d
      VERSAO: ${VERSAO:-dev}
      # botão de laboratório: fabrica uma release com defeito (0 = desligado)
      SIMULAR_ERRO_PCT: ${SIMULAR_ERRO_PCT:-0}
    ports: ["127.0.0.1:3000:3000"]
    depends_on:
      migracao: { condition: service_completed_successfully }

  web:
    image: node:24-alpine
    working_dir: /web
    command: sh -c "npm install --no-audit --no-fund && npx vite --host 0.0.0.0 --port 8080"
    # node_modules num volume do contêiner: não aparece (nem com dono root) na pasta do projeto
    volumes: [./web:/web, /web/node_modules]
    ports: ["127.0.0.1:8080:8080"]

volumes:
  dados:
```

### 4.3 A tag

```bash
git add . && git commit -m "chore: release v1.0.0 (changelog, ambientes, contrato)"
git tag -a v1.0.0 -m "Quadro de Avisos v1.0.0"
git describe --tags                       # v1.0.0
VERSAO=$(git describe --tags) docker compose up -d --build
curl -s localhost:3000/health
VERSAO_ESPERADA=v1.0.0 ./scripts/verificar-contrato.sh | grep -A1 C4
```

```text
{"status":"ok","versao":"v1.0.0","ambiente":"desenvolvimento"}
C4 versão
  [ok]    a versão v1.0.0 aparece em /health
```

> Uma tag **anotada** (`-a`) guarda autor, data e mensagem; a tag "leve" (sem `-a`) é só um apelido para o commit. Releases usam tags anotadas. Depois de um commit novo, `git describe --tags` responde algo como `v1.0.0-3-g1a2b3c4` (3 commits depois da v1.0.0, no commit `1a2b3c4`): a versão diz exatamente o que está rodando, mesmo fora de uma release.

> **No sistema do grupo.** Descubra onde a versão aparece (ou deve aparecer: contrato C4) e de onde ela vem. No TF, a sua tag é uma *release candidate*: `v1.0.0-rc.SEU-RA` (Parte D do TF), para não colidir com as dos colegas.

---

## Parte 5 — Build, release, run

O `docker compose up --build` fez o **build** (a imagem `quadro-api:v1.0.0`) e a **release** (a imagem com a configuração do `compose.yaml`), e o **run** (o contêiner). Agora, a mesma imagem com **outra** configuração, como se fosse a homologação:

```bash
docker run -d --name quadro-homolog --network quadro_default -p 127.0.0.1:3100:3000 \
  -e DATABASE_URL=postgres://quadro:quadro@db:5432/quadro \
  -e ADMIN_TOKEN=outro-token-de-homologacao-32-caracteres \
  -e APP_ENV=homologacao -e VERSAO=v1.0.0 \
  quadro-api:v1.0.0
sleep 3
echo "3000: $(curl -s localhost:3000/health)"
echo "3100: $(curl -s localhost:3100/health)"
docker inspect quadro-api-1 quadro-homolog --format '{{.Name}} {{slice .Image 7 19}}'
```

```text
3000: {"status":"ok","versao":"v1.0.0","ambiente":"desenvolvimento"}
3100: {"status":"ok","versao":"v1.0.0","ambiente":"homologacao"}
/quadro-api-1 8690f6f338ff
/quadro-homolog 8690f6f338ff
```

**O mesmo build** (o mesmo ID de imagem; na sua máquina o valor é outro), **duas releases** (configurações diferentes, inclusive o segredo). Nada foi reconstruído para a "homologação".

```bash
docker rm -f quadro-homolog
```

---

## Parte 6 — Ensaio de reversão

Uma release que ninguém sabe voltar não está pronta. Vamos ensaiar com uma `v1.1.0` **com defeito**. Para não depender de um bug de verdade, o Quadro tem um **botão de laboratório**: `SIMULAR_ERRO_PCT` faz uma fração das respostas de `/avisos` sair com erro 500.

> A `v1.1.0` de hoje é o mesmo código com **outra configuração**, e mesmo assim é outra release, com outro número: release = build + configuração. A Knight Capital caiu numa mudança que também era, em parte, de configuração (a flag reaproveitada).

```bash
VERSAO=v1.1.0 SIMULAR_ERRO_PCT=30 docker compose up -d --build api
curl -s localhost:3000/health; echo
for i in $(seq 100); do curl -s -o /dev/null -w '%{http_code}\n' localhost:3000/avisos; done | sort | uniq -c
```

```text
{"status":"ok","versao":"v1.1.0","ambiente":"desenvolvimento"}
     71 200
     29 500
```

O `/health` está verde e a versão nova está no ar, mas 29% das respostas são erro (o número muda a cada rodada: cada requisição sorteia). O critério de reversão RR-02 da spec (mais de 1% de 5xx) manda voltar. Volte para a imagem anterior, **sem reconstruir nada**, e cronometre até a `/health` mostrar a `v1.0.0`:

```bash
inicio=$(date +%s.%N)
VERSAO=v1.0.0 docker compose up -d --no-build api
until curl -s --max-time 1 localhost:3000/health | grep -q '"v1.0.0"'; do sleep 0.1; done
echo "de volta à v1.0.0 em $(echo "$(date +%s.%N) - $inicio" | bc) s"
for i in $(seq 100); do curl -s -o /dev/null -w '%{http_code}\n' localhost:3000/avisos; done | sort | uniq -c
```

```text
de volta à v1.0.0 em 2.193392368 s
    100 200
```

Duas observações para o checklist:

- **Voltar foi rápido porque a imagem `v1.0.0` ainda existia.** Se cada máquina reconstruísse a imagem, voltar seria um build novo, de um código que talvez nem compile mais igual.
- **Durante esses 2 segundos a API ficou fora do ar**: o Compose para o contêiner antigo e sobe o novo. Implantar sem indisponibilidade é a Aula 08.

> **No sistema do grupo.** O seu sistema não tem o botão de laboratório. Fabrique o defeito pela configuração, sem mudar código: por exemplo, uma `v1.1.0` com a variável do banco apontando para um host que não existe (a prontidão fica em 503). O que importa é medir quanto tempo a volta leva.

---

## Parte 7 — A spec da release e o checklist

Crie `docs/specs/release.md`. Os critérios são numerados e mensuráveis, e o plano de reversão diz quanto tempo leva **porque foi ensaiado** (Parte 6):

```
# Spec de release: Quadro de Avisos v1.0.0

## Contexto
Primeira versão de produção. Até aqui o sistema só rodou em desenvolvimento.

## O que entra
As mudanças da seção `[1.0.0]` do `CHANGELOG.md`. Nenhuma migração de dados: o banco nasce vazio (migration `20270201000000_cria_avisos`).

## Versão
- `v1.0.0`, tag anotada no commit que passou nos testes.
- A versão em execução aparece em `GET /health` (`"versao":"v1.0.0"`).

## Ambientes e ordem
desenvolvimento → homologação → produção. Nesta aula só existe desenvolvimento; a release é ensaiada nele.

## Critérios de sucesso (a release está boa se...)
- RS-01: `GET /health` responde 200 com `"versao":"v1.0.0"`.
- RS-02: `GET /ready` responde 200.
- RS-03: a lista de avisos abre na SPA.
- RS-04: um aviso publicado com o token aparece na lista.

## Critérios de reversão (voltar se...)
- RR-01: qualquer critério de sucesso falhar em até 10 minutos depois da implantação.
- RR-02: mais de 1% de respostas 5xx em 5 minutos.

## Plano de reversão
1. Implantar de novo a versão anterior (nesta primeira release: tirar o sistema do ar e manter o aviso de manutenção).
2. Banco: a migration desta versão só **cria** uma tabela; voltar não exige mudar dados.
3. Tempo esperado: menos de 5 minutos. **Ensaiado?** Sim, na Parte 6 do laboratório da Aula 01.

## Responsáveis
| Papel | Quem |
|---|---|
| Responsável pela release | NOME |
| Quem aprova a produção | NOME |
| Plantão nas primeiras 2 horas | NOME |

## Comunicação
Antes: aviso no canal do grupo com a hora. Depois: o link das notas de versão (GitHub Release).
```

Crie `docs/checklist-producao.md`, com a evidência de cada item. Um item sem evidência conta como "não":

```
# Checklist de produção: Quadro de Avisos

Preenchido na Aula 01 e revisto antes de cada go-live. Cada item tem **como verificar** (um comando ou um link) e **quem** resolve o que faltar. Um item sem evidência conta como "não".

## Contrato do sistema

| # | Item | Situação | Evidência | Quem resolve / quando |
|:-:|---|:-:|---|---|
| C1 | Sobe com um comando | sim | `docker compose up -d --build` | — |
| C2 | Verificação de vida | sim | `verificar-contrato.sh`: `/health` 200 | — |
| C3 | Verificação de prontidão | sim | `verificar-contrato.sh`: `/ready` 503 sem banco, 200 quando volta | — |
| C4 | Versão visível | sim | `/health` → `"versao":"v1.0.0"` | — |
| C5 | Configuração por ambiente, sem segredo no código | parcial | segredos de **desenvolvimento** no `compose.yaml`; produção ainda não existe | Aula 04 |
| C6 | Migrations versionadas | sim | `db/migrations/`, aplicadas pelo serviço `migracao` | — |
| C7 | Logs na saída padrão | sim | `verificar-contrato.sh`: JSON | — |
| C8 | Desligamento gracioso | **não** | `verificar-contrato.sh`: sai com código 1 em 0 s (o `npm` é o PID 1 e não repassa o sinal direito) | Aula 02 |
| C9 | Testes automatizados | sim | `cd api && npm test`: 7 testes | — |

## Prontidão para produção

| Item | Situação | Evidência | Quem resolve / quando |
|---|:-:|---|---|
| Versão com nome (tag) e notas de versão | sim | tag `v1.0.0`, `CHANGELOG.md`, GitHub Release | — |
| Artefato imutável, construído uma vez | **não** | a imagem é reconstruída em cada máquina | Aulas 02 e 03 |
| Segredos fora do repositório | **não** | ver C5 | Aula 04 |
| Backup do banco **com restauração testada** | **não** | — | Aula 07 |
| Plano de reversão escrito e ensaiado | sim | `docs/specs/release.md`; ensaio na Parte 6 do laboratório | — |
| Implantação sem indisponibilidade | **não** | a troca de versão derruba a API por alguns segundos | Aula 08 |
| Monitoramento e alerta | parcial | `/metrics` existe; ninguém coleta | Aulas 09 e 14 |
| Responsáveis definidos (release, aprovação, plantão) | sim | `docs/specs/release.md` | — |
| Runbook de incidente | **não** | — | Aula 14 |

**Pronto para produção?** Não. Os "não" acima são o plano do semestre.
```

Os "não" do checklist do Quadro são, item por item, o programa das próximas aulas.

---

## Parte 8 — A GitHub Release

```bash
git add . && git commit -m "docs: spec de release e checklist de produção"
git push origin main --follow-tags
# as notas de versão saem do próprio changelog: a seção [1.0.0], sem as linhas de link do fim
awk '/^## \[1.0.0\]/{f=1;next} /^## \[/{f=0} f' CHANGELOG.md | grep -v '^\[' > /tmp/notas.md
gh release create v1.0.0 --title "Quadro de Avisos v1.0.0" --notes-file /tmp/notas.md --verify-tag
```

> No TF, a release é uma pré-versão (`v1.0.0-rc.SEU-RA`, com `--prerelease`), para os colegas não publicarem por cima uns dos outros. A `v1.0.0` de verdade, na `main`, é decisão do grupo.

Abra a página **Releases** do repositório: a versão, o commit exato, as notas e os arquivos do código naquele ponto.

---

## Limpeza

```bash
docker compose down          # para e remove os contêineres; o volume do banco fica para a próxima aula
```

---

## Problemas comuns

| Sintoma | Causa provável | Solução |
|---|---|---|
| `port is already allocated` na 3000, 5432 ou 8080 | Outro contêiner ou um banco instalado na máquina usa a porta | `docker ps`; pare o que sobrou, ou mude a porta do lado esquerdo em `ports:` |
| `verificar-contrato.sh` mostra `000` em tudo | O sistema não está no ar ou está em outra porta | `docker compose ps`; ajuste `URL=` |
| `/ready` responde `000` com o banco parado (não `503`) | A aplicação **caiu** junto com o banco | Veja o achado da Parte 2: falta tratar o erro de conexão perdida |
| `git describe` responde `fatal: No names found` | A tag ainda não existe, ou não é anotada e falta `--tags` | `git tag -a v1.0.0 -m ...` e `git describe --tags` |
| `gh release create` falha com `tag ... not found` | A tag não foi enviada | `git push origin --tags` |
| `bc: command not found` | O `bc` não vem instalado em algumas distribuições | `sudo apt install bc`, ou use `date +%s` e conte segundos inteiros |
