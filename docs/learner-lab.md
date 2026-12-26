# Guia do AWS Academy Learner Lab

A parte de nuvem da disciplina (Aulas 03, 04, 07, 10, 11, 13 e 15) acontece no **AWS Academy Learner Lab**: uma conta AWS real, com restrições e um **crédito fixo para o semestre**. Cada aluno tem a **própria** conta. Leia este guia antes da Aula 03 e volte a ele sempre que algo "estranho" acontecer.

## 1. Acessar o laboratório

1. Aceite o convite do **AWS Academy** que chegou no seu e-mail institucional e crie sua senha.
2. Entre em <https://awsacademy.instructure.com> e abra o curso **Learner Lab** da turma.
3. Vá em **Modules → Launch AWS Academy Learner Lab** e clique em **Start Lab**.
4. Aguarde o indicador ao lado de "AWS" ficar **verde** e clique nele para abrir o console. Confira a região **N. Virginia (`us-east-1`)**.

## 2. Regras que você precisa conhecer

| Regra | Consequência prática |
|---|---|
| A sessão dura **4 horas** | Ao expirar, as instâncias EC2 são **paradas** e as credenciais mudam. **Start Lab** de novo para renovar. |
| Recursos **persistem** entre sessões (S3, RDS, ECR, Lambda…) | O que ficar ligado continua consumindo crédito. RDS e Load Balancer cobram por hora mesmo fora da sessão. |
| **Crédito único** para o semestre ("Used $X of $Y") | Se acabar, a conta é **bloqueada e os recursos apagados**, inclusive o seu projeto final. |
| Regiões: `us-east-1` e `us-west-2` | Use sempre `us-east-1`. |
| IAM restrito: **não é possível criar usuários nem roles** | Use **`LabRole`** como *service role* (Beanstalk, Lambda) e **`LabInstanceProfile`** nas instâncias EC2. |
| EC2: tipos nano a large, no máximo 9 instâncias | Use `t3.small` como padrão; `t3.medium` só no go-live. |
| RDS: tipos até medium, disco gp2, sem Multi-AZ | `db.t3.micro` nos laboratórios. |
| Par de chaves pronto: **`vockey`** | Baixe em **AWS Details → Download PEM**. |

> Consulte o botão **Readme** dentro do Learner Lab: ele traz a lista oficial e atualizada de serviços e limites da sua turma. Se este guia e o Readme divergirem, vale o Readme.

## 3. Credenciais para AWS CLI, SDK e GitHub Actions

As credenciais do Learner Lab são **temporárias** (têm `aws_session_token`) e mudam a cada sessão.

1. No painel: **AWS Details → AWS CLI: Show**.
2. Cole o bloco em `~/.aws/credentials` (Windows: `%UserProfile%\.aws\credentials`), no perfil `[default]`:

   ```ini
   [default]
   aws_access_key_id=ASIA...
   aws_secret_access_key=...
   aws_session_token=IQoJb3JpZ2luX2VjE...
   ```

3. Em `~/.aws/config`:

   ```ini
   [default]
   region = us-east-1
   output = json
   ```

4. Teste: `aws sts get-caller-identity` deve mostrar um ARN com `assumed-role/voclabs/...`.

Os SDKs da AWS (de qualquer linguagem) e o Terraform leem as mesmas credenciais automaticamente. **Nunca** coloque chaves no código nem no `.env` versionado.

**GitHub Actions (Aulas 03 e 11):** os três valores viram *secrets* do repositório (`AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_SESSION_TOKEN`). Como mudam a cada sessão, **atualize os secrets sempre que iniciar o lab** antes de rodar o pipeline (o laboratório mostra como fazer isso com o `gh secret set` em um comando). Numa conta AWS comum o correto seria OIDC sem chaves; o Learner Lab não permite criar o provedor OIDC nem a role.

## 4. Rotina de economia (faça em TODO laboratório)

1. Antes de começar: confira o crédito usado no painel.
2. Use **tags** em tudo: `Projeto=NOME-DO-SISTEMA`, `Dono=SEU-RA`, `Aula=XX`. Elas são a base do controle de custo (Aula 13).
3. Ao terminar: rode o roteiro de limpeza da aula (`terraform destroy` ou os comandos `aws ... delete-*`).
4. Confira no console: **Elastic Beanstalk → Environments**, **EC2 → Instances** e **Load Balancers**, **RDS → Databases** e **Snapshots**, **ECR → Repositories** (imagens antigas), **S3 → Buckets**, **CloudFront → Distributions**, **Secrets Manager**.
5. Clique em **End Lab** ao sair.

