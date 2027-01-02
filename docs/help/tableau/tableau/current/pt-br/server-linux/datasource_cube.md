---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e616da8a854a37e5a48e76b27fa96a5f36f423fe079b1de5e8ef0bef240d9f99
title: Fontes de dados de cubo
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/datasource_cube.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/datasource_cube.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 38321854cf88b26971be66b602e435d9906c9b307f780842e9fa870653d2c9e1
description: Understand the limitations of publishing cube (multidimensional) data sources to Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Fontes de dados de cubo

As fontes de dados de cubo (multidimensionais) têm certas características que as tornam únicas no Tableau.

As fontes de dados em cubo não oferecem suporte a conexões de passagem. Isso significa que quando uma fonte de dados em cubo é publicada, você não pode fazer uma conexão do Tableau Server usando uma fonte de dados. Também significa que você não pode criar uma pasta de trabalho usando a fonte de dados no Tableau Server.

Publicar uma fonte de dados em cubo no Tableau Server permite-lhe armazenar a fonte de dados no servidor. No entanto, para usar a fonte de dados, você deve baixar a fonte de dados no Tableau Desktop e usá-la localmente. Para baixar uma fonte de dados publicada, é necessário:

- A permissão Baixar/salvar como para a fonte de dados. Para obter mais informações, consulte [Permissões](https://help.tableau.com/current/server-linux/pt-br/permissions.htm#permissioncapabilities).
- Corrija os drivers instalados e as portas abertas no computador em que o Tableau Desktop está instalado.

Para mais informações sobre o uso de fontes de dados de cubo com o Tableau Desktop, consulte [Fontes de dados de cubo](https://help.tableau.com/current/pro/desktop/pt-br/cubes.htm).