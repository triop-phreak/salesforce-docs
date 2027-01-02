---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e5bb664c646e5a5613acb4dc54b5e68722d118ac65ee29819dbd3e4bcdee8574
title: Criação de gráficos de linhas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/buildexamples_line.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/buildexamples_line.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0575005647e2cf486a2da87b754b4062026d662672cd8b278a184770cd8379d4
description: Build a line chart to visualize a sequence of values and trends over time.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Criação de gráficos de linhas

Os gráficos de linhas conectam pontos de dados individuais em uma exibição. Eles fornecem uma forma simples de visualizar uma sequência de valores, sendo úteis quando você vê tendências ao longo do tempo ou para prever valores futuros. Para obter mais informações sobre o tipo de marca de linha, consulte [Marca de linha](https://help.tableau.com/current/public/desktop/pt-br/viewparts_marks_marktypes.htm#LineMark).

**Observação**: em exibições que usam o tipo de marca linha, é possível usar a propriedade Caminho no cartão Marcas para alterar o tipo de marca da linha (linear, passo ou pulo) ou para codificar dados ao conectar marcas pelo uso de uma ordem de desenho particular. Para obter detalhes, consulte [Propriedades do caminho](https://help.tableau.com/current/public/desktop/pt-br/viewparts_marks_markproperties.htm#PathProp) na [Controlar a aparência das marcas na exibição](https://help.tableau.com/current/public/desktop/pt-br/viewparts_marks_markproperties.htm)

Para criar uma exibição que mostre a soma das vendas e a soma do lucro de todos os anos, e use previsão para determinar uma tendência, siga essas etapas:

1. Conecte-se a Exemplo - Superloja fonte de dados (se necessário, você pode baixá-la do [Página de dados de exemplo do Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Arraste a dimensão Data do envio até Colunas. O Tableau agrega as datas por ano e cria cabeçalhos de coluna.
3. Arraste a medida Vendas até Linhas. O Tableau agrega Vendas como SUM e exibe um gráfico de linhas simples.
4. Arraste a medida Lucro até Linhas e solte-a à direita da medida Vendas. O Tableau cria eixos separados ao longo da margem esquerda de Vendas e Lucro.
    
    ![Gráfico de linhas com eixos separados na margem esquerda para Vendas e Lucro.](/tableau/current/pt-br/public/desktop/pt-br/Img/line_1.png)

A escala dos dois eixos é diferente: o eixo Vendas varia de US$ 0 a US$ 700.000 e o eixo Lucro varia de US$ 0 a US$ 100.000. Isso pode dificultar a visão de que os valores de vendas são muito maiores do que os valores de lucro.

É possível criar um gráfico de linhas com dimensões discretas ou contínuas.

- As dimensões _contínuas_ visualizam dados com um eixo linear e contínuo. Esses gráficos são úteis para exibir tendências e mudanças proporcionais, especialmente quando os pontos de dados não estão espaçados uniformemente.
- As dimensões _discretas_ visualizam dados com cabeçalhos discretos e categóricos. Esses gráficos são úteis para mostrar dados incrementais, como períodos fiscais.

Para saber mais sobre tipos de dados discretos e contínuos, consulte [Dimensões e medidas, azul e verde.](https://help.tableau.com/current/pro/desktop/pt-br/datafields_typesandroles.htm)

Ao exibir várias medidas em um gráfico de linhas, você pode alinhar ou mesclar eixos para facilitar a comparação dos valores pelos usuários.

- Para obter mais informações sobre o alinhamento dos eixos, consulte [Comparar duas medidas usando eixo duplo](https://help.tableau.com/current/public/desktop/pt-br/multiple_measures.htm#Dual).
- Para obter mais informações sobre a imposição de um único eixo em várias medidas, consulte [Combinar eixos de várias medidas em um único eixo](https://help.tableau.com/current/public/desktop/pt-br/multiple_measures.htm#Blended).

Com qualquer uma dessas opções, é possível criar um gráfico de combinação para alterar o tipo de marca para uma das suas medidas. Para obter mais informações, consulte [Criar um gráfico de combinação (atribuir diferentes tipos de marcas às medidas)](https://help.tableau.com/current/public/desktop/pt-br/multiple_measures.htm#Combo).

1. Arraste o campo SUM(Profit) de Linhas até o eixo Vendas para criar um eixo combinado. As duas barras paralelas em verde claro indicam que Lucro e Vendas usarão um eixo combinado quando você soltar o botão do mouse.
    
    ![Duas barras paralelas em verde claro indicam que Lucro e Vendas usarão um eixo combinado quando você soltar em botão do mouse.](/tableau/current/pt-br/public/desktop/pt-br/Img/line_8.png)
    
    A exibição é atualizada para ficar assim:
    
    ![Gráfico de linhas com Lucro e Vendas usando um eixo combinado.](/tableau/current/pt-br/public/desktop/pt-br/Img/line_9.png)
    
    A exibição fica bem esparsa, porque estamos observando uma soma de valores anuais. Além disso, a tendência parece cair no final porque há dados limitados para 2025.
2. Clique na seta suspensa do campo YEAR(\[Ship Date\]) na divisória Colunas e selecione Mês na parte inferior do menu de contexto para ver uma faixa de valores contínua por um período de quatro anos.
    
    ![Menu de contexto para a medida YEAR(\[Ship Date\]) com a opção de mês destacada.](Img/line_10.png)
    
    A exibição resultante é muito mais detalhada do que a exibição original:
    
    ![Gráfico de linhas mostrando um intervalo contínuo de valores ao longo de um período de quatro anos para lucros e vendas de pedidos.](/tableau/current/pt-br/public/desktop/pt-br/Img/line_11.png)
    
    Os valores aparentam ser bem maiores pouco antes do fim de cada ano. Um padrão como esse é conhecido como _sazonalidade_. Se ativarmos o recurso de previsão na exibição, poderemos ver se devemos esperar que a tendência sazonal aparente continue no futuro.
3. Para adicionar uma previsão, arraste o modelo de Previsão do painel Análise para a exibição e solte-o em Previsão.
    
    ![Modelo de previsão arrastado do painel Análise para uma exibição.](/tableau/current/pt-br/public/desktop/pt-br/Img/line_13.png)
    
    Em seguida, vemos que, de acordo com a previsão do Tableau, a tendência sazonal continua no futuro:
    
    ![Gráfico de linhas mostrando um intervalo contínuo de valores ao longo de um período de quatro anos para lucros de pedidos e vendas com previsão aplicada para mostrar uma tendência sazonal no futuro.](/tableau/current/pt-br/public/desktop/pt-br/Img/line_12.png)