---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a8ba86971b744bce34f7a62cf0af5f669f3a155155faf4105051dcdb7ae3731
title: Criar painéis para acessibilidade
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/accessibility_dashboards.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/accessibility_dashboards.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d043bc9af3d6046a70562f000d2fce88a3413912a61ddaeac24ef6c274c3822e
description: Build WCAG 2.2 AA-compliant dashboards with keyboard navigation, focus order, and accessible formatting.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Criar painéis acessíveis

Você pode usar o Tableau para criar painéis compatíveis com as diretrizes de acessibilidade de conteúdo da Web (WCAG 2.2 AA). Isso será útil se você quiser tornar seus painéis acessíveis ao maior número de pessoas possível ou se seu trabalho estiver sujeito aos requisitos da [Seção 508 dos EUA](https://www.section508.gov/) ou a outras leis e regulamentos relacionados à acessibilidade.

Para tornar um painel acessível:

1. Crie um painel no Tableau Desktop ou na criação na Web do Tableau Server ou Tableau Cloud
2. Publique e insira esse painel em uma página da Web que compatível com as Diretrizes de acessibilidade para o conteúdo da Web (WCAG 2.2 AA)

Este tópico explica como os leitores de tela ajudam os usuários a navegar pelos painéis, a ordem em que objetos ou exibições em um painel são lidos, quais itens são acessíveis e como tornar um painel existente mais acessível.

## Navegação por teclado do painel e ordem de foco

O Tableau contém atalhos de teclado que ajudam os usuários a navegar usando apenas um teclado. Para obter mais informações, consulte [Acessibilidade do teclado para o Tableau na Web](https://help.tableau.com/current/pro/desktop/pt-br/access_keyboard_navigation.htm).

Ao criar um painel, observe que os leitores de tela leem exibições ou objetos em um painel na ordem em que foram adicionados. Por exemplo, se o painel contiver um objeto de texto que contém informações que ajudem a explicar o painel, adicione esse objeto primeiro ao painel.

Você também pode editar a hierarquia do painel diretamente editando o XML. Para obter mais informações, consulte a publicação da comunidade do Tableau [Como posso definir a ordem de foco de exibições e objetos em um painel?](https://community.tableau.com/s/question/0D54T00000C6USYSA3/how-can-i-set-the-focus-order-of-the-views-and-objects-in-a-dashboard)

## Criar painéis acessíveis

Muitos itens e objetos na área de trabalho do Tableau são compatíveis com a navegação por teclado e com tecnologias assistivas, como software de leitura de tela. Você pode usar os seguintes itens em um painel que deseja tornar acessível:

- [Adicionar objetos de painel e definir suas opções](https://help.tableau.com/current/pro/desktop/pt-br/dashboards_create.htm#Add_objects)
    
    - Objetos de texto
    - Objetos de página da Web
    - Objetos de botão
    - Objetos de imagem
- Barra de ferramentas
- Títulos de painel
- Exibições, especificamente:
    - Título
    - Guias de pasta de trabalho
    - Janela Visualizar dados
    - Legendas (quando visíveis)
    - Legendas categorizadas
    - Filtros únicos e de vários valores
        
        ![Diferentes elementos do Tableau onde os princípios de acessibilidade podem ser aplicados, com destaque para os números 1-8.](/tableau/current/pt-br/pro/desktop/pt-br/Img/accessibility_callout1.png)

Para obter mais informações sobre exibições, consulte [Criar exibições de dados para acessibilidade](https://help.tableau.com/current/pro/desktop/pt-br/accessibility_overview.htm)

**Observação**: a interatividade em uma exibição (seleção de marca, dicas de ferramentas etc.) não é acessível.

## Guia: tornar os painéis existentes mais acessíveis

Aqui, começamos com uma pasta de trabalho pronta e retrocedemos para torná-la mais acessível.

![Um gráfico de barras de séries temporais exibe as vendas de supermercados por categoria de produto e região, com caixas de seleção interativas para filtragem por categoria e ano.](/tableau/current/pt-br/pro/desktop/pt-br/Img/access_dashboard1.png)

Para que esta pasta de trabalho seja mais acessível, faça o seguinte:

1. [Formatar para acessibilidade no painel e na pasta de trabalho](#Format)
2. [Agregar e reduzir marcas](#Aggregat)
3. [Eliminar informações redundantes](#Eliminat)
4. [Usar cores e formas para diferenciar marcas](#Use)
5. [Usar filtros para reduzir o número de marcas em uma exibição](#Use2)
6. [Adicionar legendas](#Add)

Este painel foi projetado para mostrar o total de vendas para cada região de vendas e tipo de produto. O gráfico de linhas na parte inferior mostra as vendas mensais por tipo de produto. O autor desse painel queria usar as cores verde e cinza da empresa Superstore para marcá-lo.

Infelizmente, esse painel tem vários recursos que apresentam problemas de acessibilidade para os usuários, incluindo o esquema de cores da empresa. As etapas a seguir mostram algumas maneiras de tornar esse painel mais acessível.

### Formatar para acessibilidade no painel e na pasta de trabalho

O texto na cor verde em um plano de fundo cinza não tem uma taxa de contraste alta o suficiente para se adequar aos usuários com perda de sensibilidade visual ao contraste. Para tornar a taxa de contraste a mais alta possível, vamos mudar o plano de fundo para branco e alterar as cores de texto no gráfico para preto.

Para atualizar a cor de sombreamento do painel, no menu **Formatar > Painel**, altere Sombreamento do painel para **Nenhum**.

![A caixa de diálogo Formatar painel oferece uma variedade de opções para personalizar a aparência do painel, incluindo sombreamento, fonte, alinhamento e muito mais.](/tableau/current/pt-br/pro/desktop/pt-br/Img/access_dashboard2.png)

Para alterações de formatação de texto, é possível fazê-las manualmente em cada planilha. Mas isso levará muito tempo. Este painel tem apenas duas exibições, mas os painéis geralmente contêm mais.

Para atualizar o texto do painel para preto, selecione **Formatar > Pasta de trabalho** e altere **Fontes > Todas** para **Preto**.

![Uma caixa de diálogo exibindo uma variedade de cores de fonte na paleta Tableau Light.](/tableau/current/pt-br/pro/desktop/pt-br/Img/access_dashboard3.png)

Isso altera a cor da fonte em todas as planilhas da pasta de trabalho para preto, em seguida, é aplicada às exibições incluídas no painel. Para obter informações externas sobre o contraste de cores, consulte [Contraste de cores e por que você deve repensá-lo](https://www.smashingmagazine.com/2014/10/color-contrast-tips-and-tools-for-accessibility/).

<table style="width: 100%;"><colgroup><col style="width: 491px;"><col></colgroup><tbody><tr><td>Menos acessível - baixo contraste</td><td>Mais acessível - contraste mais alto</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/access_dashboard_color2.png" alt="Um gráfico de barras de séries temporais exibe as vendas em supermercados em todas as categorias de produtos e regiões, com codificação de cores para cada produto."></td><td><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/access_dashboard_color.png" alt="Um gráfico de linhas de séries temporais exibe as vendas mensais de dez produtos ao longo de um período de quatro anos, enquanto um gráfico de barras fornece uma visão abrangente das vendas por categoria de produto e região."></td></tr></tbody></table>

Para obter mais informações sobre como adicionar cores de plano de fundo ao redor dos itens, consulte [Adicionar preenchimento, bordas e cores de plano de fundo ao redor dos itens](https://help.tableau.com/current/pro/desktop/pt-br/dashboards_organize_floatingandtiled.htm#Add).

### Agregar e reduzir marcas

Pode haver muitas informações que você deseja comunicar por meio do painel ou da exibição. No entanto, uma exibição densa com muitas marcas, como o gráfico de barras na parte superior da exibição, pode ser difícil de entender usando um leitor de tela ou um teclado.

A exibição superior no painel mostra mais de 5.000 marcas, pois cada barra no gráfico contém o nome de cada produto nessa categoria. Se uma exibição usar mais de 1.000 marcas, ela será renderizada no servidor, e não no navegador. As exibições renderizadas pelo servidor não são compatíveis com as WCAG. Limite o número de marcas para enfatizar os pontos mais importantes dos dados.

Para que essa exibição seja mais acessível, torne o gráfico de barras empilhadas em um gráfico de barras, removendo **Nome do produto** de **Detalhes**. Isso reduz o número de marcas na exibição de mais de 5.000 para 68.

<table><tbody><tr><th style="text-align: left;">Menos acessível - excesso de marcas</th><th style="text-align: left;">Mais acessível - exibição agregada</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/access_dashboard4.png" alt="Um gráfico de barras empilhadas horizontais exibindo dados de vendas por região e categoria de produto, com codificação de cores para as vendas de cada produto."><p>&nbsp;</p></td><td><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/access_dashboard5.png" alt="Um gráfico de barras empilhadas horizontais exibindo dados de vendas por região e categoria de produto, com codificação de cores para as vendas de cada produto."></td></tr></tbody></table>

Os usuários também podem acessar a janela Exibir dados (habilitada por padrão) para analisar os dados subjacentes das marcas. Os usuários também podem baixar os dados dessa página para exibi-los em um aplicativo acessível.

Para reduzir a sobrecarga cognitiva e os números de marcas no campo ainda mais, crie grupos de membros relacionados em um campo. Para criar um grupo de produtos semelhantes:

1. Clique com o botão direito do mouse no campo e selecione **Criar** \> **Grupo**.  
    ![Um campo no painel de dados com um menu de contexto mostrando onde agrupar campos ou criar um campo calculado.](/tableau/current/pt-br/pro/desktop/pt-br/Img/ad-hoc4.png)
2. Na caixa de diálogo Criar grupo, selecione os diversos membros que você deseja agrupar e, em seguida, clique em **Grupo**.

Para obter mais informações sobre o agrupamento, consulte [Agrupar seus dados](https://help.tableau.com/current/pro/desktop/pt-br/sortgroup_groups_creating.htm). Veja a comparação entre a exibição antes e depois de ser agrupada e agregada:

<table><tbody><tr><th style="text-align: left;">Menos acessível - excesso de marcas</th><th style="text-align: left;">Mais acessível - exibição agregada e agrupada</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/access_dashboard4.png" alt="Um gráfico de barras empilhadas horizontais exibindo dados de vendas por região e categoria de produto, com codificação de cores para as vendas de cada produto."></td><td><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/access_dashboard6.png" alt="Um gráfico de barras empilhadas horizontais exibe dados de vendas por região e categoria de produto, com segmentos codificados por cores para cada produto."></td></tr></tbody></table>

Para obter informações e exemplos sobre como criar esse tipo de exibição, consulte [Manter a simplicidade](https://help.tableau.com/current/pro/desktop/pt-br/accessibility_create_view.htm#SimpleAggregated) em [Criar exibições para acessibilidade](https://help.tableau.com/current/pro/desktop/pt-br/accessibility_create_view.htm).

### Eliminar informações redundantes

O gráfico de barras agregado e agrupado reduz a sobrecarga cognitiva para os usuários, mas ainda usa cores para transmitir significado quando a cor não é necessária. Como o tamanho de cada barra representa as vendas, o campo de vendas também não precisa estar em Cor no cartão Marcas. A remoção da cor também remove a legenda de cores que é lida pelo leitor de tela.

<table><tbody><tr><th style="text-align: left;">Menos acessível - marcas desnecessárias</th><th style="text-align: left;">Mais acessível - marcas desnecessárias removidas</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/access_dashboard6.png" alt="Um gráfico de barras empilhadas horizontais exibe dados de vendas por região e categoria de produto, com segmentos codificados por cores para cada produto."></td><td><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/accessible_dashboard7.png" alt="Um gráfico de barras horizontais ilustra as vendas por categoria de produto em quatro regiões."></td></tr></tbody></table>

### Usar cores e formas para diferenciar marcas

O gráfico de linhas neste painel contém marcas que se distinguem apenas pela cor, o que dificulta a distinção por pessoas com daltonismo. O caminho da linha apresenta informações úteis de posição, mas as cores não fornecem uma distinção clara entre as marcas de linha.

![Um gráfico de linhas é usado para exibir as vendas mensais de vários tipos de produtos.](/tableau/current/pt-br/pro/desktop/pt-br/Img/access_dashboard7.png)

Torne este gráfico de linhas mais acessível aplicando a paleta **Daltônicos** e adicionando formas para reforçar o que está sendo mostrado pelas cores.

Para aplicar a paleta Daltônicos:

1. Selecione **Cor** no cartão **Marcas**.
2. Selecione **Daltônicos** no menu **Paleta de cores**.
    
    ![Uma caixa de diálogo de edição de cores com a paleta para daltônicos selecionada, permitindo que você escolha um item de dados e uma cor a ser aplicada ao item de dados selecionado.](/tableau/current/pt-br/pro/desktop/pt-br/Img/access_dashboard8.png)
3. Selecione **Atribuir paleta** e **Aplicar** para aplicá-la à exibição.

Para adicionar formas além de cores ao seu gráfico de linhas, crie um gráfico de combinação ou um gráfico de eixo duplo:

1. Arraste pressionando a tecla Ctrl (arraste pressionando a tecla command no Mac) o campo na divisória **Linhas** para copiá-lo e colocá-lo à direita do primeiro campo. Isso cria duas guias no cartão Marcas, uma para cada campo na divisória Linhas.
2. No cartão marcas, selecione a guia inferior, denominada **\[Nome do campo (2)\]**. No menu suspenso do cartão Marcas, selecione **Forma**.  
    ![Menu suspenso do cartão Marcas com opções de tipo de marca, incluindo forma, barra, linha, área, quadrado, círculo, texto, mapa, pizza, barra de Gantt, polígono e densidade.](/tableau/current/pt-br/pro/desktop/pt-br/Img/access_dashboard10.png)
3. Selecione a marca Cor à direita do nome do campo e, em seguida, Forma.
4. ![Marca as opções de codificação do cartão, incluindo forma, cor, tamanho, rótulo, detalhe e dica de ferramenta.](/tableau/current/pt-br/pro/desktop/pt-br/Img/access_dashboard11.png)

Isso cria formas separadas para cada uma das marcas no campo. Neste ponto, existem dois gráficos diferentes; um gráfico de linhas colorido e um gráfico de dispersão com formas.

Para mesclar esses dois gráficos em um gráfico de eixo duplo, na divisória , em seguida, **Eixo duplo**. Para obter mais informações sobre os gráficos de combinação, consulte [Criar um gráfico de combinação](https://help.tableau.com/current/pro/desktop/pt-br/qs_combo_charts.htm).

<table><tbody><tr><th style="text-align: left;">Não é acessível facilmente</th><th style="text-align: left;">Mais acessível - paleta Daltônicos e formas</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/access_dashboard13.png" alt="Gráfico de linhas exibindo vendas mensais por categoria de produto."></td><td><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/access_dashboard14.png" alt="Gráfico de linhas exibindo vendas mensais por tipo de produto, com linhas distintas para cada categoria de produto."></td></tr></tbody></table>

O gráfico é aprimorado, mas as cores e as formas da linha começaram a ser repetidas depois que a décima marca foi aplicada. Isso torna a exibição confusa e difícil de entender, levando à sobrecarga cognitiva. Vamos corrigi-la adicionando filtros e legendas.

### Usar filtros para reduzir o número de marcas em uma exibição

Os filtros ajudam a enfatizar o número de marcas na exibição somente ao que os usuários desejam ver.

Você pode mostrar os modos de filtro a seguir para permitir que os usuários controlem os dados na exibição. Os modos de filtro suportados atualmente pelo Tableau para conformidade com as WCAG são:

- **Valor único (lista)**: um filtro com botões de opção. Só é possível selecionar um item por vez. Fornecer filtros de valor único aos usuários é uma excelente forma de reduzir o número de marcas na exibição.
- **Vários valores (lista)**: filtro com uma lista de itens (com caixas de seleção) que podem ser marcados de forma simultânea. Os filtros de vários valores permitem que mais marcas sejam exibidas ao mesmo tempo.
    
    ![Dois menus suspensos; o primeiro, uma lista de valores únicos para a categoria do produto, e o segundo, uma lista de vários valores para a data do pedido do produto.](/tableau/current/pt-br/pro/desktop/pt-br/Img/access_filters_list.png)
- **Valor único (lista suspensa)**: um filtro com uma lista suspensa de itens. Só é possível selecionar um item por vez. Fornecer filtros de valor único aos usuários é uma excelente forma de reduzir o número de marcas na exibição.
- **Vários valores (lista suspensa)**: um filtro com uma lista suspensa de itens que podem ser selecionados ao mesmo tempo. Os filtros de vários valores permitem que mais marcas sejam exibidas ao mesmo tempo.
    
    ![Dois menus suspensos, um com valor único para a categoria do produto e outro com vários valores para o ano da data do pedido.](/tableau/current/pt-br/pro/desktop/pt-br/Img/access_filters_dropdown.png)

Para mostrar um filtro, clique com o botão direito do mouse no campo que você deseja usar como um filtro e selecione Mostrar filtro.

![Menu de contexto para um campo no Painel de Dados com "Adicionar à planilha" selecionado.](/tableau/current/pt-br/pro/desktop/pt-br/Img/access_showfilter_date.png)

Para selecionar o modo de filtro, no menu suspenso do filtro, selecione Valor único (lista), Valor único (lista suspensa), Vários valores (lista) ou Vários valores (lista suspensa).

![Menu de contexto de filtro com uma lista de opções de filtro, incluindo valor único, valores múltiplos, somente valores relevantes, todos os valores no banco de dados, incluir valores e excluir valores.](/tableau/current/pt-br/pro/desktop/pt-br/Img/access_selectfiltertype.png)

Como o gráfico de linhas é uma lista de Valor único, a opção Todos pode ser removida do filtro. No menu suspenso do filtro, selecione Personalizar e desmarque a opção Mostrar "todos" os valores.

![Um menu de contexto de filtro com a opção "Mostrar 'Todos' os Valores" selecionada.](/tableau/current/pt-br/pro/desktop/pt-br/Img/access_hideshowall.png)

Isso reduz o nível de marcas na exibição para evitar a sobrecarga cognitiva para usuários do painel.

<table><tbody><tr><th style="text-align: left;">Menos acessível - excesso de marcas</th><th style="text-align: left;">Mais acessível - menos marcas na exibição</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/access_dashboard14.png" alt="Gráfico de linhas exibindo vendas mensais por tipo de produto, com linhas distintas para cada categoria de produto."></td><td><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/access_dashboard15.png" alt="Gráfico de linhas exibindo tendências de vendas mensais por categoria de produto, apresentando linhas distintas para acessórios, copiadoras, máquinas, telefones e tecnologia."></td></tr></tbody></table>

Para saber mais, consulte [Usar filtros para reduzir o número de marcas em uma exibição.](https://help.tableau.com/current/pro/desktop/pt-br/accessibility_create_view.htm#UseFiltersInViews)

Outra maneira de tornar a visualização mais fácil de ser usada é

### Adicionar legendas

Para adicionar clareza aos usuários, adicione um **Objeto de texto** a uma descrição do painel e instruções sobre como interagir, incluindo como usar filtros e legendas. Para adicionar um objeto de texto:

1. Pegue o Texto do menu Objetos e arraste-o para o painel.  
    ![Uma variedade de objetos de painel, incluindo texto, imagens, páginas da web, botões e extensões.](/tableau/current/pt-br/pro/desktop/pt-br/Img/access_dashboard16.png)
2. Use a janela **Editar texto** para adicionar um texto que explique o propósito do painel e como usá-lo.

Você também pode adicionar legendas de gráfico ao painel. O texto de legenda padrão fornece um resumo da exibição, mas é possível modificá-lo para fornecer um contexto melhor. Para fazer isso, clique em um gráfico do painel e selecione **Legenda** no menu suspenso **Mais opções**.

![Uma lista abrangente de ações que podem ser executadas em uma planilha dentro de um painel, como navegar até a planilha, duplicá-la, ajustar sua exibição, adicionar títulos, legendas, filtros ou marcadores, exibir o controle de página ou a barra de ferramentas de exibição, usar a planilha como um filtro, desconsiderar ações, configurá-la como flutuante, selecionar o contêiner de layout ou removê-la do painel.](/tableau/current/pt-br/pro/desktop/pt-br/Img/access_dashboard18.png)

Por fim, é possível atualizar os títulos das legendas para fazer referência aos gráficos associados e reduzir a quantidade de texto redundante que os leitores de tela consomem. Para fazer isso, clique duas vezes no título da legenda ou clique com o botão direito do mouse e selecione **Editar título** para adicionar ou editar um texto na janela **Editar título do filtro**.

O resultado é um painel que inclui uma explicação dele e das legendas do gráfico e elimina o texto redundante para os usuários.

![Um gráfico de barras e um gráfico de linhas exibem as vendas de Superloja por categoria de produto e região, e as vendas mensais por tipo de produto, respectivamente.](/tableau/current/pt-br/pro/desktop/pt-br/Img/access_dashboardafter.png)

## Publicar e inserir o painel

Após a criação das exibições, para torná-las compatíveis com as WCAG, faça o seguinte:

- Publique exibições no Tableau Server ou Tableau Cloud e, depois, insira a exibição em uma página da Web compatível com as WCAG. Para obter informações sobre como publicar uma exibição, consulte [Etapas abrangentes para publicar uma pasta de trabalho](https://help.tableau.com/current/pro/desktop/pt-br/publish_workbooks_howto.htm).
- A edição na Web não é compatível com exibições em conformidade com as WCAG. Sendo assim, as permissões para este tipo de edição devem ser desativadas na pasta de trabalho publicada.
- Nas exibições inseridas, oculte os botões de Exibições personalizadas, Assinaturas e Alertas na barra de ferramentas.
- Certifique-se de que os usuários tenham permissões para acessar as exibições inseridas e possam visualizar os dados subjacentes na janela Visualizar dados.

Para obter mais informações sobre cada uma dessas etapas, consulte [Publicar e inserir a exibição](https://help.tableau.com/current/pro/desktop/pt-br/accessibility_create_view.htm#Publish) em Criar exibições para acessibilidade.