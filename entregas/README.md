# Entregas dos Trabalhos de Fixação (TF)

Esta pasta é a **única** parte do repositório que recebe Pull Requests dos alunos. Cada PR traz **um único arquivo**:

| Aulas | Quem entrega | Arquivo |
|---|---|---|
| 01 a 13 | Cada aluno (TF individual) | `entregas/aula-XX/SEU-RA/entrega.md` |
| 14 e 15 | O grupo (um PR por grupo) | `entregas/aula-XX/grupo-NN/entrega.md` |

O trabalho em si (automação, manifestos, pipelines, evidências) fica no **projeto do grupo**: cada TF individual é um **Pull Request seu** para a `main` do repositório do grupo; o game day e o projeto final são do grupo inteiro. O `entrega.md` só aponta para o PR e resume as evidências. A organização do repositório do grupo está em [docs/repositorio-do-grupo.md](../docs/repositorio-do-grupo.md).

---

## Preparação (uma vez no semestre)

1. O grupo cria o repositório público `implantacao-NOME-DO-GRUPO`, com você como colaborador ([docs/repositorio-do-grupo.md](../docs/repositorio-do-grupo.md)).
2. Faça um **fork** deste repositório (`AleTavares/implementacao_software_2027_1`) para a sua conta.
3. Clone o fork:

   ```bash
   git clone git@github.com:SEU-USUARIO/implementacao_software_2027_1.git
   cd implementacao_software_2027_1
   git remote add upstream https://github.com/AleTavares/implementacao_software_2027_1.git
   ```

## A cada TF

### 1. Abra o seu Pull Request no projeto do grupo

```bash
cd implantacao-NOME-DO-GRUPO
git switch main && git pull                 # parte do que o grupo já integrou
git switch -c tf/aula-XX-SEU-RA
# ... a sua parte do TF, aplicada ao sistema do grupo; evidências em evidencias/SEU-RA/aula-XX/ ...
git add .
git commit -m "feat(aula-XX): descrição curta"
git push -u origin tf/aula-XX-SEU-RA
gh pr create --base main --title "[Aula XX] SEU-RA: título do TF" --body "A minha parte: …"
```

Um colega do grupo revisa e aprova; o grupo integra até o prazo ([como dividir o trabalho](../docs/repositorio-do-grupo.md#dividir-o-trabalho-no-grupo)).

### 2. Registre a entrega no fork da disciplina

```bash
cd implementacao_software_2027_1
git checkout main
git pull upstream main            # traz as aulas novas
git checkout -b entregas/aula-XX/SEU-RA
mkdir -p entregas/aula-XX/SEU-RA
# crie entregas/aula-XX/SEU-RA/entrega.md usando o modelo do TF.md da aula
git add entregas/aula-XX/SEU-RA/entrega.md
git commit -m "feat(aula-XX): entrega TF - RA SEU-RA"
git push -u origin entregas/aula-XX/SEU-RA
```

### 3. Abra o Pull Request

| Campo | Valor |
|---|---|
| **Base** | `AleTavares/implementacao_software_2027_1` → `main` |
| **Compare** | `SEU-USUARIO/implementacao_software_2027_1` → `entregas/aula-XX/SEU-RA` |
| **Título** (individual) | `[Aula XX] RA: SEU-RA` (sem o seu nome) |
| **Título** (grupo, Aulas 14 e 15) | `[Aula XX] Grupo: NN - NOME DO GRUPO` |
| **Descrição** | Preenchida automaticamente pelo template; marque o checklist |

Exemplos: `[Aula 04] RA: 2027101234` · `[Aula 15] Grupo: 03 - Os Implantadores`

---

## Regras do PR

1. O PR contém **somente** o `entrega.md` da pasta certa. Qualquer arquivo fora dela **bloqueia o PR automaticamente** (verificação "Validar entrega").
2. **Um PR por aula** (por aluno, ou por grupo nas Aulas 14 e 15). Para corrigir, faça novo commit na mesma branch: o PR se atualiza sozinho. A exceção é o PR recusado por causa do RA (regra 5).
3. Os links devem abrir sem login (repositório do grupo **público**) e apontar para o **seu Pull Request** no projeto do grupo (`/pull/NN`).
4. **Só o RA, sem o nome.** Este repositório é público: não ponha o seu nome no título, no `entrega.md` nem na mensagem do commit. Nas Aulas 01 a 13, o RA vai em **três lugares**, sempre igual e só com números: a pasta, o título do PR e a linha `**RA:**` do `entrega.md`. Nas Aulas 14 e 15, o `entrega.md` do grupo lista os RAs dos integrantes.
5. **Confira o RA antes de abrir o PR.** O PR é **recusado e fechado automaticamente** se os três não baterem ou se o RA já tiver sido usado por outra conta. Nesse caso, corrija na mesma branch e abra um PR novo. Use a **mesma conta do GitHub** o semestre inteiro.
6. **Nunca** inclua `.env`, tokens, senhas, chaves privadas ou credenciais da AWS, nem no `entrega.md` nem no repositório do grupo.
7. O que o TF pede **funcionando** é avaliado pelo que está implantado: evidências de execução (saídas de comandos, capturas com data e versão visíveis), não só arquivos.
8. **Prazo:** 1 semana após a aula. A data considerada é a do último commit no PR.
9. Nas aulas com AWS, confirme que destruiu os recursos do laboratório no Learner Lab (o crédito é único para o semestre).

## Modelo genérico do `entrega.md`

Cada `TF.md` traz o modelo específico da aula. A base comum é:

```markdown
# Entrega — Aula XX: TÍTULO

**RA:** 0000000000
**Grupo:** NN - Nome do grupo
**Data:** AAAA-MM-DD

## Repositório

- Pull Request no projeto do grupo: https://github.com/DONO/implantacao-NOME-DO-GRUPO/pull/NN
- Evidências: https://github.com/DONO/implantacao-NOME-DO-GRUPO/tree/main/evidencias/SEU-RA/aula-XX

## A minha parte
(o que você fez, o que veio de colegas, como o grupo dividiu)

## Checklist
- [ ] item 1
- [ ] item 2

## Evidências
(trechos de saída de comandos, capturas)

## Uso de IA
(onde usou, qual ferramenta, o que revisou/corrigiu)

## Reflexão
(3 a 5 linhas: o que aprendeu, o que deu errado, o que faria diferente)
```
