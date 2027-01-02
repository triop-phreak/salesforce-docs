---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 99a17fb90225ce0347d5318a1133479985f2f23a2b433832714b5c635b338056
title: Publicar exibições no Salesforce
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/publish_to_salesforce.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/publish_to_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d76c81314d0c5168771dfb972387bd79773d9f82852056002fa64dbeaf1e2988
description: Publish Tableau views to a Salesforce CRM Analytics app or Lightning page.
products:
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Publicar exibições no Salesforce

Traga suas exibições do Tableau Cloud ou Tableau Server diretamente ao seu ecossistema do Salesforce publicando visualizações em um aplicativo CRM Analytics ou página do Salesforce Lightning.

Para obter mais informações, consulte [Publicar conteúdo do Tableau no CRM Analytics](https://help.salesforce.com/s/articleView?id=sf.bi_publish_tableau_online.htm&language=en_US&type=5) na Ajuda do Salesforce.

## Pré-requisitos

Veja uma lista completa de [pré-requisitos](https://help.salesforce.com/s/articleView?id=sf.bi_tableauviews_setup_prereq.htm&type=5) na Ajuda do Salesforce, incluindo licenças necessárias, configuração de conta e permissões.

## Publicar uma exibição no Salesforce

Selecione uma ou mais exibições, incluindo painéis, planilhas e histórias. Em seguida, escolha um destino em uma lista de aplicativos do CRM Analytics que você tem acesso para editar ou gerenciar.

1. Selecione a exibição que deseja publicar no Salesforce.

**Observação**: você pode selecionar no máximo 25 exibições por vez para publicar no Salesforce.

3. Para Ações, selecione Publicar no Salesforce.
4. Selecione as credenciais do Salesforce que você deseja usar para publicação.
5. Selecione o aplicativo de destino que deseja publicar. Você só pode ver os aplicativos que pode editar ou gerenciar com o usuário do Salesforce conectado.
  
![Caixa de diálogo Publicar no Salesforce mostrando a lista de aplicativos que você pode escolher.](/tableau/current/pt-br/server-linux/pt-br/Img/publish-to-salesforce-dialog.png)  
9. Clique em Publicar.

## Quem pode ver a exibição publicada no Salesforce?

Quando você publica uma exibição no Salesforce, qualquer pessoa com acesso ao aplicativo CRM Analytics ou à página do Lightning selecionado pode ver que o conteúdo existe. No entanto, somente aqueles conectados com permissões existentes do Tableau podem ver a exibição.