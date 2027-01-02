---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b21d85fde4d7d3abb33e8e6e81f9445afc14b622cdc8e475d56f2c38114c3bbd
title: Conectar a Criação na Web do Tableau Cloud ao Salesforce Data Cloud
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/config_oauth_sfdc_cdp_online.md
canonical_url: https://help.tableau.com/current/online/pt-br/config_oauth_sfdc_cdp_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 934c88e6fbb2cd0551761541dc38b01cb7ec9de4d9eee57230c1d6a3e3933a97
description: Connect Tableau Cloud web authoring to Salesforce Data Cloud (Data 360) using the connector.
products:
  - Tableau Cloud
  - Data Cloud
---
[Pular para o conteúdo principal](#main-content)

# Conectar a Criação na Web do Tableau Cloud ao Salesforce Data Cloud

> [!WARNING]
> 
> A partir de 14 de outubro de 2025, o Data Cloud foi renomeado como Data 360. Durante essa transição, você pode ver referências a Data Cloud em nosso aplicativo e documentação. Embora o nome seja novo, a funcionalidade e o conteúdo permanecem inalterados.

O conector Salesforce Data Cloud foi lançado no Tableau Cloud em outubro de 2023. Esse conector conecta perfeitamente o Tableau ao Data Cloud e está disponível para Tableau Desktop, Tableau Cloud, Tableau Server e Tableau Prep. Comparado ao conector CDP mais antigo, o conector Salesforce Data Cloud é mais fácil de conectar, mostra rótulos de objetos em vez de nomes de API e é alimentado por consultas aceleradas.

**Observação:** anteriormente, o Data Cloud era chamado de Customer Data Platform (CDP). O conector Customer Data Platform foi descontinuado em outubro de 2023, ficou indisponível para novas conexões no Tableau Cloud em junho de 2024 e foi removido completamente do Tableau Cloud em outubro de 2024 e posteriormente. Os ativos existentes que usam o conector CDP devem ser recriados usando o conector Salesforce Data Cloud.

Conecte a Criação na Web o Tableau Cloud ao Customer Data Platform ao concluir as etapas a seguir.

1. De uma página Explorar, selecione Nova, em seguida, Pasta de trabalho. Ou selecione o menu Dados, em seguida Nova fonte de dados.
2. Na janela Conecte-se aos dados, selecione a guia Conectores.
3. Selecione Salesforce Data Cloud.
4. Faça login e permita o acesso quando solicitado.
5. Selecione o Espaço de dados. Os espaços de dados representam uma segregação lógica dos dados no Data Cloud. Os espaços de dados não existiam antes do lançamento do Salesforce em 23 de junho.
6. Use Objeto para filtrar pelo tipo de objeto Data Cloud ou selecione Todos os objetos.