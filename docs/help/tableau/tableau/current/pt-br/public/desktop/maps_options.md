---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 198b5fe63faa0857678f0ab518f73dc88aecbc6842a2b16e93b22a33e760d2a5
title: Personalizar a aparência do seu mapa
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/maps_options.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/maps_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: be9ae6ea716dacd861c3cdeffa7bf50946524e3e8811c7037e5f9357565f8366
description: Customize map appearance using map layers, styles, and U.S. demographic data.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Personalizar a aparência do seu mapa

Este artigo descreve como você pode personalizar a aparência de uma exibição de mapa no Tableau.

**Observação**: muitas tarefas neste artigo usam o painel **Camadas de mapa**. Para abrir este painel, selecione **Mapa** > **Camadas de mapa**. Nas versões mais antigas do Tableau, selecione Mapa \> **Opções de mapa**.

## Selecionar um estilo de mapa em segundo plano do Tableau

Quando você estiver conectado ao mapa em segundo plano do Tableau, poderá escolher entre seis estilos integrados: Normal, Claro, Escuro, Ruas, Áreas externas e Satélite. Veja esses estilos a seguir:

<table><tbody><tr><td><span class="uicontrol">Normal</span></td><td><span class="uicontrol">Claro</span></td><td><span class="uicontrol">Escuro</span></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/map_options_normal.png" alt="Um mapa usando o estilo de mapa de fundo Normal no Tableau."></td><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/map_options_grey.png" alt="Um mapa usando o estilo de mapa de fundo Claro no Tableau."></td><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/map_options_dark.png" alt="Um mapa usando o estilo de mapa de fundo Escuro no Tableau."></td></tr><tr><td><span class="uicontrol">Rua</span></td><td><span class="uicontrol">Áreas externas</span></td><td><span class="uicontrol">Satélite</span></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/map_options_streets.png" alt="Um mapa usando o estilo de mapa de fundo Ruas no Tableau que mostra as ruas da região."></td><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/map_options_outdoors.png" alt="Um mapa usando o estilo de mapa de fundo Ambientes externos no Tableau que mostra a topografia da região."></td><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/map_options_satellite.png" alt="Um mapa usando o estilo de mapa de fundo de satélite no Tableau que mostra a exibição de satélite da região."></td></tr></tbody></table>

**Para selecionar um estilo de mapa em segundo plano do Tableau:**

1. Selecione Mapa \> Camadas de mapa.
2. No painel Camadas de mapa, à esquerda do espaço de trabalho, em Segundo plano, clique na lista suspensa Estilo e, em seguida, selecione um estilo de mapa em segundo plano.

![Uma janela de camada de mapa com opções para configurar o estilo de fundo e as camadas exibidas.](/tableau/current/pt-br/public/desktop/pt-br/Img/layers2.png)

