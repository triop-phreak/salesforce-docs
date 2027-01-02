---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0b76d857e6f60afb089a86cb22a72d1d6fd098fee705fa4acafc035d2ed200d6
title: "Definir as configurações de história com dados do Tableau: Análises"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/data_stories_analytics.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/data_stories_analytics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 286fa67c46d796746c74b4ae9618953060eb988bb03fb01448ef1104867fe45c
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Definir as configurações de história com dados do Tableau: Análises

**Mudanças importantes para Histórias de dados do Tableau**

As Histórias de dados do Tableau serão descontinuadas em Tableau Desktop, Tableau Cloud e Tableau Server em janeiro de 2025 (2025.1). Com os avanços nas tecnologias de linguagem natural, estamos desenvolvendo uma interface aprimorada que tornará mais fácil fazer perguntas sobre seus dados e ficar por dentro das mudanças. Para obter mais informações, veja [Como o Tableau Pulse com tecnologia Tableau AI está reimaginando a experiência de dados](https://www.tableau.com/pt-br/blog/tableau-pulse-and-tableau-ai)

Dentro de sua História com dados do Tableau, você pode escolher sobre quais análises escrever e quando essas análises são escritas. Diferentes tipos de análise estão disponíveis dependendo do seu tipo de história e de quantas dimensões e medidas sua história tem. No entanto, a análise não tem suporte atualmente para tipos de história de gráfico de dispersão. Para obter mais informações, consulte [Escolha o tipo de história certa para sua história com dados do Tableau Desktop](https://help.tableau.com/current/public/desktop/pt-br/data_stories_story_types.htm).

## Configurar análises para sua história

1. [Adicionar Histórias com dados do Tableau a um painel](https://help.tableau.com/current/public/desktop/pt-br/data_stories_create.htm).
2. No seu painel, clique no ícone Configurações no canto superior esquerdo do objeto Histórias com dados.
3. Na caixa de diálogo Histórias com dados, clique na guia Análise.
4. Clique nos interruptores para ativar diferentes tipos de análise.
5. Para Segmentos e Linha de tendência, expanda Configurações para definir limites para realizar essas análises.
6. Clique em Salvar.

## Entenda os diferentes tipos de análise

### Correlação

Use Correlação para identificar correlações estatísticas verdadeiras entre duas séries. Se você tiver mais de duas séries, todas as combinações serão analisadas quanto a correlações. Por exemplo, você pode ativar a Correlação para identificar quando dois produtos são frequentemente comprados juntos.

### Clustering

Use Clustering para identificar grupos distintos de pontos de dados (clusters) usando uma única análise estatística. Por exemplo, você pode ativar o Clustering para identificar quando um produto é muito popular em uma região geográfica específica.

### Distribuição

Use Distribuição para classificar pontos de dados em relação uns aos outros usando observações não estatísticas, como média, mediana, distorção etc. Por exemplo, você pode ativar Distribuição para identificar qual produto tem a maior taxa de lucro.

### Segmentos

Use Segmentos para destacar alterações dignas de nota em pontos de dados em uma série. Primeiro, defina a porcentagem mínima de alteração sobre a qual você deseja escrever em um segmento. As alterações que ficam abaixo do limite definido não são descritas. Por exemplo, se você definir seu limite de segmento para alterações superiores a 60%, sua história não escreverá sobre um vale em uma série temporal que apresente uma redução de 30%.

Depois de definir seu limite, escolha se deseja Aplicar formatação e defina a porcentagem mínima de alteração que deseja formatar.

### Linha de tendência

Use a Linha de tendência para calcular uma linha de melhor ajuste linear e identificar os dados que se enquadram em uma porcentagem definida de confiança. Os dados com alta variabilidade têm um nível de confiança mais baixo do que os dados mais consistentes e esse nível de confiança afeta se as linhas de tendência são gravadas. Você pode usar linhas de tendência para histórias que tenham uma dimensão e uma medida ou pode usar linhas de tendência em uma pesquisa detalhada. Para obter mais informações sobre detalhamentos, consulte [Definir as configurações de História com dados do Tableau: narrativa](https://help.tableau.com/current/public/desktop/pt-br/data_stories_narrative.htm) .

Defina a porcentagem mínima de confiança para sua linha de tendência. Se você definir seu limite em 95%, mas uma linha de tendência puder ser desenhada com 90% de confiança, sua história não escreverá sobre linhas de tendência. Depois de definir seu limite, escolha se deseja Aplicar formatação. Em seguida, defina a porcentagem mínima de alteração que você deseja formatar.

As Histórias com dados do Tableau sobre linhas de tendência comunicam a mudança absoluta ao longo de um período. A história escrita sobre sua linha de tendência varia dependendo do nível de detalhamento que você definiu para sua história. Se sua história usa muita verbosidade, então sua história escreve sobre o valor R-quadrado, que é um conceito estatístico que quantifica o quão bem seus dados se ajustam à linha de tendência. Para obter mais informações sobre as configurações de detalhamento, consulte [Definir as configurações de História com dados do Tableau: narrativa](https://help.tableau.com/current/public/desktop/pt-br/data_stories_narrative.htm).

Nas configurações da Linha de tendência, você também pode escolher quantos períodos no futuro você deseja que sua história escreva previsões. Quando você usa previsões, sua história usa a inclinação e a interceptação da linha de tendência para calcular os valores previstos para períodos futuros. A confiança da previsão adiciona limites superiores e inferiores ao limite de confiança que você definiu para linhas de tendência. Você pode usar previsões quando sua história tiver pelo menos 30 pontos de dados lineares.

### Volatilidade

Use Volatilidade para analisar desvios padrão ao longo do tempo. Por exemplo, use Volatilidade quando quiser que sua história escreva sobre valores que estão fora do intervalo médio de seus dados.

## Divida como as análises são usadas para gerar histórias

Neste ponto, você pode estar se perguntando como funcionam as análises para diferentes tipos de história. Vamos dar uma olhada em um exemplo para cada tipo de história e dividir cada frase na história.

### Entenda a análise de histórias discretas

Como as histórias contínuas medem tendências ao longo do tempo, Histórias de dados escreve sobre desempenho, progressão, médias, totais, sequências, volatilidade, segmentos e previsões.

O exemplo a seguir de uma história contínua é sobre vendas por mês:

![Uma história de exemplo com informações de texto sobre vendas por mês. O texto desta imagem é transcrito na tabela a seguir.](/tableau/current/pt-br/public/desktop/pt-br/Img/data_stories_continuous_analytics.png)

<table style="border-left-style: none;border-right-style: none;border-top-style: none;border-bottom-style: none;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Exemplo de história</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Detalhamento da história</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>As vendas médias foram de <b>US$ 47.858</b> em todos os <b>48</b> meses.</li><li>O valor mínimo foi de <b>US$ 4.520</b> (fevereiro de 2014) e o máximo foi de <b>US$ 118.448</b> (novembro de 2017).</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">As duas primeiras frases usam funções de média e intervalo para escrever sobre os valores médio, máximo e mínimo no período que você está analisando.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>As vendas aumentaram <b>489%</b> ao longo da série, mas terminaram com uma tendência de queda, diminuindo no último mês.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">A terceira frase é sobre o desempenho geral da medida ao longo do período. Por exemplo, uma frase pode ser sobre se as vendas aumentaram, diminuíram ou tiveram uma tendência diferente durante um período específico.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>O maior aumento individual em base percentual ocorreu em março de 2014 ( <b>+1.132%</b> ). No entanto, o maior aumento único em base absoluta ocorreu em setembro de 2014 ( <b>+US$ 53.868</b> ).</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">A quarta frase usa análise de progressão. Esta frase descreve o maior aumento e diminuição com base na medida durante o período usando uma base percentual e uma base absoluta.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Das <b>três</b> séries, a relação mais forte foi entre Corporate e Home Office, que apresentou correlação positiva moderada, sugerindo que à medida que uma (Corporate) aumenta, a outra (Home Office) geralmente também aumenta, ou vice-versa.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Esta frase é uma informação de <b>Correlação</b>. Esse tipo de informação analítica escreve sobre correlações notáveis entre diferentes séries em seus dados.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>As vendas experimentaram ciclicidade, repetindo cada ciclo a cada <b>12</b> meses. Havia também um padrão de ciclos menores que se repetiam a cada <b>três</b> meses.</li><li>As vendas tiveram um <b>pico positivo significativo entre outubro de 2014 (US$ 31.453) e fevereiro de 2015 (US$ 11.951), subindo para US$ 78.629 em novembro de 2014</b> .</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Esta frase é uma informação de <b>Segmento</b>. Esse tipo de informação analítica escreve sobre aumentos e diminuições notáveis ao longo do tempo.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>A <b>tendência linear geral da série subiu para US$ 902 por mês</b> para uma mudança absoluta de <b>US$ 42.394</b> ao longo da série. Se essa tendência continuar no próximo mês, as vendas <b>deverão ser de cerca de US$ 69.958</b>.</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Esta frase é um insight da <b>Linha de tendência</b>. Esse tipo de informação escreve sobre como as tendências se ajustam aos seus dados com uma certa porcentagem de confiança, e as linhas de tendência permitem que você faça previsões com base em tendências históricas.</td></tr></tbody></table>

### Entenda a análise de histórias discretas

Como as histórias discretas permitem comparar valores e entender a distribuição dos dados, a história escreve sobre distribuição, médias, totais e agrupamentos ou agrupamentos nos dados.

O exemplo a seguir de uma história discreta é sobre vendas por produto:

![Uma história de exemplo com informações de texto sobre vendas por produto. O texto desta imagem é transcrito na tabela a seguir.](/tableau/current/pt-br/public/desktop/pt-br/Img/data_stories_discrete_analytics.png)

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Exemplo de história</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Detalhamento da história</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>As vendas totais são de <b>US$ 2,3</b> milhões em todos os <b>17</b> produtos.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">A primeira frase calcula o valor total da sua medida.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>As vendas de <b>US$ 2,3</b> milhões foram impulsionadas por <u>Telefones</u> com <b>US$ 330.007</b>, <u>Cadeiras</u> com <b>US$ 328.449</b> e <u>Armazenamento</u> com <b>US$ 223.844</b> .</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">A segunda frase escreve sobre os drivers de dimensão. Neste exemplo, os direcionadores de dimensão são os produtos que mais contribuíram para as vendas totais.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>A distribuição é positivamente enviesada, pois a média de <b>US$ 135.129</b> é maior que a mediana de <b>US$ 114.880</b> .</li><li>As vendas estão relativamente concentradas com <b>78%</b> do total representado por <b>oito</b> dos <b>17</b> produtos (<b>47%</b>).</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">A terceira e quarta frases analisam a distribuição dos dados. Isso analisa as médias, medianas, concentração de dados (se houver) e como os dados são distorcidos. Isso ajuda a identificar o quão equilibradas essas variáveis agrupadas são comparadas umas com as outras.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Os <b>dois</b> principais produtos combinam mais de um quarto (<b>29%</b>) das vendas totais.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Esta frase usa <span class="uicontrol">Clustering</span> para escrever sobre medidas que podem ser agrupadas. Isso ajuda a identificar se existem grupos distintos que se destacam nos dados.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li><u>Telefones</u> (<b>US$ 330.007</b>) é mais de duas vezes maior que a média dos <b>17</b> produtos.</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">A frase final escreve sobre notáveis valores discrepantes.</td></tr></tbody></table>

### Entenda a análise para histórias de dispersão

Os tipos de histórias de dispersão são mais bem usados para entender a relação entre duas medidas e, por esse motivo, as histórias de dispersão requerem 2 a 3 medidas. A análise de gráfico de dispersão escreve sobre o relacionamento (regressão) entre duas medidas e escreve sobre grupos (clusters) dentro dos dados, se existirem.

O exemplo a seguir de uma história de gráfico de dispersão é sobre lucro e vendas em uma dimensão:

![Uma história de exemplo com informações de texto sobre lucro e vendas. O texto desta imagem é transcrito na tabela a seguir.](/tableau/current/pt-br/public/desktop/pt-br/Img/data_stories_scatter_analytics.png)

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Exemplo de história</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Detalhamento da história</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>À medida que a quantidade aumentava e o lucro aumentava, as vendas aumentavam com base nos dados fornecidos. Especificamente, quando a quantidade aumentou em <b>1</b>, as vendas aumentaram <b>US$ 49,55</b> , e quando o lucro aumentou em <b>US$ 1,00</b> , as vendas aumentaram <b>US$ 1,20</b>.</li><li>Poucos clientes se desviaram dessa relação geral, indicando um bom ajuste.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">As duas primeiras frases são alimentadas por análise de regressão. A regressão mostra como uma medida afeta outra. Observe que, na primeira frase, a história identificou uma relação entre lucro e vendas.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Quando organizados em grupos de valores semelhantes de lucro, quantidade e vendas, um grupo distinto se destaca. Foram <b>651</b> clientes que tiveram valores de lucro entre <b>-US$ 6.626</b> e <b>US$ 1.488</b>, quantidade entre <b>2</b> e <b>122</b> e vendas entre <b>US$ 4,83</b> e <b>US$ 5.690</b> .</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">A terceira frase é derivada de agrupamento. A análise de clustering tenta identificar os principais grupos ou clusters em todas as variáveis nos dados.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li><u>Tamara Chand</u>, <u>Raymond Buch</u>e <u>Sanjit Chand</u>, entre outros foram discrepantes com altos valores de lucro e vendas. Sean Miller se destacou com baixo lucro e alto valor de vendas.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">A quarta frase é escrita sobre valores discrepantes – valores que ficam significativamente acima ou abaixo da média.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>O valor mínimo para lucro é <b>-US$6.626</b> (<u>Cindy Stewart</u>) e o valor máximo é <b>US$ 8.981</b> (<u>Tamara Chand</u>), uma diferença de <b>US$ 15.608</b> . O lucro médio por cliente é de <b>US$ 361</b> e a mediana é de <b>US$ 228</b>.</li><li>O valor mínimo para quantidade é <b>2</b> (<u>Anthony O'Donnell</u>) e o valor máximo é <b>150</b> (<u>Jonathan Doherty</u>), uma diferença de <b>148</b> . A quantidade média por cliente é <b>47,76</b> e a mediana é <b>44</b> .</li><li>A distribuição das vendas varia de <b>US$ 4,83</b> (<u>Thais Sissman</u>) para <b>US$ 25.043</b> (<u>Sean Miller</u>), uma diferença de <b>US$ 25.038</b> . A média de vendas por cliente é de <b>US$ 2.897</b> e a mediana é de <b>US$ 2.256</b>.</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">As frases restantes para histórias de gráficos de dispersão usam análise de intervalo e média para escrever informações.</td></tr></tbody></table>

### Entenda a análise de porcentagem de histórias inteiras

Porcentagem de tipos de histórias inteiras são melhores para entender qual parte de um todo uma dimensão ou medida representa.

O exemplo a seguir de uma porcentagem de toda a história é sobre vendas por segmento:

![Uma história de exemplo com informações de texto sobre vendas por segmento. O texto desta imagem é transcrito na tabela a seguir.](/tableau/current/pt-br/public/desktop/pt-br/Img/data_stories_pie_analytics.png)

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Exemplo de história</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Detalhamento da história</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li><p>O SUM(Vendas) total é de 2,3 milhões em todas as três entidades.</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">A primeira frase calcula o valor total da sua medida.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li><p>O SUM(Vendas) de 2,3 milhões foi impulsionado pelo Consumidor com 1,2 milhão, Corporate com 706.146 e Home Office com 429.653.</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">A segunda frase escreve sobre impulsionadores. Neste exemplo, os impulsionadores são os segmentos que mais contribuíram para as vendas totais.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>O valor mínimo é 429.653 (Home Office) e o máximo é 1,2 milhão (Consumidor), uma diferença de 731.748, com média de 765.734.</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">A frase final analisa a distribuição dos dados.</td></tr></tbody></table>