---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7de26fbc2469d394e4f809704e178e65e210c71345ea089d1a82ff917b2fc6b8
title: Alterar níveis de data
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/dates_levels.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/dates_levels.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 21bcc392267d48073b00ca3520f05f47ee7776d5e73a3ba611a1a528e2b229d7
description: Change the date level of a field-such as year, quarter, or month-on shelves in a view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Alterar níveis de data

Para alterar o nível de data de um campo, arraste-o para Linhas ou Colunas (ou outra divisória), clique no menu de contexto e selecione um nível.

Cada nível tem uma visualização para indicar o efeito da configuração.

![Selecione nível de dados.](/tableau/current/pt-br/public/desktop/pt-br/Img/date_level_selection.gif)

**Saiba mais**: para conceitos relacionados sobre datas, consulte [Datas no Tableau me deixam desesperado!](https://vizpainter.com/dates-in-tableau-make-me-want-to-tear-my-hair-out/) no blog [VizPainter](https://vizpainter.com/) do Visionário do Tableau, Josh Milligan. Para uma demonstração detalhada de como funcionam as partes e os valores da data, veja a apresentação em vídeo gratuita [A maior análise de todos os tempos: conquistando os cálculos de data](https://tc19.tableau.com/learn/sessions/greatest-all-time-analytics-conquering-date-calculations) (58 minutos).

No Tableau Desktop, as fontes de dados de cubo (multidimensionais) são compatíveis apenas com o Windows. Para datas de cubo (multidimensionais), os níveis disponíveis no menu de contexto são fornecidos pelos níveis definidos na hierarquia de datas.

## Configurações do nível de data

As configurações do nível de data são organizadas por seções para as partes da data e valores da data.

As partes da data fornecem dados agregados ao nível de uma parte específica de uma data. Por exemplo, o mês de maio para qualquer ano ou o oitavo dia de qualquer mês.

![menu suspenso com as seguintes opções de data destacadas: ano, trimestre, mês, dia e muito mais.](/tableau/current/pt-br/public/desktop/pt-br/Img/date_level_date_part.png)

_Partes da data_

Os valores da data fornecem a data real, truncada em um nível específico, como maio de 2015 ou 8 de maio de 2015.

![menu suspenso com os seguintes valores de data destacados: ano, trimestre, mês, número da semana, dia e muito mais.](/tableau/current/pt-br/public/desktop/pt-br/Img/date_level_date_value.png)

Valores da data (também conhecidos como datas truncadas ou truncamento de data)

Para obter o nível mais granular de detalhes, que também é conhecido como dados brutos ou dados de registro, você pode selecionar Data exata.

![menu suspenso com a opção de data exata destacada.](/tableau/current/pt-br/public/desktop/pt-br/Img/date_level_exact.png)

Data exata

Ao selecionar um nível específico, o Tableau executa um cálculo no campo de data. Suponha que uma linha específica na fonte de dados tenha uma entrada de data de 23/01/16. O ano é 2016, o trimestre é 1 porque janeiro cai no primeiro trimestre, e o número indicativo de semana é 4 porque 23 de janeiro cai na quarta semana.

A maneira como o nível de data é computado depende das propriedades de data configuradas para a fonte de dados. Para obter mais informações, consulte [Propriedades de data para uma fonte de dados](https://help.tableau.com/current/public/desktop/pt-br/date_properties.htm).

**Observação:** nem todos os níveis de data são sempre relevantes. Por exemplo, se o formato da data não incluir informações de tempo, como hora, minuto ou segundo, portanto essas opções não adicionará dados à sua exibição.

## Usar vários níveis de data na mesma visualização

Você pode trabalhar com datas em diferentes níveis de detalhes simultaneamente. Para fazer isso, clique no controle ![Um símbolo de adição.](/tableau/current/pt-br/public/desktop/pt-br/Img/symbol_plusminus.png) em um campo de data na exibição. Isso é conhecido como detalhamento de data. Por exemplo, se detalhar uma data discreta YEAR(Order Date), o Tableau adiciona um segundo campo à direita da data inicial, QUARTER(Order Date). Você pode continuar detalhando até chegar à maior granularidade do campo de data.

Também pode-se arrastar campos de datas até a divisória Linhas ou Colunas várias vezes para aninhá-las e detalhar nelas em diferentes níveis de detalhe.

Por exemplo, esta exibição detalha do nível de ano para também exibir o nível de trimestre.

![Um gráfico de linhas exibindo lucro e vendas por trimestre de 2012 a 2015.](/tableau/current/pt-br/public/desktop/pt-br/Img/dates_3.png)

Removendo um dos campos de data e, em seguida, selecionando Mês no menu de contexto do campo de data restante, você pode ver cada mês em todos os anos.

![Um gráfico de linhas que exibe lucro e vendas por mês.](/tableau/current/pt-br/public/desktop/pt-br/Img/dates_4.png)

Para exibir uma granularidade ainda maior, selecione Mês na seção inferior contínua do menu de contexto do campo.

![Um menu de contexto de campo com opções para filtrar dados por mês, trimestre, ano e muito mais.](/tableau/current/pt-br/public/desktop/pt-br/Img/dates_4point5.png)

Em seguida, o Tableau exibe as datas em todo o intervalo de anos disponíveis, em um nível mês a mês de granularidade.

![Um gráfico de linhas que exibe tendências de lucro e vendas.](/tableau/current/pt-br/public/desktop/pt-br/Img/dates_5.png)