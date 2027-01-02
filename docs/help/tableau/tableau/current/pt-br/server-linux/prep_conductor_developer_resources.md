---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f0f999e72409861fa777ac6aa05953dddce932fcbaf42efe21abf2c1a5809cd9
title: Recursos do Desenvolvedor - APIs REST
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/prep_conductor_developer_resources.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/prep_conductor_developer_resources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c6ac463c5fb9ccbed893d9a311c73b3b617878c97fbf0dbf454b7c9ef9d10283
description: Use Tableau Server REST APIs to automate flow management and integration.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Pular para o conteúdo principal](#main-content)

# Recursos do Desenvolvedor - APIs REST

Use as APIs REST do Tableau Server para automatizar e integrar perfeitamente o Tableau ao seus fluxos de trabalho existentes. A API REST do Tableau Server oferece acesso programático para trabalhar com seu conteúdo, usuários, sites e agora fluxos. Gerencie o provisionamento, as permissões e a publicação no Tableau Server ou no Tableau Cloud por meio do HTTP. A API REST oferece acesso à funcionalidade por trás das fontes de dados, projetos, pastas de trabalho, usuários de sites, sites e fluxos. É possível usar esse acesso para criar aplicativos personalizados ou para criar scripts de interações com os recursos do servidor.

A API REST do Tableau dá suporte à seguinte funcionalidade de fluxo:

Novos endpoints de fluxo foram adicionados para oferecer suporte a fluxos de publicação, fluxos de agendamento, fluxos em execução sob demanda, gerenciamento de permissões, download de fluxos, entre outros. Para obter uma lista completa de todos os endpoints da API REST para fluxos, consulte [Métodos de fluxo](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_flow.htm).

Além disso, os [endpoints existentes](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm) foram atualizados para oferecer suporte à funcionalidade de fluxo, como Criação de novas agendas para fluxos, Criação de novos sites, atualização de sites existentes e gerenciamento de permissões padrão.

**Observação**: a licença de Data Management é necessária ao usar a API REST para executar fluxos.