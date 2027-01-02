---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b8d0f97bd70d2aaa40a33d6265b195c367951798cbd8eb681d6d28bc6e7c931a
title: Detalhamento em uma hierarquia de fontes de dados cubo
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/buildmanual_multidimensional_drilldown.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/buildmanual_multidimensional_drilldown.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 38466ad053cd166029ff872906723eb4539efb2f201725ac1ec3489e70d3c417
description: Drill up and down through cube data source hierarchies to navigate levels of detail.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Detalhamento em uma hierarquia de fontes de dados cubo

**Observação**: o seguinte se aplica apenas a certas fontes de dados multidimensionais.

Fontes de dados multidimensionais (cubo) contêm hierarquias Uma das maneiras mais úteis de navegar por hierarquias é por meio do detalhamento. Por exemplo, se você estiver examinando o total de vendas de vários anos, poderá detalhar e exibir as vendas de todos os meses de cada ano. Ou, se você estiver examinando o total de vendas de todos os meses, poderá detalhar e exibir as vendas de cada ano.

## Hierarquias em fontes de dados multidimensionais

**Quando estiver conectado a fontes de dados multidimensionais (cubo), não será possível criar ou personalizar hierarquias no Tableau**. As hierarquias devem ser criadas no cubo **antes** de conectar-se a ele no Tableau.

As hierarquias são exibidas com o seguinte ícone no painel Dados: ![cube\_hierarchy1.png](/tableau/current/pt-br/pro/desktop/pt-br/Img/cube_hierarchy1.png)

Veja abaixo um exemplo de hierarquia:

![Hierarquia de categorias de produtos expandida com categorias de produtos, subcategorias e nomes de produtos.](/tableau/current/pt-br/pro/desktop/pt-br/Img/cube_hierarchy2.1.png)

**Observação**: só é possível detalhar ou ocultar detalhes nos campos que fazem parte de uma hierarquia.

## Detalhar e ocultar detalhes para **todos** os membros da dimensão em uma hierarquia

Para detalhar ou ocultar detalhes de todos os membros da dimensão em uma hierarquia:

- Na divisória Colunas ou Linhas, ou no cartão Marcas, clique no sinal de mais (+) em um campo para detalhar, ou no sinal de menos (-) para ocultar os detalhes.
    
    ![ Detalhe ou oculte detalhes todos os membros da dimensão em uma hierarquia.](/tableau/current/pt-br/pro/desktop/pt-br/Img/cube_hierarchy5.gif)

## Detalhar e ocultar detalhes para membros da dimensão **individuais** em uma hierarquia

Para detalhar e ocultar detalhes de membros da dimensão individuais em uma hierarquia:

- Clique com o botão direito do mouse em um cabeçalho de tabela e selecione Detalhar ou Ocultar detalhes.
    
    ![Detalhe e oculte os detalhes de membros da dimensão individuais em uma.](/tableau/current/pt-br/pro/desktop/pt-br/Img/cube_hierarchy6.gif)
    
    Geralmente, essa ação é conhecida como detalhamento não uniforme, uma vez que se expõe somente os membros de interesse, e não todos os membros de um determinado nível.
    
    Por exemplo, abaixo, é possível ver a diferença entre o detalhamento para todos os membros da dimensão e para os membros da dimensão individuais.
    
    **Membro da dimensão individual: bicicletas**
    
    ![Uma tabela que mostra os valores de vendas categorizados por categorias e subcategorias de produtos.](/tableau/current/pt-br/pro/desktop/pt-br/Img/cube_hierarchy3.png)
    
    **Todos os membros da dimensão**
    
    ![Uma tabela que mostra a soma das vendas por estado dos EUA, organizada por região.](/tableau/current/pt-br/pro/desktop/pt-br/Img/cube_hierarchy4.png)

Um motivo para usar um detalhamento não uniforme é se a fonte de dados tiver uma hierarquia irregular (layout assimétrico). Talvez você também queira exibir os filhos apenas do membro de interesse.

**Observação**: o detalhamento e a ocultação resultam na filtragem dos dados.