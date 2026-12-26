# Ambiente

Tudo o que você precisa no seu computador para a disciplina. Faça **antes da Aula 01**: a instalação do Docker pode levar 30 minutos. Você já usou a maioria destas ferramentas em DevOps e em Implantação de Servidores; confira as versões.

| Ferramenta | Versão | Verificação | Usada em |
|---|---|---|---|
| **Git** | 2.40+ | `git --version` | todas |
| **GitHub CLI** (`gh`) | 2.x | `gh --version` e `gh auth status` | 01, 03, 11, 12 |
| **Docker** + Compose v2 (com BuildKit) | 27+ | `docker --version` e `docker compose version` | todas |
| Editor | Kiro ou VS Code | — | todas |
| curl e jq | qualquer | `curl --version` e `jq --version` | todas |
| **AWS CLI** v2 | 2.x | `aws --version` | 03, 04, 07, 10, 11, 13 |
| **Terraform** | 1.11+ | `terraform version` | 04, 07, 10, 13 |
| **kind** e **kubectl** | recentes | `kind version` e `kubectl version --client` | 08, 09, 12, 14 |
| Plugin **kubectl argo rollouts** | v1.11 | `kubectl argo rollouts version` | 09, 14 |
| Linguagem do sistema do grupo | a do sistema | — | para rodar os testes localmente |

As ferramentas de verificação e de carga **rodam em contêiner** e não precisam ser instaladas: Trivy, Syft, cosign, dbmate, k6, Argo CD CLI. Os laboratórios mostram o comando `docker run` de cada uma.

## 1. Docker

Siga o mesmo procedimento da disciplina de DevOps (Docker Desktop no Windows/macOS, Docker Engine no Linux com o repositório oficial). Verifique:

```bash
docker --version
docker compose version
docker buildx version
docker run --rm hello-world
```

Linux: para usar sem `sudo`, `sudo usermod -aG docker $USER` e entre de novo na sessão.

| Recurso do Docker | Quanto | Por quê |
|---|---|---|
| Memória | 6 GB ou mais | O cluster kind com Argo CD, Argo Rollouts e Prometheus (Aulas 09 e 12) |
| Disco livre | 20 GB | Imagens de produção, versões do sistema, cluster kind |
| Núcleos | 4 ou mais | O k6 gera carga durante as implantações |

No Docker Desktop: *Settings → Resources*.

## 2. Git e GitHub CLI

```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu-email@exemplo.com"
git config --global init.defaultBranch main
gh auth login          # escolha HTTPS e o navegador
```

O repositório do grupo e a sua branch: [repositorio-do-grupo.md](repositorio-do-grupo.md).

## 3. AWS CLI e Terraform

- AWS CLI v2: <https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html>
- Terraform: <https://developer.hashicorp.com/terraform/install>

As credenciais vêm do Learner Lab e mudam a cada sessão: [learner-lab.md](learner-lab.md).

## 4. kind e kubectl (a partir da Aula 08)

- kind: <https://kind.sigs.k8s.io/docs/user/quick-start/#installation>
- kubectl: <https://kubernetes.io/docs/tasks/tools/>

```bash
kind create cluster --name teste && kubectl get nodes && kind delete cluster --name teste
```

**Plugin do Argo Rollouts (a partir da Aula 09).** Um binário só, que o `kubectl` encontra pelo nome (`kubectl-argo-rollouts` no `PATH`). No Linux e no WSL (no Mac, troque `linux-amd64` por `darwin-arm64` ou `darwin-amd64`):

```bash
curl -fLO https://github.com/argoproj/argo-rollouts/releases/download/v1.11.0/kubectl-argo-rollouts-linux-amd64
chmod +x kubectl-argo-rollouts-linux-amd64
sudo mv kubectl-argo-rollouts-linux-amd64 /usr/local/bin/kubectl-argo-rollouts
kubectl argo rollouts version          # kubectl-argo-rollouts: v1.11.0+4087e5c
```

## 5. Imagens para baixar antes das aulas

A rede da sala não aguenta 40 downloads ao mesmo tempo. Cada `README.md` de aula lista as imagens daquela aula em **Pré-requisitos**; rode o `docker pull` em casa.

## 6. Windows

Use o **WSL 2** (Ubuntu) para os laboratórios: os scripts são `sh` e os comandos assumem um terminal Linux. O Docker Desktop integra com o WSL em *Settings → Resources → WSL integration*.

## Problemas comuns

| Sintoma | Solução |
|---|---|
| `permission denied while trying to connect to the Docker daemon` | Linux: falta o grupo `docker` (seção 1). Windows: o Docker Desktop não está aberto |
| `port is already allocated` | Outro contêiner ou processo usa a porta: `docker ps` e pare o que sobrou da aula anterior |
| O cluster kind não sobe ou os pods ficam `Pending` | Memória do Docker abaixo de 6 GB; feche o que não estiver usando |
| `no space left on device` | `docker system df` mostra o uso; remova imagens antigas com `docker image prune` (confira antes o que vai sair) |
| `ExpiredToken` na AWS | Sessão nova do Learner Lab: copie de novo as credenciais ([learner-lab.md](learner-lab.md)) |
