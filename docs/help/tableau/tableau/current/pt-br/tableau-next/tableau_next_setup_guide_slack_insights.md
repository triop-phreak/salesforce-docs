---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5439bd212c3baf24c37e3d80bb5a8b5082731a6c460236729a615b6d25b25054
title: "Etapa 5: configurar e gerenciar resumos de informações de métricas e Slack"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/tableau-next/tableau_next_setup_guide_slack_insights.md
canonical_url: https://help.tableau.com/current/tableau-next/pt-br/tableau_next_setup_guide_slack_insights.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8cded7aa6213b24187d8c9a98d26d8299d7eef52cf40a5cdcb5a1b00acd90f5f
description: "Step 5 of Tableau Next setup: set up Slack and metric insight summaries."
products:
  - Tableau Next
---
[Pular para o conteúdo principal](#main-content)

# Etapa 5: configurar e gerenciar resumos de informações de métricas e Slack

> [!WARNING]
> 
> A partir de 14 de outubro de 2025, o Data Cloud foi renomeado como Data 360. Durante essa transição, você pode ver referências a Data Cloud em nosso aplicativo e documentação. Embora o nome seja novo, a funcionalidade e o conteúdo permanecem inalterados.

**Quem faz essa etapa?** Tableau Next Admin, Salesforce Admin, Slack Admin ou Slack Org Owner

**Sobre esta etapa:** embora opcional, a conexão de resumos de informações de métricas e Slack permite que os usuários compartilhem links com visualizações de métricas do Tableau Next no Slack.

## Habilitar integrações do Slack para Tableau Next

**Por quê:** para compartilhar painéis e métricas por meio do Slack.

**Observação:** conectar o Slack ao Salesforce requer que o proprietário ou o administrador da organização do Slack coordene com o administrador do Salesforce.

Como fazer

1. [Conectar o Slack ao Salesforce](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack#connect-slack-to-salesforce).
    
    1. No Slack: solicitar uma conexão do Salesforce no Slack
    2. No Salesforce: aprovar a solicitação no Salesforce
    3. No Slack: ativar a conexão no Slack
2. No Tableau Next, clique em Administração e, em seguida, clique em Configurações.
3. Na página Geral, confirme se Colaborar com Slack e Tableau Next está habilitado.

Saiba mais: [Habilitar a integração do Slack para o Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm)

## Habilitar resumos de informações de métricas

**Por quê:** os resumos de informações de métricas oferecem aos usuários as informações sobre as métricas do Tableau Next que eles seguem.

Como fazer

1. Habilitar resumos de informações de métricas
    
    1. No Tableau Next, clique em Administração e, em seguida, clique em Configurações.
    2. Na página Geral, habilite Resumos de informações de métricas.
2. Atribuir o Seguir permissão do usuário de métricas do Tableau Next.
    
    1. Em Configuração, na caixa Busca rápida, digite Usuários e, em seguida, selecione Usuários.
    2. Selecione um usuário.
    3. Clique em Editar.
    4. Habilite a permissão do usuário Seguir métricas do Tableau Next .
    5. Clique em Salvar.

Saiba mais: [Habilitar resumos de informações de métricas](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_metric_insight.htm)

## Concluído!

Parabéns! Você conectou o Tableau Next e o Slack para permitir que os usuários vejam e compartilhem métricas e resumos de métricas no fluxo de trabalho.

_Continue com a_ [Etapa 6: conectar, transformar e harmonizar dados no Data Cloud](https://help.tableau.com/current/tableau-next/pt-br/tableau_next_setup_guide_data_cloud.htm)

## Recursos

- [Habilitar resumos de informações de métricas](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_metric_insight.htm)
- [Habilitar integrações do Slack para Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm)
- [Conectar o Slack ao Salesforce](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack#connect-slack-to-salesforce)