| Recurso | Ordem de grandeza do custo (us-east-1) | Cuidado |
|---|---|---|
| EC2 `t3.small` | ~US$ 0,02/h | Parada não cobra CPU, mas o disco continua cobrando |
| Application Load Balancer (o Beanstalk cria um) | ~US$ 0,0225/h + uso | Cobra por hora **mesmo com o lab encerrado**: termine o ambiente |
| RDS `db.t3.micro` | ~US$ 0,017/h + armazenamento | *Snapshots* manuais ficam (e cobram) depois de apagar a instância |
| Secrets Manager | US$ 0,40 por segredo/mês | Agende a exclusão dos segredos de laboratório |
| ECR | ~US$ 0,10/GB-mês | Política de ciclo de vida: mantenha só as últimas tags |
| S3, CloudFront | centavos no volume do curso | Esvazie os buckets de laboratório; desative e apague a distribuição |
| IP público IPv4 | ~US$ 0,005/h por IP | Libere Elastic IPs que sobrarem |

Valores aproximados para planejamento; consulte a [AWS Pricing Calculator](https://calculator.aws/).

## 5. Serviços da disciplina × restrições do Learner Lab

A tabela segue a lista oficial de serviços do Learner Lab usada também na disciplina de Implantação de Servidores. **Confira o Readme da sua turma**: a lista muda.

| Serviço | Liberado? | Aulas | Como a disciplina usa |
|---|---|---|---|
| ECR | Sim | 03, 10, 11, 13 | Registro das imagens; tags imutáveis e ciclo de vida |
| Secrets Manager, Systems Manager (Parameter Store) | Sim | 04, 10, 13 | Segredos e configuração por ambiente; leitura com a `LabInstanceProfile` |
| RDS PostgreSQL | Sim, com limites | 04, 07, 10, 13 | `db.t3.micro`, gp2, Single-AZ; *snapshot* antes do deploy e restauração |
| Elastic Beanstalk (plataforma Docker), ELB | Sim | 10, 13 | Estratégias de implantação (*rolling*, *immutable*, *traffic splitting*, *blue-green*) e o go-live |
| EC2 | Sim | 13 (plano B) | Caddy com HTTPS do Let's Encrypt, se o CloudFront não estiver liberado |
| S3 | Sim | 07, 13 | Backups e a SPA |
| CloudWatch (logs, métricas, alarmes) | Sim | 10, 13, 14 | Logs do Beanstalk, alarmes da release |
| **CloudFront** | **Não consta na lista**: confira | 13 | HTTPS no endereço `*.cloudfront.net`. Plano B no laboratório |
| **ECS, Fargate, EKS** | **Não** | 08–10, 13 | Kubernetes **local com kind**; na nuvem, Elastic Beanstalk. ECS e EKS na comparação de plataformas |
| **App Runner, CodeDeploy** | **Não constam na lista** | 10, 13 | Só conceito (TA e slides) |
| **Route 53, ACM** | **Não** | 13 | Conceito; o HTTPS vem do CloudFront ou do Let's Encrypt |
| **AWS Budgets, Cost Explorer** | **Não** | 13 | Conceito; na prática, painel de crédito, **tags** e Pricing Calculator |
| **Criar roles IAM / provedor OIDC** | **Não** | 03, 11 | O GitHub Actions usa as credenciais da sessão como secrets |

## 6. Problemas comuns

| Sintoma | Causa provável | Solução |
|---|---|---|
| `ExpiredToken` / `InvalidClientTokenId` | Sessão nova, credencial antiga | Copie de novo o bloco de **AWS Details** (e atualize os secrets do GitHub) |
| `UnauthorizedOperation` ao criar role | Restrição do Learner Lab | Use `LabRole` / `LabInstanceProfile` |
| `iam:PassRole` negado | Tentou passar uma role diferente de `LabRole` | Use exatamente `arn:aws:iam::<conta>:role/LabRole` |
| Instância com IP diferente | A sessão expirou e a instância foi parada | Use o novo IP público (ou um Elastic IP) |
| Serviço não aparece / acesso negado | Serviço não liberado no Learner Lab | Confira o Readme do lab; avise o professor |
