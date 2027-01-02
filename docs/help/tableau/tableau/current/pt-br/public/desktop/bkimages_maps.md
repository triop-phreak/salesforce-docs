---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b5b5fb3bc45af4bac68d640cc20e1d90819c706f3bdfa3ba63bff4eca08750eb
title: Adicionar imagens do Google Maps e do OpenStreetMap como imagens de fundo no Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/bkimages_maps.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/bkimages_maps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7da15d494bcfd2106fe729f27828dd86c3979d2578bb87d034fbef6298e48da2
description: Add Google Maps or OpenStreetMap images as static backgrounds and plot data using coordinates.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Adicionar imagens do Google Maps e do OpenStreetMap como imagens de fundo no Tableau

É possível adicionar imagens do Google Maps ou do OpenStreetMap como imagens de fundo estáticas no Tableau e traçar pontos de dados nelas. Para traçar pontos de dados em uma imagem de fundo do GoogleMaps ou OpenStreetMap, você precisa das coordenadas de latitude e longitude dos seus dados.

Este tópico descreve como obter as coordenadas de latitude e longitude para Google Maps e OpenStreetMap, além de como traçá-las em uma imagem de fundo no Tableau.

## Etapa 1: localizar coordenadas de mapa

Siga os passos abaixo para encontrar coordenadas do mapa para Google Maps ou OpenStreetMaps.

### Opção 1: mapear pontos de dados no Google Maps

1. Vá para [http://www.gorissen.info/Pierre/maps/googleMapLocation.php](http://www.gorissen.info/Pierre/maps/googleMapLocation.php) e localize a área geográfica sobre a qual deseja plotar pontos de dados.
2. Ao localizar a área desejada, focalize o mouse sobre o lado mais ao leste da área e escreva a coordenada de longitude (exibida no canto inferior direito do mapa). Faça o mesmo para o lado mais a oeste da área.
3. Focalize o mouse sobre a parte mais ao norte da área e escreva a coordenada de latitude. Faça o mesmo para a parte mais ao sul da área.
    
    Agora, deve haver duas coordenadas de latitude (uma em cima e outra embaixo) e duas coordenadas de longitude (uma a leste e outra a oeste).
    
    ![Quatro caixas exibem coordenadas do mapa.](/tableau/current/pt-br/public/desktop/pt-br/Img/bkimages_maps1.png)
    
    Você usará essas coordenadas para definir a escala da sua imagem de fundo no Tableau e garantir que pode plotar pontos de dados na imagem utilizando coordenadas de latitude e longitude.
4. Faça uma captura de tela do seu mapa e salve em seu computador.
5. Siga as etapas em "[Etapa 2: adicionar uma imagem de fundo ao seu mapa](#Step2)" para adicionar a captura como imagem de fundo no Tableau.

### Opção 2: mapear pontos de dados em um mapa no OpenStreetMap

1. Vá para [http://www.openstreetmap.org](http://www.openstreetmap.org/#map=11/47.6076/-122.5484) e amplie a visualização da área geográfica sobre a qual deseja plotar os pontos de dados.
2. Na barra de menu superior, clique em **Exportar**.
    
    O painel Exportar fornece a latitude e a longitude da área na exibição. Você pode editar essas coordenadas para selecionar uma área diferente.
3. Anote as coordenadas exibidas na caixa.
4. Clique no ícone de compartilhamento à direita da página e, em seguida clique no botão **Baixar**.
5. Siga os passo listados na "[Etapa 2: adicionar uma imagem de fundo ao seu mapa](#Step2)" para adicionar a imagem como imagem de fundo no Tableau.

## Etapa 2: adicionar uma imagem de fundo ao seu mapa

1. Abra o Tableau Desktop e conecte-se aos dados que deseja plotar na imagem do mapa.
2. Selecione Mapas\> Imagens de fundo, e selecione a fonte de dados que deseja usar para plotar os dados na sua imagem de fundo.
3. Na caixa de diálogo Imagens de fundo, clique em Adicionar imagem.
4. Na caixa de diálogo Adicionar imagem de fundo, clique em Pesquisar e, em seguida, navegue até o local da imagem de mapa que você criou na etapa 1: Encontre suas coordenadas de mapa.
5. Na caixa de diálogo Adicionar imagem de fundo, faça o seguinte:
    
    - Na lista suspensa **Campo X**, selecione Longitude (gerada).
    - Na caixa **Esquerda**, digite a longitude mais a oeste na sua imagem de mapa.
    - Na caixa **Direita**, digite a longitude mais a leste na sua imagem de mapa.
    - Na lista suspensa Campo Y, selecione Latitude (gerada).
    - Na caixa Inferior, digite a latitude mais ao sul na sua imagem de mapa.
    - Na caixa Superior, digite a latitude mais ao norte na sua imagem de mapa.
6. Quando concluir, clique em OK nas caixas de diálogo Adicionar imagem de fundo e Imagens de fundo.
7. Selecione Mapas\>Mapas em segundo plano\>Nenhum.
    
    A imagem de fundo é exibida somente se não houver mapa de fundo.
8. No painel Medidas, arraste **Latitude (gerada)** até a divisória Linhas e **Longitude (gerada)** até a divisória Colunas.
    
    Sua imagem de fundo deve aparecer na exibição. Caso não apareça, ou apareça em uma escala errada, complete as próximas etapas para corrigir os eixos.
9. Na exibição, clique duas vezes no eixo Y.
10. Na caixa de diálogo Editar eixo, selecione **Fixo**.
11. Na caixa de texto **Início fixo**, insira a longitude mais ao sul na sua imagem de mapa.
12. Na caixa de texto **Final fixo**, insira a longitude mais ao norte na sua imagem de mapa.
13. Clique em **OK**.
14. Repita as etapas de 9 a 13 para outros eixos.

Para saber como plotar seus dados na imagem de fundo, consulte etapas 1, 2 e 4 em [Localizar coordenadas de imagens de fundo](https://help.tableau.com/current/public/desktop/pt-br/bkimages_coordinates.htm).

## Consulte também:

[Usar imagens de fundo nas exibições](https://help.tableau.com/current/public/desktop/pt-br/bkimages.htm)

[Localizar coordenadas de imagens de fundo](https://help.tableau.com/current/public/desktop/pt-br/bkimages_coordinates.htm)

[Usar mapas do Mapbox](https://help.tableau.com/current/public/desktop/pt-br/maps_mapsources_mapbox.htm)

[Utilização dos servidores Web Map Service (WMS)](https://help.tableau.com/current/public/desktop/pt-br/maps_mapsources_wms.htm)

[Selecionar mapas em segundo plano](https://help.tableau.com/current/public/desktop/pt-br/maps_mapsources.htm)