---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9bd2de87db0ae75573699dd1f19e9ca7bc3fb5908736a4c1997824ee95848353
title: Usar marcas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/tags.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/tags.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 956f2f28c6d92a7a97d50222e76de61fb2bb61f719d834a6dcc87fedfc885651
description: Use tags to categorize and find content on Tableau Server and Tableau Cloud.
products:
  - Tableau Server
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Usar marcas

As marcas são palavras-chave que você adiciona aos itens do Tableau Server e do Tableau Cloud para categorizá-los. Elas ajudam os usuários a encontrar e filtrar o conteúdo do Tableau (pastas de trabalho, exibições, métricas, fontes de dados e fluxos) e, com o Tableau Catalog, ativos externos (bancos de dados, arquivos e tabelas). (O recurso Métricas herdado foi descontinuado em fevereiro de 2024 para o Tableau Cloud e na versão 2024.2 do Tableau Server. Para obter mais informações, consulte [Criar e solucionar problemas de métricas (descontinuado)](https://help.tableau.com/current/online/pt-br/metrics_create.htm).)

Se tiver uma função de site Explorer (Explorador) ou Creator (Criador), é possível adicionar e excluir as marcas adicionadas. Os autores também podem marcar conteúdo quando publicam do Tableau Desktop ou do Tableau Prep em um site do Tableau.

**Observação:** não é possível marcar projetos, funções de dados ou ampliações de Pergunte aos dados.

Tableau Catalog, parte do Data Management para Tableau Server e Tableau Cloud, é necessário para poder marcar ativos externos (bancos de dados, arquivos, tabelas e colunas). (Para obter mais informações sobre Tableau Catalog, consulte "Sobre o Tableau Catalog”, na Ajuda do [Tableau Server](https://help.tableau.com/current/server/pt-br/dm_catalog_overview.htm) ou do [Tableau Cloud](https://help.tableau.com/current/online/pt-br/dm_catalog_overview.htm).)

## Consultar as marcas de um item

As marcas aparecem nos detalhes das pastas de trabalho, métricas e fontes de dados. Clique em uma marca para ver uma lista de todos os itens desse tipo com essa marca.

![Marcas para uma pasta de trabalho](/tableau/current/pt-br/pro/desktop/pt-br/Img/tags_workbook.png)

Nos fluxos, as marcas aparecem na parte inferior da página Visão geral.

![Marcas para um fluxo](/tableau/current/pt-br/pro/desktop/pt-br/Img/tags_flow.png)

Quando o Tableau Catalog estiver ativado, as marcas para ativos externos aparecem na seção Sobre. As tabelas também incluem uma coluna Marcas que lista as marcas para cada coluna na tabela.

![Marcas para ativos externos](/tableau/current/pt-br/pro/desktop/pt-br/Img/tags_table_with_col.png)

Ao navegar pelo conteúdo na exibição de grade, as marcas aparecem nas dicas de ferramentas mostradas ao passar o cursor sobre as miniaturas. Se um item não tiver marcas, a seção Marcas não aparecerá. Não há exibição de grade para ativos externos.

![Dica de ferramenta mostrando marcas](/tableau/current/pt-br/pro/desktop/pt-br/Img/tags_1c.png)

## Encontrar conteúdo de marca

Use marcas para localizar conteúdo com a pesquisa rápida.

![Resultados da pesquisa](/tableau/current/pt-br/pro/desktop/pt-br/Img/tags_quicksearch.png)

Ou use filtros para pesquisar na lista de marcas.

![Filtro de marca](/tableau/current/pt-br/pro/desktop/pt-br/Img/tags_filter.png)

**Observação:** o filtro de marca não aparece se você estiver vendo vários tipos de conteúdo em um projeto. Para acessar o filtro de marca de dentro de um projeto, primeiro use o seletor de tipo de conteúdo para exibir um único tipo de conteúdo que pode ser marcado, como pastas de trabalho.

## Quando usar ou não marcas

O objetivo das marcas é ajudar os usuários a filtrar conteúdo para encontrar itens relevantes. Como qualquer usuário pode adicionar marcas, elas não são recomendadas para cenários quando você precisa de um controle rigoroso sobre a categorização do conteúdo. Por exemplo, não use a existência de uma marca para tomar decisões sobre a concessão de acesso a conteúdo sensível.

Exemplos de quando usar marcas:

- Adicione a marca "Vendas" ao conteúdo localizado em diferentes projetos que são relevantes para os vendedores, para que eles possam encontrá-los facilmente.
- Adicione uma marca ao conteúdo criado durante uma determinada iniciativa, para que ela possa ser vista em conjunto, independentemente de em quais projetos ela está.

Exemplos de quando não usar marcas:

- Não adicione marcas com a intenção de usá-las para decidir como definir permissões para conteúdo. Qualquer um pode adicionar essas marcas ao conteúdo.
- Não adicione uma marca relacionada à aprovação ou não do compartilhamento dos dados a uma determinada pessoa. Outro usuário pode adicionar esta marca sem aprovação.

## Adicionar marcas

Se tiver uma função de site Explorer ou Creator, é possível adicionar as marcas a qualquer item que você tem permissão de acessar. Não é necessário ser o proprietário de um item para marcá-lo. (Para adicionar uma marca a uma coluna, consulte [Usar marcas](#column-tag).)

1. Navegue para uma lista de itens.
2. Selecione um ou mais itens que deseja marcar e selecione Ações > Marca.
    
    ![Menu Ações](/tableau/current/pt-br/pro/desktop/pt-br/Img/tags_datasource.png)
3. Insira uma ou mais marcas na caixa de texto e clique em Salvar marcas.
    
    ![Lista de marcas](/tableau/current/pt-br/pro/desktop/pt-br/Img/tags_addedit.png)

## Excluir marcas

É possível excluir todas as marcas adicionadas.

1. Clique no menu Ações (...) para um item e selecione Marca.
    
    ![Menu de ações em miniatura](/tableau/current/pt-br/pro/desktop/pt-br/Img/tags_1a.png)
2. Clique no '**x**' ao lado da marca que deseja remover e clique em Salvar marcas.
    
    ![X para remover uma marca](/tableau/current/pt-br/pro/desktop/pt-br/Img/tags_1e.png)

## Outros lugares que exibem informações de marca

As marcas que você adiciona são visíveis para outras via preenchimento automático, quando os usuários adicionam suas próprias marcas.

Além de ver informações de marcas no produto ([Consultar as marcas de um item](#see-tags)), você também pode obter exibir informações de marcas usando a API REST ou API de metadados para consultar tarefas relacionadas à linhagem. Para obter mais informações sobre essas APIs, consulte [API de metadados do Tableau](https://help.tableau.com/current/api/metadata_api/pt-br/index.html) e API REST do Tableau - [Métodos de metadados](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_metadata.htm).

### Incompatibilidade de contagem de itens de marca

Ao pesquisar por marcas, a contagem de itens mostrada para uma marca representa os itens que você tem permissão para visualizar. Dependendo de como o site está configurado, ao ver os dados de linhagem, a contagem de itens mostrada para uma marca pode ser o número total de itens, independentemente da sua permissão para visualizá-los. No entanto, todas as informações confidenciais sobre itens aos quais você não tem permissão para visualizar serão ofuscadas. Para obter informações sobre dados de linhagem confidenciais, consulte "Acessar informações de linhagem”, na Ajuda do [Tableau Server](https://help.tableau.com/current/server/pt-br/dm_perms_assets.htm#access-lineage-information) ou do [Tableau Cloud](https://help.tableau.com/current/online/pt-br/dm_perms_assets.htm#access-lineage-information).