# TA — Aula 01: Do repositório à produção

> **Trabalho Anterior à aula.** Leia o texto e depois responda às 5 questões no AVA. Tempo estimado: 1h30.

## Objetivos da leitura

- Entender por que **implantar** software é uma disciplina própria, diferente de programá-lo.
- Diferenciar **build**, **release** e **run**, e **deploy** de **release**.
- Conhecer os **ambientes** (desenvolvimento, homologação, produção) e o que significa **paridade** entre eles.
- Versionar com **Versionamento Semântico**, **tags**, **changelog** e **notas de versão**.
- Saber o que um sistema precisa ter antes de ir para a produção (*production readiness*) e o que é um **plano de reversão**.

---

## 1. O caso Knight Capital

Em 2012, a Knight Capital era uma das maiores corretoras dos Estados Unidos: respondia por cerca de 17% do volume negociado na bolsa de Nova York. Para participar de um novo programa da bolsa que começaria em 1º de agosto, a empresa atualizou o seu roteador de ordens, um sistema que rodava em **oito servidores**.

A atualização foi implantada **à mão**, por um técnico, nos dias anteriores. Ele copiou o código novo para **sete** dos oito servidores. Ninguém revisou o trabalho, e não havia um procedimento escrito que exigisse a revisão.

O código novo reaproveitava uma *flag* (um indicador nas ordens) que, anos antes, ligava uma funcionalidade chamada *Power Peg*, desativada desde 2003, mas cujo código **continuava no sistema**. Nos sete servidores atualizados, a flag passou a significar a funcionalidade nova. No oitavo, ela ainda ligava o *Power Peg*.

Às 9h30 do dia 1º, a bolsa abriu. O oitavo servidor começou a enviar ordens sem parar: em 45 minutos, mais de 4 milhões de execuções em 154 ações. Antes da abertura, o sistema tinha mandado 97 e-mails automáticos com a mensagem "*Power Peg disabled*", mas eles não eram tratados como alerta e ninguém agiu. Durante o incidente, a equipe tentou **voltar a versão** nos sete servidores bons: como a flag continuava ligada nas ordens, isso fez os oito servidores rodarem o código antigo, e o problema **piorou**.

O prejuízo passou de **US$ 460 milhões**. A empresa precisou ser socorrida e foi vendida meses depois. A investigação da SEC (a CVM dos Estados Unidos) não apontou um culpado; apontou um **processo**:

- a implantação era manual e não havia verificação de que todos os servidores tinham a mesma versão;
- código morto e uma flag reaproveitada misturavam o que estava **implantado** com o que estava **ligado**;
- os sinais de problema existiam, mas não chegavam a quem deveria agir;
- o plano de reversão não tinha sido pensado nem ensaiado, e voltar o código sem voltar a configuração foi pior.

Cada uma dessas falhas é o tema de uma aula desta disciplina. Esta aula trata da base: o que é uma release, como ela recebe um nome, como saber se está pronta, e como voltar.

## 2. Build, release e run

O *The Twelve-Factor App*, um conjunto de práticas para aplicações implantadas na nuvem, separa o caminho do código até a produção em **três estágios** (fator V):

| Estágio | O que acontece | Resultado |
|---|---|---|
| **Build** | O código de um commit e as dependências travadas viram um artefato executável | Uma imagem de contêiner, um `.jar`, um pacote |
| **Release** | O artefato é combinado com a **configuração** de um ambiente (endereço do banco, segredos, nível de log) | Uma release com número, **imutável** |
| **Run** | A release roda como processos no ambiente | O sistema no ar |

A separação tem consequências práticas:

- **O build acontece uma vez por commit.** O mesmo artefato vai para a homologação e depois para a produção. Reconstruir para a produção é produzir outra coisa, que não foi testada.
- **A configuração não está no artefato.** O mesmo artefato com outra configuração é outra release. É assim que um único build serve a todos os ambientes.
- **Uma release nunca é alterada.** Mudou algo (código ou configuração)? É outra release, com outro número. Voltar é rodar a release anterior, que ainda existe: nada é reconstruído.

