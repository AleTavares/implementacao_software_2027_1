# O repositório do grupo

Cada grupo tem **um repositório público** com o sistema e tudo o que o leva à produção. As aulas e os laboratórios usam o sistema de referência (o Quadro de Avisos, no seu repositório de laboratório). Os TFs aplicam o que o laboratório ensinou **ao sistema do grupo**: são **individuais**, e cada um é entregue **dentro do projeto do grupo**, como um Pull Request do aluno para a `main`. O game day e o projeto final são do **grupo**.

## Criar (uma vez, na Aula 01)

1. Um integrante cria o repositório público `implantacao-NOME-DO-GRUPO` no GitHub e adiciona os colegas como colaboradores (**Settings → Collaborators**).
2. O sistema do grupo vai para a `main`. Grupo sem sistema pronto: copie a pasta [`sistema-referencia/`](../sistema-referencia/) para a raiz.
3. Proteja a `main` (**Settings → Branches → Add rule**): exigir Pull Request e uma aprovação.

## Estrutura esperada

```
implantacao-NOME-DO-GRUPO/
├── README.md                # Como rodar, quem é o grupo, links para os ambientes
├── CHANGELOG.md             # Notas de versão (Aula 01)
├── <o código do sistema>    # api/, web/, db/… do jeito que o sistema já é
├── docs/
│   ├── specs/               # Specs de release, estratégia, migração e operação
│   ├── checklist-producao.md
│   ├── runbooks/            # Como implantar, reverter e responder a incidentes
│   └── postmortems/
├── deploy/                  # Compose de produção, manifestos Kubernetes, Rollouts, Argo CD
├── infra/                   # Terraform do Learner Lab
├── .github/workflows/       # CI e CD
└── evidencias/              # Uma pasta por aluno: evidencias/SEU-RA/aula-XX/
```

## O TF: um Pull Request seu no projeto do grupo

```bash
git clone git@github.com:DONO/implantacao-NOME-DO-GRUPO.git     # uma vez
cd implantacao-NOME-DO-GRUPO
```

A cada TF:

```bash
git switch main && git pull                  # parte do que o grupo já integrou
git switch -c tf/aula-XX-SEU-RA              # uma branch curta, só para este TF
# ... o TF aplicado ao sistema do grupo; evidências em evidencias/SEU-RA/aula-XX/ ...
git add . && git commit -m "feat(aula-XX): descrição curta"
git push -u origin tf/aula-XX-SEU-RA
gh pr create --base main --title "[Aula XX] SEU-RA: título do TF" --body "A minha parte: …"
```

- **O PR é o TF.** Ele é avaliado pelo que muda no projeto (o *diff*), pelas execuções do CI **no próprio PR** e pelas evidências. O `entrega.md` na disciplina só aponta para ele.
- **Revisão no grupo.** A `main` é protegida: um colega revisa e aprova antes do *merge*. Revisar o PR dos colegas faz parte do trabalho (e aparece no histórico do GitHub).
- **Integrar até o prazo.** O grupo integra os PRs na `main` até o prazo do TF. Um PR que o grupo decidir não integrar (porque outro resolveu melhor a mesma coisa, por exemplo) é avaliado **aberto**, do jeito que está, desde que o CI tenha rodado nele.
- **Commits seus.** O PR tem os seus *commits*, com o seu nome. Trabalho em dupla aparece como coautoria (`Co-authored-by:`), e conta para os dois só se as partes de cada um estiverem claras.

### Dividir o trabalho no grupo

Num mesmo projeto, dois PRs que fazem **a mesma coisa** entram em conflito, e um deles vai para o lixo. Por isso, a cada TF, o grupo **divide** o trabalho, e cada aluno escreve, na descrição do PR e no `entrega.md`, qual é **a sua parte**. Cada `TF.md` sugere uma divisão. As regras gerais:

- **Por componente**, quando o TF vale para o sistema inteiro: um aluno na API, outro no front-end, outro no *worker* ou no banco.
- **Por parte do TF**, quando o sistema tem um componente só: as Partes A, B, C… do TF são distribuídas, e cada aluno faz a sua **inteira**, com as evidências dela.
- **Quem integra depois parte da `main`** e aproveita o que o colega já integrou (sem refazer). Diga no PR o que veio do colega e o que é seu.
- **A nota.** Na divisão por componente ou por funcionalidade, cada aluno faz o TF inteiro para a sua parte. Na divisão por parte do TF, contam os critérios das partes que são suas, com os pesos recalculados (Qualidade conta sempre).
- **Grupo pequeno?** Cada aluno pega mais de uma parte. O que nenhum aluno fez não entra na nota de ninguém, mas costuma voltar no projeto final.

### O seu repositório de laboratório

Os laboratórios rodam no **Quadro de Avisos**, num repositório **seu**, `quadro-SEU-RA` (criado na Aula 01, branch `main`). Lá ficam as tags `v1.0.0`, `v1.0.1`… do laboratório e, a partir da Aula 03, as imagens publicadas no GHCR (`ghcr.io/SEU-USUARIO/quadro-SEU-RA/quadro-api`). Assim nada do laboratório colide com o dos colegas nem se mistura com o sistema do grupo.

### O seu ambiente

Recursos que você cria levam o seu RA no nome, para não colidir com os dos colegas:

| Onde | Nome |
|---|---|
| Imagens no GHCR | `ghcr.io/DONO/implantacao-NOME-DO-GRUPO/api:...` com a tag terminando em `-SEU-RA` nos testes |
| Recursos na AWS (Learner Lab, **a sua conta**) | `NOME-DO-SISTEMA-SEU-RA` |
| Kubernetes local (kind) | cluster `aula-XX`, na sua máquina |
| Ambientes do GitHub (a partir da Aula 11) | `homologacao` e `producao`, **do grupo**, apontando para a conta AWS de um integrante: a *conta da vez* |

Cada aluno tem o **próprio Learner Lab**: os recursos na AWS de um aluno não aparecem na conta dos colegas. Por isso, a partir da Aula 11, o pipeline do grupo implanta na conta de **um** integrante por vez, a *conta da vez*: é ela que recebe o `terraform apply` e cujas credenciais ficam nos segredos dos ambientes do GitHub. Quando o crédito dela acabar (ou o integrante precisar da conta para outra coisa), o grupo passa a vez: `terraform destroy` numa conta, `terraform apply` e as credenciais novas na outra. O `README.md` do grupo diz de quem é a vez.

## O que nunca entra no repositório

- `.env`, `*.tfstate`, `terraform.tfvars`, `.terraform/`, chaves privadas (`*.pem`, `cosign.key`)
- credenciais do Learner Lab (nem em prints)
- dados reais de pessoas: em homologação, só dados anonimizados (Aula 07)
