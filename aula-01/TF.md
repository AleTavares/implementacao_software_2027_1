# Trabalho de Fixação (TF) — Aula 01: A primeira release do sistema do grupo

## Desafio

No laboratório, o Quadro de Avisos ganhou nome de versão, changelog, uma spec de release, um checklist com evidências e um plano de reversão **ensaiado**. Agora é a vez do **sistema do seu grupo**.

Você vai responder, com evidências, à pergunta que a Knight Capital não conseguia responder: **"o que exatamente vai para a produção, como sei que funcionou, e como volto se não funcionar?"**

> **Individual, entregue no projeto do grupo.** Cada aluno entrega o TF como **um Pull Request seu** para a `main` do repositório do grupo (branch `tf/aula-01-SEU-RA`), revisado por um colega ([como funciona](../docs/repositorio-do-grupo.md#o-tf-um-pull-request-seu-no-projeto-do-grupo)). É normal que colegas cheguem a conclusões parecidas sobre o mesmo sistema; as evidências (execuções, medidas, capturas) são de cada um.
>
> **Como dividir no grupo:** por parte. A Parte A (o contrato e o `verificar-contrato.sh`) é a base das outras: o primeiro PR integrado a traz, e os demais partem dela. Sugestão: um aluno com A, outro com B (spec da release), outro com C (reversão ensaiada), outro com D (versão publicada); em trio, A e D ficam com o mesmo aluno. As medidas e evidências são de quem fez a parte.

---

## Informações de Entrega

| Item | Detalhe |
|------|---------|
| **Prazo** | 1 semana a partir da data da aula |
| **Forma de entrega** | Pull Request (PR) para o repositório da disciplina |
| **Pasta de entrega no fork** | `entregas/aula-01/SEU-RA/` |
| **Conteúdo do PR** | Apenas o arquivo `entrega.md` com links + evidências |
| **No projeto do grupo** (o seu Pull Request) | `scripts/verificar-contrato.sh`, `docs/ambientes.md`, `docs/checklist-producao.md`, `docs/specs/release.md`, `CHANGELOG.md`, `evidencias/SEU-RA/aula-01/` |

### Como Entregar via Pull Request

1. Atualize o seu fork da disciplina (`git pull upstream main`)
2. Crie a branch `entregas/aula-01/SEU-RA` e a pasta `entregas/aula-01/SEU-RA/`
3. Adicione **apenas** o arquivo `entrega.md` (modelo abaixo)
4. Faça commit e push para o seu fork
5. Abra um **Pull Request** para o repositório original

**Modelo do arquivo `entrega.md`:**

```markdown
# Entrega — Aula 01: A primeira release do sistema do grupo

**RA:** [Seu RA, só números]
**Grupo:** [NN - Nome do grupo]
**Data:** [Data da entrega]

## Repositório

- Pull Request no projeto do grupo: https://github.com/DONO/implantacao-NOME-DO-GRUPO/pull/NN
- Release candidate: https://github.com/DONO/implantacao-NOME-DO-GRUPO/releases/tag/v1.0.0-rc.SEU-RA
- Evidências: https://github.com/DONO/implantacao-NOME-DO-GRUPO/tree/main/evidencias/SEU-RA/aula-01

## O sistema

[1 parágrafo: o que o sistema do grupo faz, linguagem, banco, de que disciplina veio. Ou: "plano B, sistema de referência", com o motivo]

## A minha parte

[A parte do TF que é sua, como o grupo dividiu o trabalho, e o que veio de colegas]

## Checklist

- [ ] Contrato verificado no sistema do grupo, com o script adaptado (Parte A)
- [ ] Checklist de produção com evidência em cada item e um responsável para cada "não" (Parte A)
- [ ] `docs/ambientes.md` do sistema do grupo (Parte A)
- [ ] Spec de release com critérios mensuráveis (Parte B)
- [ ] Reversão ensaiada e cronometrada três vezes (Parte C)
- [ ] `CHANGELOG.md`, tag anotada `v1.0.0-rc.SEU-RA` e GitHub Release marcada como pré-versão (Parte D)

## Resultado do contrato

[Saída do verificar-contrato.sh no sistema do grupo]

## Reversão

[Tabela: rodada, tempo até a versão anterior responder, requisições com erro durante a volta]

## Uso de IA

[Onde usou, qual ferramenta, o que revisou]

## Reflexão

[3 a 5 linhas: qual item do checklist do seu sistema mais preocupa para a produção, e por quê]
```

- **Destino do arquivo:** `entregas/aula-01/SEU-RA/entrega.md`
- **Título do PR:** `[Aula 01] RA: SEU-RA` (sem o seu nome)

---

## Exercício

### Parte A — O sistema do grupo contra o contrato

- [ ] Adapte o `scripts/verificar-contrato.sh` ao sistema do grupo (variáveis `URL`, `SAUDE`, `PRONTO`, `APP`, `BANCO`) e rode-o. Guarde a saída em `evidencias/SEU-RA/aula-01/contrato.txt`
- [ ] Verifique à mão os itens que o script não cobre: **C1** (o comando que sobe tudo), **C5** (`git grep -nIiE 'password|senha|secret|token' -- ':!*.md'` e o que ele encontrou), **C6** (o comando que cria o banco do zero pelas migrations) e **C9** (o comando dos testes e o resultado)
- [ ] `docs/checklist-producao.md` do sistema do grupo, no formato do laboratório: os 9 itens do contrato e os itens de prontidão para produção. Cada linha com **evidência**; cada "não" ou "parcial" com **quem resolve e em que aula**
- [ ] `docs/ambientes.md` do sistema do grupo: o que existe hoje, o que vai existir, e o que pode ser diferente entre homologação e produção **no seu sistema** (por exemplo, um serviço externo de e-mail ou de pagamento: qual a homologação usa?)

### Parte B — A spec da release

- [ ] `docs/specs/release.md` para a `v1.0.0` do sistema do grupo, no formato do laboratório
- [ ] **No mínimo 4 critérios de sucesso** (RS-01…), cada um verificável por um comando, e **no mínimo 2 critérios de reversão** (RR-01…) com número e prazo
- [ ] O plano de reversão diz o que acontece com o **banco** se a release tiver migrations, e com a **configuração**
- [ ] Os responsáveis são pessoas do grupo, com nome

### Parte C — A reversão, ensaiada

- [ ] Uma "v1.1.0 com defeito" do sistema do grupo, **sem mudar código**: por configuração (veja o quadro "No sistema do grupo" da Parte 6 do laboratório). Descreva o defeito escolhido e por que um critério de reversão da sua spec o pega
- [ ] Volte para a `v1.0.0` **sem reconstruir a imagem**, três vezes, cronometrando cada volta (do comando até a versão anterior responder). Durante a volta, conte as requisições com erro (um laço de `curl` em outro terminal)
- [ ] Atualize a spec com o tempo **medido** (a mediana das três)

### Parte D — A versão publicada

- [ ] `CHANGELOG.md` do sistema do grupo com a seção `[1.0.0]` (o que o sistema faz hoje, para quem vai operá-lo) e a seção `[Não lançado]`
- [ ] Tag **anotada** `v1.0.0-rc.SEU-RA` e GitHub Release marcada como **pré-versão** (`--prerelease`), com as notas tiradas do changelog
- [ ] A versão aparece no sistema em execução (contrato C4). Se o sistema do grupo ainda não mostra a versão, registre no checklist como "não", com responsável

---

### Evidências Obrigatórias

Em `evidencias/SEU-RA/aula-01/`:

1. `contrato.txt`: a saída do `verificar-contrato.sh`
2. `reversao.txt`: as três voltas cronometradas e as contagens de requisições
3. Captura da página da GitHub Release, com a pré-versão visível

---

> **⚠️ NÃO inclua no repositório:**
> - `.env` com valores reais, tokens, senhas
> - Dumps do banco com dados de pessoas

---

### Critérios de Avaliação

| Critério | Peso | Descrição |
|----------|------|-----------|
| Contrato e checklist | 30% | Script adaptado e executado; cada item com evidência; os "não" com responsável e aula |
| Spec de release | 25% | Critérios de sucesso e de reversão mensuráveis; plano de reversão que trata banco e configuração |
| Reversão ensaiada | 25% | Defeito por configuração, três voltas medidas, erros contados, tempo levado para a spec |
| Versão publicada | 10% | Changelog útil, tag anotada, pré-versão com notas, versão visível no sistema |
| Qualidade | 10% | Documentos claros para quem vai operar; nada de segredo no repositório |

**Nota mínima para aprovação:** 60%

**Trabalho dividido por parte** (veja *Como dividir no grupo*, no início): contam os critérios das partes que são suas, com os pesos recalculados para somar 100%. Qualidade conta sempre.

---

### Desafios Extras (Bônus)

1. **Notas de versão automáticas.** Adote mensagens de commit no padrão *Conventional Commits* (`feat:`, `fix:`, `feat!:`) e gere a seção do changelog com o `git-cliff` (`docker run --rm -v "$PWD:/app" orhunp/git-cliff:latest --tag v1.0.0`). Compare com o changelog escrito à mão: o que a ferramenta não consegue dizer?
2. **Qual versão está no ar?** Um script `scripts/qual-versao.sh` que consulta a rota de saúde de cada ambiente (por enquanto só o desenvolvimento) e mostra, para cada um, a versão, o commit (`git rev-list -n1 TAG`) e há quanto tempo a tag foi criada.

---

### Lembretes Importantes

> **📋 Fluxo de trabalho recomendado:**
> 1. Faça o laboratório inteiro no Quadro de Avisos primeiro
> 2. Combine com o grupo a sua parte; depois, no repositório do grupo: `git switch main && git pull && git switch -c tf/aula-01-SEU-RA`
> 3. Parte A antes de tudo: o resultado do contrato muda o que dá para fazer nas outras partes
> 4. Combine com o grupo quem vai criar a `v1.0.0` de verdade na `main` (não é parte da nota individual)

---

### Prazo e Formato de Entrega

- **Prazo:** 1 semana após a aula
- **Formato:** Pull Request no repositório da disciplina
- **Branch:** `entregas/aula-01/SEU-RA`
- **Target:** branch `main`
- **Destino do arquivo:** `entregas/aula-01/SEU-RA/entrega.md`

---

## Entrega

### 1 — Abrir o seu Pull Request no projeto do grupo

```bash
cd implantacao-NOME-DO-GRUPO
git switch tf/aula-01-SEU-RA        # criada a partir da main atualizada, no começo do TF
git add .
git status        # nada de .env com valores reais nem dumps
git commit -m "docs(aula-01): contrato, checklist, spec de release e reversão ensaiada"
git push -u origin tf/aula-01-SEU-RA
git tag -a v1.0.0-rc.SEU-RA -m "Release candidate v1.0.0 (SEU-RA)"
git push origin v1.0.0-rc.SEU-RA
gh pr create --base main --title "[Aula 01] SEU-RA: A primeira release do sistema do grupo" --body "A minha parte: …"
```

Peça a revisão de um colega do grupo. O grupo integra os PRs na `main` até o prazo.

### 2 — Registrar entrega no fork da disciplina

```bash
cd /caminho/para/implementacao_software_2027_1
git checkout main && git pull upstream main
git checkout -b entregas/aula-01/SEU-RA
mkdir -p entregas/aula-01/SEU-RA
# Crie o arquivo entrega.md (modelo na seção Informações de Entrega)
git add entregas/aula-01/SEU-RA/entrega.md
git commit -m "feat(aula-01): entrega TF - RA SEU-RA"
git push -u origin entregas/aula-01/SEU-RA
```

Abra o Pull Request no GitHub com:
- **Título:** `[Aula 01] RA: SEU-RA` (sem o seu nome)
- **Base:** `main` (AleTavares/implementacao_software_2027_1)
- **Compare:** `entregas/aula-01/SEU-RA` (seu fork)

> **Dúvidas?** Abra uma issue no repositório ou pergunte no canal da disciplina.
