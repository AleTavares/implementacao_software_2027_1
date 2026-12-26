# Implementação de Software — UniFAAT 2027-1

**Curso:** Análise e Desenvolvimento de Sistemas (ADS) — 5º semestre
**Disciplina:** Implementação de Software
**Professor:** Alexandre Tavares
**Instituição:** Centro Universitário UniFAAT — Atibaia/SP
**Semestre:** 2027-1
**Carga horária:** 80 horas (15 encontros presenciais de 3 horas + TA e TF extraclasse)
**Pré-requisitos recomendados:** Desenvolvimento Web, Arquitetura de Aplicações, Implantação de Servidores e DevOps
**Ambiente:** Docker, Kubernetes local (kind), GitHub Actions e AWS Academy **Learner Lab** (`us-east-1`)

---

## Do que trata esta disciplina

Esta disciplina é **100% dedicada a colocar software em produção e mantê-lo funcionando**. Ela não ensina a programar a aplicação: você já construiu um back-end, um sistema distribuído, a infraestrutura e os pipelines de integração contínua nas disciplinas anteriores. Aqui você aprende **como uma empresa implanta software de verdade**:

- empacotar e versionar o que vai para a produção, e garantir que é aquilo mesmo que vai;
- configurar cada ambiente sem segredo no código, e liberar uma funcionalidade sem novo deploy;
- mudar o banco sem derrubar o sistema, e ter um backup que **restaura**;
- escolher a estratégia de implantação certa e deixar as métricas decidirem se a versão avança ou volta;
- automatizar a entrega com GitOps, colocar o sistema no ar com HTTPS e, depois do go-live, medir, reverter e responder a incidentes.

> **Filosofia da disciplina:** software só gera valor quando está em produção. Uma implantação boa é chata: previsível, repetível, reversível e sem ninguém acordado de madrugada.

![A jornada do semestre](docs/img/jornada.svg)

## O sistema que você vai implantar

Cada **grupo** implanta o **próprio sistema**: o do Projeto Experimental ou o de uma disciplina anterior. Para que qualquer sistema sirva, ele precisa cumprir um **contrato** mínimo (um serviço HTTP com verificação de saúde, um banco relacional com migrations versionadas, configuração por variáveis de ambiente, logs na saída padrão). O contrato está em [docs/contrato-do-sistema.md](docs/contrato-do-sistema.md) e é verificado na Aula 01.

Os roteiros dos laboratórios são escritos e **testados** sobre o **[Quadro de Avisos](sistema-referencia/)**, um sistema de referência pequeno que cumpre o contrato. Você executa o mesmo roteiro no sistema do seu grupo; onde a tecnologia for diferente (outra linguagem, outro banco, outra ferramenta de migration), o roteiro diz o que adaptar. Se o sistema do grupo não estiver pronto, o Quadro de Avisos é o **plano B**.

> Nesta disciplina, o código da aplicação é ponto de partida, não objeto de estudo. As poucas mudanças de código necessárias (uma *feature flag*, uma migração em etapas) vêm prontas no roteiro.

## Cada aula começa por um caso real

Antes dos conceitos, um **estudo de caso**: uma implantação que deu errado numa empresa de verdade, com o *postmortem* público. A pergunta da aula é sempre a mesma: **o que, no processo, teria evitado isso?** Quando não há um caso público que ilustre bem o tema, o caso é um problema **medido no laboratório**, e o texto diz isso.

---

## Plano de aulas

Cada encontro tem **3 horas** e segue o mesmo ritmo:

| Momento | Duração | O que acontece |
|---|---|---|
| **Antes da aula: TA** | ~1h30 (casa) | Leitura do texto teórico + 5 questões de múltipla escolha |
| Abertura: o caso real | 10 min | O incidente da aula e a pergunta que ele deixa |
| Apresentação dos conceitos | 50 min | Slides (`aula-XX.md` / `aula-XX.html`) + demonstração ao vivo |
| Intervalo | 10 min | |
| **Laboratório** | 1h40 | Passo a passo prático, testado no sistema de referência |
| Fechamento | 10 min | Revisão, dúvidas, apresentação do TF |
| **Depois da aula: TF** | 1 semana | Trabalho de fixação, **individual**, no sistema do grupo, entregue via Pull Request |

