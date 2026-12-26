# Ícones de serviços AWS

Ícones oficiais do **AWS Architecture Icons** (pacote de 31/07/2026, versão 64 px), obtidos em <https://aws.amazon.com/architecture/icons/>.
A AWS permite o uso desses ícones em diagramas de arquitetura e materiais didáticos. Eles estão sem alterações; não modifique as cores nem as formas.

Os ícones são inseridos automaticamente nos slides (`aula-XX/aula-XX.md`): no canto superior direito, os serviços citados no slide; na capa, os principais serviços da aula.

Para reaplicar após editar um deck: `python3 scripts/animar-slides.py aula-XX/aula-XX.md` (idempotente) e gere o HTML de novo com o Marp.

## Ícones de recurso e gerais

Além dos ícones de serviço (fundo colorido, 64 px), há ícones de **recurso** e **gerais** do mesmo pacote (48 px, sem fundo): `internet-gateway`, `nat-gateway`, `nacl`, `iam-role`, `iam-permissions`, `s3-bucket`, `s3-standard`, `s3-standard-ia`, `s3-glacier-flexible`, `user`, `users`, `client` e `internet-dark` (versão para fundo escuro).

## Ícones nos diagramas

Os diagramas das aulas recebem os ícones por script, que acha cada caixa pelo título:

```bash
python3 scripts/icones-diagramas.py      # diagramas das aulas 03, 04, 05, 07, 12, 13 e 14
python3 scripts/camadas-svg.py           # refaz as camadas dos slides que revelam a arquitetura aos poucos
```

Os originais sem ícones ficam em `docs/img/fontes/`. Para mudar um diagrama, edite o original lá e rode os dois scripts.