No caso da Knight, a "release" de cada servidor era o que o técnico tinha copiado para ele. Não havia um artefato único nem um jeito de perguntar a cada servidor "qual release você está rodando?".

### Deploy não é release

As palavras costumam ser usadas como sinônimos, mas descrevem coisas diferentes:

- **Implantar** (*deploy*) é colocar uma versão do código para rodar num ambiente. É uma operação **técnica**, que deveria ser frequente, rápida e reversível.
- **Liberar** (*release*, no sentido de negócio) é tornar uma funcionalidade disponível para os usuários. É uma decisão de **negócio**: quando, para quem, com que comunicação.

Quando os dois acontecem juntos, todo deploy é arriscado, porque toda mudança de código chega ao usuário na hora. Separá-los (com *feature flags*, na Aula 05) permite implantar a qualquer momento e liberar quando o negócio quiser. A Knight tinha os dois misturados pior ainda: uma flag reaproveitada fazia o **mesmo** código significar coisas diferentes em servidores diferentes.

## 3. Ambientes e paridade

| Ambiente | Para quê | Dados |
|---|---|---|
| **Desenvolvimento** | Programar e testar na máquina | De exemplo (*seeds*) |
| **Homologação** (*staging*) | Ensaiar a release do jeito que ela vai rodar na produção | De teste, ou uma cópia **anonimizada** da produção |
| **Produção** | Atender os usuários | Reais |

"Na minha máquina funciona" não é critério de pronto, porque a máquina de quem programa é diferente da produção em quase tudo: sistema operacional, versões, dados, rede, carga. A homologação existe para reduzir essa diferença. O fator X do Twelve-Factor pede **paridade** entre os ambientes: a mesma imagem, as mesmas versões dos serviços de apoio (o banco de dados da homologação é o mesmo produto, na mesma versão, que o da produção), as mesmas migrations.

O que **pode** ser diferente: o tamanho das máquinas (custo), os dados (a homologação não deve ter dados pessoais reais: Aula 07) e os segredos (vazar a homologação não pode abrir a produção: Aula 04).

## 4. Versionamento e gestão de releases

### Versionamento Semântico

O **Versionamento Semântico** (SemVer) dá ao número da versão um significado: `MAIOR.MENOR.CORREÇÃO`.

| Mudou | Exemplo | Incrementa |
|---|---|---|
| Algo **incompatível** com quem usa (uma rota removida, um campo obrigatório novo) | `1.4.2 → 2.0.0` | MAIOR |
| Funcionalidade nova, **compatível** | `1.4.2 → 1.5.0` | MENOR |
| Correção, **compatível** | `1.4.2 → 1.4.3` | CORREÇÃO |

Versões em preparação levam um sufixo: `2.0.0-rc.1` (*release candidate*) vem **antes** de `2.0.0`. Para quem implanta, o número diz o risco: uma versão de correção pode ir com menos cerimônia que uma versão maior.

### Tags, changelog e notas de versão

- **Tag anotada no Git** (`git tag -a v1.0.0 -m "..."`): marca o commit exato da release, com autor, data e mensagem. É o elo entre a versão no ar e o código.
- **Changelog**: um arquivo (`CHANGELOG.md`) com as mudanças relevantes de cada versão, escrito **para pessoas**. O formato *Keep a Changelog* agrupa por tipo: Adicionado, Alterado, Corrigido, Removido, Segurança, e mantém uma seção "Não lançado" com o que vai entrar na próxima versão.
- **Notas de versão** (*release notes*): o texto que acompanha a publicação da versão (no GitHub, uma *GitHub Release*), normalmente a seção do changelog daquela versão, com o que o usuário e quem opera precisam saber.

### A versão em execução precisa ser visível