> **Apresentando os slides:** abra o `aula-XX.html` no navegador (Chrome/Edge recomendados). As setas avançam item a item nas listas, e os diagramas se desenham por partes; o rodapé mostra as seções da aula e `I` (ou o botão ☰ Índice) abre o índice de slides; `F` entra em tela cheia; `P` abre o modo apresentador. Para PDF: `npx @marp-team/marp-cli aula-XX/aula-XX.md --pdf --allow-local-files`, rodado da raiz do repositório para que o `marp.config.mjs` seja usado.

### 1º bimestre — Preparar para a produção

#### Módulo 1 — Fundamentos de implantação e release

| Aula | Tema | Caso de abertura | Laboratório | Entrega (TF) |
|:---:|---|---|---|---|
| [01](aula-01/) | Do repositório à produção | Knight Capital, 2012 | Contrato verificado, build/release/run, SemVer, changelog, tag e GitHub Release, checklist de produção | Spec de release do sistema do grupo + plano de reversão |

#### Módulo 2 — Empacotamento e artefatos de produção

| Aula | Tema | Caso de abertura | Laboratório | Entrega (TF) |
|:---:|---|---|---|---|
| 02 | A imagem de produção | A imagem de 1,8 GB que não sabia desligar (medido) | Multi-stage, imagem mínima, não-root, PID 1 e sinais, *healthcheck*; tamanho e partida medidos | Imagens de produção do sistema do grupo, com as medidas |
| 03 | Registro e cadeia de suprimentos | O *backdoor* do xz-utils, 2024 | GHCR e ECR, tags imutáveis, SBOM, Trivy bloqueando CVE crítica, assinatura com cosign, promoção do mesmo artefato | Pipeline de publicação verificada |

#### Módulo 3 — Configuração, segredos e feature flags

| Aula | Tema | Caso de abertura | Laboratório | Entrega (TF) |
|:---:|---|---|---|---|
| 04 | Configuração e segredos | Uber, 2016 | Configuração por ambiente, Secrets Manager e Parameter Store, IAM, rotação sem queda | Nenhum segredo no repositório + rotação demonstrada |
| 05 | Feature flags | Cloudflare, 2019 | OpenFeature + flagd: liberar por grupo de usuários, desligar sem deploy | Funcionalidade nova atrás de uma flag, com *kill switch* |

#### Módulo 4 — Banco de dados na implantação

| Aula | Tema | Caso de abertura | Laboratório | Entrega (TF) |
|:---:|---|---|---|---|
| 06 | Migrations em produção | GoCardless: o `ALTER TABLE` instantâneo que parou a API | Migrations no pipeline, quem executa, *expand and contract* sob tráfego | Mudança de esquema sem indisponibilidade |
| 07 | Proteger os dados | GitLab.com, 2017 | Backup e *snapshot* antes do deploy, restauração **testada**, seeds e anonimização (LGPD) | Restauração cronometrada + base de homologação anonimizada |

### 2º bimestre — Implantar e operar

#### Módulo 5 — Estratégias de implantação

| Aula | Tema | Caso de abertura | Laboratório | Entrega (TF) |
|:---:|---|---|---|---|
| 08 | Zero downtime no Kubernetes | O *rolling update* que derrubava requisições (medido) | Recreate × rolling no kind, *probes*, desligamento gracioso, drenagem | Implantação sem erro sob carga, com as medidas |
| 09 | Blue-green e canary com análise | CrowdStrike, 2024 | Argo Rollouts com Prometheus: a métrica decide promover ou reverter | Canary com reversão automática de uma release ruim |
| 10 | Estratégias na AWS | Como a própria AWS implanta o seu software | Elastic Beanstalk: *rolling*, *immutable*, *traffic splitting* (canary) e *blue-green* por troca de URL, com a imagem do ECR | A mesma release com três estratégias, comparadas |

