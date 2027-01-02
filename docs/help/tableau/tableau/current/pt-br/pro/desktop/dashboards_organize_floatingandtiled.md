---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 016646339cbc4664aa608e3c428b8dee7e9f56df8d465481cabf7bed22353f08
title: Dimensionar e organizar seu painel
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/dashboards_organize_floatingandtiled.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/dashboards_organize_floatingandtiled.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d17cc6b5d622a5201fb9d66b5f51d4f0c0d5d56eb0ed07d97669c745d6dcae05
description: Size and lay out a dashboard using fixed sizing and floating or tiled layout containers.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Dimensionar e organizar seu painel

Depois que você criar um painel, é possível redimensioná-lo e reorganizá-lo de forma que funcione melhor para os usuários.

Para saber mais sobre as opções de estilo para os objetos de painel, consulte [Formatar objetos de painel.](https://help.tableau.com/current/pro/desktop/pt-br/Formatting_Dashboard_Objects.htm)

## Controlar o tamanho geral do painel

Uma prática recomendada é começar definindo o tamanho para que qualquer trabalho de layout comece no tamanho correto.

### Opções de tamanho do painel

<table><colgroup><col style="width: 20%;"><col style="width: 80%;"></colgroup><tbody><tr><td style="text-align: center;vertical-align: middle;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;"><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/dashboard_sizing_fixedsize.jpg" alt="Configuração do painel para corrigir o tamanho do contêiner."></td><td style="text-align: center;"><p style="text-align: left; vertical-align: middle"><strong>Tamanho fixo (padrão)</strong>: o painel continua no mesmo tamanho, independentemente do tamanho da janela usada para exibi-lo. Se o painel for maior do que a janela, ele se tornará rolável. Você pode escolher um tamanho predefinido ou especificar um tamanho personalizado.</p><p style="text-align: left;">Painéis de tamanho fixo permitem especificar a localização e a posição exatas do conteúdo no painel, o que poderá ser útil se houver objetos flutuantes.</p><p style="text-align: left;">Os painéis publicados que usam um tamanho fixo podem ser carregados mais rapidamente porque é mais provável que usem uma versão em cache no servidor. Para obter outras dicas de desempenho, consulte <a href="https://help.tableau.com/current/pro/desktop/pt-br/performance_tips.htm" class="xref">Otimizar o desempenho da pasta de trabalho</a>.</p></td></tr><tr><td style="text-align: center;vertical-align: middle;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;"><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/dashboard_sizing_range.jpg" alt="Faixa de dimensionamento do contêiner do painel."></td><td style="vertical-align: middle"><p><strong>Intervalo</strong>: o painel alterna entre os tamanhos mínimo e máximo especificados. Se a janela usada para exibir o painel for menor do que o tamanho mínimo, as barras de rolagem serão exibidas. Se forem mais largas do que o tamanho máximo, um espaço em branco será exibido.</p><p>Use esta configuração quando estiver projetando para dois tamanhos diferentes de exibição que precisam do mesmo conteúdo e têm formas semelhantes, como janelas pequenas e médias do navegador. O intervalo também funciona bem para painéis móveis com layouts verticais. (A largura pode ser alterada para diferentes larguras de dispositivos móveis, mas a altura é fixa para rolagem vertical.)</p></td></tr><tr><td style="text-align: center;vertical-align: middle;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;"><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/dashboard_sizing_automatic_115x112.jpg" style="width: 115;height: 112;" alt="Configuração do painel para redimensionar automaticamente para preencher a janela."></td><td style="vertical-align: middle"><p><strong>Automático</strong>: o painel é redimensionado automaticamente para preencher a janela na qual é exibido.</p><p>Use esta configuração se desejar que o Tableau faça qualquer redimensionamento. Para obter melhores resultados, use um layout de painel lado a lado (em vez de flutuante).&nbsp;O dimensionamento automático pode levar a resultados imprevisíveis em telas diferentes, portanto, use essa configuração com cuidado se não souber onde o painel será consumido.</p><p>Painéis com tamanhos variáveis precisam ser renderizados novamente a cada solicitação do navegador, podendo afetar o desempenho.</p></td></tr></tbody></table>

**Dica:** se usar o Tableau Desktop, consulte [Criar layouts de painel para tipos de dispositivo diferentes](https://help.tableau.com/current/pro/desktop/pt-br/dashboards_dsd_create.htm) para criar layouts exclusivos para computadores desktop, tablets e telefones. Além de se adaptar a diferentes tamanhos de tela, cada layout de dispositivo pode conter itens diferentes.

### Definir o tamanho geral do painel

- Em Tamanho, no Painel, selecione as dimensões do painel (como Navegador do desktop) ou o comportamento de dimensionamento (por exemplo, Tamanho fixo).
    
    ![Opções para redimensionar a largura e a altura do navegador do seu desktop.](/tableau/current/pt-br/pro/desktop/pt-br/Img/dashboard_resize1.png)

## Agrupar itens usando os contêineres de layout

Os contêineres de layouts permitem agrupar itens relacionados do painel para que você possa posicioná-los rapidamente. Quando você altera o tamanho e o posicionamento de itens dentro de um contêiner, outros itens do contêiner são ajustados automaticamente. Os contêineres de layouts também podem ser usados para formatação.

### Tipos de contêineres de layouts

Um contêiner de layouts horizontal redimensiona a largura de exibições e objetos contidos nele, e um contêiner de layouts vertical ajusta a altura.

<table><colgroup><col style="width: 50%;"><col></colgroup><tbody><tr><td><p><b>Contêiner de layouts horizontal</b></p><p>As duas exibições estão organizadas em um contêiner de layouts horizontais. <br><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/dashboard_layout_containers_horizontal.jpg" alt="Contêineres de layout de painel horizontal."></p></td><td><p><b>Contêiner de layouts vertical</b></p><p>As três exibições estão em um contêiner de layouts vertical. <br><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/dashboard_layout_containers_vertical.jpg" alt="Contêineres de layout de painel vertical."></p></td></tr></tbody></table>

### Adicionar um contêiner de layouts

1. Em Objetos no Painel, selecione Horizontal ou Vertical.
2. Arraste o contêiner ao painel.
    
    ![Seção Objetos do painel Painel com as opções horizontais e verticais destacadas.](/tableau/current/pt-br/pro/desktop/pt-br/Img/layout_container1.png)
3. Adicione exibições e objetos ao contêiner de layouts.
    
    ![Objetos arrastados para um contêiner de layout em uma visualização.](/tableau/current/pt-br/pro/desktop/pt-br/Img/layout_container2_494x662.png)

### Distribuir de maneira uniforme os itens de um contêiner de layout

1. Selecione o contêiner de layouts. Caso tenha dificuldade ao fazer a seleção, selecione um item individual do contêiner e escolha Selecionar o contêiner no menu de atalho.
2. Com o contêiner de layouts selecionado, escolha Distribuir de maneira uniforme no menu de atalhos:
    
    ![Um menu de contexto do contêiner do painel com opção para distribuir uniformemente os realces.](/tableau/current/pt-br/pro/desktop/pt-br/Img/dashboards_layout_container_evendistr.png)
    
    Os itens que já estão no contêiner de layouts e outros itens adicionados são organizados de modo uniforme.

### Redimensionar planilhas automaticamente nos contêineres de layouts

Se adicionar várias planilhas com dados relacionados a um contêiner de layouts, sempre que marcas forem selecionadas em uma planilha, você poderá redimensionar as planilhas relacionadas automaticamente.

Neste exemplo, quando uma marca é selecionada no mapa, o gráfico de barras é atualizado para exibir o lucro e as vendas dessa marca. Quando nenhuma marca é selecionada no mapa, ele se expande automaticamente para preencher o contêiner de layout.

<table><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td style="font-weight: bold;">Com marca selecionada</td><td style="font-weight: bold;">Sem uma seleção</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/layout_container_qs4.png" alt="Marca selecionada em um mapa e um gráfico de barras que exibe o lucro e as vendas da marca selecionada."></td><td><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/layout_container_qs5.png" alt="Mapas sem marcas selecionadas preenchem automaticamente o contêiner de layout."></td></tr></tbody></table>

1. Adicione várias planilhas com dados relacionados a um contêiner de layouts.
2. No menu suspenso da planilha que deseja expandir, escolha Usar como filtro.
    
    ![Menu de contexto para uma planilha com a opção Usar como filtro selecionada.](/tableau/current/pt-br/pro/desktop/pt-br/Img/layout_container_qs3.png)
3. Escolha Painel > Ações e clique duas vezes no filtro gerado que você de criar.
4. Na seção Planilhas de destino da caixa de diálogo Editar ação de filtro, selecione as outras planilhas no contêiner de layouts.
5. Para controlar como as planilhas de destino são redimensionadas quando nenhuma marca estiver selecionada na planilha de origem, selecione uma das seguintes opções:
    
    - Mostrar todos os valores retorna as planilhas de destino ao seu tamanho original, mostrando todos os dados.
    - Excluir todos os valores recolhe as planilhas de destino sob seus títulos, ocultando todos os dados.

### Remover um contêiner de layouts para editar os itens que ele contém de forma independente

1. Selecione o contêiner no painel ou na área da Hierarquia de itens do painel Layout.
2. No menu suspenso na parte superior do contêiner, selecione Remover contêiner.

## Colocar lado a lado itens do painel ou torná-los flutuantes

### Layouts lado a lado e flutuantes

Cada objeto, contêiner de layouts e exibição que você coloca em um painel tem um layout lado a lado (o padrão) ou flutuante.

<table><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><b>Layout lado a lado</b></td><td><b>Layout flutuante</b></td></tr><tr><td>Os itens lado a lado não se sobrepõem; eles se tornam parte de uma grade de camada única que é redimensionada com base no tamanho geral do painel.</td><td>Os itens flutuantes podem ser sobrepostos a outros objetos. No exemplo abaixo, um mapa flutua sobre exibições lado a lado.</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/dashboard_layout_tiled.jpg" alt="Contêineres de layout de painel em mosaico."></td><td><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/dashboard_layout_floating.jpg" alt="Contêineres de layout de painel flutuante."></td></tr><tr><td>&nbsp;</td><td>Para obter melhores resultados, dê a objetos e visualizações flutuantes um tamanho e posição fixos em um painel de tamanho fixo.</td></tr></tbody></table>

### Tornar um novo item flutuante ou colocá-lo lado a lado

1. Em Objetos na guia Painel, clique na opção de layout que deseja usar: Flutuante ou Lado a lado.
    
    ![Opções de menu para layouts em mosaico ou flutuantes.](/tableau/current/pt-br/pro/desktop/pt-br/Img/dashboards_organize_switch2.png)
2. Arraste a exibição ou objeto até o painel à direita.

**Dica**: é possível atribuir um layout flutuante a um item, pressionando a tecla **Shift** no teclado enquanto arrasta-o até o painel.

### Alternar um item existente de lado a lado para flutuante

1. Selecione o item no painel.
2. No menu de atalho do item, selecione Flutuante:
    
    ![Um menu suspenso exibe a opção Flutuante.](/tableau/current/pt-br/pro/desktop/pt-br/Img/dashboards_organize_switch1.png)

## Dimensionar, posicionar, reordenar e renomear itens individuais do painel

### Definir o tamanho e a posição de um item

Se quiser um alto grau de controle em relação à posição, escolha Tamanho fixo, em seguida, defina o tamanho e a posição de cada item no painel Layout.

1. Selecione o item do painel que deseja posicionar e dimensionar. No painel Layout, o nome do item aparece em Item selecionado.
    
    ![Uma caixa de diálogo Layout para definir a posição de um item selecionado.](/tableau/current/pt-br/pro/desktop/pt-br/Img/dashboards_organize_position.png)
    
    **Dica:** para alternar entre os painéis Layout e Painel, pressione a tecla T.
2. Defina a posição **x** do item e a **y** em pixels como uma compensação do canto superior esquerdo do painel. Por exemplo, para colocar um objeto no canto superior esquerdo do painel, especifique x = 0 e y = 0.
    
    Os valores inseridos podem ser positivos ou negativos, mas devem ser números inteiros.
3. Para redimensionar um item, clique e arraste-o no painel. Também é possível usar as configurações em Tamanho.
4. Para ocultar o título do item selecionado, desmarque a caixa de seleção Mostrar título. (A caixa de seleção similar a Mostrar título do painel na guia Painel controla o título do painel em geral.)

**Dica:** para posicionar itens flutuantes rapidamente, pressione as teclas de seta para mover 1 pixel ou as teclas Shift + seta para mover 10 pixels. Para redimensionar itens rapidamente, adicione Alt (Windows) ou Option (macOS) a esses atalhos.

### Alinhar itens a uma grade

Para apresentar um design visualmente consistente, organize e dimensione os itens do painel em uma grade.

![Configurações do painel para alinhar itens com uma grade.](/tableau/current/pt-br/pro/desktop/pt-br/Img/dashboard_grid.png)

1. Escolha Painel > Mostrar grade.
2. Para alterar o tamanho da grade, escolha Painel > Opções de grade.

**Dica:** para ativar e desativar a grade rapidamente, pressione a tecla G.

### Reordenar objetos

A área hierarquia do item no painel Layout permite alterar rapidamente como os objetos são dispostos em camadas e agrupados em seu painel. Os itens mostrados no topo da lista estão na frente enquanto os itens no fim da lista estão atrás.

#### Reordenar qualquer objeto no Tableau Cloud e no Tableau Server

No Tableau Cloud e no Tableau Server, você pode reordenar os objetos lado a lado e flutuantes na hierarquia. Você também pode arrastar itens dentro de seus contêineres atuais e para outros contêineres em qualquer nível. Isso permite aninhar itens com mais flexibilidade do que editar na tela, o que limita a colocação de objetos no contêiner mais interno.

![Reordene objetos flutuantes e em mosaico na hierarquia.](/tableau/current/pt-br/pro/desktop/pt-br/Img/dashboard_drag_hierarchy.gif)

#### Reordenar objetos flutuantes no Tableau Desktop

No Tableau Desktop, você pode arrastar itens flutuantes no nível superior da hierarquia para alterar como eles se sobrepõem.

![Um menu suspenso exibe a opção para selecionar um layout em mosaico.](/tableau/current/pt-br/pro/desktop/pt-br/Img/dashboards_organize_layout.png)

### Renomear itens

Para diferenciar melhor os itens do painel, é possível renomeá-los.

Na área Hierarquia de itens do painel Layout, clique com o botão direito do mouse em um item e escolha Renomear item do painel. No painel, esse comando também está disponível por meio do menu suspenso de cada objeto.

![Menu de contexto para opção de destaque do contêiner do painel para renomear item do painel.](/tableau/current/pt-br/pro/desktop/pt-br/Img/dashboard_rename_item.png)

## Integrar visualmente elementos com transparência

Os elementos transparentes criam uma aparência mais integrada em seus painéis, revelando objetos e imagens subjacentes.

**Dica:** para criar uma imagem de fundo exibida através de elementos transparentes flutuantes, adicione um objeto de imagem como o único item lado a lado. [Painéis de tamanho fixo](#Dashboard_Size_Options) garanta que os elementos flutuantes mantenham uma relação visual consistente com a imagem, independente do tamanho da tela.

![Uma imagem de fundo do painel que aparece através de elementos transparentes flutuantes,](/tableau/current/pt-br/pro/desktop/pt-br/Img/dashboard_transparent_sheet.png)

### Tornar os fundos das planilhas transparentes

1. Em seu painel, selecione a planilha.
2. Selecione Formatar > Sombreamento, clique no menu Planilha e selecione Nenhum para a cor de fundo.
    
    Se a planilha parecer opaca, altere a cor de fundo para Nenhum para o painel, objeto ou contêiner de layout subjacente. Você pode ajustar rapidamente esses itens na guia Layout do painel.
3. Para integrar suavemente uma planilha transparente com outros itens do painel, selecione Formatar > Bordas e Formatar > Linhas, em seguida remover as bordas e linhas ou alterar suas cores.

#### Etapas adicionais de mapas transparentes

1. Selecione Formatar > Sombreamento, clique no menu Painel e selecione Nenhum para a cor de fundo.
2. Selecione Mapa > Camadas de mapa e desmarque a camada Base opaca. Em seguida, para tornar os mapas transparentes mais nítidos ao reduzir, selecione a camada Litoral.
    
    Dependendo do estilo do mapa, também pode ser necessário testar a ativação ou desativação de outras camadas.

#### Tornar uma planilha parcialmente transparente

1. No painel Layout do painel, selecione a planilha.
2. Clique na Cor de fundo e defina a cor e a opacidade.

### Tornar flutuantes legendas, filtros, destaques e parâmetros transparentes

Para conectar filtros, parâmetros e destaques visualmente a dados relacionados, torne esses itens, que são transparentes por padrão, flutuantes. O texto sempre permanece totalmente opaco, mantendo a legibilidade.

![Uma caixa de filtro com fundo transparente.](/tableau/current/pt-br/pro/desktop/pt-br/Img/format_transparent_example.png)

Se um objeto flutuante continuar exibindo uma cor, verifique estas configurações nos níveis de objeto e de planilha:

- Selecione o objeto e, na guia Layout, clique na cor de Fundo e escolha Nenhuma.
- Clique no menu Formatar e escolha Legendas, Filtros, Destaques ou Parâmetros. Em seguida, no painel Formatar à esquerda, escolha Sombreamento > Nenhum.
    
    ![Opções de formatação para cor de fundo.](/tableau/current/pt-br/pro/desktop/pt-br/Img/format_transparent_shading.png)

Para obter mais informações, consulte [Formatar no nível da planilha](https://help.tableau.com/current/pro/desktop/pt-br/formatting_worksheet.htm).

## Outros artigos nesta seção