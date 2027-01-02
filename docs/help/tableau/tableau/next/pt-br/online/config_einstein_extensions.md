---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d8113f9723fff4907e1541578ec04e042821a6f48a2d09f107a7f192c985a601
title: Configurar a Integração de Einstein Discovery
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/online/config_einstein_extensions.md
canonical_url: https://help.tableau.com/v0.0/online/pt-br/config_einstein_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c3d6d40160989ffcffa587f13aa03367b924ade8d7f6a893255c1038eeb14a11
description: Configure Einstein Discovery integration for dashboards, analytics, and Prep flows in Tableau Cloud.
---
[Pular para o conteúdo principal](#main-content)

# Configurar a Integração de Einstein Discovery

Iniciando em março de 2021, o Tableau Cloud é compatível com a integração com o Einstein Discovery, disponibilizando previsões do Einstein Discovery para criadores e visualizadores de pastas de trabalho e painéis. A partir da versão 2021.2.0, as previsões do Einstein Discovery também estão disponíveis ao criar fluxos na Web.

O Einstein Discovery no Tableau é alimentado por [salesforce.com](http://salesforce.com/). Consulte seu contrato com a [salesforce.com](http://salesforce.com/) para obter os termos aplicáveis.

Para obter detalhes sobre como usar as previsões do Einstein Discovery no Tableau, incluindo requisitos de licenciamento e permissão, consulte [Integrar as previsões do Einstein Discovery no Tableau](https://help.tableau.com/current/pro/desktop/pt-br/einstein_discovery_predictions.htm) no Tableau Desktop e na Ajuda de Criação na Web. Para obter informações sobre como adicionar previsões em fluxos, consulte [Adicionar previsões do Einstein Discovery ao seu fluxo](https://help.tableau.com/current/prep/pt-br/prep_predictions.htm) .

## Extensão do painel do Einstein Discovery

A extensão do painel Einstein Discovery permite que os criadores da pasta de trabalho apareçam em tempo real no Tableau. A extensão do painel oferece previsões interativamente, sob demanda, usando dados de origem em uma pasta de trabalho do Tableau e um modelo baseado no Einstein Discovery implantado no Salesforce.

Por padrão, a configuração do site do Tableau Cloud permite tokens de acesso OAuth salvos, portanto, a única etapa necessária é configurar o Compartilhamento de recursos entre origens (CORS) na organização Salesforce que hospeda o Einstein Discovery. Isso requer permissões na organização Salesforce. Para obter detalhes sobre as licenças e permissões necessárias, consulte [Requisitos para acesso - Einstein Discovery](https://help.tableau.com/current/pro/desktop/pt-br/einstein_discovery_predictions.htm#Requirem) . Para obter detalhes sobre a configuração do CORS no Salesforce, consulte [Configurar CORS no Salesforce.com para integração do Einstein Discovery no Tableau Cloud](https://help.tableau.com/v0.0/online/pt-br/config_cors_sfdc.htm).

## Extensão de análise do Einstein Discovery

A extensão de análise Einstein Discovery oferece a seus usuários a capacidade de inserir previsões diretamente nos campos calculados do Tableau. Um script de cálculo de tabela solicita previsões de um modelo implementado no Salesforce ao passar a ID de previsão associada e dados de entrada exigidos pelo modelo. Use o Gerenciador de modelo no Salesforce para gerar automaticamente um script de cálculo de tabela tableau e, em seguida, cole esse script em um campo calculado para uso em uma pasta de trabalho do Tableau.

Por padrão, a configuração do site do Tableau Cloud permite tokens de acesso OAuth salvos, portanto, a única etapa necessária é configurar o Compartilhamento de recursos entre origens (CORS) na organização Salesforce que hospeda o Einstein Discovery. Isso requer permissões de administrador na organização Salesforce. Para obter detalhes, consulte [Configurar CORS no Salesforce.com para integração do Einstein Discovery no Tableau Cloud](https://help.tableau.com/v0.0/online/pt-br/config_cors_sfdc.htm).

## Extensões Einstein Discovery no Tableau Prep

_Compatível com Tableau Server e Tableau Cloud a partir da versão 2021.2.0_

A extensão Einstein Discovery no Tableau Prep permite que os usuários incorporem previsões do Einstein diretamente em seus fluxos ao criar fluxos na Web.

Por padrão, a configuração do site do Tableau Cloud permite tokens de acesso OAuth salvos, portanto, a única etapa necessária é habilitar as extensões de preparação do Tableau para o servidor. Isso requer permissões de administrador na organização Salesforce. Para obter detalhes, consulte [Habilitar extensões do Tableau Prep](https://help.tableau.com/current/server/pt-br/web_author_flows.htm).

## Outros artigos nesta seção