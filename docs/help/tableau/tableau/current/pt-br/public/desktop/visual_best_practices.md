---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d6f507dcbb7eb6bbbec03cad815824505fbb5858272a0c0fffdb5fc8a7ae3fa4
title: Práticas visuais recomendadas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/visual_best_practices.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/visual_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e9eaa672f72878e93c8b7c836f3655a17d897ad2294e6fce357613e9bee37ebe
description: Apply visual best practices for fonts, colors, and layout in Tableau.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Práticas visuais recomendadas

As fontes, cores, sombras, alinhamento, bordas e linhas dos gráficos na visualização são partes importantes da sua análise e da história que deseja contar. Os produtos do Tableau foram projetados para que você possa criar visualizações incríveis que utilizam as práticas recomendadas por padrão, para que você não precise pensar em coisas como fontes e cores (a não ser que queira).

Se quiser personalizar, você pode controlar o visual de quase todos os elementos visíveis em uma planilha. Este artigo descreve as dicas e as melhores práticas sobre aparência que você deve ter em mente durante a personalização, do fluxo de trabalho ideal até como aproveitar ao máximo as dicas de ferramentas.

## Formatar do menor para o maior

Ao alterar a aparência de seu trabalho, use um fluxo de trabalho "do maior para o menor". Comece formatando as fontes e os títulos no nível da pasta de trabalho e então siga para o nível da planilha. Deixe por último as partes individuais de uma exibição. Uma pasta de trabalho é o maior "contêiner" possível para formatar alterações e realizar alterações no nível de pasta de trabalho poupará tempo.

![Caminho de formatação da barra de ferramentas de navegação para o menu Formatar pasta de trabalho.](/tableau/current/pt-br/public/desktop/pt-br/Img/format_workbook1.png)

