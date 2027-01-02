---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5e0a80a36a13b8afae2cdacc930ce9d49cb60629e8244c6e73f13d6642e59e24
title: Adicionar filtros ao código inserido para exibições
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/embed_filter_add.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/embed_filter_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 940c39f4f262b9687667de73dd9c148db40d3878bc6771e2b42dbad483210267
description: O código de incorporação do Tableau Server 2022
products:
  - Tableau Server
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Adicionar filtros ao código inserido para exibições

> [!TIP]
> 
> O código de incorporação do Tableau Server 2022.3 e posterior e Tableau Cloud mudou para usar a Embedding API v3. Para obter informações atuais sobre filtragem, consulte [Filtrar a exibição](https://help.tableau.com/current/api/embedding_api/en-us/docs/embedding_api_filter.html) na [ajuda da Embedding API](https://help.tableau.com/current/api/embedding_api/en-us/index.html). As informações neste tópico são para versões anteriores de incorporação (usando a API JavaScript do Tableau v1 e v2).

Filtrar usando versões anteriores de incorporação

Você pode incluir valores de filtro em exibições inseridas para que destaquem somente os dados desejados. Por exemplo, convém incluir um hiperlink de outra parte do seu aplicativo Web em uma exibição de desempenho de vendas inserida que mostre apenas uma região específica.

**Observação:** o Histórias não oferece suporte a filtros inseridos.

## Filtrar em um campo

Passar um filtro em um campo é uma maneira rápida de focar em uma exibição inserida em dados específicos.

![Uma exibição incorporada que mostra um filtro aplicado a um campo.](/tableau/current/pt-br/pro/desktop/pt-br/Img/embed_filter3.png)

**Exemplo de marca de script:**

<script type='text/javascript' src='http://myserver/javascripts/api/viz\_v1.js'> 
</script> 
<object class='tableauViz' width='800' height='600' style='display:none;'>
   <param name='host\_url' value='http://myserver/' />  
   <param name='site\_root' value='' /> 
   <param name='name' value='Superstore/Product' /> 
   <param name='filter' value='Region=East' /> 
</object> 

Para passar por vários valores de filtro, basta separar cada um com uma vírgula. Por exemplo:

```
<param name='filter' value='Region=East,West' />
```

**Exemplos de marca de iframe:**

<iframe src="http://myserver/views/Superstore/Product?:embed=y&Region=East,West" 
width="800" height="600"></iframe> 

## Filtrar em diversos campos

É possível passar filtros por quantos campos desejar, incluindo os campos ocultos na exibição original.

**Exemplo de marca de script:**

<script type='text/javascript' src='http://myserver/javascripts/api/viz\_v1.js'> 
</script> 
<object class='tableauViz' width='800' height='600' style='display:none;'>    
   <param name='host\_url' value='http://myserver/' />  
   <param name='site\_root' value='' /> 
   <param name='name' value='Superstore/Product' /> 
   <param name='filter' value='Region=Central,South&Customer Segment=Consumer,Home Office' /> 
</object> 

**Exemplo de marca de iframe:**

<iframe src="http://myserver/views/Superstore/Product?:embed=y&Region=Central,South&Segment=Consumer,Home Office" 
width="800" height="600"></iframe> 

A primeira imagem abaixo mostra um exemplo da URL obtida ao clicar em Compartilhar em uma exibição e depois em Copiar link.

A segunda imagem mostra como é possível modificar a URL e adicioná-la a um iframe excluindo os parâmetros `showShareOptions` e `display_count`, adicionando parâmetros de filtro para Região e Segmento e adicionando parâmetros de largura e altura, para criar um link inserido que exibe apenas produtos do Cliente e de Home Office das regiões Central e Sul.

![Link e código iframe](/tableau/current/pt-br/pro/desktop/pt-br/Img/embed_filter_iframe.png)

Observação: Se um valor de filtro contiver um caractere especial, como uma vírgula, substitua o caractere pela sequência de codificação de URL para `\` (barra invertida, `%5c`) seguido pela sequência de codificação de URL do caractere especial. A barra invertida é necessária para o escape do caractere especial. Por exemplo, a sequência de codificação da URL para `\,` (barra invertida, vírgula) é `%5c%2c`.

## Filtrar datas e horas

Se você deseja filtrar por um campo de Data/hora, inclua o valor usando o formato padrão do Tableau mostrado abaixo:

`yyyy-mm-dd hh:mm:ss`

A parte da hora usa um relógio de 24 horas. Muitos bancos de dados armazenam todos os valores de data como campos Datetime, de modo que talvez seja preciso passar um valor de hora juntamente com a data.

**Exemplo de marca de script:**

<script type='text/javascript' src='http://myserver/javascripts/api/viz\_v1.js'></script> 
<object class='tableauViz' width='800' height='600' style='display:none;'> 
   <param name='host\_url' value='http://myserver/' />  
   <param name='site\_root' value='' /> 
   <param name='name' value='Sales/Sales-Performance' /> 
   <param name='filter' value='Date=2012-12-01' /> 
</object> 

Esse exemplo filtra por um campo de data e por um campo datetime:

<param name='filter' value='2012-12-01%2022:18:00' /> 

**Exemplo de marca de iframe:**

<iframe src="http://myserver/Sales/Sales­Performance?:embed=yes&Date=2008-12-01%2022:18:00" width="800" height="600"></iframe>

Para filtrar várias datas, separe cada data com uma vírgula.

## Filtrar medidas

É possível filtrar medidas incluindo um ou mais valores. Não há suporte para maior que, menor que ou intervalos. O exemplo abaixo filtra para mostrar somente vendas de US$ 100 e US$ 200.

**Exemplo de marca de script:**

<script type='text/javascript' src='http://myserver/javascripts/api/viz\_v1.js'> 
</script> 
<object class='tableauViz' width='800' height='600'  style='display:none;'> 
   <param name='host\_url' value='http://myserver/' />  
   <param name='site\_root' value='' /> 
   <param name='name' value='Sales/Sales-Performance' /> 
   <param name='filter' value='Profit=100, 200' /> 
</object> 

**Exemplo de marca de iframe:**

<iframe src="http://myserver/views/Sales/Sales-Performance?:embed=yes&Profit=100,200" 
width="800" height="600"></iframe>