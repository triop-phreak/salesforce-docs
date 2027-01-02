---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d35ae5b17d76e8c1a72786aea8a2878199aea061db759add001ffe1c57374d8b
title: "Início rápido: gráficos de área"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/qs_area_charts.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/qs_area_charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 855fddfae077763450c33dd3f3759d5010acd3ca9d23ee4958dff06e4002c62d
description: "Quick start: create an area chart to show accumulated totals over time."
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Criar um gráfico de área

Um gráfico de área é um gráfico de linhas, onde a área entre a linha e o eixo é sombreada com uma cor. Estes gráficos normalmente são utilizados para representar os totais acumulados ao longo do tempo e são a forma convencional de exibir as linhas empilhadas.

Os principais elementos de um gráfico de área são:

- **Tipo de marca**: área
- **Divisória Colunas**: dimensão
- **Divisória Linhas**: medida
- **Cor**: dimensão

Você pode criar um gráfico de área com dimensões discretas ou contínuas.

- As dimensões _contínuas_ visualizam dados com um eixo linear e contínuo. Esses gráficos são úteis para exibir tendências e mudanças proporcionais, especialmente quando os pontos de dados não estão espaçados uniformemente.
- As dimensões _discretas_ visualizam dados com cabeçalhos discretos e categóricos. Esses gráficos são úteis para mostrar dados incrementais, como períodos fiscais.

Para saber mais sobre tipos de dados discretos e contínuos, consulte [Dimensões e medidas, azul e verde.](https://help.tableau.com/current/pro/desktop/pt-br/datafields_typesandroles.htm)

Para criar um gráfico de área, siga estas etapas:

1. Conecte-se a **Exemplo - Superloja** fonte de dados (se necessário, você pode baixá-la do [Página de dados de exemplo do Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Navegue até uma nova planilha.
3. No painel **Dados**, arraste Data do pedido até a divisória Colunas.
4. Na divisória Colunas, clique com o botão direito do mouse no campo ANO (Data do pedido) e selecione Mês.
    
    ![Menu de filtro com a opção Mês selecionada e destacada.](/tableau/current/pt-br/public/desktop/pt-br/Img/area_charts1.2.png)
5. No painel **Dados**, arraste Quantidade até a divisória Linhas.
6. Do painel **Dados**, arraste Modo de envio até Cor no cartão Marcas.
7. No cartão Marcas, clique no menu suspenso Tipo de marca e selecione Área.
    
    ![Tipos de gráficos de área mostrados no menu Marcas, com o tipo de Área selecionado.](/tableau/current/pt-br/public/desktop/pt-br/Img/area_charts2.png)

A visualização se atualiza no seguinte:

![Um gráfico de áreas empilhadas exibe o número de pedidos ao longo do tempo, segmentado pelo método de envio.](/tableau/current/pt-br/public/desktop/pt-br/Img/area_charts1.png)

Você pode adicionar formatação a um gráfico de área. Por exemplo, você pode editar a legenda da cor e ativar os rótulos de marcas e fronteiras. Para obter mais informações, consulte [Formatar no nível da planilha](https://help.tableau.com/current/public/desktop/pt-br/formatting_worksheet.htm).

Você também pode usar ações de destaque com gráficos de área. Por exemplo, selecionar uma cor na legenda ou ativar o destaque, destacará toda a área, em vez de apenas a linha. Para obter mais informações, consulte [Ações de destaque](https://help.tableau.com/current/public/desktop/pt-br/actions_highlight.htm).