Se ninguém consegue perguntar ao sistema "qual versão você está rodando?", ninguém sabe o que está na produção. A versão deve aparecer numa rota de saúde (`GET /health`), num cabeçalho ou numa métrica. É o primeiro item que um *smoke test* confere depois de uma implantação.

### Release trains

Alguns times publicam em **trens**: uma release sai em data fixa (por exemplo, toda terça), com o que estiver pronto; o que não ficou pronto pega o próximo trem. O trem troca previsibilidade por um pouco de espera, e funciona bem quando muitas equipes contribuem para o mesmo sistema. Com entrega contínua (Aula 11), o trem passa a sair várias vezes por dia.

## 5. Pronto para a produção

*Production readiness* é o conjunto de condições que um sistema cumpre antes de receber usuários. Empresas que operam muitos sistemas transformam essas condições num **checklist**, revisto antes de cada go-live. Os itens que aparecem em quase todos:

| Item | Pergunta |
|---|---|
| **Verificações de saúde** | Uma rota diz se o processo está vivo, e outra se está pronto para receber tráfego? |
| **Logs** | Os logs saem na saída padrão, num formato que dá para pesquisar? |
| **Métricas e alertas** | Alguém fica sabendo quando a taxa de erro sobe? |
| **Backups** | Existe backup, e alguém já **restaurou** um? |
| **Plano de reversão** | Como voltar, quanto tempo leva, e já foi ensaiado? |
| **Responsáveis** | Quem implanta, quem aprova, quem está de plantão nas primeiras horas? |
| **Segredos** | Nenhuma senha no código ou na imagem? |

Cada item precisa de **evidência** (um comando, uma captura, um link). Um item sem evidência conta como "não". Nesta disciplina, o mínimo que o sistema do grupo precisa ter está no **contrato do sistema** (`docs/contrato-do-sistema.md`), verificado na Aula 01.

## 6. O plano de reversão

Toda implantação precisa responder, **antes** de acontecer, a três perguntas:

1. **Quando voltar?** Os **critérios de reversão**: condições objetivas (a taxa de erro passou de 1% em 5 minutos; a rota de saúde não responde a versão nova em 10 minutos). Critério subjetivo ("se der problema") não dispara nada às 3 da manhã.
2. **Como voltar?** Os passos, incluindo o que acontece com o **banco** (uma migration desfaz? Aulas 06 e 07) e com a **configuração** (a lição da Knight: voltar o código e deixar a flag ligada piorou tudo).
3. **Quanto tempo leva?** Medido num **ensaio**, não estimado.

Um plano de reversão que nunca foi ensaiado é uma hipótese.

## 7. A spec da release

Nesta disciplina, toda implantação começa por uma **spec** em Markdown, no repositório do grupo (`docs/specs/`). A spec de release responde: o que entra (a seção do changelog), qual versão, em que ambientes e em que ordem, os **critérios de sucesso** (numerados: RS-01, RS-02…), os **critérios de reversão** (RR-01…), o plano de reversão e quem é responsável por quê. Ela é escrita antes da implantação, revisada por outra pessoa e serve de roteiro no dia. Uma ferramenta de IA pode ajudar a escrevê-la e a gerar a automação a partir dela; a responsabilidade pelo que vai para a produção continua sendo de quem aprova.

---

## Questões

**1.** Segundo a investigação da SEC, qual combinação de falhas transformou a implantação da Knight Capital num prejuízo de mais de US$ 460 milhões?

- a) Um erro de programação no código novo, que foi para a produção sem testes e afetou os oito servidores ao mesmo tempo.
- b) Um ataque externo, que aproveitou uma falha de segurança do roteador de ordens durante a troca de versão nos servidores da corretora.
- c) Um defeito de hardware no oitavo servidor, que passou a repetir ordens antigas até alguém trocar a máquina.
- d) Implantação manual sem conferência, flag reaproveitada, alertas que ninguém leu e uma reversão sem plano, que piorou o erro.
- e) Uma mudança nas regras da bolsa, que entrou em vigor naquele dia sem que as corretoras fossem avisadas a tempo.

