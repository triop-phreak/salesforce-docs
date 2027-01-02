---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7fc43cd79c8bbd23d306c53b84803e9ab12137a8456f1e8f87d0007f2b0e45a0
title: Fontes de dados de cubo
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/datasource_cube.md
canonical_url: https://help.tableau.com/current/server/pt-br/datasource_cube.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5a242d4824f9a5007c3c4d5ac344280801ddb69445edd118862208bb9ff12e38
description: Understand the limitations of publishing cube (multidimensional) data sources to Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Fontes de dados de cubo

As fontes de dados de cubo (multidimensionais) têm certas características que as tornam únicas no Tableau.

As fontes de dados em cubo não oferecem suporte a conexões de passagem. Isso significa que quando uma fonte de dados em cubo é publicada, você não pode fazer uma conexão do Tableau Server usando uma fonte de dados. Também significa que você não pode criar uma pasta de trabalho usando a fonte de dados no Tableau Server.

Publicar uma fonte de dados em cubo no Tableau Server permite-lhe armazenar a fonte de dados no servidor. No entanto, para usar a fonte de dados, você deve baixar a fonte de dados no Tableau Desktop e usá-la localmente. Para baixar uma fonte de dados publicada, é necessário:

- A permissão Baixar/salvar como para a fonte de dados. Para obter mais informações, consulte [Permissões](https://help.tableau.com/current/server/pt-br/permissions.htm#permissioncapabilities).
- Corrija os drivers instalados e as portas abertas no computador em que o Tableau Desktop está instalado.

Para mais informações sobre o uso de fontes de dados de cubo com o Tableau Desktop, consulte [Fontes de dados de cubo](https://help.tableau.com/current/pro/desktop/pt-br/cubes.htm).