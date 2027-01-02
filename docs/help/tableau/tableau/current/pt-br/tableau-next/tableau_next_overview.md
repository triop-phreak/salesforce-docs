---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6d3184258f1a2aede014b6c712a9c52f9553652cb9f1ca4d2e5462fde6732462
title: Visão geral do Tableau Next
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/tableau-next/tableau_next_overview.md
canonical_url: https://help.tableau.com/current/tableau-next/pt-br/tableau_next_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9df518ae65572c328f2e5f370422af72aec9a1e2bbdd373cd8ce9bf95ae3325d
description: Overview of Tableau Next, workspaces, and analytic assets.
products:
  - Tableau Next
---
[Pular para o conteúdo principal](#main-content)

# Visão geral do Tableau Next

> [!WARNING]
> 
> A partir de 14 de outubro de 2025, o Data Cloud foi renomeado como Data 360. Durante essa transição, você pode ver referências a Data Cloud em nosso aplicativo e documentação. Embora o nome seja novo, a funcionalidade e o conteúdo permanecem inalterados.

O Tableau Next é uma plataforma de análise flexível, que prioriza a API, criada com uma camada de dados unificada e semântica confiável, integrando o Salesforce ao Agentforce. Curioso sobre como o Tableau Next se encaixa no Tableau? Consulte [Produtos e recursos do Tableau](https://help.tableau.com/current/tableau-next/pt-br/tableau_next_tableau_product_overview.htm).

**Dica:** para obter detalhes sobre o Tableau Next, consulte [Documentação do Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua.htm&type=5) na Central de Ajuda do Salesforce.

O Tableau Next foi estruturado em torno do conceito de [espaços de trabalho](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace.htm&type=5) como unidades organizacionais para [ativos](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_asset.htm&type=5). Os ativos são as "partes" usadas em análises, começando com dados, que são enriquecidos com semântica, depois analisados com visualizações e métricas e, finalmente, apresentados em painéis.

Tipos de ativos e onde são criados e encontrados:

- **[Dados](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm&type=5)** são sempre um objeto do Data 360: um DMO, DLO, CIO ou CSV armazenado como um DLO. Para obter mais informações, consulte [Conceitos e termos de dados essenciais](https://help.tableau.com/current/tableau-next/pt-br/tableau_next_sf_datacloud_terms.htm#data-terms-essentials).
- **[Modelos semânticos](https://help.salesforce.com/s/articleView?id=analytics.semantics.htm&type=5)** podem ser criados no Data 360 ou no Tableau Next. Eles são criados com o Criador de modelo semântico.
- **[Métricas](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)** são criadas com base em um modelo semântico, no Data 360 ou no Tableau Next.
- **[Visualizações](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm&type=5)** são criadas em Tableau Next. As visualizações são criadas com o Criador de visualização.
- **[Painéis](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm&type=5)** são criadas em Tableau Next. Os painéis são criados com o Criador de painel.

![](/tableau/current/pt-br/tableau-next/pt-br/Img/tab_next_data.png)

A análise não é útil até ser vista e colocada em prática. [Compartilhamento e inserção](https://help.salesforce.com/s/articleView?id=analytics.tua_embed.htm&type=5) de ativos do Tableau Next acontecem no fluxo de trabalho, inclusive no [Slack](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_slack_share.htm). E com o [Agentforce](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_questions.htm&type=5) incorporado, um agente para ajudar você a criar ou consumir análises está ao seu alcance.

## Espaços de trabalho para organizar, criar e compartilhar seus ativos analíticos

Os espaços de trabalho podem conter esses ativos diretamente ou referências a um ativo. Os ativos podem estar localizados no próprio espaço de trabalho, em outro espaço de trabalho ou no Data 360. Uma referência a um ativo é um link para um ativo localizado fora do espaço de trabalho. A lista de ativos em um espaço de trabalho é uma lista de possíveis partes que podem ser usadas juntas para uma análise.

![um espaço de trabalho mostra os vários tipos de ativos](/tableau/current/pt-br/tableau-next/pt-br/Img/tableau_next_workspace.png)

Como regra geral, crie um novo espaço de trabalho sempre que estiver trabalhando em um projeto discreto que precisa de sua própria coleção de ativos. Se os mesmos ativos forem necessários para análise relacionada, o mesmo espaço de trabalho poderá ser usado. Quando a pergunta de análise é diferente, mesmo que alguns dos mesmos ativos possam ser relevantes, pode ser útil criar um espaço de trabalho diferente.

Os ativos devem estar em um único espaço de trabalho. Eles podem ser usados em vários espaços de trabalho, adicionando uma referência a um ativo existente. O ativo não é copiado para o outro espaço de trabalho quando é adicionado como referência; ele é simplesmente indicado para facilitar o acesso.

## Tipos de ativos em espaços de trabalho

**Dados** podem estar no Data 360 ou podem ser externos e referenciados por um objeto do Data 360. Um espaço de trabalho do Tableau Next simplesmente contém as informações de conexão com os dados.

- O Tableau Next pode se conectar a DMOs (objetos de modelo de dados), DLOs (objetos de data lake) e CIOs (objetos de informação calculada) a partir do Data 360.
- Um arquivo CSV pode ser conectado a um espaço de trabalho do Tableau Next, e os dados podem ser carregados e armazenados no Data 360 como um DLO.

Para se aprofundar mais nos dados no contexto do Tableau e Tableau Next, consulte [Conceitos e termos de dados essenciais](https://help.tableau.com/current/tableau-next/pt-br/tableau_next_sf_datacloud_terms.htm#data-terms-essentials).

**Modelos semânticos** formam a camada semântica e consistem em um modelo de dados (quais DMOs usar e como eles se relacionam entre si) e definições de negócios nos dados (nomes de campo, agregações, cálculos e assim por diante). Como base, a semântica adiciona significado ao fornecer contexto aos dados brutos. Os modelos semânticos são criados usando o Criador de modelo semântico, que é encontrado no Tableau Next e Data 360. A tecnologia que impulsiona os modelos semânticos é a Semântica do Tableau, que também controla as consultas necessárias para análise.

Para examinar mais de perto os modelos semânticos no contexto do Tableau e Tableau Next, consulte [Noções básicas de semântica de dados](https://help.tableau.com/current/tableau-next/pt-br/tableau_next_sf_datacloud_terms.htm#semantics-essentials).

**Métricas** são baseadas em modelos semânticos no Tableau Next ou [Data 360](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm&type=5) e são uma maneira simplificada de rastrear alterações em uma medida ao longo do tempo. As métricas podem ser agrupadas e filtradas por diferentes dimensões. Ao contrário das visualizações, as métricas têm um formato consistente para fornecer informações rápidas sobre as principais tendências de dados.

**Visualizações** são as unidades de análise. Uma visualização é um gráfico único, criado com um Criador de visualização de arrastar e soltar. Por exemplo, podem ser gráficos de barras, gráficos de linhas ou gráficos de dispersão.

**Painéis** podem conter métricas do Tableau Next ou Data 360, visualizações do Tableau Next e widgets específicos do painel, como texto, filtros e botões. Os painéis também podem gerar ações que são impulsionadas por fluxos do Salesforce. Como é possível formatar um painel e adicionar mais contexto do que uma visualização, a maioria das análises consumidas pelos usuários corporativos deve ser de painéis, e não de visualizações.

## Trabalhar com o Tableau Next

### Seus dados e semântica onde você está

À medida que [o Tableau Next e o Tableau](https://help.tableau.com/current/online/pt-br/tableau_next_tableau_product_overview.htm) continuam a criar integrações mais fortes, adicionamos a capacidade de fazer análises onde você deseja, independentemente de onde seus dados estejam.

Por que você teria dados em um lugar e gostaria de fazer análises em outro? Você pode querer fazer a análise em um ambiente diferente de onde seus dados estão por vários motivos:

- Você quer trabalhar em um ambiente mais familiar.
- Você precisa usar a funcionalidade disponível apenas em uma plataforma específica.
- Você quer fazer a análise onde seus consumidores estão.

### Interoperabilidade

O Tableau Cloud, Tableau Server e Tableau Desktop têm um [conector da Semântica do Tableau](https://help.tableau.com/current/pro/desktop/pt-br/examples_tableau_semantics.htm) para acessar e usar modelos semânticos da Semântica do Tableau.

Tableau Next tem a capacidade de criar um [modelo semântico de uma fonte de dados publicada (PDS)](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_from_pds.htm&type=5) em um site do Tableau Cloud.

- **Observação**: para criar um modelo semântico de uma fonte de dados publicada, é necessário que haja um vínculo entre o usuário do Salesforce e um usuário do Tableau Cloud. Consulte [Configurar confiança entre o Salesforce e o Tableau](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_pds_trust.htm&type=5) na Ajuda do Salesforce para obter mais informações.

### Agentforce para análise

O Agentforce é parte integrante do Tableau Next. Com o [Agentforce Tableau](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa.htm&type=5), você pode transformar dados em informações mais rapidamente com o Data Pro, Concierge e Inspetor.

### Configuração do Tableau Next para o administrador de site

O Tableau Next está profundamente integrado ao Data 360. Colocar analistas e consumidores de análise no Tableau Next envolve várias etapas:

1. Configurar o Data 360 para Tableau Next
2. Configurar a Semântica do Tableau
3. Crie o admin do Tableau Next
4. Habilitar o Tableau Next
5. Atribuir a um usuário o conjunto de permissões do Tableau Next

Para obter mais informações, consulte [Administrador: configuração do Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin.htm&type=5) na Ajuda do Tableau Next ou o [Guia de configuração do Tableau Next](https://help.tableau.com/current/tableau-next/pt-br/tableau_next_setup_guide.htm) na Ajuda do Tableau.