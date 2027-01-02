---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 50473a1d0f893e9f4d6f2341cb16d899f82425d070d65f5ebbba6e2a2c1ae547
title: Criar mapas que mostram caminhos entre origens e destinos no Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/maps_howto_origin_destination.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/maps_howto_origin_destination.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 43644fed04901e16ee2c129f7a9958857a677bf3a2da8474f0d9b25c6e2a0e39
description: Create spider (origin-destination) maps that show paths between hubs and points.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Criar mapas que mostram caminhos entre origens e destinos no Tableau

Você pode criar mapas no Tableau Desktop que mostram caminhos entre origens e destinos. Esses tipos de mapas são chamados de mapas teia de aranha ou mapas de origem-destino.

Os mapas teia de aranha são ideais durante o trabalho com hubs que se conectam a muitos pontos adjacentes. São uma forma excelente de mostrar o caminho entre uma origem e um ou mais destinos.

Há várias maneiras de criar mapas de aranha no Tableau. Este tópico ilustra como criar um mapa de aranha usando dois exemplos. Siga os exemplos neste tópico para saber como configurar sua fonte de dados e criar a visualização de dois mapas de aranha diferentes.

Para obter outros exemplos que podem ser mais apropriados aos seus dados, consulte as pastas de trabalho a seguir no Tableau Public:

- [Larguras de banda da torre de rádio da enseada de Puget](https://public.tableau.com/shared/Z4WHPB222?:display_count=yes)
- [Estratégias de recrutamento da Premier League inglesa](https://public.tableau.com/views/EPLRecruitmentStrategies_10_0/EPLTransferMovement?:embed=y&:display_count=yes)
- [Atrasos na decolagem de voos nos EUA em 2014](https://public.tableau.com/views/OnTimeFlights2014_92/Departures?:embed=y&:display_count=yes)

Observação: nos exemplos a seguir, a fonte de dados tem pontos que têm uma ID de caminho exclusivo e estão em uma linha diferente. Se seus dados de origem e destino estiverem na mesma linha, você poderá usar a função MAKELINE para gerar uma marca de linha entre dois pontos espaciais. Consulte [Criar uma visualização usando o MakeLine](https://help.tableau.com/current/public/desktop/pt-br/functions_functions_spatial.htm#Create2).

## Exemplo 1: Tráfego na estação de metrô de Paris, na França

Saiba como criá-los

### Configurar sua fontes de dados

Para criar este tipo de mapa de aranha no Tableau, sua fonte de dados deve incluir as seguintes informações:

- Uma ID para cada caminho exclusivo. Consulte a [Coluna Grupo de linha (ID de caminho)](#LineGroup) abaixo para obter mais informações.
- Números para definir a ordem de desenho de cada ponto de dados (local). Consulte a [A coluna Ordem de pontos](#Order) abaixo para obter mais informações.
- Coordenadas de latitude e longitude para cada local. Consulte a tabela de exemplo a seguir.
- Uma coluna com os nomes dos seus locais (recomendado, mas não obrigatório).

A tabela a seguir é um fragmento da fonte de dados Transportes, incluída na [Pasta de trabalho de exemplo 1 - Criar mapas teia de aranha no Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateSpiderMapsinTableauExample/Feuille1) no Tableau Public. Ela contém os dados de tráfego do metrô de todas as linhas de metrô em Paris, na França. As primeiras três estações de metrô para duas linhas de metrô estão incluídas neste exemplo e contêm as colunas obrigatórias **Grupo de linha (ID do caminho)**, **Ordem dos pontos**, **Latitude** e **Longitude**. As colunas adicionais **Linha**, **Estação** e **Tráfego** também estão incluídas para proporcionar maior clareza e organização, mas não são obrigatórias para a criação da visualização de mapa.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Linha</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Grupo de linha (ID de caminho)</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Ordem dos pontos</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Estação</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitude</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Longitude</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Tráfego</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">La Défense (Grande Arche)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48,891934</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2,237883</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">14.275.382</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Esplanade de la Défense</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48,887843</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2,250442</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">9.843.051</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pont de Neuilly</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48,884509</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2,259892</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">6.902.931</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10 BOUCLE</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Boulogne-Jean-Jaurès</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48,842222</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2,238836</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">3.847.782</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10 BOUCLE</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Porte d'Auteuil</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48,848074</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2,258648</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">687.237</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10 BOUCLE</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Michel-Ange-Auteuil</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">48,847740</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">2,264297</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">2.222.709</td></tr></tbody></table>

**Coluna Grupo de linha (ID de caminho)**

Em cada caminho, há uma chave ou cadeia de caracteres exclusiva adicionada a cada local dele.

Neste exemplo, a coluna Grupo de linha (ID de caminho) é usada para identificar cada caminho exclusivo. Você usará esta coluna para criar seu mapa de aranha.

Por exemplo, na tabela acima, há duas linhas de metrô (1 e Boucle 10) e cada uma dessas linhas tem uma ID de caminho exclusiva listada na coluna **Grupo de linha (ID de caminho)**. Para a linha de metrô 1, o Grupo de linha é 1. Para a linha de metrô 10 Boucle, o Grupo de linha é 10. Cada local na linha um contém o grupo de linha 1 e cada local na linha 10 Boucle contém o grupo de linha 10.

A coluna Ordem de pontos

Esta coluna define a ordem de pontos e a direção na qual a linha é desenhada do primeiro ponto de dados até o último ponto de dados no seu mapa, que, neste exemplo, é o início e o final da linha do metrô. Este campo é muito importante caso você tenha mais de dois locais em um caminho, pois ele desenha seus caminhos na ordem desejada (como se estivesse ligando os pontos).

No exemplo da tabela a seguir, há três estações na linha 1. Elas estão listadas na ordem de La Défense (Grande Arche) até Pont de Neuilly usando os números de **1** a **3** na coluna **Ordem dos pontos**. O mesmo ocorre na linha 10 Boucle.

### Fundamentos básicos de mapa:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Divisória Colunas</b>:</td><td><i>Longitude</i> (medida contínua, função geográfica de longitude atribuída)</td></tr><tr><td><b>Divisória Linhas</b>:</td><td><i>Latitude</i> (medida contínua, função geográfica de latitude atribuída)</td></tr><tr><td><b>Detalhe</b>:</td><td><i>campo ID do caminho</i> (dimensão discreta)</td></tr><tr><td><b>Caminho</b>:</td><td><i>campo Ordem</i> (dimensão contínua)</td></tr><tr><td><b>Tipo de marca</b>:</td><td><i>Linha</i></td></tr></tbody></table>

### Criar a visualização de mapa

Para continuar com este exemplo, baixe a [Pasta de trabalho de exemplo 1:](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateSpiderMapsinTableauExample/Feuille1) Criar mapas teia de aranha no Tableau do Tableau Public e abra-a no Tableau Desktop.

1. Em **Criar mapas de aranha na pasta de trabalho de exemplo do Tableau**, clique no ícone Nova pasta de trabalho.
2. Na nova pasta de trabalho, em Medidas, arraste Longitude até a divisória Colunas e Latitude até a divisória Fileiras.
3. No painel Dados, arraste Grupo de linha (ID de caminho) até Detalhe no cartão Marcas.
4. No cartão Marcas, clique na lista suspensa Tipo de marcas e selecione Linha.
    
    A visualização de mapa é atualizada com uma linha conectando todos os pontos. O botão Caminho deve aparecer no cartão Marcas.
    
    ![Um gráfico de linhas em um mapa.](/tableau/current/pt-br/public/desktop/pt-br/Img/spidermap7.png)
5. No painel Dados, arraste Ordem de ponto até Caminho no cartão Marcas.
    
    A Ordem de ponto é agregada como uma soma.
6. No cartão Marcas, clique com o botão direito em SUM(Point Order) e selecione Dimensão.
    
    A visualização de mapa é atualizada com uma linha para cada linha de metrô.
    
    ![Um mapa mostrando uma rede de linhas azuis.](/tableau/current/pt-br/public/desktop/pt-br/Img/spidermap8.png)
7. No painel Dados, arraste Grupo de linha (ID de caminho) até Cor no cartão Marcas.
    
    Cada linha agora tem a sua própria cor associada a ela e uma legenda da cor é adicionada à visualização.
8. No painel Dados, arraste Longitude até a divisória Colunas e coloque-a à direita do primeiro campo Longitude.
    
    Agora, há dois campos Longitude na divisória de colunas. A visualização é atualizada com dois mapas idênticos. O cartão Marcas é atualizado com duas guias: uma para o mapa à esquerda e outra para o mapa à direita. Você pode personalizar cada uma dessas guias para alterar o detalhe de visual de cada visualização de mapa. Há uma guia Todos para controlar os detalhes visuais em ambos os mapas ao mesmo tempo.
    
    ![O menu suspenso do cartão marcas com o tipo de marca Linha escolhido.](/tableau/current/pt-br/public/desktop/pt-br/Img/spidermap9.png)
9. No cartão Marcas, clique na guia **AVG(Longitude) (2)** inferior.
10. No cartão Marcas, na guia AVG (Longitude) inferior, clique no menu suspenso Tipo de marca e selecione Automático.
    
    A visualização de mapa à direita é atualizada para um mapa de pontos.
    
    ![Um mapa de eixo duplo com um mapa de aranha ao lado de um mapa de pontos.](/tableau/current/pt-br/public/desktop/pt-br/Img/spidermap11.png)
11. Na divisória Colunas, clique com o botão direito do mouse no segundo campo AVG (Longitude) (à direita) e selecione Eixo duplo.
    
    ![Um mapa de eixo duplo com um mapa de aranha ao lado de um mapa de pontos.](/tableau/current/pt-br/public/desktop/pt-br/Img/spidermap10.png)
    
    As suas visualizações de mapa estão agora em camadas, uma em cima da outra.
12. No painel Dados, arraste Tráfego até Tamanho, na parte inferior do cartão Marcas AVG (Longitude) inferior.
    
    O tamanho dos pontos dos dados é atualizado para mostrar a quantidade de tráfego por estação.
13. No cartão Marcas, clique em Tamanho e mova o controle deslizante para a direita.
14. No cartão Marcas, clique em Cor. Em Efeitos, clique no menu suspenso **Borda** e selecione uma cor.
    
    A exibição está agora completa. Você pode encontrar rapidamente as estações em cada linha de metrô de maior tráfego.
    
    ![Um mapa de aranha com linha conectando a diferentes hubs.](/tableau/current/pt-br/public/desktop/pt-br/Img/spidermap12.png)

#### Filtrar a quantidade de informação na visualização

Se você deseja filtrar a quantidade de linhas que vê na exibição:

- No painel Dados, arraste Grupo de linha para a divisória Filtros.
    
    Você também pode clicar com o botão direito do mouse no campo Grupo de linha e selecionar Mostrar filtro, para mostrar um cartão de filtro na visualização.  
    ![Grupo de linhas em um mapa de aranha.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_build9.png)

## Exemplo 2: dados de compartilhamento de bicicleta em Seattle, Washington

Saiba como criá-los

### Configurar sua fontes de dados

Parecido com o primeiro exemplo, para este tipo de mapa de aranha, sua fonte de dados deve conter as seguintes informações:

- Uma ID para cada caminho exclusivo. Consulte a [A coluna ID de caminho](#Path) abaixo para obter mais informações.
- Coordenadas de latitude e longitude para cada local. Consulte a tabela de exemplo a seguir.

- Duas linhas em sua fonte de dados para cada caminho. Você deve ter uma linha para os dados de localização de origem e uma linha para os dados de localização de destino, repetidas para cada caminho. Esta é uma etapa crucial que permite ao Tableau desenhar seus caminhos corretamente. Consulte [Linhas de origem-destino](#Origin) a seguir para obter mais informações.

- Uma coluna com os nomes dos seus locais (recomendado, mas não obrigatório).

Este exemplo é um fragmento da fonte de dados Compartilhamento de bicicleta em Seattle, incluído na [Pasta de trabalho de exemplo 2 - Criar mapas teia de aranha no Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateSpiderMapsExampleWorkbook/SpiderMapSimpleFilterExample). Há uma coluna para **Origem-Destino**, **Station**, **Path ID**, **Latitude** e **Longitude**. Somente as últimas três colunas nesta fonte de dados são obrigatórias para criar um mapa de aranha, mas as colunas Origem-destino e Nome do local fornecem mais clareza e organização.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Origem-destino</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Estação</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ID do caminho</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitude</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Longitude</b></td></tr><tr style="background-color:#b2b2ff" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Origem</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,35101</td></tr><tr style="background-color:#b2b2ff" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Destino</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,35101</td></tr><tr style="background-color:#ffdb99" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Origem</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-03</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,35101</td></tr><tr style="background-color:#ffdb99" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Destino</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-03</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-03</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61576</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,34843</td></tr><tr style="background-color:#b2d8b2" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Origem</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,35101</td></tr><tr style="background-color:#b2d8b2" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Destino</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61613</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,34108</td></tr><tr style="background-color:#b2b2b2" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Origem</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-05</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,35101</td></tr><tr style="background-color:#b2b2b2" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Destino</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">BT-05</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">BT-01_BT-05</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">47,61303</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-122,34410</td></tr></tbody></table>

Linhas de origem-destino

Para cada caminho exclusivo que você deseja criar, é necessário incluir uma linha para o local de origem e outra linha para o local de destino na sua fonte de dados. Isso significa que o seu local de origem será pareado a cada local de destino.

Por exemplo, ao mostrar o caminho entre um local de origem de compartilhamento de bicicleta e vários locais de destino em uma cidade, é necessário ter uma linha para o local de origem e uma linha para o local de destino para _cada caminho_.

No exemplo acima, a estação de origem BT-01 é pareada a vários locais de destino diferentes (BT-01, BT-03, BT-04, BT-05) para mostrar que as bicicletas foram retiradas do local BT-01 e devolvidas ao mesmo local ou a um local diferente. Cada par origem-destino tem código de cores para mostrar que compõe um caminho. Há uma coluna de Origem-destino para ilustrar ainda mais este conceito, mas ela não é obrigatória.

A coluna ID de caminho

A coluna ID de caminho é usada para identificar cada caminho de origem-para-destino exclusivo. Você usará esta coluna para criar seu mapa de aranha.

Para cada local de origem e destino, há uma chave ou cadeia de caracteres única que os identifique como um par.

No exemplo a seguir, para o primeiro caminho de origem-destino, a ID de caminho é BT-01\_BT-01. Para o segundo caminho de origem-destino, a ID do caminho é BT-01\_BT-03. Cada ID de caminho é listada duas vezes, uma para o local de origem e outra para o local de destino. Novamente, cada par tem código de cores para indicar que compõe um caminho.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Origem-destino</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Nome do local</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ID do caminho</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitude</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Longitude</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Origem</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td style="background-color:#b2b2ff" class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,35101</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Destino</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td style="background-color:#b2b2ff" class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,35101</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Origem</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td style="background-color:#ffdb99" class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-03</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,35101</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Destino</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">BT-03</td><td style="background-color:#ffdb99" class="TableStyle-Basic-Border-BodyB-Column1-Body1">BT-01_BT-03</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">47,61576</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-122,34843</td></tr></tbody></table>

**Observação**: a sua ID de caminho pode ser o que você desejar. Entretanto, se você deseja criar campos calculados complexos para ajudar a filtrar os locais posteriormente, o ideal é que as IDs de caminho sejam consistentes em todos os caminhos. Uma boa maneira de fazer isso é criar as IDs de caminho que são uma combinação dos nomes de origem e destino, separados por um delimitador. Por exemplo, a ID de caminho para o local de origem BT-01 e o local de destino BT-03 é BT-01\_BT-03. Para saber o motivo pelo qual isso é necessário, consulte a seção [Opção 2: criar um filtro dinâmico:](#Filterodmaps).

### Fundamentos básicos de mapa:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Divisória Colunas</b>:</td><td><i>Longitude</i> (dimensão contínua, função geográfica de longitude atribuída)</td></tr><tr><td><b>Divisória Linhas</b>:</td><td><i>Latitude</i> (dimensão contínua, função geográfica de latitude atribuída)</td></tr><tr><td><b>Detalhe</b>:</td><td><i>campo ID do caminho</i> (dimensão discreta)</td></tr><tr><td><b>Tipo de marca</b>:</td><td><i>Linha</i></td></tr></tbody></table>

### Criar a visualização de mapa

Após ter configurado a sua fonte de dados, é possível conectá-la ao Tableau Desktop e criar um mapa de aranha. Para continuar com este exemplo, baixe a [Pasta de trabalho de exemplo 2 - Criar mapas teia de aranha no Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateSpiderMapsExampleWorkbook/SpiderMapSimpleFilterExample) do Tableau Public.

1. No painel Dados, arraste Longitude até a divisória Colunas e Latitude até a divisória Linhas.
2. Na divisória Colunas, clique com o botão direito no campo Longitude e selecione Dimensão. Faça o mesmo no campo Latitude, na divisória Linhas.
    
    Isso garantirá que o Tableau não agregue os seus locais de origem e destino.

Você deve ver todos os locais na fonte de dados como pontos de dados no seu mapa. Neste exemplo, há um ponto de dados para cada local de compartilhamento de arquivo na fonte de dados.

![Um mapa simples de pontos de localizações de Seattle.](/tableau/current/pt-br/public/desktop/pt-br/Img/spidermap2.png)

5. No cartão Marcas, clique na lista suspensa Tipo de marcas e selecione Linha. A visualização é atualizada para mostrar uma linha conectando cada ponto de dados, e o cartão Marcas á atualizado com um botão Caminho.
    
    ![Um mapa com muitas linhas conectando pontos na linha costeira.](/tableau/current/pt-br/public/desktop/pt-br/Img/spidermap5.png)
6. No painel Dados, arraste ID do caminho até Detalhe no cartão Marcas.

Se você tem somente alguns pares de origem-destino, a sua visualização pode parecer com o seguinte:

![Um mapa de aranha com linhas que se estendem a partir de um nó central.](/tableau/current/pt-br/public/desktop/pt-br/Img/spidermap3.png)

No entanto, se você tiver muitos pares de origem-destino, a sua visualização pode parecer mais com o seguinte:

![Um mapa com muitas linhas conectando pontos na linha costeira.](/tableau/current/pt-br/public/desktop/pt-br/Img/spidermap4.png)

Isso é muito comum e pode ser consertado ao filtrar uma grande parte dos seus caminhos na visualização. Vá para a seção a seguir para aprender algumas maneiras de fazer isso.

#### Filtrar a quantidade de informação na visualização

Se a sua fonte de dados contém muitos pares de origem-destino, você pode filtrar a maioria deles na visualização.

**Opção 1: criar um filtro simples:**

1. No painel Dados, arraste ID do caminho para a divisória Filtros.
2. Na caixa de diálogo Filtro aberta, faça o seguinte:

- Na guia **Geral**, selecione Nenhum.
- Clique na guia Curinga.
- Na guia Curinga, para Valor de correspondência, insira BT-01 e clique em Inicia com.
- Clique em OK.
    
    Isso filtra a visualização para mostrar somente os caminhos que iniciam com BT-01.

**Opção 2: criar um filtro dinâmico:**

Você também pode criar um campo calculado e combiná-lo com um parâmetro, de modo que possa alternar entre os caminhos que deseja visualizar. Siga as etapas abaixo para saber como.

Etapa 1: criar o parâmetro

1. No painel Dados, clique no menu suspenso do painel Dados e selecione Criar parâmetro.
2. Na caixa de diálogo Criar parâmetro, faça o seguinte:

- Nomeie o parâmetro como **StationSelected**.
- Para Tipo de dados, selecione Cadeia de caracteres.
- Para Valores permitidos, clique em Lista, selecione Adicionar do campo e, em seguida, **Nomes de local**.
- Clique em **OK**.

Etapa 2: criar o campo calculado

1. Selecione Análise > Criar campo calculado.
2. No editor de campo calculado, nomeie o campo calculado, **Selecionar por origem-destino** e insira a fórmula a seguir:
    
    `IF      LEFT([Path ID], FIND([Path ID], "_") -1) = [StationSelected] THEN "Origin"      ELSEIF      RIGHT([Path ID], LEN([Path ID]) - FIND([Path ID], "_")) = [StationSelected] THEN "Destination"      ELSE      "Unselected stations"   END`
    
    Na [tabela acima](#table), cada ID de caminho (por exemplo, BT-01\_BT-03) contém um sublinhado (**\_**) como um delimitador para separar o nome do local de origem (BT-01) e o nome do local de destino (BT-03). Esse delimitador é usado na fórmula para indicar ao Tableau quais locais (selecionados no parâmetro que você criou na etapa 1 deste procedimento) são de origem e destino. O parâmetro que você criou acima também é usado na fórmula (StationSelected).
3. Verifique se o cálculo é válido e clique em OK.

Etapa 3: adicionar o campo calculado à divisória Filtros

1. No painel Dados, arraste o campo calculado para a divisória Filtros.
2. Na caixa de diálogo Filtrar, selecione Origem e clique em **OK**.

Etapa 4: exibir o controle de parâmetro

No painel Dados, clique com o botão direito do mouse no parâmetro que você criou e selecione Exibir controle de parâmetro.

Agora, você pode selecionar uma origem do controle de parâmetro na visualização e as marcas serão atualizadas.

![Um mapa de origem e destino com linhas azuis que se estendem de um ponto no litoral.](/tableau/current/pt-br/public/desktop/pt-br/Img/spidermap1.png)

## Consulte também:

Publicação da comunidade do Tableau: [Mapas de origem e destino (ou mapas de fluxo)](https://community.tableau.com/people/sarah.battersby.0/blog/2018/01/12/origin-destination-maps-or-flow-maps)

[Criar mapas que mostram um caminho ao longo do tempo no Tableau](https://help.tableau.com/current/public/desktop/pt-br/maps_howto_flow.htm)

[Mapeamento de conceitos no Tableau](https://help.tableau.com/current/public/desktop/pt-br/maps_build.htm)

[Criar parâmetros](https://help.tableau.com/current/public/desktop/pt-br/parameters_create.htm)

[Filtrar dados das suas exibições](https://help.tableau.com/current/public/desktop/pt-br/filtering.htm)