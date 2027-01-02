---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 625dda21959ba21ea96ae84b55902450ae5f1332325ae343229259594ef674c4
title: Escolha o tipo de história certa para sua história com dados do Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/data_stories_story_types.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/data_stories_story_types.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ba2023217d8712bf0558be3b836b9f668b107957aa2bb0ff4b63a04663feb3f9
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Escolha o tipo de história certa para sua história com dados do Tableau Desktop

**Mudanças importantes para Histórias de dados do Tableau**

As Histórias de dados do Tableau serão descontinuadas em Tableau Desktop, Tableau Cloud e Tableau Server em janeiro de 2025 (2025.1). Com os avanços nas tecnologias de linguagem natural, estamos desenvolvendo uma interface aprimorada que tornará mais fácil fazer perguntas sobre seus dados e ficar por dentro das mudanças. Para obter mais informações, veja [Como o Tableau Pulse com tecnologia Tableau AI está reimaginando a experiência de dados](https://www.tableau.com/pt-br/blog/tableau-pulse-and-tableau-ai)

Ao [Adicionar Histórias com dados do Tableau a um painel](https://help.tableau.com/current/public/desktop/pt-br/data_stories_create.htm), é importante escolher o tipo certo de história para seus dados. Você quer sua história sobre tendências ao longo do tempo? Ou você quer sua história sobre dois valores que você está comparando? Para ajudar você a contar a história certa, este tópico descreve os diferentes tipos de histórias, incluindo um exemplo de cada tipo de história.

## Contínuo

Histórias contínuas são melhores para analisar tendências ou progresso ao longo do tempo.

Quando você cria uma história contínua, ela inclui conteúdo para desempenho, segmentos, volatilidade e linhas de tendência. A história também inclui análise de contribuição e correlação para histórias que usam mais de uma dimensão. Para usar uma história contínua, sua planilha deve ter:

- 1 dimensão que tem entre 1 e 10 medidas
- 2 dimensões e até 3 medidas

O exemplo a seguir é uma história contínua para um gráfico de linhas que tem uma única dimensão e várias medidas:

![Gráficos de três linhas com um exemplo de história contínua](/tableau/current/pt-br/public/desktop/pt-br/Img/data_stories_continuous.png)

## Discreto

Histórias discretas são melhores para comparar valores e entender a distribuição de dados em cada valor. Quando você cria uma história discreta, ela inclui conteúdo sobre a distribuição e agrupamentos ou clusters nos dados. E a história inclui análise de contribuição para planilhas que usam várias dimensões.

Considere usar uma história discreta quando quiser:

- Entenda os direcionadores de seus principais indicadores de desempenho (KPIs) em relatórios de vendas.
- Identifique e entenda os valores discrepantes rapidamente durante a descoberta de dados.
- Identifique tendências que não são facilmente observáveis no visual ao realizar uma auditoria.
- Descubra informações de utilização complexos instantaneamente para análise geográfica.
- Identifique e destaque os principais relacionamentos, por exemplo, entre vendas e lucro.

Para usar uma história discreta, sua planilha deve ter:

- 1 dimensão que tem entre 1 e 10 medidas
- 2 dimensões e até 3 medidas

O exemplo a seguir é uma história discreta para um gráfico de barras que tem uma única dimensão e duas medidas:

![Um gráfico de barras com um exemplo de história discreta](/tableau/current/pt-br/public/desktop/pt-br/Img/data_stories_discrete.png)

## Porcentagem de inteiro

Porcentagem de histórias inteiras são melhores para gráficos de pizza. Para usar uma porcentagem de toda a história, sua planilha deve ter:

- 1 dimensão
- 1 medida

O exemplo a seguir é uma porcentagem de toda a história que usa um gráfico de pizza com uma única dimensão e uma única medida:

![Um gráfico de pizza com uma porcentagem de todo o exemplo da história](/tableau/current/pt-br/public/desktop/pt-br/Img/data_stories_percent.png)

## Gráficos de dispersão

Histórias de dispersão são melhores para entender a relação entre duas medidas. Quando você cria uma história de gráfico de dispersão, a história inclui conteúdo sobre o relacionamento (regressão) entre duas medidas. E a história inclui conteúdo sobre grupos (clusters) dentro dos dados, quando eles existem.

Considere usar uma história de dispersão quando quiser:

- Destaque os relacionamentos entre duas medidas para identificar o impacto (análise de regressão).
- Identifique e entenda os valores discrepantes que estão acima ou abaixo dos limites definidos.
- Analise como seus dados são distribuídos.

Para usar uma história de gráfico de dispersão, sua planilha deve ter:

- 1 dimensão
- 2 ou 3 medidas

**Nota:** quando você cria sua história do gráfico de dispersão, a primeira medida selecionada é tratada como a variável independente e a segunda medida é a variável dependente.

O exemplo a seguir é uma história de gráfico de dispersão que usa um gráfico de dispersão que tem uma única dimensão e duas medidas:

![Um gráfico de dispersão com um exemplo de história de gráfico de dispersão](/tableau/current/pt-br/public/desktop/pt-br/Img/data_stories_scatter.png)