Consulte [Formatar no nível da pasta de trabalho](https://help.tableau.com/current/public/desktop/pt-br/formatting_workbook.htm), [Formatar no nível da planilha](https://help.tableau.com/current/public/desktop/pt-br/formatting_worksheet.htm) e [Formatar texto e números](https://help.tableau.com/current/public/desktop/pt-br/formatting_specific.htm) para obter detalhes.

## Alterar a cor com um objetivo

Se quiser alterar as cores usadas na sua visualização, o Tableau facilita: basta clicar no cartão Cor e em Editar cores. Por exemplo, se quiser enfatizar um dado mais importante. Use cores neutras com apenas uma cor vibrante para destacar a informação que deseja que chame a atenção. Se quiser que as cores correspondam às cores da marca da sua empresa, é possível criar uma paleta personalizada. Consulte [Criar paletas de cores personalizadas](https://help.tableau.com/current/public/desktop/pt-br/formatting_create_custom_colors.htm) para ver as etapas.

Ao mudar as cores, tenha as seguintes práticas recomendadas em mente.

#### Campos discretos e paletas categóricas

Os campos discretos são os campos que apresentam valores únicos. Um exemplo é o campo nome do cliente. O Tableau associa automaticamente os campos discretos com paletas _categóricas_, que apresentam cores projetadas para se diferenciarem umas das outras e, ao mesmo tempo, trabalharem bem juntas na visualização como um todo.

![A janela Editar cores permite selecionar itens de dados e aplicar uma paleta de cores. A cor roxa está selecionada.](/tableau/current/pt-br/public/desktop/pt-br/Img/color4.png)

#### Alterar cores de campos individuais

Após selecionar uma paleta categórica, é possível alterar manualmente as cores associadas a campos específicos.

1. Na caixa de diálogo Editar cores, clique duas vezes (Clique em Control no Mac) nos campos do painel Selecionar item de dados.
2. A paleta de cores do seu sistema operacional será aberta, permitindo que defina uma nova cor para o item selecionado.

#### Campos contínuos e paletas quantitativas

Com os campos contínuos, os valores dos campos fazem parte de um todo (como as vendas ao longo do tempo). O Tableau associa automaticamente esses campos a paletas _quantitativas_, nas quais as cores são distribuídas ao longo de um contínuo ou de um intervalo. Se os valores do campo são positivos, uma única cor é a melhor opção:

![A soma do item da legenda de vendas mostra uma faixa de cor azul que varia do azul claro na extremidade inferior, começando em US$ 545, até o azul escuro na extremidade superior, terminando em US$ 105.643.](/tableau/current/pt-br/public/desktop/pt-br/Img/color5.png)

Se o campo apresenta valores negativos e positivos, escolha um intervalo de duas cores:

![Editar cores para a janela de medida Lucro com uma paleta de cores Automática selecionada.](/tableau/current/pt-br/public/desktop/pt-br/Img/color6.png)

## Limitar cores

Usadas corretamente, as cores podem melhorar a análise. Cores em excesso podem criar uma sobrecarga visual para seus usuários e impedir a análise. Na exibição abaixo, as barras empilhadas representam as assinaturas de telefone celular e a linha de tendência é o uso da Internet ao longo do tempo. Na primeira imagem, os Anos ficam na divisória Cores. Observe como é difícil escolher a linha de tendência entre todas as outras cores e como é fácil detectar a linha de tendência na segunda imagem, onde existem apenas duas cores.

![O painel tem muitos valores para cores.](/tableau/current/pt-br/public/desktop/pt-br/Img/dashboard_best_practice2.gif)  
Clique na imagem para reproduzi-la.

## Usar fontes que otimizem a legibilidade on-line  

As fontes na família tipográfica do Tableau foram projetadas para trabalhar com as visualizações de dados e otimizadas para legibilidade em tamanhos pequenos. As visualizações do Tableau as utilizam por padrão.

![Um menu mostrando diferentes fontes disponíveis para escolha no menu Fonte, com a família de fontes do Tableau destacada.](/tableau/current/pt-br/public/desktop/pt-br/Img/format_font_best_practices.png)

Se precisar utilizar uma fonte diferente, escolha uma que otimize a legibilidade on-line, como:

- Arial
- Trebuchet MS
- Verdana
- Times New Roman
- Lucida sans

## Reforçar sua história com as dicas de ferramentas  

As pessoas que visualizam seu painel usarão intuitivamente o mouse para explorar as marcas, e isso faz com que as dicas de ferramentas apareçam. As dicas de ferramentas aparecem por padrão na maioria das exibições e são uma ótima maneira de reforçar a história dos dados. Você pode personalizar suas dicas de ferramenta clicando em Planilha > Dicas de ferramenta.

Por exemplo, aqui está uma dica de ferramenta para uma exibição nas visualizações de página de um site:

![Dica de ferramenta em um gráfico de linhas.](/tableau/current/pt-br/public/desktop/pt-br/Img/tooltip_best_practice1.jpg)

Veja abaixo um exemplo de como a dica de ferramenta acima pode ser reescrita e formatada para destacar o que é importante para as pessoas que observam essa exibição:

![Dica de ferramenta em um gráfico de linhas.](/tableau/current/pt-br/public/desktop/pt-br/Img/tooltip_best_practice2.jpg)

Você também pode reescrever suas dicas de ferramenta para contar uma mini-história. Por exemplo, aqui está uma dica de ferramenta sobre o número de plataformas de petróleo na Itália.

![Dica de ferramenta em um gráfico de linhas.](/tableau/current/pt-br/public/desktop/pt-br/Img/tooltip_best_practice3.jpg)

No exemplo a seguir, a dica de ferramenta é reescrita como uma frase e os elementos-chave estão em negrito para chamar a atenção do visualizador.

![Dica de ferramenta em um gráfico de linhas.](/tableau/current/pt-br/public/desktop/pt-br/Img/tooltip_best_practice4.jpg)

## Considerar seus eixos

Por padrão, o intervalo de eixos no Tableau se ajusta automaticamente com base nos dados disponíveis na visualização. Contudo, a filtragem e outras ações podem alterar o intervalo de eixos. Se quiser criar uma comparação específica entre duas visualizações, alterar os intervalos de eixos pode tornar a análise mais difícil para os usuários. Se for o caso, é possível configurar o eixo para um intervalo fixo específico. Para acessar as etapas de como fazer isso, consulte [Exemplos: usar intervalos de eixos diferentes (uniforme, independente, fixo)](https://help.tableau.com/current/public/desktop/pt-br/formatting_editaxes.htm#Examples).

Caso esteja trabalhando com dados que possuem um intervalo muito abrangente, um eixo fixo pode não ser prático. Se for o caso, acrescente linhas de grade à visualização. As linhas de grade podem ajudar a orientar os usuários quando o eixo se ajustar automaticamente. Consulte [Formatar linhas](https://help.tableau.com/current/public/desktop/pt-br/formatting_worksheet.htm#Format_lines_) para obter mais informações.