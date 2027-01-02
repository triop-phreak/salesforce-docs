---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 78beb2d1dff0f3277ed35f8e74bf91d0629ec9598daa3b7ef0e695eb96d0f82f
title: API de extração do Tableau
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/pro/desktop/extracting_TDE_API.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/pt-br/extracting_TDE_API.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7a22bd5e9f23f8bb929d3bac333389d7c31b97a55fa50a3b8cf1d7ac4cc9b02a
description: Use the Tableau Hyper API to create and modify .hyper extract files programmatically.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# API do Hyper do Tableau

Você pode usar a API do Hyper do Tableau para criar arquivos de extração `.hyper` (compatíveis com o Tableau 10.5 e posterior). Usando a API do Hyper, é possível criar aplicativos que podem inserir, ler, atualizar e excluir dados nesses arquivos.

- Para obter mais informações sobre a API de extração do Tableau, consulte a [Documentação da API do Hyper](https://help.tableau.com/current/api/hyper_api/en-us/).
- Para obter mais informações sobre o formato `.hyper`, consulte [Atualização de extrações para o formato .hyper](https://help.tableau.com/v0.0/pro/desktop/pt-br/extracting_upgrade.htm).

Se estiver usando o Tableau 10.5 e posterior, você ainda pode usar a [Atualizar da API 2.0 de extração para a API Hyper](https://help.tableau.com/current/api/hyper_api/pt-br/docs/hyper_api_upgrade.html) para criar arquivos `.hyper`. No entanto, a API do Hyper oferece mais opções para trabalhar com os arquivos de extração e proporciona melhor desempenho.

A API do Hyper é executada no Windows, Linux e macOS, além de ser compatível com vários idiomas de programação, incluindo C++, Java e Python, e .NET (C#).