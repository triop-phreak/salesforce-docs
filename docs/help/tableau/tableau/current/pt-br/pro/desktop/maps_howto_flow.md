---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 32d835f8d2049292abee4b4340c26b3829bbe6e60c1a0403d0f7174fac8609c9
title: Criar mapas que mostram um caminho ao longo do tempo no Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/maps_howto_flow.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/maps_howto_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d445a2b04ec810ebb8661690c933583f35f020bfeb2fd19ae03c86413526345d
description: Create flow (path) maps that show movement over time, such as a storm path.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Criar mapas que mostram um caminho ao longo do tempo no Tableau

Você pode criar mapas no Tableau Desktop que mostram um caminho ao longo do tempo, similares ao exemplo a seguir. Esses tipos de mapas são chamados de mapas de fluxo ou mapas de caminho.

Os mapas de fluxo são excelentes para mostrar as mudanças de caminhos com o passar do tempo, como o percurso de uma tempestade.

Este tópico ilustra como criar um mapa de fluxo com um exemplo. Siga este exemplo para configurar a fonte de dados e criar a visualização do mapa de fluxo.

![Mapa de fluxo Tableau](/tableau/current/pt-br/pro/desktop/pt-br/Img/flow_maps1.png)

## Sua fonte de dados

**Observação**: a partir da versão Tableau 10.4, você poderá conectar-se aos arquivos espaciais que contêm geometrias lineares. Se você tiver dados espaciais com geometrias lineares, pode não precisar realizar as etapas a seguir. Para saber como criar um mapa usando dados espaciais com geometrias lineares, consulte [Criar mapas do Tableau com arquivos espaciais](https://help.tableau.com/current/pro/desktop/pt-br/maps_shapefiles.htm)

Para criar um mapa de fluxo, a fonte de dados deve incluir as seguintes informações:

- Coordenadas de latitude e longitude para cada ponto de dados em um caminho
- Uma coluna para definir a ordem de conexão dos pontos (informações de data ou números aplicados manualmente, como 1, 2, 3, 4, 5)
- Uma ID exclusiva para cada caminho
- Pontos de dados suficientes para definir cada caminho em uma linha

Por exemplo, a tabela a seguir é um fragmento da fonte de dados Tempestade, incluída na [Pasta de trabalho de exemplo - Criar mapas de fluxo no Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateFlowMapsinTableauExampleWorkbook/StormMapSheet) no Tableau Public. Ela contém dados sobre os percursos de tempestades e tem colunas de **Latitude**, **Longitude**, **Data** e **Nome da tempestade**. Nesse exemplo, a coluna Data é usada como uma ordem para conectar os pontos de dados, e a coluna Nome da tempestade é usada como uma ID exclusiva de cada caminho.

Embora apenas alguns pontos de dados da tempestade PAKHAR apareçam nesse exemplo, a fonte de dados real tem entradas suficientes para fornecer um percurso detalhado de cada tempestade registrada em 2012.

Observe que a tabela também inclui duas colunas opcionais: Bacia e Velocidade do vento. Estes campos podem ser usados para filtrar rapidamente e adicionar detalhe visual à visualização. Você verá como na seção, [Criar a visualização de mapa](#Build).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Nome da tempestade</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Data</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitude</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Longitude</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Bacia</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Velocidade do vento (kt)</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">26/03/12 12:00:00 AM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9,5000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">115,700</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pacífico Ocidental</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">26/03/12 6:00:00 AM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9,5000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">115,400</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pacífico Ocidental</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">26/03/2012 12:00:00 PM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9,5000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">115,100</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pacífico Ocidental</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">26/03/2012 6:00:00 AM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9,4000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">114,800</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pacífico Ocidental</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">27/03/2012 00:00:00 AM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9,4000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">114,500</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pacífico Ocidental</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">#27/03/2012 06:00:00 AM#</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">9,4000</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">114,300</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Pacífico Ocidental</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">35</td></tr></tbody></table>

## Fundamentos básicos de mapa:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Divisória Colunas</b>:</td><td><i>Longitude</i> (medida contínua, função geográfica de longitude atribuída)</td></tr><tr><td><b>Divisória Linhas</b>:</td><td><i>Latitude</i> (medida contínua, função geográfica de latitude atribuída)</td></tr><tr><td><b>Detalhe</b>:</td><td><i>Dimensão</i> (ID exclusiva para cada caminho)</td></tr><tr><td><b>Caminho</b>:</td><td><i>campo Data</i> ou <i>campo Ordem</i> para definir a ordem de conexão dos pontos de dados</td></tr><tr><td><b>Tipo de marca</b>:</td><td><i>Linha</i></td></tr></tbody></table>

## Criar a visualização de mapa

Para continuar com esse exemplo, baixe a [Pasta de trabalho de exemplo - Criar mapas de fluxo no Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateFlowMapsinTableauExampleWorkbook/StormMapSheet) do Tableau Public e abra-o no Tableau Desktop.

1. Abra uma nova planilha.
2. No painel **Dados**, em Medidas, clique duas vezes em **Latitude** e **Longitude**.
    
    Os campos Latitude e Longitude são adicionados às divisórias Colunas e Linhas, e uma visualização de mapa com um ponto de dados é criada.
3. Em Dimensões, arraste **Nome da tempestade** para Detalhe no cartão Marcas.
    
    A visualização de mapa é atualizada com um ponto de dados em cada tempestade da fonte de dados. Nas próximas etapas, você diminuirá as tempestades em apenas as que ocorreram no Oceano Pacífico ocidental em 2012.
4. Em Dimensões, arraste **Data** para a divisória Filtros.
5. Na caixa de diálogo Filtrar campo \[Data\], selecione Anos e clique em Avançar.
6. Na caixa de diálogo Filtrar \[Ano\], clique em 2012 e em OK.
    
    A visualização de mapa é atualizada para mostrar somente as tempestades que ocorreram em 2012.
7. Em Dimensões, arraste Bacia para a divisória Filtros.
8. Na caixa de diálogo Filtrar campo \[Bacia\], selecione **Pacífico ocidental** e clique em OK.
    
    A visualização de mapa é atualizada para mostrar somente as tempestades que ocorreram na parte ocidental do Oceano Pacífico.
    
    ![Um mapa com círculos azuis distribuídos pelo oeste do Oceano Pacífico representando locais de tempestades.](/tableau/current/pt-br/pro/desktop/pt-br/Img/flow_maps2.png)
9. No cartão Marcas, clique na lista suspensa de tipo de marca e selecione Linha.
    
    ![menu suspenso no cartão Marcas expandido para mostrar várias opções de tipo de gráfico, com gráfico de linhas selecionado.](/tableau/current/pt-br/pro/desktop/pt-br/Img/flow_maps3.png)
    
    Um botão Caminho aparece no cartão Marcas, e a visualização de mapa é atualizada com uma linha que conecta os pontos de dados.
    
    ![Um mapa das trajetórias de tempestades no Leste Asiático em 2012.](/tableau/current/pt-br/pro/desktop/pt-br/Img/flow_maps4.png)
10. Em Dimensões, arraste **Data** para Caminho no cartão Marcas.
    
    A linha desaparece. Isso ocorre porque o campo Data está definido como anos discretos. Como o campo de data na fonte de dados Tempestade inclui dia, mês, ano e hora, esse não é o nível de detalhe correto desse campo.
11. No cartão Marcas, clique com o botão direito do mouse no campo **YEAR(Date)** e selecione Data exata.
    
    Agora, a visualização de mapa é atualizada com um ponto de dados em cada data e hora registradas. Você pode ver os percursos individuais de cada tempestade.
    
    ![Um mapa das trajetórias de tempestades no Leste Asiático em 2012.](/tableau/current/pt-br/pro/desktop/pt-br/Img/flow_maps5.png)
12. Em Medidas, arraste **Velocidade do vento** para Tamanho no cartão Marcas.
    
    A visualização de mapa é atualizada para mostrar as diversas velocidades de vento ao longo do percurso de cada tempestade.
13. No cartão Marcas, clique com o botão direito do mouse no campo **SUM(Wind Speed)** e selecione Medida \> Média.
14. Em Dimensões, arraste **Nome da tempestade** para Cor no cartão Marcas.
    
    Uma cor é atribuída a cada percurso de tempestade. Agora, o mapa de fluxo está completo.

Você pode ver os percursos de cada tempestade registrada que ocorreu na bacia do Pacífico ocidental em 2012. Também pode ver em que ponto do percurso houve velocidades de ventos mais fortes.

![Um mapa das trajetórias de tempestades no Leste Asiático em 2012.](/tableau/current/pt-br/pro/desktop/pt-br/Img/flow_maps6.png)

## Consulte também:

[Mapeamento de conceitos no Tableau](https://help.tableau.com/current/pro/desktop/pt-br/maps_build.htm)

[Criar mapas que mostram caminhos entre origens e destinos no Tableau](https://help.tableau.com/current/pro/desktop/pt-br/maps_howto_origin_destination.htm)

Publicação da comunidade do Tableau: [Mapas de origem e destino (ou mapas de fluxo)](https://community.tableau.com/people/sarah.battersby.0/blog/2018/01/12/origin-destination-maps-or-flow-maps)