**2.** Um time constrói a imagem da aplicação na homologação, testa, e depois roda `docker build` de novo no servidor de produção, "a partir do mesmo commit". Segundo a separação entre build, release e run, qual o problema?

- a) A imagem da produção é outro artefato, que ninguém testou: a base ou as dependências podem ter mudado.
- b) Nenhum: o mesmo commit gera sempre a mesma imagem, então o que foi testado na homologação vale para a produção.
- c) Só o tempo: construir de novo atrasa a implantação, mas o resultado que chega à produção é o mesmo.
- d) O build da homologação é que sobra: o certo é construir só na produção, com as ferramentas que ela tem.
- e) Faltou incluir na imagem o arquivo `.env` da produção, para que a configuração viajasse junto com o código.

**3.** O sistema está na versão `2.3.1`. A próxima release remove o campo `telefone` da resposta de `GET /clientes`, que um aplicativo parceiro usa. Pelo Versionamento Semântico, qual o número da próxima versão?

- a) `2.3.2`, porque só um campo mudou e a rota continua respondendo.
- b) `2.4.0`, porque o formato da resposta mudou e isso é uma novidade.
- c) `3.0.0`, porque a mudança quebra o aplicativo que usa a rota.
- d) `2.3.1-rc.1`, porque toda versão nova começa como candidata.
- e) `2.3.1`, porque remover um campo não acrescenta funcionalidade.

**4.** Qual destes critérios de reversão serve para uma spec de release?

- a) "Voltar se a versão nova der algum problema sério na produção."
- b) "Voltar se muitos usuários reclamarem na primeira hora depois da implantação."
- c) "Não voltar: qualquer problema encontrado será corrigido com uma versão nova, sempre para a frente."
- d) "Voltar se o responsável pela release, acompanhando os painéis, achar que é necessário."
- e) "Voltar se as respostas 5xx passarem de 1% das requisições em 5 minutos."

**5.** Sobre deploy e release, qual afirmação está correta?

- a) Implantar é pôr o código para rodar num ambiente; liberar é deixar o usuário usar a funcionalidade, e pode vir depois.
- b) São sinônimos: no momento em que uma versão entra na produção, as funcionalidades dela já estão liberadas para todos os usuários.
- c) Release é o que acontece na homologação, para o time; deploy é o que acontece na produção, para os usuários, depois da aprovação.
- d) Deploy é um conceito de quem usa Kubernetes; nos outros sistemas, a palavra correta é release.
- e) Uma release sempre exige uma versão MAIOR nova; um deploy pode manter o número da versão anterior.

---

## Referências

- U.S. SECURITIES AND EXCHANGE COMMISSION. **In the Matter of Knight Capital Americas LLC**. Release No. 70694, 16 out. 2013. Disponível em: <https://www.sec.gov/litigation/admin/2013/34-70694.pdf>.
- WIGGINS, A. **The Twelve-Factor App**: V. Build, release, run; X. Paridade entre desenvolvimento e produção. Disponível em: <https://12factor.net/pt_br/>.
- PRESTON-WERNER, T. **Versionamento Semântico 2.0.0**. Disponível em: <https://semver.org/lang/pt-BR/>.
- LACAN, O. **Keep a Changelog 1.1.0**. Disponível em: <https://keepachangelog.com/pt-BR/1.1.0/>.
- HUMBLE, J.; FARLEY, D. **Entrega Contínua**. Porto Alegre: Bookman, 2014. Cap. 1 e 10.
- BEYER, B. et al. **Site Reliability Engineering**. Sebastopol: O'Reilly, 2016. Cap. 32 (*The Evolving SRE Engagement Model*: revisão de prontidão para a produção). Disponível em: <https://sre.google/sre-book/evolving-sre-engagement-model/>.
- GITHUB. **About releases**. Disponível em: <https://docs.github.com/repositories/releasing-projects-on-github/about-releases>.
