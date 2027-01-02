---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aa97e2db2987cd4a51291c645a435ae13b17c4db40f9b5c4dc034de3dfe09e93
title: Exibir atributos de fonte de dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/datasource_view_attributes.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/datasource_view_attributes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f836c98374630dd2872231884ecb618c309abbedffce993b602cd4178ea8806e
description: Filter and view data source attributes and connections in the Tableau Server web environment.
---
[Pular para o conteúdo principal](#main-content)

# Exibir atributos de fonte de dados

Na área Conteúdo do ambiente de criação na Web do Tableau Server, é possível filtrar a exibição para mostrar apenas fontes de dados ou conexões e seus atributos.

## Exibir fontes de dados por nome

Para filtrar por nome de fonte de dados, em Explorar, selecione Fontes de dados.

![](/tableau/current/pt-br/server-linux/pt-br/Img/ds_connect1.png)

Os atributos na lista de nomes da fonte de dados incluem o seguinte:

- **Tipo**—o ícone próximo ao nome da fonte de dados indica se a fonte de dados está publicada como uma conexão em tempo real (![](/tableau/current/pt-br/server-linux/pt-br/Img/datasource_icon_published.png)) uma conexão de extração (![](/tableau/current/pt-br/server-linux/pt-br/Img/datasource_icon_extract.png)) ou inserida em uma pasta de trabalho (![](/tableau/current/pt-br/server-linux/pt-br/Img/datasource_icon_embedded.png)).
    
    - Selecione o nome de uma fonte de dados publicada para abrir a página de fonte de dados, com guias para visualização das conexões e pastas de trabalho conectadas.
    - Selecionar o nome de uma fonte de dados inserida abre uma pasta de trabalho associada à fonte de dados, com guias para a visualização de outros dados aos quais ela se conecta.
- Conecta-se a—Indica o nome do servidor do banco de dados ou do arquivo de dados. Isso poderia ser um banco de dados fora do Tableau Server, uma extração ou uma fonte de dados publicada.
- Ativa ou última extração—Esta coluna indica a você se a conexão com os dados está ativa ou se é uma conexão com uma extração, quando a extração foi atualizada pela última vez.

## Exibir uma lista de conexões

Para filtrar por tipo de conexão, na lista Exibir, selecione Conexões.

![Menu suspenso Mostrar como com opções para mostrar como fontes de dados ou conexões.](/tableau/current/pt-br/server-linux/pt-br/Img/ds_connect2.png)

Os atributos de conexão incluem:

- Conecta-se a—Indica o nome do servidor do banco de dados ou do arquivo de dados. Isso poderia ser um banco de dados fora do Tableau Server, uma extração ou uma fonte de dados publicada.
- Tipo de conexão—Mostra o tipo de dados. **Tableau Server** indica que a conexão é a uma fonte de dados publicada no site. Mecanismo de Dados do Tableau significa que a fonte de dados tem uma extração armazenada no servidor de dados do Tableau.