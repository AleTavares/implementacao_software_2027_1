# Avaliação

| Componente | Peso | Como é avaliado |
|---|:---:|---|
| **TA** — Trabalho Anterior à aula (15×) | 10% | 5 questões de múltipla escolha por aula, respondidas antes da aula (no AVA da faculdade) |
| **TF** — Trabalho de Fixação das Aulas 01 a 13 | 40% | Individual, entregue com o projeto do grupo: um Pull Request do aluno para a `main` do repositório do grupo (com a sua parte do trabalho, revisada por um colega) e o PR com `entrega.md` na disciplina. Avaliado pelo que está **implantado e funcionando**, não pelo que está escrito |
| **Game day** — Aula 14 | 10% | Em grupo. Tempo de detecção e de recuperação, comunicação durante o incidente e qualidade do postmortem |
| **Projeto final** — Aula 15 | 40% | Em grupo. Sistema em produção, caminho automatizado, documentação, implantação e reversão ao vivo na banca |

> Pesos sugeridos. Ajuste conforme o regimento da UniFAAT e o plano de ensino aprovado.

## Regras gerais dos TFs

- **Prazo:** 1 semana após a aula (até 23h59 do dia anterior à aula seguinte).
- **Atraso:** aceito até 1 semana, com desconto de 30%. Depois disso, nota zero.
- **Formato:** PR neste repositório com **apenas** `entregas/aula-XX/SEU-RA/entrega.md`.
- **Nota mínima de cada TF para considerá-lo entregue:** 60% dos critérios.
- **Recursos na nuvem:** TF que deixar recursos ligados no Learner Lab depois da entrega (sem justificativa no `entrega.md`) perde 20% da nota.
- **Plágio:** PRs ou evidências copiados de colegas zeram o TF de ambos. Trabalhar no mesmo sistema e reaproveitar o que um colega já integrou na `main` não é plágio, desde que o PR diga o que veio de quem; apresentar como seu o trabalho do colega é.
- **Trabalho dividido:** cada TF sugere como dividir o trabalho no grupo. Quando a divisão é por parte do TF, contam só os critérios das partes do aluno, com os pesos recalculados (Qualidade conta sempre).
- **Uso de IA:** permitido e incentivado, desde que o aluno declare no `entrega.md` onde usou e o que revisou. Automação que o aluno não sabe explicar é tratada como não entregue.

## Game day (10%)

| Critério | Peso |
|---|:---:|
| Tempo até detectar o incidente (pelo alarme ou pelo painel, não pelo professor) | 25% |
| Tempo até recuperar (reversão ou correção) | 25% |
| Comunicação durante o incidente (status, papéis, decisões registradas) | 20% |
| Postmortem sem culpados (linha do tempo, impacto, causas, ações) | 30% |

## Projeto final (40%)

| Critério | Peso |
|---|:---:|
| Sistema em produção com HTTPS (front-end e back-end), recriável a partir do repositório | 20% |
| Artefato versionado, assinado e verificado; configuração e segredos por ambiente | 15% |
| Migrations compatíveis e backup com restauração testada | 10% |
| Estratégia de implantação justificada, com reversão automática por métrica | 15% |
| Entrega contínua com GitOps, smoke tests e painel DORA | 15% |
| Runbook, plano de rollback testado e postmortem | 10% |
| Apresentação: implantação de uma nova versão e reversão ao vivo, respostas à banca | 15% |
