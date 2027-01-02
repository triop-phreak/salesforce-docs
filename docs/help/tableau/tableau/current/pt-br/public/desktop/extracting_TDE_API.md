---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5e4f033652f5448c75189f8c9e7d819df830120b12fcc1d2303521c3c522a4ad
title: API de extração do Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/extracting_TDE_API.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/extracting_TDE_API.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 495bff995cf94f75368137171fb98c337f9efdcdd2119904b0a234620070247e
description: Use the Tableau Hyper API to create and modify .hyper extract files programmatically.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# API do Hyper do Tableau

Você pode usar a API do Hyper do Tableau para criar arquivos de extração `.hyper` (compatíveis com o Tableau 10.5 e posterior). Usando a API do Hyper, é possível criar aplicativos que podem inserir, ler, atualizar e excluir dados nesses arquivos.

- Para obter mais informações sobre a API de extração do Tableau, consulte a [Documentação da API do Hyper](https://help.tableau.com/current/api/hyper_api/en-us/).
- Para obter mais informações sobre o formato `.hyper`, consulte [Atualização de extrações para o formato .hyper](https://help.tableau.com/current/public/desktop/pt-br/extracting_upgrade.htm).

Se estiver usando o Tableau 10.5 e posterior, você ainda pode usar a [Atualizar da API 2.0 de extração para a API Hyper](https://help.tableau.com/current/api/hyper_api/pt-br/docs/hyper_api_upgrade.html) para criar arquivos `.hyper`. No entanto, a API do Hyper oferece mais opções para trabalhar com os arquivos de extração e proporciona melhor desempenho.

A API do Hyper é executada no Windows, Linux e macOS, além de ser compatível com vários idiomas de programação, incluindo C++, Java e Python, e .NET (C#).