#### Módulo 6 — Entrega contínua e GitOps

| Aula | Tema | Caso de abertura | Laboratório | Entrega (TF) |
|:---:|---|---|---|---|
| 11 | Do CI ao CD | Quem implantou isso? (medido) | Promoção homologação → produção, aprovação, janela de implantação, métricas DORA | Caminho único até a produção, com aprovação + métricas DORA |
| 12 | GitOps | A mudança feita "só no console" (medido) | Argo CD sincronizando o cluster, *drift*, ambientes de *preview* por Pull Request | GitOps do sistema do grupo com *preview* por PR |

#### Módulo 7 — Plataformas de implantação e go-live

| Aula | Tema | Caso de abertura | Laboratório | Entrega (TF) |
|:---:|---|---|---|---|
| 13 | Plataformas e go-live | Healthcare.gov, 2013 | Escolher a plataforma; SPA em S3 + CloudFront com cache e invalidação; HTTPS; custos | Front-end e back-end no ar com HTTPS + estimativa de custo |

#### Módulo 8 — Operação pós-implantação

| Aula | Tema | Caso de abertura | Laboratório | Entrega (TF) |
|:---:|---|---|---|---|
| 14 | Operação depois do deploy | AWS S3, 2017 | Smoke tests, SLI/SLO e *error budget*, rollback × roll-forward, **game day** em grupo | Postmortem sem culpados + runbook |

#### Módulo 9 — Projeto final

| Aula | Tema | Caso de abertura | Laboratório | Entrega |
|:---:|---|---|---|---|
| 15 | Implantação de ponta a ponta | O semestre do seu grupo | Em casa: o Quadro recriado do zero, o painel DORA, a ida e a volta de uma versão | **Prova prática** em grupo, feita em casa (o projeto final, com gravação) + **prova teórica** individual, no dia |

> As aulas são publicadas neste repositório ao longo do semestre. O link da aula aparece na tabela quando o material estiver disponível.

---

## Estrutura deste repositório

```
implementacao_software_2027_1/
├── README.md                     # Este arquivo
├── sistema-referencia/           # Quadro de Avisos: o sistema onde os roteiros são testados (plano B)
├── docs/
│   ├── contrato-do-sistema.md    # O que o sistema do grupo precisa ter (Aula 01)
│   ├── repositorio-do-grupo.md   # Como o repositório do grupo é organizado (branch por aluno)
│   ├── ambiente.md               # Instalação das ferramentas
│   ├── learner-lab.md            # Guia do AWS Learner Lab (limites, credenciais, custos)
│   ├── avaliacao.md              # Critérios, pesos e como calcular a nota, passo a passo
│   └── img/                      # Imagens gerais e ícones
├── aula-01/ … aula-15/           # Uma pasta por aula
│   ├── README.md                 # Roteiro da aula (objetivos, agenda, links)
│   ├── aula-XX.md                # Apresentação (Marp) — fonte
│   ├── aula-XX.html              # Apresentação pronta para projetar
│   ├── TA.md                     # Trabalho Anterior à aula: teoria + 5 questões + referências
│   ├── laboratorio.md            # Passo a passo prático (testado no sistema de referência)
│   ├── TF.md                     # Trabalho de Fixação: enunciado e regras de entrega
│   ├── relatorio-TF.md           # Descrição do TF para a coordenação
│   └── img/                      # Diagramas da aula
├── scripts/
│   ├── gerar-qrcodes.py          # Gera o QR Code do primeiro slide, com o link da aula no GitHub
│   ├── animar-slides.py          # Aplica o tema, as animações e os fragmentos aos decks Marp
│   ├── navegacao-slides.js       # Índice e rodapé de navegação (seções, contador, setas) dos slides
│   └── gerar-fundo-abertura.py   # Gera o fundo animado do primeiro slide (docs/img/fundo-abertura.svg)
├── marp.config.mjs               # Embute os diagramas SVG nos slides, anima os títulos e liga as seções (<!-- secao: … -->) ao índice
├── entregas/                     # ÚNICA pasta que recebe PRs dos alunos
└── .github/                      # Template de PR, CODEOWNERS e validação das entregas
```

