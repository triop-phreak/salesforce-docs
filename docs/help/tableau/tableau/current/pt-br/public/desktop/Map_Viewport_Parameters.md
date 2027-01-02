---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1fac5a7590b1104923058442f412f83b2e8d1baffe5d9c110c5a8b9f05cf4df3
title: Parâmetros da janela de visualização do mapa
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/Map_Viewport_Parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/Map_Viewport_Parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d835aa06622cac12168894b8fb73c11ac873fb44ddf7949a7013b3fbf331e203
description: Use map viewport parameters to dynamically control the visible area of a map.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Parâmetros da janela de visualização do mapa

## O que é uma janela de visualização do mapa?

Uma janela de visualização do mapa em Tableau é a área do mapa que está visível no momento. Cada instância de um mapa, seja em uma planilha ou um painel, tem sua própria janela de visualização. Pense em uma janela de visualização como uma janela que pode variar em tamanho e forma, permitindo que você veja diferentes partes do mapa. Por exemplo, você pode exibir um mapa ampliado em uma região específica ou reduzi-lo para mostrar uma quantidade maior de geografia. É o mesmo mapa, mas a área que você pode ver é diferente.

Janela de visualização do mapa ampliado em uma região específica.  
  
![Janela de visualização do mapa ampliada no Estado de Washington.](/tableau/current/pt-br/public/desktop/pt-br/Img/Map_Viewport_zoomed_in.png)

A janela de visualização do mapa foi reduzida para mostrar uma quantidade maior de informações geográficas.  
  
![A janela de visualização do mapa foi reduzida para mostrar os Estados Unidos, Canadá e parte da América do Sul.](/tableau/current/pt-br/public/desktop/pt-br/Img/map_viewport_zoomed_out.png)

Ao compreender e usar parâmetros da janela de visualização do mapa dinâmica, você pode criar visualizações de mapa mais envolventes e interativas no Tableau.

## Por que usar parâmetros de janela de visualização do mapa dinâmica?

Você pode usar parâmetros de janela de visualização do mapa dinâmica no Tableau para definir um parâmetro de valor de dados espaciais para o retângulo que é a sua janela de visualização do mapa. Esse parâmetro é atualizado automaticamente a cada ação de ampliar/reduzir e fazer uma panorâmica no mapa, não apenas quando a pasta de trabalho é aberta. A janela de visualização também funcionará quando você usar a funcionalidade de pesquisa de mapa. Esse recurso permite criar visualizações de mapa mais interativas e responsivas.

Aqui estão algumas maneiras de usar parâmetros da janela de visualização do mapa dinâmica:

**Filtro de ponto**: use o [Cálculo de interseções](https://help.tableau.com/current/pro/desktop/pt-br/functions_functions_spatial.htm#intersects) para filtrar pontos que se cruzam com a janela de visualização do mapa atual.

**Ajustar tamanhos de marcas**: use o [Cálculo de área](https://help.tableau.com/current/pro/desktop/pt-br/functions_functions_spatial.htm#area) para ajustar tamanhos de marcas com base no tamanho da janela de visualização.

**Criar novos polígonos de mapa:**use [operadores espaciais](https://help.tableau.com/current/pro/desktop/pt-br/spatial_parameters.htm#spatial-operators) para comparar polígonos de mapa diferentes, gerando novos polígonos com base na janela de visualização atual.

**Visualizar o parâmetro diretamente**: você pode visualizar o parâmetro usando-o em um cálculo para ver a janela de visualização atual.

**Sincronizar vários mapas**: selecione um mapa como janela de visualização e use-a para filtrar os dados do outro mapa. Isso garante que o segundo mapa seja atualizado com base na área mostrada no primeiro.

Nesta imagem, um mapa é usado como parâmetro de janela de visualização. Se você ampliar/reduzir e fazer uma panorâmica no mapa do Metrô de NY, as alterações ocorrerão no mapa das Escolas de NY ao mesmo tempo.  
  
![Dois mapas em um painel. Um mostrando Escola de NY e o outro mostrando Metrô de NY. Eles são ampliados no mesmo nível e, como a janela de visualização do mapa sincronizou os mapas, quando você usa o parâmetro de janela de visualização do mapa em um, os outros fazem panorâmica e ampliam também.](/tableau/current/pt-br/public/desktop/pt-br/Img/Map_Viewport_Parameter_sync_maps.png)

## Como você cria um parâmetro de janela de visualização do mapa dinâmica?

1. No painel Dados, selecionadas a seta suspensa no canto superior direito e selecione Cria parâmetro.
2. Na caixa de diálogo Criar parâmetro, nomeie seu parâmetro.
3. Defina o tipo de dados para Espacial.
4. Defina os valores Permitidos para Tudo.
    
    Observação: Lista não é compatível com os parâmetros de janela de visualização de mapa dinâmico
5. Em Valor dinâmico, expanda o menu Janela de visualização de mapa e selecione o mapa que deseja usar como visor.  
      
    ![Crie uma caixa de diálogo de parâmetro com opções de tipo de dados definidas como espaciais e valores permitidos definidos como todos. O menu Valor dinâmico é expandido para mostrar janelas de visualização do mapa.](/tableau/current/pt-br/public/desktop/pt-br/Img/Map_Viewport_Parameter.png)

> [!TIP]
> 
> Dica: se você não vir o mapa que gostaria de usar, vá para a planilha para inicializar a janela de visualização. Em seguida, você pode reabrir a caixa de diálogo de parâmetros e verá sua janela de visualização de mapa listado.

Evite definir o valor do parâmetro por meio de um controle ou ação. Os valores dos parâmetros mudam a cada ampliação/redução e panorâmica no mapa. Qualquer valor definido por meio de controles ou ações será substituído pelo valor da janela de visualização do mapa.

Para saber mais sobre como criar parâmetros e mostrar um controle de parâmetro em uma visualização, consulte [Criar parâmetros](https://help.tableau.com/current/pro/desktop/pt-br/parameters_create.htm).

Para saber mais sobre parâmetros e operadores espaciais, consulte [Parâmetros e operadores espaciais.](https://help.tableau.com/current/pro/desktop/pt-br/spatial_parameters.htm)