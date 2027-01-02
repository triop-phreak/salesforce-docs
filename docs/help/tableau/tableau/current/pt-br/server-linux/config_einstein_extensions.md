---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5cbbb847e9cd16b331bf4cd5d81b9ad66e03f21f9ea5a37965f0b9ca7dcfa4f8
title: Configurar a Integração de Einstein Discovery
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/config_einstein_extensions.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/config_einstein_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2d94b9d1eec56fa808ee0c243b75d868795938407a22671b399c14fd62c5f8f2
description: Configure Einstein Discovery integration for dashboards, analytics, and Prep flows in Tableau Cloud.
---
[Pular para o conteúdo principal](#main-content)

# Configurar a Integração de Einstein Discovery

Iniciando na versão 2021.1.0, o Tableau Server é compatível com a integração com o Einstein Discovery, disponibilizando previsões do Einstein Discovery para criadores e visualizadores de pastas de trabalho e painéis. A partir da versão 2021.2.0, as previsões do Einstein Discovery também estão disponíveis ao criar fluxos na Web.

O Einstein Discovery no Tableau é alimentado por [salesforce.com](http://salesforce.com/). Consulte seu contrato com a [salesforce.com](http://salesforce.com/) para obter os termos aplicáveis.

Para integrar o Einstein Discovery ao Tableau Server, existem várias etapas de configuração necessárias, incluindo algumas no Tableau Server, e algumas na organização Salesforce executando o Tableau CRM. Esta visão geral descreve essas etapas para extensões do painel, extensões do Analytics e extensões do Tableau Prep e fornece links para tópicos específicos com etapas para concluir a configuração do servidor.

Para obter detalhes sobre como usar as previsões do Einstein Discovery no Tableau, incluindo requisitos de licenciamento e permissão, consulte [Integrar as previsões do Einstein Discovery no Tableau](https://help.tableau.com/current/pro/desktop/pt-br/einstein_discovery_predictions.htm) no Tableau Desktop e na Ajuda de Criação na Web. Para obter informações sobre como adicionar previsões em fluxos, consulte [Adicionar previsões do Einstein Discovery ao seu fluxo](https://help.tableau.com/current/prep/pt-br/prep_predictions.htm) .

## Extensão do painel do Einstein Discovery

A extensão do painel Einstein Discovery permite que os criadores da pasta de trabalho apareçam em tempo real no Tableau. A extensão do painel oferece previsões interativamente, sob demanda, usando dados de origem em uma pasta de trabalho do Tableau e um modelo baseado no Einstein Discovery implantado no Salesforce.

Para configurar o Tableau Server para a extensão do painel do Einstein Discovery ou a extensão do Analytics você precisa fazer o seguinte:

1. No Tableau Server:
    1. Habilite tokens OAuth salvos para conexões de dados e extensões no Tableau Server. [Permitir tokens de acesso salvos](https://help.tableau.com/current/server-linux/pt-br/allow_saved_tokens.htm)
    2. Habilite extensões do painel para o servidor. Consulte [Gerenciar extensões de painel e visualização no Tableau Server](https://help.tableau.com/current/server-linux/pt-br/dashboard_extensions_server.htm)
2. No Salesforce, na organização que executa o Einstein Discovery:
    1. [Configurar CORS no Salesforce.com para integração do Einstein Discovery no Tableau Server](https://help.tableau.com/current/server-linux/pt-br/config_cors_sfdc.htm).
    2. No Salesforce, na organização que executa o Tableau CRM, crie um aplicativo conectado. Consulte [Etapa 1: configurar a integração de aplicativo no Salesforce](https://help.tableau.com/current/server-linux/pt-br/config_oauth_sfdc.htm#createSF-connectedApp).
3. No Tableau Server, configure o servidor para credenciais SF OAuth salvas usando informações do aplicativo conectado. [Etapa 2: configurar Tableau Server para Salesforce.com OAuth](https://help.tableau.com/current/server-linux/pt-br/config_oauth_sfdc.htm#configServerSF-SavedOAuth)

## Extensão de análise do Einstein Discovery

A extensão de análise Einstein Discovery oferece a seus usuários a capacidade de inserir previsões diretamente nos campos calculados do Tableau. Um script de cálculo de tabela solicita previsões de um modelo implementado no Salesforce ao passar a ID de previsão associada e dados de entrada exigidos pelo modelo. Use o Gerenciador de modelo no Salesforce para gerar automaticamente um script de cálculo de tabela tableau e, em seguida, cole esse script em um campo calculado para uso em uma pasta de trabalho do Tableau.

Para configurar o Tableau Server para a extensão analítica do Einstein Discovery ou do Analytics você precisa fazer o seguinte:

1. No Tableau Server:
    1. Habilite tokens OAuth salvos para conexões de dados e extensões no Tableau Server. [Permitir tokens de acesso salvos](https://help.tableau.com/current/server-linux/pt-br/allow_saved_tokens.htm)
    2. Habilite extensões analíticas para o servidor e configure um tipo de conexão. Consulte:[Configurar conexões com extensões do Analytics](https://help.tableau.com/current/server-linux/pt-br/config_r_tabpy.htm)
2. No Salesforce, na organização que executa o Einstein Discovery, crie um aplicativo conectado. Consulte [Etapa 1: configurar a integração de aplicativo no Salesforce](https://help.tableau.com/current/server-linux/pt-br/config_oauth_sfdc.htm#createSF-connectedApp).
3. No Tableau Server, configure o servidor para credenciais SF OAuth salvas usando informações do aplicativo conectado. [Etapa 2: configurar Tableau Server para Salesforce.com OAuth](https://help.tableau.com/current/server-linux/pt-br/config_oauth_sfdc.htm#configServerSF-SavedOAuth)

## Extensões Einstein Discovery no Tableau Prep

_Compatível com Tableau Server e Tableau Cloud a partir da versão 2021.2.0_

A extensão Einstein Discovery no Tableau Prep permite que os usuários incorporem previsões do Einstein diretamente em seus fluxos ao criar fluxos na Web.

Para configurar o Tableau Server ou Tableau Cloud para a extensão Einstein Discovery no Tableau Prep, você precisa fazer o seguinte:

1. No Tableau Server:
    1. Habilite tokens OAuth salvos para conexões de dados e extensões no Tableau Server. Consulte [Permitir tokens de acesso salvos](https://help.tableau.com/current/server-linux/pt-br/allow_saved_tokens.htm)
    2. Habilite extensões do Tableau Prep para o servidor. Consulte [Habilitar as extensões do Tableau Prep](https://help.tableau.com/current/server-linux/pt-br/web_author_flows.htm#prep_extensions) .
2. No Salesforce, na organização que executa o Einstein Discovery, crie um aplicativo conectado. Consulte [Etapa 1: configurar a integração de aplicativo no Salesforce](https://help.tableau.com/current/server-linux/pt-br/config_oauth_sfdc.htm#createSF-connectedApp).
3. No Tableau Server, configure o servidor para credenciais SF OAuth salvas usando informações do aplicativo conectado. [Etapa 2: configurar Tableau Server para Salesforce.com OAuth](https://help.tableau.com/current/server-linux/pt-br/config_oauth_sfdc.htm#configServerSF-SavedOAuth)

## Outros artigos nesta seção