Para obter mais informações sobre os mapas em segundo plano inseridos do Tableau, consulte [Selecionar mapas em segundo plano](https://help.tableau.com/current/public/desktop/pt-br/maps_mapsources.htm).

## Importar o seu próprio mapa em segundo plano

Se os estilos de mapa em segundo plano do Tableau não atender às suas necessidades, você pode importar o seu próprio mapa em segundo plano de um servidor Web Map Service (WMS) ou um mapa do Mapbox.

Para importar o seu próprio mapa em segundo plano:

1. Selecione Mapas > Mapas em segundo plano > Serviços de mapa.
2. Na caixa de diálogo Serviços de mapa, clique em Adicionar e, em seguida, selecione para adicionar servidores WMS ou mapas do Mapbox.
3. Siga os prompts para conectar o Tableau ao serviço de mapa da sua escolha.
    
    Para obter mais informações, consulte [Utilização dos servidores Web Map Service (WMS)](https://help.tableau.com/current/public/desktop/pt-br/maps_mapsources_wms.htm) ou [Usar mapas do Mapbox](https://help.tableau.com/current/public/desktop/pt-br/maps_mapsources_mapbox.htm).
4. Ao terminar, clique em **Fechar**.
5. Selecione Mapa \> Mapas em segundo plano e, em seguida, selecione o mapa em segundo plano que deseja usar.
    
    O mapa é atualizado para incluir o mapa em segundo plano que você escolher.

## Adicionar uma imagem de fundo estática

Além disso, para importar o seu próprio mapa em segundo plano, você pode adicionar uma imagem de fundo estática à sua pasta de trabalho e plotar seus dados nela. Por exemplo, você pode pegar uma imagem do Google Map e plotar seus dados nela.

Para obter mais informações, consulte os tópicos a seguir:

- [Usar imagens de fundo nas exibições](https://help.tableau.com/current/public/desktop/pt-br/bkimages.htm)
- [Adicionar imagens do Google Maps e do OpenStreetMap como imagens de fundo no Tableau](https://help.tableau.com/current/public/desktop/pt-br/bkimages_maps.htm)
- [Localizar coordenadas de imagens de fundo](https://help.tableau.com/current/public/desktop/pt-br/bkimages_coordinates.htm)

## Mostrar ou ocultar camadas de mapa

Se você estiver usando o mapa em segundo plano do Tableau, ou um mapa do WMS ou do Mapbox que contenha camadas personalizadas, poderá mostrar ou ocultar camadas no seu mapa para personalizar os elementos em segundo plano que enquadram os dados geoespaciais. Por exemplo, você pode sobrepor ruas e estradas ou limites de condados no mapa para fornecer seu contexto de dados.

**Adicionar ou subtrair camadas do mapa:**

1. Selecione Mapa > Camadas de mapa.
2. No painel Camadas de mapa, na seção Camadas de mapa, selecione uma ou mais camadas de mapa.
    
    **Observação:** algumas camadas de mapa ficam visíveis apenas em níveis de ampliação/redução específicos. Se uma camada de mapa estiver indisponível no seu nível atual de ampliar/reduzir, ela aparecerá esmaecida.  
      
    Para usar camadas que não estão disponíveis, amplie/reduza mais na visualização.

![Painel Camadas do mapa com base, Cobertura do solo, Fronteiras de países/regiões, Nomes de países/regiões, Fronteiras de estados/Províncias e Nomes de estados/províncias selecionados.](/tableau/current/pt-br/public/desktop/pt-br/Img/buildmap2.png)

Algumas camadas de mapa são criadas para funcionar com determinados estilos. Veja abaixo uma descrição das diferentes camadas de mapa disponíveis. Algumas destas camadas estão disponíveis somente ao utilizar determinados estilos de mapa.

<table class="table--plain"><colgroup><col><col><col></colgroup><thead><tr class="Head-Header1"><th>Nome da camada</th><th>Descrição</th><th>Presente no estilo de mapa</th></tr></thead><tbody><tr class="Body-Body1"><td>Base</td><td>Mostra o mapa base incluindo áreas de água e terra.</td><td>Todos</td></tr><tr class="Body-Body2"><td>Superfície terrestre</td><td>Sombreia áreas de vegetação e parques para dar mais profundidade ao mapa.</td><td>Tudo, exceto Satélite</td></tr><tr class="Body-Body2"><td>Relevo</td><td>Exibe um relevo de alterações de elevação vertical.</td><td>Tudo, exceto Satélite</td></tr><tr class="Body-Body1"><td>Litoral</td><td>Exibe linhas costeiras.</td><td>Claro, Escuro, Normal</td></tr><tr class="Body-Body2"><td>Ruas, Rodovias, Rotas</td><td>Marca rodovias e estradas, bem como ruas de cidades pequenas. Essa camada também contém os nomes de estradas e ruas.</td><td>Todos</td></tr><tr class="Body-Body1"><td>Fronteiras de países/regiões - cor clara</td><td>Mostra um esboço em cinza claro dos nomes e fronteiras de países/regiões.</td><td>Claro, Escuro, Normal</td></tr><tr class="Body-Body2"><td>Nomes de países/regiões - cor clara</td><td>Mostra os nomes de país e região em cinza claro.</td><td>Claro, Escuro, Normal</td></tr><tr class="Body-Body1"><td>Fronteiras de países/regiões</td><td>Destaca fronteiras de país e região em cinza mais escuro.</td><td>Todos</td></tr><tr class="Body-Body2"><td>Nomes de países/regiões</td><td>Destaca nomes de país e região em cinza mais escuro.</td><td>Todos</td></tr><tr class="Body-Body1"><td>Fronteiras de estados/províncias - cor clara</td><td>Mostra um esboço em cinza claro dos nomes e fronteiras do estado.</td><td>Claro, Escuro, Normal</td></tr><tr class="Body-Body2"><td>Nomes de estados/províncias - cor clara</td><td>Mostra os nomes de estado e província em cinza claro.</td><td>Claro, Escuro, Normal</td></tr><tr class="Body-Body1"><td>Fronteiras de estados/províncias</td><td>Realça fronteiras de estado e província em um tom de cinza mais escuro.</td><td>Todos</td></tr><tr class="Body-Body2"><td>Nomes de estados/províncias</td><td>Realça nomes de estado e província em um tom de cinza mais escuro.</td><td>Todos</td></tr><tr class="Body-Body1"><td>Fronteiras de condados</td><td>Destaca as fronteiras administrativas de segundo nível e as fronteiras dos condados dos EUA.</td><td>Claro, Escuro, Normal</td></tr><tr class="Body-Body2"><td>Nomes de condados</td><td>Destaca nomes de administração de segundo nível e nomes de condados dos EUA.</td><td>Claro, Escuro, Normal</td></tr><tr class="Body-Body1"><td>Limites de códigos postais</td><td><p>Marca os limites de código postal e códigos postais para os EUA e países selecionados. É preciso usar o recurso de zoom para ver essa camada.</p></td><td>Claro, Escuro, Normal</td></tr><tr class="Body-Body2"><td>Rótulos de códigos postais</td><td>Mostra rótulos de códigos postais e limites de códigos postais para os EUA e países selecionados. É preciso usar o recurso de zoom para ver essa camada.</td><td>Claro, Escuro, Normal</td></tr><tr class="Body-Body1"><td>Limites de códigos de área</td><td>Marca limites de código de área dos EUA. É preciso usar o recurso de zoom para ver essa camada.</td><td>Claro, Escuro, Normal</td></tr><tr class="Body-Body2"><td>Rótulos de códigos de área</td><td>Mostra rótulos de códigos de área dos US. É preciso usar o recurso de zoom para ver essa camada.</td><td>Claro, Escuro, Normal</td></tr><tr class="Body-Body1"><td>Limites metropolitanos dos EUA (CBSA)</td><td>Marca áreas estatísticas metropolitanas e delimitações de área metropolitana dos EUA.</td><td>Claro, Escuro, Normal</td></tr><tr class="Body-Body2"><td>Rótulos metropolitanos dos EUA (CBSA)</td><td>Mostra rótulos de áreas estatísticas metropolitanas e áreas metropolitanas dos EUA.</td><td>Claro, Escuro, Normal</td></tr><tr class="Body-Body2"><td>Rótulos hídricos</td><td>Mostra rótulos para corpos de água.</td><td>Todos</td></tr><tr class="Body-Body2"><td>Cidades</td><td>Mostra rótulos para cidades.</td><td>Todos</td></tr><tr class="Body-Body2"><td>Pontos de interesse</td><td>Exibe rótulos para pontos de interesse, como escolas, parques, cemitérios, negócios e edifícios importantes. Essa camada depende do nível de ampliação/redução.</td><td>Todos</td></tr><tr class="Body-Body2"><td>Bairros</td><td>Mostra os rótulos para bairros nas cidades. É preciso usar o recurso de zoom para ver essa camada.</td><td>Todos</td></tr><tr class="Body-Body2"><td>Estações de metrô e de trem</td><td>Exibe os nomes das estações de metrô e de trem. É preciso usar o recurso de zoom para ver essa camada.</td><td>Tudo, exceto Satélite</td></tr><tr class="Body-Body1"><td>Contornos de edificações</td><td>Mostra o contorno dos edifícios, onde está disponível. É preciso usar o recurso de zoom para ver essa camada.</td><td>Satélite, Ruas, Áreas externas</td></tr><tr class="Body-Body1"><td>Números de residências</td><td>Exibe os números de residências de edificações, com e sem áreas úteis. É preciso usar o recurso de zoom para ver essa camada.</td><td>Ruas, Áreas externas</td></tr><tr class="Body-Body1"><td>Linhas de contorno</td><td>Exibe linhas que indicam alteração de elevação vertical em metros. Essa camada depende do nível de ampliação/redução.</td><td>Áreas externas</td></tr></tbody></table>

## Adicionar camadas para dados demográficos dos EUA

Se você estiver usando o mapa em segundo plano do Tableau, poderá ativar uma variedade de camadas de dados predefinidas que exibem informações de censo dos EUA. Os dados nessas camadas são de dados demográficos coletados pelo Censo de ACS dos EUA.

**Observação:** as camadas de dados do mapa são somente disponíveis para locais nos EUA.  
  
Para adicionar camadas de dados a locais fora dos EUA, poderá conectar-se a um servidor WMS que contenha as informações demográficas desejadas. Para obter mais informações, consulte [Utilização dos servidores Web Map Service (WMS)](https://help.tableau.com/current/public/desktop/pt-br/maps_mapsources_wms.htm).

**Para adicionar uma camada de dados dos EUA à sua exibição de mapa:**

1. Selecione Mapa > Camadas de mapa
2. No painel Camada de mapa, em **Camada de dados**, faça o seguinte:
    
    - Clique na lista suspensa **Camada** e selecione a camada de dados.
    - Clique na lista suspensa Por e, em seguida, selecione para classificar os dados por **Estado**, **Condado/Município**, **CEP** ou **Grupo de bloco**.
    - Clique na lista suspensa Usando para selecionar o esquema de cores.

![Uma visualização representando um mapa dos Estados Unidos com pontos de dados sobrepostos com o painel Camada de dados destacado para mostrar que os pontos de dados no mapa mostram a população por estado usando um espectro de cores azul-esverdeado.](/tableau/current/pt-br/public/desktop/pt-br/Img/buildmap4.png)

Depois de selecionar uma camada de dados, ela é adicionada como sombreamento ao mapa e uma legenda é mostrada para explicar as cores das camadas. Para ocultar ou mostrar esta legenda a qualquer momento, selecione Mapa \> Legenda de mapa.

## Alterar o tipo de marca

Por padrão, quando você adiciona um campo geográfico à exibição, o Tableau cria um mapa de ponto. Você pode mudar isso para um mapa de polígono (preenchido), um mapa de linha ou um mapa de densidade (mapa de variações).

**Observação**: os mapas preenchidos não estão disponíveis em cidade ou código postal.

Para trocar um mapa de ponto para um mapa preenchido ou de linha:

- No cartão Marcas, clique na lista suspensa Tipo de marcas e selecione Mapa.
    
    ![O menu suspenso do cartão Marcas com o tipo de Marca de mapa selecionado.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_marks.png)

Para alterar um mapa de ponto para um mapa de variações (mapa de densidade):

- No cartão Marcas, clique na lista suspensa Tipo de marcas e selecione Densidade.
    
    ![O menu suspenso Tipo de marca com o tipo de marca de densidade destacado.](/tableau/current/pt-br/public/desktop/pt-br/Img/density_densitymark.png)

## Adicionar os níveis de detalhe

Em mapas, para cada nível de detalhe adicionado, mais granulares os dados se tornam. Por exemplo, você pode analisar as taxas de obesidade no nível estadual ou fazer uma busca detalhada no nível de condado, como os exemplos abaixo. Adicionar ou subtrair níveis de detalhes altera a composição do seu mapa.

![Um mapa dos Estados Unidos com estados sombreados em vários tons de verde e amarelo.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_customize7.png) ![Um mapa dos Estados Unidos com estados sombreados em vários tons de verde e amarelo.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_customize8.png)

Para adicionar níveis de detalhe à exibição:

- Em Dimensões, arraste um campo geográfico para Detalhe no cartão Marcas.

## Adicionar cor

Há duas maneiras de adicionar cor à sua exibição de mapa: você pode colorir as localizações categoricamente ou quantitativamente.

**Para colorir as localizações no seu mapa categoricamente:**

- No painel **Dados**, arraste uma dimensão para Cor no cartão Marcas.
    
    A imagem a seguir mostra cada Estado nos EUA colorido por região: Oeste, Central, Sul e Leste. A dimensão, Região, Lucro está em Cor no cartão Marcas.
    
    ![Um mapa dos Estados Unidos, segmentado por região.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_customize3.png)

Para colorir cada localização no seu mapa quantitativamente:

- No painel **Dados**, arraste uma medida para Cor no cartão Marcas.
    
    A imagem a seguir mostra cada Estado nos EUA colorido por montante de vendas obtido. A dimensão, Vendas está em Cor no cartão Marcas.
    
    ![Um mapa preenchido dos Estados Unidos.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_customize2.png)

Para obter mais informações sobre cor, consulte [Paletas de cores e efeitos](https://help.tableau.com/current/public/desktop/pt-br/viewparts_marks_markproperties_color.htm).

## Adicionar rótulos

Adicione mais rótulos às suas localizações para fornecer mais contexto. Por exemplo, você pode adicionar rótulos para nomes de localizações e vendas.

Para adicionar rótulos aos seus dados, no painel **Dados**, arraste uma dimensão ou medida para Rótulo no cartão Marcas.

Um rótulo aparece no centro da sua localização (se for um polígono) ou ao lado da sua localização (se for um ponto de dados).

Você pode adicionar vários rótulos.

![Um mapa com países rotulados para indicar o nome do país e a porcentagem de vendas.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_customize10.png)

## Ajustar o tamanho dos pontos de dados

Você pode ajustar o tamanho dos seus pontos de dados para comparar e contrastá-los ou facilitar a visualização dos pontos de dados.

Para ajustar uniformemente o tamanho dos pontos de dados:

- No cartão Marcas, clique em Tamanho e ajuste o controle deslizante para a esquerda ou direita.
    
    ![Barra deslizante de Tamanho da marca.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_customize5.png)

Para dimensionar seus pontos de dados quantitativamente:

- Em Medidas, arraste um campo para Tamanho no cartão Marcas.
    
    ![Um mapa de pontos do Centro-Oeste dos Estados Unidos representando áreas urbanas.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_customize4.png)

## Criar dicas de ferramenta personalizadas

Crie dicas de ferramenta personalizadas para mostrar informações adicionais sobre suas localizações quando seu público focalizar ou clicar nelas. Você pode digitar suas próprias informações para aparecer em todas as marcas, ou adicionar um campo que será atualizado com informações específicas de cada marca.

![Mapa dos Estados Unidos com uma dica de ferramenta mostrada para o Condado de Colfaax, Novo México.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_customize6.png)

**Para adicionar um campo a dicas de ferramenta:**

- No painel Dados, arraste um campo para Dica de ferramenta no cartão Marcas.

**Para editar uma dica de ferramenta:**

1. No cartão Marcas, clique em Dica de ferramenta.
2. Na caixa de diálogo Editar dica de ferramenta, escolha a aparência desejada.

Para obter mais informações sobre a personalização de dicas de ferramenta, consulte [Formatar dicas de ferramentas](https://help.tableau.com/current/public/desktop/pt-br/formatting_specific_titlecaption.htm#Format_tooltips) e [Adicionar dicas de ferramenta a marcas](https://help.tableau.com/current/public/desktop/pt-br/viewparts_marks_markproperties.htm#TooltipProp).

## Consulte também:

[Mapeamento de conceitos no Tableau](https://help.tableau.com/current/public/desktop/pt-br/maps_build.htm)

[Utilização dos servidores Web Map Service (WMS)](https://help.tableau.com/current/public/desktop/pt-br/maps_mapsources_wms.htm)

[Usar mapas do Mapbox](https://help.tableau.com/current/public/desktop/pt-br/maps_mapsources_mapbox.htm)

[Selecionar mapas em segundo plano](https://help.tableau.com/current/public/desktop/pt-br/maps_mapsources.htm)