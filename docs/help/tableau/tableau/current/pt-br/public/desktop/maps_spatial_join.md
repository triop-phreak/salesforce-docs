---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 487f23ab50e5dbb07ba8eca60731341dad6cff643df870f7741e36688b4b5077
title: Unir arquivos espaciais no Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/maps_spatial_join.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/maps_spatial_join.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fb6c80a221db27244b003d5088b42c798de7e43b2b60b96d7f2726465efd84f5
description: Join spatial files using their geometry or with spatial calculations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Unir arquivos espaciais no Tableau

Você pode usar dados espaciais para criar mapas ou outros tipos de gráficos no Tableau. Se você tiver duas fontes de dados espaciais, poderá juntá-las usando seus recursos espaciais (geografia ou geometria). Você pode juntar dois arquivos espaciais ou utilizar um cálculo espacial para unir um arquivo espacial com dados não espaciais, que incluem campos de latitude e longitude.

O Tableau oferece suporte à conexão com as seguintes fontes de dados espaciais:

- Shapefiles
- Tabelas MapInfo
- Arquivos Keyhole Markup Language (KML)
- Arquivos GeoJSON
- Arquivos TopoJSON
- Bancos de dados geográficos do arquivo Esri

Se você tiver WKT (texto conhecido) em um arquivo CSV ou Excel, poderá importar os dados e convertê-los em dados espaciais na página Fonte de dados. Você também pode usar MAKEPOINT para converter dados que possuem coordenadas de latitude e longitude em dados espaciais. Consulte [Criar uma fonte de dados espaciais usando o MakePoint](https://help.tableau.com/current/public/desktop/pt-br/functions_functions_spatial.htm#Create).

Para obter mais informações sobre os tipos de arquivos espaciais que podem ser conectados no Tableau e como se conectar a eles, consulte o exemplo do conector do [Arquivo espacial](https://help.tableau.com/current/public/desktop/pt-br/examples_spatial_files.htm).

**Observação importante:** no Tableau 2021.3 ou posterior, você pode criar uniões de colunas espaciais entre recursos de ponto/polígono, polígono/linha, polígono/polígono e linha/polígono. No Tableau 2021.2 e versões anteriores, você só pode criar junções espaciais entre pontos e polígonos.

## Unir arquivos espaciais

> [!TIP]
> 
> Dica: para exibir, editar ou criar uniões de colunas espaciais, você deve abrir uma tabela lógica na tela de relacionamento — a área que você vê quando você abre ou cria uma fonte de dados pela primeira vez — e acessar a tela de uniões de colunas.

1. Abra o Tableau e se conecte à primeira fonte de dados espaciais.
2. Abra a tela de junção para sua fonte de dados clicando duas vezes na tabela na tela para abrir a tela de união de colunas (camada física).
3. No lado superior esquerdo da página da Fonte de dados, em Conexões, clique em Adicionar.
4. No menu Adicionar uma conexão exibido, conecte-se à sua segunda fonte de dados. Arraste a segunda fonte de dados para a tela de união de colunas.  
    ![Um diagrama de uma união espacial entre conjuntos de dados espaciais.](/tableau/current/pt-br/public/desktop/pt-br/Img/spatial_join1.png)

1. Clique no ícone Unir colunas.
2. Na caixa de diálogo Unir exibida, faça o seguinte:

- Selecione um tipo de união.
    
    Para mais informações sobre cada um desses tipos, consulte [Unir colunas de dados](https://help.tableau.com/current/public/desktop/pt-br/joining_tables.htm#jointypes) .
- Em Fonte de dados, selecione um campo espacial para unir colunas.
    
    Observação: geometria é o nome de campo padrão para fontes de arquivos espaciais, exceto no SQL Server, onde os usuários criam nomes de campo. Os campos espaciais têm um ícone de globo ![Ícone de globo indicando que a função Geográfica foi aplicada ao campo.](/tableau/current/pt-br/public/desktop/pt-br/Img/globe.png) ao lado deles.
- Para a segunda fonte de dados, selecione outro campo espacial. Se a segunda fonte de dados não for um arquivo espacial e tiver campos de latitude e longitude, selecione Criar cálculo de união de colunas como a cláusula de união de colunas para que seus dados possam ser utilizados em uma união de colunas espacial. Para obter mais informações, consulte [Funções espaciais](https://help.tableau.com/current/public/desktop/pt-br/functions_functions_spatial.htm).
- Clique no sinal \= e selecione Interseções no menu suspenso. Só é possível fazer interseções de dois campos espaciais.
    
    ![Caixa de diálogo de união do Tableau com opções para uniões internas, esquerdas, direitas e externas completas.](/tableau/current/pt-br/public/desktop/pt-br/Img/spatial_join2.png)

4. Ao concluir, feche a caixa de diálogo Unir.
    
    O mapa é atualizado para mostrar a contagem de avistamentos de aves aquáticas em cada bacia, e você está pronto para começar a analisar seus dados espaciais.
    
    ![Um mapa do Japão, com vários tons de verde indicando a média da inclinação.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_spatial_analysis.png)
    
    Para obter mais informações sobre a criação de diferentes tipos de gráficos, consulte [Criar gráficos e analisar dados](https://help.tableau.com/current/public/desktop/pt-br/design_and_analyze.htm).

## Solucionar problemas de uniões espaciais

### Erro do SQL Server: a geometria é incompatível com a geografia

Embora o SQL Server ofereça suporte a tipos de dados de geografia e de geometria, o Tableau oferece suporte apenas ao tipo de dados de geografia do SQL Server nas seguintes geografias: EPSG:WGS84 = 4326, EPSG:NAD83 = 4269, EPSG:ETRS89=4258. Se tentar adicionar uma geografia diferente ou um campo de geometria do SQL Server à análise, você receberá um erro.

### Ordenação de vértices

Diferentes sistemas espaciais podem ordenar seus vértices de maneiras diferentes. Se dois arquivos espaciais contiverem duas ordens diferentes de vértices, isso poderá causar problemas na análise. O Tableau interpreta a especificação de ordenação de acordo com a ordem da fonte de dados espaciais.

Para obter mais informações, consulte [União de colunas espacial lenta e retorna resultados invertidos usando dados espaciais KML ou SQL importados de Shapefile ou GeoJSON](https://kb.tableau.com/articles/issue/spatial-join-slow-and-returns-inverted-results-using-kml-or-sql-spatial-data-imported-from-shapefile-or-geojson?lang=en-gb) e [Suporte a análises espaciais avançadas com alterações em linhas e bordas de polígonos no Tableau](https://www.tableau.com/pt-br/about/blog/2018/8/supporting-advanced-spatial-analytics-changes-lines-and-polygon-edges-tableau?_ga=2.102831876.545437502.1654528953-1215196164.1596129853) na Base de dados de conhecimento do Tableau.

## Consulte também:

[Arquivo espacial](https://help.tableau.com/current/public/desktop/pt-br/examples_spatial_files.htm)

[Unir colunas de dados](https://help.tableau.com/current/public/desktop/pt-br/joining_tables.htm)

[Criar mapas do Tableau com arquivos espaciais](https://help.tableau.com/current/public/desktop/pt-br/maps_shapefiles.htm)

[Criar mapas de eixo duplo (em camadas) no Tableau](https://help.tableau.com/current/public/desktop/pt-br/maps_dualaxis.htm)