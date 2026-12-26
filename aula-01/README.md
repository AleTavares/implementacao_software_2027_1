# Aula 01 — Do repositório à produção

> **Caso de abertura: Knight Capital, 1º de agosto de 2012.** Uma implantação manual chegou a 7 dos 8 servidores. Em 45 minutos, o oitavo causou um prejuízo de mais de US$ 460 milhões.

## Objetivos de aprendizagem

Ao final da aula o aluno será capaz de:

1. Diferenciar os estágios de *build*, *release* e *run* (12-Factor App), e implantar (*deploy*) de liberar para o usuário (*release*).
2. Descrever os ambientes de desenvolvimento, homologação e produção, e o que precisa ser igual entre eles (paridade).
3. Versionar um sistema com Versionamento Semântico, tags anotadas no Git, *changelog* e notas de versão.
4. Verificar se um sistema está pronto para a produção com um checklist de *production readiness*, e o contrato mínimo da disciplina.
5. Escrever a spec de uma release, com critérios de sucesso, critérios de reversão e um plano de reversão **ensaiado**.

## Agenda (3 h)

| Horário | Atividade |
|---|---|
| 0:00 – 0:15 | Apresentação da disciplina, dos grupos e do contrato do sistema |
| 0:15 – 0:25 | Caso de abertura: Knight Capital |
| 0:25 – 1:05 | Conceitos: build/release/run, deploy × release, ambientes, SemVer e changelog, checklist de produção, plano de reversão |
| 1:05 – 1:15 | Intervalo |
| 1:15 – 2:50 | Laboratório: o contrato verificado, a versão no ar, build/release/run, ensaio de reversão, spec e checklist, GitHub Release |
| 2:50 – 3:00 | Fechamento, apresentação do TF, dúvidas |

## Materiais

| Arquivo | Conteúdo |
|---|---|
| [aula-01.html](aula-01.html) / [aula-01.md](aula-01.md) | Apresentação |
| [TA.md](TA.md) | Texto teórico + 5 questões (fazer **antes** da aula) |
| [laboratorio.md](laboratorio.md) | Passo a passo prático |
| [TF.md](TF.md) | Trabalho de fixação e regras de entrega |
| [relatorio-TF.md](relatorio-TF.md) | Descrição do TF para a coordenação |

## Pré-requisitos

- **Grupo formado** (3 a 5 pessoas) e o sistema escolhido: o do Projeto Experimental ou o de uma disciplina anterior. Leia o [contrato do sistema](../docs/contrato-do-sistema.md) com o grupo antes da aula
- Docker, Git e GitHub CLI instalados ([docs/ambiente.md](../docs/ambiente.md))
- Imagens baixadas **antes** da aula: `docker pull node:24 && docker pull node:24-alpine && docker pull postgres:17-alpine && docker pull ghcr.io/amacneil/dbmate:2.39.0`
- Leitura do TA
