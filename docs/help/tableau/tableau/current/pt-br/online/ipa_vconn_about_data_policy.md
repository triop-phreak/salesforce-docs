---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 08e5716a6411d75308db4733b611c0dd4308d8e2636c926081f55da85941c524
title: Sobre políticas de dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/ipa_vconn_about_data_policy.md
canonical_url: https://help.tableau.com/current/online/pt-br/ipa_vconn_about_data_policy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5ec766bebec70b8b9e7c8b1cc180698c6ef47b622ebb6cf53afed9a0158be84b
description: Quick help on data policies that apply row-level security in a virtual connection.
products:
  - Tableau Data Management
---
[Pular para o conteúdo principal](#main-content)

# Sobre políticas de dados

Use uma política de dados quando você quiser aplicar segurança em nível de linha a uma ou mais tabelas na conexão. As políticas de dados se aplicam a conexões em tempo real e de extração.

Uma política de dados tem três componentes:

![Um exemplo dos três componentes de uma política de dados](/tableau/current/pt-br/online/pt-br/Img/ipa_vconns_policy_components.png)

1. As tabelas às quais se aplica, chamadas de tabelas de políticas. Essas são as tabelas filtradas.
2. As colunas mapeadas que definem os relacionamentos entre tabelas (por exemplo, entre tabelas de direitos e de fatos) e entre colunas de tabela e de política. Uma coluna de política é a usada para filtrar dados.
3. A condição da política, que é uma expressão avaliada para cada linha no momento da consulta. Quando TRUE, a linha é mostrada na consulta.

Para começar, clique em ![botão Criar Nova Política](/tableau/current/pt-br/online/pt-br/Img/ipa_Create_New_Policy_btn.png).

[Leia o tópico completo](https://help.tableau.com/current/online/pt-br/dm_vconn_create_rlspolicy.htm)

## Tarefas relacionadas

[Sobre o Editor de conexão virtual](https://help.tableau.com/current/online/pt-br/ipa_vconn_about_editor.htm)

[Adicionar tabelas à conexão](https://help.tableau.com/current/online/pt-br/ipa_vconn_add_tables.htm)

[Criar e testar políticas de dados](https://help.tableau.com/current/online/pt-br/ipa_vconn_create_data_policy.htm)

Não encontrou o que você precisa?

Fique online para ver [toda a ajuda do Tableau](https://www.tableau.com/pt-br/support/help)