---

## Como funciona o trabalho

| Repositório | Dono | Para que serve |
|---|---|---|
| **Repositório do grupo** | O grupo (público, no GitHub de um dos integrantes, com os demais como colaboradores) | O sistema do grupo e tudo o que o leva à produção: Dockerfiles, manifestos, pipelines, Terraform, specs, runbooks. **Cada TF é um Pull Request do aluno** para a `main` do projeto, cada um no próprio ambiente (recursos com o seu RA no nome) |
| **Este repositório** (fork) | Professor | Apenas `entregas/aula-XX/SEU-RA/entrega.md`, enviado por Pull Request, com os links e as evidências |

- **Aulas e laboratórios: no sistema de referência** (o Quadro de Avisos), num repositório de laboratório de cada aluno (`quadro-SEU-RA`).
- **TFs das Aulas 01 a 13: individuais, entregues com o projeto do grupo.** Cada aluno aplica o que o laboratório ensinou ao sistema do grupo, numa parte combinada com os colegas, e abre um Pull Request para a `main` do projeto; um colega revisa, e o grupo integra.
- **Game day (Aula 14) e projeto final (Aula 15): em grupo**, com papéis de operação (responsável pela release, plantão, comunicação), na `main` do repositório do grupo.

O passo a passo está em [docs/repositorio-do-grupo.md](docs/repositorio-do-grupo.md) e em [entregas/README.md](entregas/README.md).

> PRs que alterem qualquer arquivo fora de `entregas/` são bloqueados automaticamente.

---

## Ambiente

Do seu computador: **Docker** (com Compose v2), **Git**, **kind** e **kubectl**, **AWS CLI v2**, **Terraform**, **GitHub CLI** e um editor (Kiro ou VS Code). As ferramentas de verificação (Trivy, Syft, cosign) rodam como contêineres e não precisam ser instaladas. O passo a passo está em [docs/ambiente.md](docs/ambiente.md).

A parte de nuvem roda no **AWS Academy Learner Lab**. Leia [docs/learner-lab.md](docs/learner-lab.md) antes da Aula 03. Os pontos que mais derrubam alunos:

- A **sessão dura 4 horas**; as credenciais mudam a cada sessão (inclusive as usadas pelo GitHub Actions).
- Use a região **`us-east-1`**.
- Você **não pode criar usuários nem roles do IAM**: use **`LabRole`** e **`LabInstanceProfile`**.
- O **crédito é único para o semestre inteiro**. **Destrua tudo ao fim de cada laboratório.**
- **ECS, Fargate e EKS não estão liberados** no Learner Lab: Kubernetes, Argo CD e Argo Rollouts rodam **localmente** no kind, e as estratégias na nuvem usam o **Elastic Beanstalk**. ECS e EKS aparecem na comparação de plataformas (Aula 13).
- **Domínio:** o Learner Lab não permite registrar domínios nem usar Route 53 e ACM. O HTTPS do go-live usa o endereço do **CloudFront** (`*.cloudfront.net`); se o CloudFront não estiver liberado na sua turma, o plano B é o **Caddy** com certificado do Let's Encrypt num endereço `sslip.io`.
- **AWS Budgets** não está liberado: o custo é acompanhado pelo painel do lab, por **tags** e pela **AWS Pricing Calculator**.

## Ferramentas do curso

