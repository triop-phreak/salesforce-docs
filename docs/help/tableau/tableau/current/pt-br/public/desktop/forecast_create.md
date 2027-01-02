---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ef2a3ec8634b8aa115e987048042a4744bb69f55f046fdf25acf8cc42c8dde48
title: Como criar uma previsão
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/forecast_create.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/forecast_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 04166c1434be4ef41b0e10f066c6727828c6a878b15ce132c3ca9259401b7c72
description: Create a forecast in a view using a date dimension and a measure.
products:
  - Tableau Desktop
  - Tableau Public
---
[Pular para o conteúdo principal](#main-content)

# Criar uma previsão

Para criar uma previsão, sua exibição deve usar ao menos uma dimensão de data e uma medida.

Para ativar a previsão, clique com o botão direito do mouse (clique pressionando a tecla control no Mac) na visualização e escolha Previsão > Mostrar previsão, ou escolha Análise > Previsão > Mostrar previsão.

Cada um dos exemplos a seguir indica a estrutura que suporta a criação de uma previsão.

- O campo que deseja prever está na divisória Linhas e um campo de data contínua está na divisória Colunas.
- O campo que deseja prever está na divisória Colunas e um campo de data contínua está na divisória Linhas.
- O campo que deseja prever na divisória Linhas ou Colunas e as datas discretas estão na divisória Linhas ou Colunas. Pelo menos um dos níveis de data incluídos deve ser Year (Ano).
- O campo que você deseja prever está no cartão Marcas, e um conjunto de datas contínuas ou discretas está em Linhas, Colunas ou Marcas.

**Observação**: você também pode criar uma previsão quando nenhuma dimensão de data estiver presente, caso haja uma dimensão na exibição com valores inteiros. Consulte [Previsão quando não houver data na exibição](https://help.tableau.com/current/public/desktop/pt-br/forecast_no_date.htm).

Com a previsão ativada, o Tableau visualiza valores futuros estimados da medida, além dos valores históricos reais. Os valores estimados são mostrados, por padrão, em um tom mais claro que a cor usada para os dados históricos:

![Um gráfico de linhas representando tendências de vendas de 2011 a 2016.](/tableau/current/pt-br/public/desktop/pt-br/Img/forecast.png)

## Intervalos de previsão

A área sombreada na imagem acima mostra o intervalo de previsão de 95% da previsão. Ou seja, o modelo determinou que há 95% de chances do valor de vendas estar dentro da área sombreada para o período de previsão. Você pode configurar o percentil do nível de confiança para as faixas de previsão e se as faixas de previsão estão incluídas na previsão usando a configuração Mostrar intervalos de previsão na caixa de diálogo Opções de previsão:

![Um menu suspenso com opções para intervalos de previsão: 90%, 95% e 99%.](/tableau/current/pt-br/public/desktop/pt-br/Img/forecast_prediction_intervals.png)

Desmarque a caixa de seleção caso você não queira exibir faixas de previsão em previsões. Para definir o intervalo de previsão, selecione um dos valores ou insira um valor personalizado. Quanto mais baixo for o percentil do nível de confiança, mais estreitas serão as faixas de previsão.

A maneira como seus intervalos de previsão são exibidos depende do tipo de marca de suas marcas previstas:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Tipo de marca de previsão</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Intervalos de previsão exibidos usando-se</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Linha</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Faixas</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Forma, quadrado, círculo, barra ou pizza</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Caixas estreitas</td></tr></tbody></table>

No seguinte exemplo, os dados de previsão são indicados por círculos sombreados mais levemente, e os intervalos de previsão são indicados por linhas terminando em caixas estreitas:

![Um gráfico de dispersão exibindo o lucro por vendas nos anos fiscais de 2010 a 2015.](/tableau/current/pt-br/public/desktop/pt-br/Img/forecast_scatterplot.png)

## Como aprimorar previsões

Para cada valor de previsão, leve em consideração verificar a qualidade ou a precisão de sua previsão arrastando outra instância da medida de previsão do painel de Dados para a divisória Detalhe no cartão Marcas e, em seguida, clique com o botão direito do mouse no campo para abrir o menu de conteúdo, escolhendo uma das opções disponíveis:

![Um menu suspenso que exibe opções para editar a fórmula de previsão, visualizar os resultados da previsão e controlar a dica de ferramenta.](/tableau/current/pt-br/public/desktop/pt-br/Img/ForecastEnhance2.png)

Para obter as descrições dessas opções, consulte [Resultados do campo de previsão](https://help.tableau.com/current/public/desktop/pt-br/forecast_field_results.htm).

Você pode repetir o processo para adicionar tipos de resultados extras para cada valor de previsão. Consulte "Alteração do resultado da previsão" em [Resultados do campo de previsão](https://help.tableau.com/current/public/desktop/pt-br/forecast_field_results.htm) para obter informações sobre como alterar o tipo de resultado.

Ao adicionar esses tipos de resultados à divisória Detalhes, você adiciona informações sobre a previsão às dicas de ferramenta de todas as marcas baseadas em dados previstos.

![Uma previsão para abril de 2015 mostra vendas de US$ 54.753.](/tableau/current/pt-br/public/desktop/pt-br/Img/ForecastEnhance.png)