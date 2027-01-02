---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9686bfc9b9fda07d50583dff3192c3e2930fc4ba70c22562b3c2efb214ce9bff
title: Ativar o Tableau Catalog
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/dm_catalog_enable.md
canonical_url: https://help.tableau.com/current/online/pt-br/dm_catalog_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fc82d266d5de2af005b5d5bcfbd51b7ffb1bc83769ac7f1fa038c8471d65af7d
description: Enable Tableau Catalog to discover and index content and metadata on your site.
products:
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Ativar o Tableau Catalog

O [Tableau Catalog](https://help.tableau.com/current/online/pt-br/dm_catalog_overview.htm) descobre e indexa todo o conteúdo no seu site do Tableau Cloud ou no Tableau Server, incluindo pastas de trabalho, fontes de dados, planilhas, métricas e fluxos.(O recurso Métricas herdado foi descontinuado em fevereiro de 2024 para o Tableau Cloud e na versão 2024.2 do Tableau Server. Para obter mais informações, consulte [Criar e solucionar problemas de métricas (descontinuado)](https://help.tableau.com/current/online/pt-br/metrics_create.htm).) A indexação é usada para coletar informações sobre o conteúdo, ou metadados, o esquema e a linhagem do conteúdo.Em seguida, com os metadados, o Catalog identifica todos os bancos de dados, arquivos e tabelas usadas pelo conteúdo no site do Tableau Cloud ou no Tableau Server.

O Catalog está disponível com a licença do Data Management.Para obter mais informações, consulte [Sobre Data Management](https://help.tableau.com/current/online/pt-br/dm_overview.htm).

Além do Catalog, os metadados sobre seu conteúdo também podem ser acessados na [API de metadados do Tableau](https://help.tableau.com/current/api/metadata_api/pt-br/index.html) e na REST API do Tableau usando [Métodos de metadados](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_metadata.htm).

## O Catalog no Tableau Cloud

O Catalog é habilitado automaticamente se o seu site do Tableau Cloud tiver Data Management.

Se tiver Tableau Cloud Standard e fizer upgrade para uma edição que inclui Data Management, um administrador de site deve ativar o Catalog uma vez:

1. Entre no Tableau Cloud usando suas credenciais de administrador.
2. No painel de navegação esquerdo, clique em Configurações.
3. Na guia Geral, em Tableau Catalog, marque a caixa de seleção Ativar Tableau Catalog.

Quando o seu site do Tableau Cloud tem Data Management, o conteúdo que existe no seu site do Tableau Cloud é indexado.O tempo necessário para indexar o conteúdo depende da quantidade de conteúdo que você tem.Depois que o conteúdo é indexado no início, o Catalog monitora o conteúdo publicado recentemente e outras alterações nos ativos e continua a indexar em segundo plano.

Se o seu site sofrer downgrade para o Standard, o Catalog será desativado.

## Solucionar problemas do Catalog

Você ou os usuários podem encontrar um dos seguintes problemas ao usar o Catalog.

#### Mensagens de tempo limite e limite de nós excedidos

Para garantir que as tarefas do Catalog que precisam retornar um grande número de resultados, não esgotem todos os recursos do sistema do , o Catalog implementa tempo limite e limite de nós.

- **Tempo limite**
    
    Quando as tarefas do Catalog atingem o tempo limite, você e seus usuários veem a seguinte mensagem:
    
    “_Mostrando resultados parciais, o limite de tempo da solicitação foi excedido.Tente novamente mais tarde._” ou TIME\_LIMIT\_EXCEEDED
- **Limite de nós**
    
    Quando as tarefas do Catalog atingem o limite do nó, você e seus usuários veem a seguinte mensagem:
    
    NODE\_LIMIT\_EXCEEDED