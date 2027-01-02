---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 40612fb96b2318c90885496620461cfe3775cffcce782593447f8ecfdd695610
title: Criar filtros de datas relativas
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/public/desktop/qs_relative_dates.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/pt-br/qs_relative_dates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ba8c0e357f209aceb6dda08db2b12a2bd9aa2f99ea0201c1d377593b0545c3a6
description: Create relative date filters that dynamically show recent time periods.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Criar filtros de datas relativas

Os filtros de data relativa atualizam dinamicamente para mostrar um período em relação ao momento em que você abre a exibição, como a semana atual, o ano até agora ou os últimos 10 dias. Filtros de data relativos coordenam a criação de exibições que sempre mostram os dados mais recentes.

### Etapa 1: arraste um campo de data até a divisória filtros

Arraste um campo contínuo do painel Dados para a divisória Filtros. Na caixa de diálogo Filtrar campo, selecione Data relativa e Avançar.

![Caixa de diálogo de campo de filtro com opções para filtrar por data relativa ou intervalo de datas.](/tableau/next/pt-br/public/desktop/pt-br/Img/qs_relative_dates1.png)

### Etapa 2: selecione uma unidade de tempo

Na caixa de diálogo Filtro, selecione Datas relativas e a unidade de tempo para o filtro. Por exemplo, para mostrar apenas as últimas três semanas, selecione Semanas.

![Uma caixa de diálogo com opções para filtrar datas. Você pode filtrar por datas específicas ou datas relativas, como esta semana, semana passada ou semana que vem.](/tableau/next/pt-br/public/desktop/pt-br/Img/qs_relative_dates2.png)

### Etapa 3: defina o período de data

Use as opções na parte inferior da caixa de diálogo Filtro para especificar qual período de data será incluído na exibição. Por exemplo, para exibir as últimas três semanas, selecione Últimas e, em seguida, digite o número 3.

![Um menu suspenso com opções para filtrar por datas relativas, incluindo a semana anterior, futura ou atual.](/tableau/next/pt-br/public/desktop/pt-br/Img/qs_relative_dates3.png)

O intervalo de tempo específico selecionado é mostrado no canto superior direito da caixa de diálogo Filtro.

![Uma visualização filtrada para datas relativas de 26 de abril de 2015 a 2 de maio de 2015.](/tableau/next/pt-br/public/desktop/pt-br/Img/qs_relative_dates4.png)

**Observação:** os períodos de data “última” incluem a unidade de tempo atual completa, mesmo que algumas datas ainda não tenham ocorrido. Por exemplo, se você selecionar o último mês e a data atual for 7 de janeiro, o Tableau exibirá as datas de 1 a 31 de janeiro.

### Etapa 4: observar a atualização da exibição

A exibição agora será atualizada para mostrar sempre o intervalo de datas relativo que você escolheu.

![Um gráfico de linhas exibindo tendências de lucro ao longo da data do pedido.](/tableau/next/pt-br/public/desktop/pt-br/Img/qs_relative_dates5.png)

Uma vez criados, você pode mostrar filtros de data relativos na exibição como cartões. Consulte [Visualização de filtros interativos na exibição](https://help.tableau.com/v0.0/public/desktop/pt-br/filtering.htm#ShowFilter). Para confirmar a faixa de data específica, os usuários podem selecionar o menu no cartão de filtro:

![Uma visualização filtrada para datas relativas de 1 de janeiro de 2018 a 31 de dezembro de 2020.](/tableau/next/pt-br/public/desktop/pt-br/Img/qs_relative_dates6.png)