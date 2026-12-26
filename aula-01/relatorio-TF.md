# Relatório de Trabalho de Fixação — Aula 01

| Campo | Informação |
|---|---|
| **Instituição** | Centro Universitário UniFAAT |
| **Curso** | Análise e Desenvolvimento de Sistemas — 5º semestre |
| **Disciplina** | Implementação de Software |
| **Professor** | Alexandre Tavares |
| **Período** | 2027-1 |
| **Aula** | 01 de 15 — Do repositório à produção |
| **Módulo** | Módulo 1 — Fundamentos de implantação e release |
| **Atividade** | TF 01 — A primeira release do sistema do grupo |
| **Modalidade** | Individual, extraclasse, sobre o sistema do grupo, entregue como Pull Request do aluno no repositório do projeto do grupo |
| **Prazo** | 1 semana após a aula |

## 1. Contexto

A disciplina trata da implantação de software: levar um sistema já construído até a produção e mantê-lo funcionando. Cada grupo de alunos implanta o próprio sistema, vindo do Projeto Experimental ou de disciplinas anteriores, desde que ele cumpra um contrato mínimo (verificações de saúde e de prontidão, versão visível, configuração por variáveis de ambiente, migrations versionadas, logs na saída padrão, desligamento gracioso e testes). Em aula, a partir do estudo do incidente da Knight Capital (2012), os alunos separaram os estágios de construção, release e execução de um sistema de referência, deram nome às versões com Versionamento Semântico, tags e changelog, executaram a mesma imagem com duas configurações, verificaram o contrato com um script que provoca a queda do banco e da aplicação, e ensaiaram e cronometraram a reversão de uma versão com defeito.

## 2. Objetivo do TF

Preparar a primeira release do sistema do grupo: verificar, com evidências, o que o sistema cumpre do contrato e da prontidão para produção, especificar a release com critérios objetivos de sucesso e de reversão, e comprovar por ensaio que a reversão funciona e quanto tempo leva.

## 3. Competências e habilidades desenvolvidas

- Distinguir construção, release e execução, e implantação de liberação ao usuário.
- Avaliar a prontidão de um sistema para a produção com base em evidências verificáveis.
- Versionar um sistema com Versionamento Semântico, tags anotadas, changelog e notas de versão.
- Redigir a especificação de uma release com critérios mensuráveis de sucesso e de reversão.
- Planejar e ensaiar a reversão de uma implantação, medindo o tempo e o impacto.

## 4. Descrição da atividade

O aluno adapta ao sistema do grupo o script de verificação do contrato, executa-o e completa manualmente os itens que o script não cobre, registrando o resultado num checklist de produção em que cada item tem evidência e cada pendência tem responsável e prazo. Descreve os ambientes do sistema e o que pode diferir entre homologação e produção. Escreve a especificação da versão 1.0.0 com ao menos quatro critérios de sucesso e dois de reversão, e um plano de reversão que trata banco de dados e configuração. Produz uma versão com defeito apenas por configuração, reverte-a três vezes sem reconstruir a imagem, mede o tempo e as requisições com erro, e leva o tempo medido para a especificação. Por fim, publica o changelog, uma tag anotada de versão candidata e uma pré-versão no GitHub.

## 5. Entrega esperada

| Artefato | Local |
|---|---|
| Script de verificação adaptado e a sua saída | Projeto do grupo, Pull Request do aluno, `scripts/` e `evidencias/` |
| Checklist de produção e descrição dos ambientes | Repositório do grupo, `docs/` |
| Especificação da release | Repositório do grupo, `docs/specs/release.md` |
| Ensaio de reversão (tempos e erros) | Repositório do grupo, `evidencias/` |
| Changelog, tag de versão candidata e pré-versão no GitHub | Repositório do grupo |
| Arquivo `entrega.md` com links e evidências, enviado por Pull Request | Repositório da disciplina |

## 6. Critérios de avaliação

| Critério | Peso |
|---|:---:|
| Contrato e checklist | 30% |
| Spec de release | 25% |
| Reversão ensaiada | 25% |
| Versão publicada | 10% |
| Qualidade | 10% |

Nota mínima para considerar a atividade entregue: 60%.

## 7. Recursos necessários

Computador com Docker, Git e GitHub CLI; conta no GitHub com acesso ao repositório público do grupo. A atividade não usa recursos de nuvem e não tem custo.

## 8. Relação com o projeto final

O checklist de produção produzido aqui é o plano de trabalho do semestre: cada pendência é resolvida numa aula seguinte, e o checklist é revisto antes do go-live do projeto final. A especificação de release e o plano de reversão ensaiado são a base das especificações de estratégia de implantação (Módulo 5) e da implantação com reversão ao vivo exigida na apresentação à banca.
