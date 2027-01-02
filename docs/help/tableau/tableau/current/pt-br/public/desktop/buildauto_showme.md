---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0759736d92bc0cae95d0e230708c9b30e464c4a217b6d2f3b211771dd0f93ffa
title: Usar Mostre-me para iniciar exibições
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/buildauto_showme.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/buildauto_showme.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb7b6cb4c7209f17c9956d6ce933f2b90acd9cc91ab3f9a667b59ae70fc5484d
description: Use Show Me to automatically create a chart type from the fields you select in the Data pane.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Usar Mostre-me para iniciar exibições

Mostre-me cria uma exibição baseada nos campos já usados na exibição e nos campos selecionados no painel Dados. Abra Mostre-me clicando em Mostre-me na barra de ferramentas ![Botão Mostre-me na barra de ferramentas.](/tableau/current/pt-br/public/desktop/pt-br/Img/environ_showmebutton.png).

## Iniciar uma exibição com base nos campos selecionados

Para usar Mostre-me, selecione os campos que deseja analisar no painel Dados e, em seguida, selecione o tipo de visualização que deseja criar no painel Mostre-me. O Tableau avalia automaticamente os campos selecionados e apresenta a opção de vários tipos de exibições que seriam apropriadas para esses campos.

1. No painel Dados, selecione o campo que deseja analisar. Mantenha pressionada a tecla Ctrl (Command no Mac) para fazer várias seleções.
    
    ![Um painel Dados com uma lista de dimensões e medidas.](/tableau/current/pt-br/public/desktop/pt-br/Img/showme1_10.0.png)
2. Clique em Mostre-me na barra de ferramentas e selecione o tipo de exibição que você deseja criar.
    
    ![O menu de pré-visualização mostra uma variedade de tipos de gráficos.](/tableau/current/pt-br/public/desktop/pt-br/Img/showme3.png)
    
    Ao passar o mouse sobre cada tipo de visualização, você verá uma descrição mostrando os requisitos mínimos para cada tipo de visualização. Neste exemplo, selecionamos barras empilhadas.
3. O Tableau cria automaticamente uma exibição dos dados.
    
    ![Gráficos de barras empilhadas ilustrando vendas e lucros em todas as regiões de 2011 a 2014.](/tableau/current/pt-br/public/desktop/pt-br/Img/showme2.png)

## Iniciar uma exibição com base nos campos da sua fonte de dados

A partir da versão 25.2, o Tableau pode ajudar a criar sua visualização usando campos de sua fonte de dados, mesmo que você tenha poucos ou nenhum dado em sua planilha. Certifique-se de que sua fonte de dados esteja selecionada no painel Dados.

Selecione o tipo de visualização que você gostaria de fazer e, em seguida, selecione Escolher para mim.  
  
![](/tableau/current/pt-br/public/desktop/pt-br/Img/showme_chooseforme.png)

O Tableau cria automaticamente uma visualização usando os campos da sua fonte de dados. É possível arrastar campos para a visualização para refinar ainda mais a exibição.

## Criar um gráfico de linhas com Mostre-me

Neste exemplo, você usa Mostre-me para criar um gráfico de linhas que exibe o lucro como uma função de tempo.

1. No painel Dados, selecione **\[Order date (Data do pedido)\]** e **Lucro**. Mantenha pressionada a tecla Ctrl (ou a tecla Command no Mac) conforme seleciona os campos.
2. Clique em Mostre-me na barra de ferramentas para exibir o cartão Mostre-me, caso ele ainda não esteja sendo exibido.
3. No painel Mostre-me, veja o tipo de exibição que o Tableau sugere com um contorno laranja.
    
    ![Painel Mostrar-me com um tipo de gráfico de linhas selecionado.](/tableau/current/pt-br/public/desktop/pt-br/Img/example6c.png)
    
    Como uma dimensão de data e uma medida estão selecionadas, o Tableau sugere que você crie uma exibição de linha. Uma linha normalmente é a forma ideal de observar como os valores de medida mudam ao longo do tempo.

A exibição abaixo mostra o gráfico resultante. Cada ponto na linha representa a soma de lucros para o ano correspondente.

![Um gráfico de linhas que descreve o aumento dos lucros ao longo do tempo.](/tableau/current/pt-br/public/desktop/pt-br/Img/example6d_10.0.png)

É mais fácil ver os pontos clicando no botão Mostrar rótulos de marca na barra de ferramentas.

![Um gráfico de linhas que descreve o crescimento do lucro ao longo do tempo com pontos de dados rotulados com lucros em dólares.](/tableau/current/pt-br/public/desktop/pt-br/Img/example6e_10.0.png)

## Criar um gráfico de dispersão com Mostre-me

Neste exemplo, você usará Mostre-me para criar um gráfico de dispersão que mostra as vendas em relação ao lucro para cada produto e cliente.

1. No painel Dados, selecione os campos de dimensão **Nome do cliente** e **Nome do produto**, e os campos de medida **Lucro** e **Vendas**. Para selecionar vários campos, mantenha a tecla Ctrl pressionada (ou a tecla Command key no Mac) conforme clica nos campos.
2. Clique em Mostre-me na barra de ferramentas.
3. Selecione o tipo de gráfico de dispersão em Mostre-me.
    
    ![Painel Mostrar-me com um tipo de gráfico de dispersão selecionado.](/tableau/current/pt-br/public/desktop/pt-br/Img/example7c.png)

O Tableau cria um gráfico de dispersão usando os campos selecionados. É possível arrastar campos para a visualização para refinar ainda mais a exibição.

![Um gráfico de dispersão que ilustra a correlação entre lucro e vendas.](/tableau/current/pt-br/public/desktop/pt-br/Img/example7d_10.0.png)