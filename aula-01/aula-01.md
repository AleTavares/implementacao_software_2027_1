---
marp: true
theme: default
paginate: true
transition: fade
lang: pt-BR
header: '![h:34](../docs/img/unifaat/logo-unifaat.png)'
footer: "Implementação de Software — UniFAAT 2027-1 | Prof. Alexandre Tavares"
style: |
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap');
  /* tema-unifaat */
  section {
    font-family: "Montserrat", "Segoe UI", "Helvetica Neue", Arial, sans-serif;
    font-size: 24px;
    color: #1f2d3a;
    background: #ffffff;
    padding: 84px 64px 64px;
    border-bottom: 10px solid #00365d;
  }
  /* texto no padrão do modelo: título escuro de peso médio e sem filete, subtítulo cinza,
     acento (#21699e) só em destaques, marcadores e números; conteúdo a partir do alto */
  section:not(.capa):not(.destaque):not(.abertura) { place-content: start !important; }
  header { left: auto; right: 48px; top: 20px; }
  h1 { color: #00365d; font-weight: 500; letter-spacing: -0.03em; line-height: 1.08; font-size: 1.6em; margin: 0 0 0.6em; padding: 0; border: none; }
  h1 + p, h1 + h2 { color: #5b6b78; font-size: 0.86em; font-weight: 500; line-height: 1.45; letter-spacing: 0; margin: -0.3em 0 0.9em; }
  h2 { color: #21699e; font-weight: 600; letter-spacing: -0.01em; }
  h3 { color: #00365d; font-weight: 600; }
  strong { color: #00365d; font-weight: 600; }
  ol > li > strong:first-child { color: #21699e; }
  ul, ol { padding-left: 1.2em; }
  li { line-height: 1.4; }
  li + li { margin-top: 0.3em; }
  ul > li::marker { color: #21699e; font-size: 0.8em; }
  ol { list-style: decimal-leading-zero; }
  ol > li::marker { color: #21699e; font-weight: 500; font-variant-numeric: tabular-nums; }
  a { color: #21699e; }
  table { font-size: 0.75em; border-collapse: collapse; }
  table th, table td { border: 0; text-align: left; padding: 8px 18px 8px 0; background: transparent; }
  table th { color: #00365d; font-weight: 600; border-bottom: 2px solid #00365d; }
  table td { border-bottom: 1px solid #00365d1f; font-variant-numeric: tabular-nums; }
  table tr, table tr:nth-child(2n) { background: transparent; }
  table td:first-child { color: #21699e; font-weight: 600; }
  code { font-family: "JetBrains Mono", "Cascadia Mono", Consolas, ui-monospace, monospace; font-size: 0.8em; padding: 0.12em 0.4em; border-radius: 4px; background: #e7edf1; color: #00365d; }
  pre { font-size: 0.68em; border-left: 5px solid #00365d; }
  blockquote { border-left: 3px solid #21699e; background: transparent; color: #182835; padding: 2px 0 2px 20px; font-style: normal; font-weight: 500; }
  img[alt~="center"] { display: block; margin: 0 auto; }
  footer { font-size: 12px; color: #5b6b7a; }
  section::after { color: #5b6b7a; font-size: 13px; }
  section.capa { background: linear-gradient(135deg, #022643 0%, #00365d 55%, #21699e 100%); color: #fff; justify-content: center; border-bottom: none; }
  section.capa h1 { color: #fff; font-size: 1.85em; }
  section.capa h2 { color: #a9d9ec; }
  section.capa strong, section.capa p { color: #f2f6f9; }
  section.capa footer, section.capa::after { color: #c9d9e6; }
  section.abertura { background: #0d1722; color: #fff; place-content: start !important; padding: 72px 96px 56px; border-bottom: none; }
  section.abertura h1 { color: #f4f7fa; border: none; font-size: 2.8em; font-weight: 600; letter-spacing: -0.02em; line-height: 1.05; margin: 46px 0 14px; padding: 0; }
  section.abertura h2 { color: #a9d9ec; font-weight: 600; font-size: 1.12em; margin: 0 0 26px; animation: sobe .8s .5s ease-out both; }
  section.abertura p { color: #c9d9e6; font-size: .8em; margin: 4px 0; }
  section.abertura strong { color: #fff; }
  /* QR Code da aula no primeiro slide (scripts/gerar-qrcodes.py) */
  section.abertura p:has(> img[src$="qr-aula.png"]) { position: absolute; right: 96px; top: 330px; width: 300px; margin: 0; padding: 0 0 14px; background: #fff; border-radius: 12px; color: #00365d; font-size: 19px; font-weight: 600; line-height: 1.2; text-align: center; }
  section.abertura img[src$="qr-aula.png"] { display: block; margin: 0 auto; border-radius: 12px; }
  section.abertura img[src$="qr-aula.png"] + br { display: none; }
  section.episodio { background: #f3f7fa; border-left: 18px solid #21699e; }
  section.episodio h1 { color: #00365d; }
  section.destaque { background: #00365d; color: #fff; justify-content: center; text-align: center; border-bottom: none; }
  section.destaque h1 { color: #fff; font-size: 1.65em; }
  section.destaque h1 + p { color: #fff; font-size: 1.15em; margin-top: 0; }
  section.destaque strong { color: #a9d9ec; }
  section.destaque p { font-size: 1.15em; }
  section.destaque footer, section.destaque::after { color: #c9d9e6; }
  /* fim-tema-unifaat */
  /* animacoes */
  /* Seguem o modelo de apresentação adotado: títulos palavra por palavra saindo do
     desfoque; conteúdo subindo em sequência; diagramas que se desenham. As palavras
     dos títulos e os diagramas dentro do slide vêm do marp.config.mjs. */
  @keyframes palavra { from { opacity: 0; transform: translateY(.42em); filter: blur(7px); } to { opacity: 1; transform: none; filter: none; } }
  @keyframes sobe { from { opacity: .0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
  @keyframes aparece { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
  @keyframes traca { from { stroke-dasharray: 1; stroke-dashoffset: 1; opacity: 0; } 12% { opacity: 1; } to { stroke-dasharray: 1; stroke-dashoffset: 0; opacity: 1; } }
  @keyframes flui { to { stroke-dashoffset: -24; } }
  @keyframes revela { from { opacity: 0; clip-path: inset(0 100% 0 0); } to { opacity: 1; clip-path: inset(0 0 0 0); } }
  h1 .pal { display: inline-block; animation: palavra .9s cubic-bezier(.22,1,.36,1) both; animation-delay: calc(.05s + var(--p, 0) * 70ms); }
  h2 { animation: sobe .6s .25s ease-out both; }
  section > p, blockquote, pre { animation: sobe .6s .35s ease-out both; }
  tbody tr:nth-child(1), ul > li:nth-child(1), ol > li:nth-child(1) { --r: 1; }
  tbody tr:nth-child(2), ul > li:nth-child(2), ol > li:nth-child(2) { --r: 2; }
  tbody tr:nth-child(3), ul > li:nth-child(3), ol > li:nth-child(3) { --r: 3; }
  tbody tr:nth-child(4), ul > li:nth-child(4), ol > li:nth-child(4) { --r: 4; }
  tbody tr:nth-child(5), ul > li:nth-child(5), ol > li:nth-child(5) { --r: 5; }
  tbody tr:nth-child(6), ul > li:nth-child(6), ol > li:nth-child(6) { --r: 6; }
  tbody tr:nth-child(7), ul > li:nth-child(7), ol > li:nth-child(7) { --r: 7; }
  tbody tr:nth-child(8), ul > li:nth-child(8), ol > li:nth-child(8) { --r: 8; }
  tbody tr:nth-child(9), ul > li:nth-child(9), ol > li:nth-child(9) { --r: 9; }
  tbody tr:nth-child(10), ul > li:nth-child(10), ol > li:nth-child(10) { --r: 10; }
  tbody tr:nth-child(11), ul > li:nth-child(11), ol > li:nth-child(11) { --r: 11; }
  tbody tr:nth-child(12), ul > li:nth-child(12), ol > li:nth-child(12) { --r: 12; }
  tbody tr:nth-child(13), ul > li:nth-child(13), ol > li:nth-child(13) { --r: 13; }
  tbody tr:nth-child(14), ul > li:nth-child(14), ol > li:nth-child(14) { --r: 14; }
  tbody tr:nth-child(15), ul > li:nth-child(15), ol > li:nth-child(15) { --r: 15; }
  tbody tr, ul > li:not([data-bespoke-marp-fragment]), ol > li:not([data-bespoke-marp-fragment]) { animation: sobe .5s ease-out both; animation-delay: calc(.3s + var(--r, 0) * 80ms); }
  img[alt~="center"] { animation: revela 1.1s .2s cubic-bezier(.22,1,.36,1) both; }
  svg.diagrama { display: block; margin: 0 auto; height: auto; }
  svg.diagrama .dg-item { transform-box: fill-box; animation: aparece .5s ease-out both; animation-delay: calc(.25s + min(var(--i), 40) * 25ms); }
  svg.diagrama .dg-traco { animation: traca .8s ease-out both; animation-delay: calc(.25s + min(var(--i), 40) * 25ms); }
  svg.diagrama .dg-fluxo { animation: aparece .5s ease-out both, flui 1.4s linear infinite; animation-delay: calc(.25s + min(var(--i), 40) * 25ms), 0s; }
  li[data-bespoke-marp-fragment] { transition: opacity .5s ease, transform .5s cubic-bezier(.22,1,.36,1), filter .5s ease; }
  li[data-bespoke-marp-fragment=inactive] { visibility: visible !important; opacity: 0; transform: translateY(14px); filter: blur(4px); }
  @media print { *, *::before, *::after { animation: none !important; transition: none !important; } }
  @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
  /* fim-animacoes */
---

<!-- secao: Abertura -->
<!-- _class: abertura -->
<!-- _header: '' -->
<!-- _footer: '' -->
<!-- _paginate: false -->

![bg](../docs/img/fundo-abertura.svg)

![h:64](../docs/img/unifaat/logo-unifaat-branco.png)

# Implementação de Software

## Aula 01 — Do repositório à produção

**Colocar software em produção e mantê-lo lá**

Prof. Alexandre Tavares · UniFAAT · 2027-1

![w:300 QR Code desta aula no GitHub](img/qr-aula.png)
Abra esta aula no GitHub

---

# Do que trata esta disciplina

Você **já sabe** construir. Aqui você aprende a **implantar**.

* Empacotar e versionar o que vai para a produção
* Configurar cada ambiente, sem segredo no código
* Mudar o banco sem derrubar o sistema
* Escolher a estratégia de implantação, e deixar a métrica decidir
* GitOps, go-live com HTTPS, e operar depois do deploy

> Uma implantação boa é **chata**: previsível, repetível, reversível.

---

# O semestre

Dois bimestres: preparar o sistema para a produção, depois implantar e operar.

![w:1150 center](../docs/img/jornada.svg)

---

# O sistema que você vai implantar

O do seu grupo, desde que cumpra um contrato mínimo (`docs/contrato-do-sistema.md`).

| Item | O que o sistema precisa ter |
|---|---|
| C2, C3 | `/health` (vivo) e `/ready` (pronto, 503 sem banco) |
| C4 | a versão em execução visível |
| C5 | configuração por variáveis de ambiente |
| C6, C9 | migrations versionadas, testes |
| C7, C8 | logs na saída padrão, desligamento gracioso |

Os roteiros são testados no **Quadro de Avisos**, o sistema de referência (e plano B do grupo).

---

# Como funciona

Laboratório no sistema de referência, TF no sistema do grupo.

| Parte | Onde e como |
|---|---|
| Aulas e **laboratórios** | no Quadro de Avisos, no **seu** `quadro-SEU-RA` |
| Repositório do **grupo** | o sistema + tudo o que o leva à produção |
| **TFs 01 a 13** | individuais: **um PR seu** no projeto do grupo |
| **Game day (14) e projeto final (15)** | em grupo, com papéis de operação |

Nota final: **prova** (prática 5,0 + teórica 5,0) × 0,8 · TFs até 1,5 · TAs até 0,5

---

<!-- secao: Caso -->
<!-- _class: episodio -->

# Caso de abertura: Knight Capital, 1º de agosto de 2012

Um roteador de ordens em 8 servidores. Implantação manual, nos dias anteriores.

* O técnico copiou o código novo para **7 dos 8** servidores. Ninguém conferiu
* O código novo reaproveitava uma **flag** que, no oitavo, ainda ligava uma função **desativada desde 2003**
* 9h30: o oitavo servidor dispara ordens. **4 milhões** de execuções em **45 minutos**
* 97 e-mails automáticos avisaram antes da abertura. Ninguém leu
* Tentaram **voltar o código**. Com a flag ligada, os 8 passaram a errar

> Prejuízo: mais de **US$ 460 milhões**. A empresa foi vendida meses depois.

---

# O que a SEC apontou

Não foi uma pessoa: foi um processo sem conferência, sem plano e sem alarme que alguém lesse.

| Falha | Tema da disciplina |
|---|---|
| Deploy manual, sem conferir as 8 versões | artefato único, versão visível (01–03), CD (11) |
| Código morto + flag reaproveitada | deploy ≠ release, feature flags (05) |
| Alertas que ninguém lê | smoke tests, SLO, alertas (14) |
| Reversão improvisada, sem voltar a configuração | plano de reversão **ensaiado** (01, 09) |

---

<!-- secao: Implantar -->
# O que é implantar

As palavras que o semestre inteiro vai usar.

| Termo | Quer dizer |
|---|---|
| **Implantar** (*deploy*) | pôr uma versão do software num ambiente |
| **Liberar** (*release*) | entregar a funcionalidade ao usuário |
| **Rollout** | a troca, aos poucos ou de uma vez, da versão em execução |
| **Reverter** (*rollback*) | voltar à versão anterior |
| **Corrigir para frente** | implantar uma versão nova que corrige |
| **Lead time** | do commit até a produção |

---

# Mudar é a maior causa de falha

E, mesmo assim, a resposta não é mudar menos.

* Google SRE: cerca de **70%** das quedas vêm de **mudanças** num sistema em produção
* Mudar menos: lotes maiores, implantações raras, cada uma mais arriscada
* Mudar melhor: **progressivo** (aos poucos), **detectável** (sabemos rápido) e **reversível** (voltamos rápido)
* Cada aula do semestre torna a mudança um pouco mais progressiva, detectável ou reversível

---

# Lotes pequenos

O tamanho do lote, e não a frequência, é o que torna a implantação arriscada.

![w:1100 center](img/lotes.svg)

---

<!-- secao: 12 fatores -->
# The Twelve-Factor App

Adam Wiggins (Heroku, 2011): doze práticas para um serviço que se implanta sem drama.

| Fator | Na disciplina |
|---|---|
| I · Base de código | um repositório, muitas implantações (01) |
| III · Configuração | no ambiente, nunca no código (04) |
| V · Build, release, run | três estágios separados (**hoje**) |
| VI · Processos | sem estado; o estado no banco (08) |
| IX · Descartabilidade | sobe rápido, desliga bem (02, 08) |
| X · Paridade | desenvolvimento ≈ homologação ≈ produção (**hoje**) |
| XI · Logs | fluxo de eventos na saída padrão (14) |

---

# Build, release, run

Fator V: três estágios separados, cada um com uma responsabilidade.

![w:1000 center](img/build-release-run.svg)

---

# Consequências

O que muda no dia a dia quando os três estágios são separados.

* **Build uma vez por commit.** Reconstruir para a produção = outro artefato, não testado
* **Configuração fora do artefato.** Mesma imagem, outra configuração = outra release
* **Release imutável.** Mudou algo? Outro número
* **Voltar = rodar a release anterior.** Nada é reconstruído

---

# Um artefato, promovido

O que passa pela homologação é exatamente o que chega à produção.

![w:1050 center](img/um-artefato.svg)

---

# Implantar não é liberar

O código pode estar na produção sem que o usuário veja a funcionalidade.

![w:1050 center](img/deploy-release.svg)

---

# Ambientes e paridade

Fator X: quanto mais parecidos, menos surpresa na produção.

| | Desenvolvimento | Homologação | Produção |
|---|---|---|---|
| Para quê | programar | ensaiar a release | usuários |
| Artefato | construído na hora | o do commit | **o mesmo** da homologação |
| Dados | seed | anonimizados | reais |
| Segredos | de exemplo | próprios | próprios, acesso restrito |

O 12-Factor nomeia três distâncias: de **tempo**, de **pessoas** e de **ferramentas**.

---

<!-- secao: Versão -->
# Versionamento Semântico

`MAIOR.MENOR.CORREÇÃO`: o número diz o **risco** de implantar.

| Mudou | Exemplo |
|---|---|
| algo **incompatível** (rota removida, campo obrigatório novo) | `1.4.2 → 2.0.0` |
| funcionalidade nova, compatível | `1.4.2 → 1.5.0` |
| correção, compatível | `1.4.2 → 1.4.3` |

`2.0.0-rc.1` vem **antes** de `2.0.0`. Em `0.y.z`, tudo pode mudar.

---

# Tag, changelog, notas de versão
A versão ganha um nome no Git, e a mudança ganha um texto para pessoas.

| Peça | O que guarda | Para quem |
|---|---|---|
| **Tag anotada** | autor, data e mensagem, presos a um commit | quem investiga |
| **Versão em execução** | o sistema informa qual versão está no ar | quem opera |
| **Changelog** | Adicionado, Alterado, Removido, Corrigido, Segurança | quem usa |
| **Notas de versão** | o resumo da release, tirado do changelog | quem decide atualizar |

* O changelog **não é** o histórico do Git: é escrito para pessoas
* A seção "Não lançado" acumula as mudanças até a próxima versão

---

<!-- secao: Pronto? -->
# Pronto para a produção?

Uma revisão de prontidão (*production readiness*) antes da primeira implantação.

| Item | Pergunta |
|---|---|
| Saúde | vivo? pronto? |
| Logs | na saída padrão, pesquisáveis? |
| Métricas e alertas | alguém fica sabendo? |
| Backup | alguém já **restaurou**? |
| Reversão | como, quanto tempo, **ensaiada**? |
| Responsáveis | quem implanta, aprova, fica de plantão? |

**Item sem evidência conta como "não".**

---

# Um contrato que se verifica
Promessa sobre o sistema só vale se alguém consegue testá-la.

* **Observável:** cada item é conferido por fora, sem ler o código
* **Repetível:** a mesma verificação roda na sua máquina e no pipeline
* **Provoca a falha:** derruba o banco e manda parar a aplicação de propósito
* **Vivo ≠ pronto:** sem o banco, o sistema continua vivo, mas não está pronto

> Teste que só roda com tudo funcionando não diz nada sobre o dia ruim.

---

<!-- secao: Reverter -->
# Mesma imagem, duas releases
Release = artefato + configuração. Mudou um dos dois, é outra release.

| | Release A | Release B |
|---|---|---|
| **Artefato** | a imagem da v1.0.0 | **a mesma** imagem da v1.0.0 |
| **Configuração** | a do desenvolvimento | a da homologação |
| **Segredos** | os do desenvolvimento | os da homologação |

* O que se testou em homologação é, byte a byte, o que vai para a produção
* Reverter é voltar o **par inteiro**: artefato e configuração

---

# Saudável não quer dizer certo
Por que a reversão precisa de um critério próprio.

* A verificação de saúde pergunta se o **processo** está de pé
* O usuário pergunta se o **sistema** funciona
* Uma release com defeito pode estar "saudável" e errar em parte das requisições
* Por isso o critério de reversão olha **erros e lentidão**, não só a saúde

> Voltar é rápido **quando a versão anterior já existe**. Se for preciso reconstruir, a volta depende de o build funcionar naquele dia.

---

# A decisão de voltar

O critério e o caminho de volta vêm escritos antes da implantação.

![w:1050 center](img/decisao-de-voltar.svg)

---

# O plano de reversão responde

Três perguntas, com respostas que dá para conferir.

1) **Quando** voltar? Critérios objetivos: "5xx > 1% em 5 min"
2) **Como** voltar? Código, **configuração** e **banco**
3) **Quanto tempo** leva? Medido num **ensaio**

> Plano de reversão que nunca foi ensaiado é uma hipótese.

---

# A spec da release
Um documento curto, versionado com o código, que alguém aprova.

| Seção | Responde |
|---|---|
| **O que entra** | que mudanças, em que versão |
| **Critérios de sucesso** | o que precisa ser verdade para a release estar boa |
| **Critérios de reversão** | que número, em quanto tempo, manda voltar |
| **Plano de reversão** | como voltar, em quanto tempo, ensaiado quando |
| **Responsáveis** | quem implanta, quem aprova, quem acompanha |

A IA pode escrever a spec e a automação. **Quem aprova responde pela produção.**

---

<!-- secao: Fechamento -->
<!-- _class: destaque -->
<!-- _header: '![h:34](../docs/img/unifaat/logo-unifaat-branco.png)' -->

# Implantar bem é tornar a mudança pequena, visível e reversível

Um artefato · a versão no ar · o plano de volta ensaiado

---

# Laboratório de hoje

No seu `quadro-SEU-RA`, do contrato à primeira release.

* Partes 1 e 2: o repositório do grupo e o seu; o sistema no ar e o contrato
* Partes 3 e 4: os ambientes; a versão tem nome (changelog, `VERSAO`, tag)
* Parte 5: build, release, run, com a mesma imagem
* Parte 6: o ensaio de reversão, cronometrado
* Partes 7 e 8: a spec da release, o checklist e a GitHub Release

👉 `aula-01/laboratorio.md`

---

# TF da Aula 01

**A primeira release do sistema do grupo** (individual: um PR seu no projeto do grupo)

* O sistema do grupo **contra o contrato**, com o script adaptado
* Checklist de produção: evidência em cada item, responsável em cada "não"
* Spec de release: ≥ 4 critérios de sucesso, ≥ 2 de reversão
* Reversão ensaiada **3 vezes**, cronometrada
* Tag `v1.0.0-rc.SEU-RA` e pré-versão no GitHub

**Prazo:** 1 semana

---

<!-- _class: capa -->
<!-- _header: '' -->

![h:64](../docs/img/unifaat/logo-unifaat-branco.png)

# Próxima aula

## A imagem de produção

**"A imagem de 1,8 GB que não sabia desligar"**

Leia o **TA da Aula 02** antes de vir.