| Ferramenta | Uso | Aulas |
|---|---|:---:|
| Git, GitHub, GitHub Releases | Versionamento, tags, notas de versão | 01+ |
| Docker, Docker Compose, BuildKit | Imagens de produção e ambientes locais | 02+ |
| GHCR, Amazon ECR | Registros de artefatos | 03+ |
| Syft, Trivy, Docker Scout, cosign | SBOM, varredura e assinatura | 03 |
| AWS Secrets Manager, Parameter Store, IAM | Segredos e configuração | 04 |
| OpenFeature + flagd | Feature flags | 05 |
| dbmate (ou a ferramenta do seu sistema), PostgreSQL, Amazon RDS | Migrations, backup e restauração | 06, 07 |
| kind, kubectl, Kustomize | Kubernetes local | 08, 09, 12 |
| Argo Rollouts, Prometheus | Blue-green e canary com análise | 09, 14 |
| AWS Elastic Beanstalk, Application Load Balancer | Estratégias na AWS e go-live | 10, 13 |
| GitHub Actions (ambientes, aprovações) | Entrega contínua | 03, 11 |
| Argo CD (ApplicationSet) | GitOps e ambientes de *preview* | 12 |
| Amazon S3, CloudFront (plano B: Caddy + Let's Encrypt) | Front-end e HTTPS | 13 |
| Terraform | Infraestrutura no Learner Lab | 04, 10, 11, 13 |
| Kiro | Spec-Driven Development | todas |

## Metodologia: Spec-Driven Development

```
Spec da implantação (Markdown) → critérios de sucesso e de reversão → Kiro/LLM gera a automação → homologação + varredura + smoke → revisão humana → produção
```

- **Antes de qualquer deploy, a spec.** Cada implantação começa com uma spec no repositório do grupo (`docs/specs/`): o que vai para a produção, em que ambientes, com que estratégia, o que conta como sucesso e o que dispara a reversão. Os tipos usados no semestre: specs de **release**, de **estratégia de implantação**, de **migração de dados** e de **operação**.
- **A IA escreve a automação; a responsabilidade pela produção é de quem aprova o deploy.** Dockerfiles, manifestos, pipelines e runbooks gerados por IA são rascunho: passam por homologação, varredura e smoke test, e por revisão humana, antes da produção.
- **Agentes com limites:** um agente de IA que opera o pipeline roda isolado e sem acesso direto à produção; a promoção final é sempre aprovada por uma pessoa.
- Você precisa **saber explicar** cada linha que entrega. Automação que o aluno não sabe explicar é tratada como não entregue.

## Avaliação

Resumo (detalhes em [docs/avaliacao.md](docs/avaliacao.md)):

| Componente | Peso na nota final |
|---|:---:|
| Prova (Aula 15): prática em grupo, 5,0 + teórica individual, 5,0 = 0 a 10, com peso 8 | 8,0 |
| TFs das Aulas 01 a 14 (os das aulas 01 a 13 individuais, via PR; o *game day* da 14, em grupo) | 1,5 |
| TAs (questões antes da aula, 15×) | 0,5 |

**Nota final = (prova prática + prova teórica) × 0,8 + TFs + TAs.** A prova prática é o projeto final, feito em casa; a teórica é no dia da Aula 15.

## Bibliografia

**Básica**

1. HUMBLE, J.; FARLEY, D. **Entrega Contínua**: como entregar software de forma rápida e confiável. Porto Alegre: Bookman, 2014.
2. KIM, G.; HUMBLE, J.; DEBOIS, P.; WILLIS, J. **Manual de DevOps**. 2. ed. Rio de Janeiro: Alta Books, 2023.
3. BEYER, B. et al. **Site Reliability Engineering**: how Google runs production systems. Sebastopol: O'Reilly, 2016. Disponível em: <https://sre.google/books/>.

**Complementar**

1. FORSGREN, N.; HUMBLE, J.; KIM, G. **Accelerate**: the science of lean software and DevOps. Portland: IT Revolution, 2018.
2. NYGARD, M. **Release It!**: design and deploy production-ready software. 2. ed. Raleigh: Pragmatic Bookshelf, 2018.
3. MORRIS, K. **Infrastructure as Code**. 2. ed. Sebastopol: O'Reilly, 2021.
4. WIGGINS, A. **The Twelve-Factor App**. Disponível em: <https://12factor.net/pt_br/>.
5. ARGO PROJECT. **Argo CD** e **Argo Rollouts**: documentação. Disponível em: <https://argoproj.github.io/>.

## Dúvidas

Abra uma *issue* neste repositório ou use o canal da disciplina.
