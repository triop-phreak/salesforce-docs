---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f00c2fa39775421123665f2eeb8cf93e7020870a8c8917020a0c70627ea2b8d6
title: Fontes de dados de cubo
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/datasource_cube.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/datasource_cube.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9bb5f99c924d644fb741c6524b81c50ed2e0d330b29a89794607045b1ef1f357
description: Understand the limitations of publishing cube (multidimensional) data sources to Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Fontes de dados de cubo

As fontes de dados de cubo (multidimensionais) têm certas características que as tornam únicas no Tableau.

As fontes de dados em cubo não oferecem suporte a conexões de passagem. Isso significa que quando uma fonte de dados em cubo é publicada, você não pode fazer uma conexão do Tableau Server usando uma fonte de dados. Também significa que você não pode criar uma pasta de trabalho usando a fonte de dados no Tableau Server.

Publicar uma fonte de dados em cubo no Tableau Server permite-lhe armazenar a fonte de dados no servidor. No entanto, para usar a fonte de dados, você deve baixar a fonte de dados no Tableau Desktop e usá-la localmente. Para baixar uma fonte de dados publicada, é necessário:

- A permissão Baixar/salvar como para a fonte de dados. Para obter mais informações, consulte [Permissões](https://help.tableau.com/v0.0/server/pt-br/permissions.htm#permissioncapabilities).
- Corrija os drivers instalados e as portas abertas no computador em que o Tableau Desktop está instalado.

Para mais informações sobre o uso de fontes de dados de cubo com o Tableau Desktop, consulte [Fontes de dados de cubo](https://help.tableau.com/current/pro/desktop/pt-br/cubes.htm).