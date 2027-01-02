---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7bc3f8591aa25406fd45ef75310d57bad617fa765ad76bb3a15cbf3b5209a533
title: Adicionar anotações
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/annotations_annotations_add.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/annotations_annotations_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c99c19524b7dc8ca7c246cd0ecbd0c10f4fed65b3be9d660526d9a8f400105c7
description: Add, edit, and format annotations to call out specific marks, points, or areas in a visualization.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Adicionar anotações

É possível adicionar anotações a visualizações para destacar uma marca, um ponto específico, como uma localização em um mapa, ou uma área, como um cluster de marcas de dispersão.

**Observação**: na criação na Web, é possível criar e excluir anotações clicando com o botão direito do mouse na exibição (em uma planilha ou painel) e selecionando um ponto ou uma anotação de marca. Clique novamente com o botão direito do mouse na anotação para editá-la ou removê-la. No momento, as anotações de formatação e movimentação não são suportadas na Web.

Para adicionar e formatar outros elementos de texto em uma visualização, consulte [Formatar partes individuais da exibição](https://help.tableau.com/current/public/desktop/pt-br/formatting_specific_titlecaption.htm).

## Adicionar uma anotação

Para adicionar uma anotação na visualização:

1. Em uma planilha, clique com o botão direito do mouse (clique pressionando a tecla Control no Mac) em um ponto de dados ou em um ponto na visualização onde deseja adicionar a anotação, selecione Anotar e, em seguida, escolha o tipo de anotação.
    
    Existem três tipos de anotações no Tableau:
    
    - Marca - selecione esta opção para adicionar uma anotação associada à marca selecionada. Esta opção só estará disponível se o ponto de dados (marca) for selecionado.
    - Ponto - selecione esta opção para anotar um ponto específico na exibição.
    - Área - selecione esta opção para anotar uma área na visualização, como um cluster de exceções ou uma região de destino.
2. Na caixa de diálogo Editar anotações, digite o texto que deseja mostrar na anotação.  
      
    Use menu Inserir para inserir variáveis dinâmicas no texto de anotação. Por exemplo, a anotação pode exibir valores de dados que são atualizados quando os dados subjacentes mudam. As variáveis dinâmicas disponíveis são dependentes do que você estiver anotando, seja uma marca, um ponto ou uma área.
3. Ao terminar, clique em OK.
    
    A visualização é atualizada com a anotação.
    
    ![O processo para anotar uma marca.](/tableau/current/pt-br/public/desktop/pt-br/Img/annotate1.gif)

## Editar uma anotação

Para editar uma anotação:

1. Clique com o botão direito do mouse (clique pressionando a tecla Control no Mac) na anotação da visualização e selecione Editar.
2. Na caixa de diálogo Editar anotação, edite o texto da anotação e clique em **OK**.
    
    ![O processo para editar uma anotação de marca.](/tableau/current/pt-br/public/desktop/pt-br/Img/annotate2.gif)

## Reorganizar uma anotação

Após adicionar uma anotação, é possível movê-la, redimensioná-la, ajustar a linha e mover o texto. Cada tipo de anotação pode ser reorganizado e modificado de diferentes formas. Esta seção discute como reorganizar, redimensionar e modificar cada tipo de anotação.

Anotações de marca

Ao selecionar uma anotação de marca, o corpo e a linha serão selecionados e várias alças de redimensionamento serão exibidas. Use essas alças para redimensionar o corpo e a linha.

![Redimensionar marca na caixa selecionada.](/tableau/current/pt-br/public/desktop/pt-br/Img/resize_mark1.png)

#### Para reposicionar o corpo

- Clique e arraste o corpo da anotação selecionada para uma nova posição.
    
    ![Redimensionar marca na caixa selecionada.](/tableau/current/pt-br/public/desktop/pt-br/Img/resize_mark2.png)

#### Para redimensionar o corpo

- Clique e arraste as alças de redimensionamento do corpo para a esquerda e direita. O texto e a altura serão automaticamente ajustados de acordo com a largura do corpo.
    
    ![Ícone de alça de redimensionamento de caixa na caixa selecionada, com opção de redimensionar a caixa para a esquerda ou direita.](/tableau/current/pt-br/public/desktop/pt-br/Img/resize_mark4.png)

#### Para redimensionar a linha

- Clique e arraste a alça de redimensionamento da linha ![Ícone de alça de texto.](/tableau/current/pt-br/public/desktop/pt-br/Img/resize_mark5.png)
    
    ![Uma caixa selecionada sendo redimensionada.](/tableau/current/pt-br/public/desktop/pt-br/Img/resize_mark6.png)

Anotações de ponto

Uma anotação de ponto marca um ponto específico na exibição, como uma linha de referência ou um valor em um eixo. As anotações de ponto são exibidas como texto com uma linha. Quando você selecionar uma anotação de ponto, várias alças de redimensionamento serão exibidas. Use essas alças para reposicionar e redimensionar o corpo e a linha.

![Uma visualização com uma caixa de anotação de pontos.](/tableau/current/pt-br/public/desktop/pt-br/Img/resize_point1.png)

#### Para reposicionar o corpo:

- Clique e arraste o corpo da anotação selecionada para uma nova posição. Enquanto o corpo é movido, a linha é automaticamente redimensionada para que continue a apontar para o ponto específico selecionado.
    
    ![Ícones reposicionando o corpo de uma caixa.](/tableau/current/pt-br/public/desktop/pt-br/Img/resize_point2.png)

#### Para redimensionar o corpo:

- Clique e arraste as alças de redimensionamento laterais ![Ícone de alça de redimensionamento de caixa.](/tableau/current/pt-br/public/desktop/pt-br/Img/resize_mark3.png) esquerda e direita. O texto e a altura serão automaticamente ajustados de acordo com a largura do corpo.
    
    ![Uma caixa de texto com o corpo sendo redimensionado.](/tableau/current/pt-br/public/desktop/pt-br/Img/resize_point3.png)

#### Para mover o ponto de extremidade da linha:

- Clique e arraste o ponto final da linha ![Ícone de alça de redimensionamento de caixa.](/tableau/current/pt-br/public/desktop/pt-br/Img/resize_mark3.png) de modo que aponte para a nova localização.
    
    ![Uma caixa de texto sendo redimensionada com o ponto final da linha. ](/tableau/current/pt-br/public/desktop/pt-br/Img/resize_point4.png)

Anotações de área

Uma anotação de área é uma forma de destacar ou chamar a atenção de uma área na exibição. As anotações de área não são associadas a nenhuma marca específica; de fato, essas anotações são normalmente usadas para chamar a atenção de várias marcas. Ao selecionar uma anotação de área, várias alças de redimensionamento e duas alças de texto serão exibidas. Use essas alças para reposicionar e redimensionar a caixa e o texto.

![Um gráfico de dispersão com uma caixa vermelha que destaca um conjunto de pontos de dados.](/tableau/current/pt-br/public/desktop/pt-br/Img/resize_area1.png)

#### Para reposicionar a caixa

- Clique e arraste a caixa da anotação selecionada para uma nova posição.

![Um diagrama de uma anotação de área destacando um conjunto de pontos de dados.](/tableau/current/pt-br/public/desktop/pt-br/Img/resize_area2.png)

#### Para redimensionar a caixa

- Clique e arraste uma das alças de redimensionamento da caixa ![Ícone de alça de redimensionamento de caixa.](/tableau/current/pt-br/public/desktop/pt-br/Img/resize_mark3.png)

![Um gráfico de dispersão com uma caixa vermelha que destaca um conjunto de pontos de dados, com a caixa sendo redimensionada no canto inferior direito.](/tableau/current/pt-br/public/desktop/pt-br/Img/resize_area3.png)

#### Para reposicionar o texto

- Clique e arraste a alça de texto central ![Ícone de alça de texto.](/tableau/current/pt-br/public/desktop/pt-br/Img/resize_mark5.png) para uma nova posição.

![Um gráfico de dispersão com uma caixa vermelha que destaca um conjunto de pontos de dados, com pontos na caixa mostrando onde você pode arrastar para redimensionar.](/tableau/current/pt-br/public/desktop/pt-br/Img/resize_area4.png)

#### Para redimensionar a largura do texto

- Clique e arraste a alça de texto à direita ![Ícone de alça de texto.](/tableau/current/pt-br/public/desktop/pt-br/Img/resize_mark5.png) para a esquerda e para a direita. A altura do texto será automaticamente ajustada de acordo com a largura.

![Um gráfico de dispersão com uma caixa vermelha que destaca um conjunto de pontos de dados e uma caixa de título que está sendo arrastada para a direita para redimensionar.](/tableau/current/pt-br/public/desktop/pt-br/Img/resize_area5.png)

## Formatar anotações

É possível modificar o texto, o corpo e a linha de uma anotação. Por exemplo, é possível especificar se o corpo deve ser uma caixa, uma borda simples ou se não deve aparecer. Além disso, é possível especificar se as linhas nas anotações de marca e ponto terminam com uma seta, um ponto ou com uma linha simples.

**Para formatar anotações:**

1. Selecione uma ou mais anotações, clique com o botão direito do mouse (clique pressionando a tecla Control no Mac) em uma das anotações selecionadas e, em seguida, escolha Formatar.
    
    O painel Formatar é exibido à esquerda da área de trabalho, sobre o painel **Dados**.
2. No painel Formatar, use as listas suspensas para especificar propriedades de fonte, alinhamento de texto, estilo de linha e sombreamento.
    
    ![O processo para editar uma anotação de marca.](/tableau/current/pt-br/public/desktop/pt-br/Img/annotate3.gif)

## Remover uma anotação

Para remover anotações da visualização:

1. Selecione uma ou mais anotações na visualização.
2. Clique com o botão direito do mouse (clique pressionando a tecla Control no Mac) em uma das anotações selecionadas e escolha Remover.

## Consulte também

[Mostrar, ocultar e formatar rótulos de marca](https://help.tableau.com/current/public/desktop/pt-br/annotations_marklabels_showhideworksheet.htm)