---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5d0f74935e54f39482d3b4f11a7675596ca61694a72c97811b83c3e164c94579
title: Criar mapas que destacam clusters visuais de dados no Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/maps_howto_pointdistribution.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/maps_howto_pointdistribution.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 93c4ad965217773bd3728fda7b8e6e740542d1c1383269225fe80c4213343a38
description: Create point distribution maps that highlight visual clusters of data points.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Criar mapas que destacam clusters visuais de dados no Tableau

Você pode criar mapas no Tableau Desktop que ajudam a identificar clusters visuais, similares ao exemplo a seguir. Esses tipos de mapas são chamados de mapas de distribuição de pontos.

Os mapas de distribuição de pontos são ideais para mostrar como os locais dos pontos de dados estão distribuídos.

Este tópico ilustra como criar um mapa de distribuição de pontos com um exemplo. Siga o exemplo desse tópico para saber como configurar a fonte de dados e criar a visualização de um mapa de distribuição de pontos.

![Um mapa com pontos de dados agrupados no leste dos Estados Unidos.](/tableau/current/pt-br/public/desktop/pt-br/Img/pointdistribution_maps1.png)

## Sua fonte de dados

Para criar um mapa de distribuição de pontos, a fonte de dados deve incluir as seguintes informações:

- Coordenadas de latitude e longitude para todos os locais

Por exemplo, a tabela a seguir é um fragmento da fonte de dados Granizo, incluída na [Pasta de trabalho de exemplo - Criar mapas de distribuição de pontos no Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreatePointDistributionMapsinTableauExampleWorkbook/Hailstormmap) no Tableau Public. Ela contém colunas para as coordenadas de latitude e longitude de tempestades de granizo nos Estados Unidos de 1955 a 2013.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitude</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Longitude</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">32,2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-101,5000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">38,5800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-92,5800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41,2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-89,6800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">39,2800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-87,4000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41,7800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-87,7800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">39,5000</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-90,0800</td></tr></tbody></table>

## Fundamentos de mapas básicos

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Divisória Colunas</b>:</td><td><i>Longitude</i> (dimensão contínua, função geográfica de longitude atribuída)</td></tr><tr><td><b>Divisória Linhas</b>:</td><td><i>Latitude</i> (dimensão contínua, função geográfica de latitude atribuída)</td></tr><tr><td><b>Tipo de marca</b>:</td><td><i>Automático</i></td></tr></tbody></table>

## Criar a visualização de mapa

Para continuar com esse exemplo, baixe a [Pasta de trabalho de exemplo - Criar mapas de distribuição de pontos no Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreatePointDistributionMapsinTableauExampleWorkbook/Hailstormmap) do Tableau Public e abra-a no Tableau Desktop.

1. Abra uma nova planilha.
2. Verifique se a função geográfica **Latitude** está atribuída ao campo de latitude e a função geográfica **Longitude**, ao campo de longitude.
    
    Para obter mais informações, consulte [Atribuir uma função geográfica a um campo](https://help.tableau.com/current/public/desktop/pt-br/maps_geographicroles.htm#AssignRole).
3. No painel Dados, clique duas vezes em **Latitude** e **Longitude** para adicioná-las à visualização.
    
    Os campos Latitude e Longitude são adicionados às divisórias Colunas e Linhas, e uma visualização de mapa com um ponto de dados é criada.
    
    ![Um mapa dos Estados Unidos com um ponto azul marcando o Missouri.](/tableau/current/pt-br/public/desktop/pt-br/Img/pointdistribution_maps2.png)
4. Na divisória Colunas, clique com o botão direito do mouse em **Longitude** e selecione Dimensão.
    
    ![Um menu suspenso com opções para filtrar, formatar e alterar a dimensão da longitude média.](/tableau/current/pt-br/public/desktop/pt-br/Img/pointdistribution_maps3.png)
5. Na divisória Linhas, clique com o botão direito do mouse em **Latitude** e selecione Dimensão.
    
    A visualização de mapa é atualizada com cada local na fonte de dados.
    
    **Observação**: talvez seja necessário filtrar alguns pontos de dados na visualização.
6. No cartão Marcas, clique em Tamanho e mova o controle deslizante para a esquerda.
    
    ![Barra deslizante do tamanho do cartão Marcas.](/tableau/current/pt-br/public/desktop/pt-br/Img/pointdistribution_maps4.png)

Agora, seu mapa de distribuição de pontos está completo. Um ponto de dados para cada local na fonte de dados está plotado no mapa (menos o que você filtrou da visualização). Observe que a maioria das tempestades de granizo ocorre no lado oriental dos Estados Unidos.

![Um mapa dos Estados Unidos com marcadores azuis indicando pontos de dados.](/tableau/current/pt-br/public/desktop/pt-br/Img/pointdistribution_maps5.png)

## Consulte também:

[Mapeamento de conceitos no Tableau](https://help.tableau.com/current/public/desktop/pt-br/maps_build.htm)

[Criar mapas que mostram valores quantitativos no Tableau](https://help.tableau.com/current/public/desktop/pt-br/maps_howto_symbol.htm)