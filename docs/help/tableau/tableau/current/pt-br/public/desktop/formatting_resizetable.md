---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5eedb3cbd29e6774de0a6b327ea427a38d2366e1157dbd6aa1878901a236c1ae
title: Redimensionar tabelas e células
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/formatting_resizetable.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/formatting_resizetable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: afb878ad50b25c0b72c36c65b9d4fca6c6c7a9e033717f9f781b1a4108285215
description: Resize tables, rows, columns, and cells to control how a view displays.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Redimensionar tabelas e células

O Tableau permite redimensionar o tamanho de linhas, colunas e células que compõem uma tabela. A melhor maneira de redimensionar sua tabela depende do tipo de exibição e dos componentes da tabela que você deseja redimensionar.

## Usar os comandos para redimensionar as linhas e as colunas

1. Em uma planilha no Tableau Desktop, selecione Formatar \> Tamanho da célula.  
    Em uma planilha no Tableau Cloud ou Tableau Server, expanda o menu Ajustar e selecione Tamanho da célula.  
    ![Menu para opções de ajuste na Web.](https://help.tableau.com/current/public/desktop/pt-br/Resources/Images/Formatting_web_fit_menu.png "Menu de ajuste expandido com opção de tamanho da célula.")
2. Escolha o comando Taller (mais alta), Shorter (mais baixa), Wider (mais larga) ou Narrower (mais estreita). Para aplicar rapidamente esses comandos, consulte [Atalhos para redimensionar linhas e colunas (Tableau Desktop)](https://help.tableau.com/current/public/desktop/pt-br/shortcut.htm#Shortcuts_rows_columns).

Por exemplo, na exibição abaixo, usamos os comandos Wider e Taller para torná-la mais legível.

![Uma tabela exibindo dados de vendas segmentados por região e trimestre.](/tableau/current/pt-br/public/desktop/pt-br/Img/cellsize1.png)

**Observação:** para um determinado campo, todos os membros terão a mesma largura e a mesma altura. Não é possível redimensionar membros de campo individuais.

## Redimensionar manualmente linhas e colunas

Para redimensionar manualmente as larguras ou alturas de cabeçalhos de linha e coluna ou eixos:

1. Coloque o cursor na borda vertical ou horizontal de um cabeçalho ou eixo.
2. Ao visualizar cursor de redimensionamento ![Ícone de arrastar no modo horizontal.](/tableau/current/pt-br/public/desktop/pt-br/Img/symbol_horizdrag.png) , clique e arraste a borda para esquerda e direita ou para cima e para baixo.

![Um gráfico que descreve como redimensionar manualmente uma coluna arrastando a borda para a direita ou esquerda.](/tableau/current/pt-br/public/desktop/pt-br/Img/format_manual1.png)

**Observação**: na edição na Web, as tabelas com muitos dados não mostram o cursor de redimensionamento. Para contornar isso e ajustar o tamanho da coluna: filtre os dados (como clicar com o botão direito do mouse e manter apenas um valor), redimensione a coluna conforme desejado e remova o filtro.

## Redimensionar uma tabela inteira

Você pode aumentar ou diminuir o tamanho de toda a tabela selecionando Maior ou Menor no menu Tamanho da célula. Por exemplo, para aumentar a largura das colunas e a altura das linhas da exibição mostrada abaixo, selecione Tamanho da Célula > Maior. Essa opção aumenta a largura e a altura dos painéis de uma forma visualmente adequada. Observe que o tamanho dos cabeçalhos da linha aumenta horizontalmente quando a tabela é redimensionada.

## Redimensionar células

Qualquer tabela criada no Tableau tem a célula como seu componente básico. Para uma tabela de texto, a célula é o que você esperaria. Ela é a interseção de uma linha e uma coluna, onde o texto é exibido.

No entanto, dependendo da exibição criada, a identificação da célula nem sempre é possível ou útil, como no caso de um gráfico de dispersão.

A manipulação de células para aprimorar a exibição de dados é útil quando as dimensões estão nos campos internos das divisórias Linhas e Colunas. Nesse caso, há dois atalhos que você pode selecionar no menu Formatar > Tamanho da célula:

- Célula quadrada – ajusta a exibição para que a célula tenha uma taxa de proporção de 1:1. Isso resulta em uma célula quadrada, que é útil para mapas de variações.
- Célula de texto – ajusta a exibição para que a célula tenha uma taxa de proporção de 3:1. Isso é útil para tabelas de texto.

Por exemplo, você pode visualizar a tabela de texto abaixo com a Célula quadrada e a Célula de texto aplicadas. A Célula de texto impõe uma taxa de proporção de célula de 3:1 e resulta em uma tabela compacta e de fácil leitura.

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><b>Célula quadrada</b></td><td><b>Célula de texto</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/cellsize4.png" alt="Uma tabela exibindo vendas por segmento e ano do pedido."></td><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/cellsize6.png" alt="Uma tabela que exibe dados de vendas em vários segmentos e anos."></td></tr></tbody></table>

O mapa de variações mostrado abaixo é modificado pela seleção de Célula quadrada no menu Formatar > Tamanho da célula. Isso impõe uma taxa de proporção de célula de 1:1 e resulta em uma tabela compacta e de fácil análise. Também é possível usar o controle deslizante Dimensionador no cartão Marcas para ajustar o tamanho de cada marca.

![Um mapa de variações que exibe vendas em todos os segmentos e trimestres de 2012 a 2015.](/tableau/current/pt-br/public/desktop/pt-br/Img/cellsize5.png)

Depois de alterar o tamanho da célula, use Ctrl+B e Ctrl+Shift+B para diminuir ou aumentar o tamanho da tabela enquanto mantém a taxa de proporção da célula. No Mac, os comandos do teclado são Command-B e Shift-Command-B.