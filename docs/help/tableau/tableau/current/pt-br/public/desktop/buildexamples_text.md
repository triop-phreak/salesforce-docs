---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d5c69b4b784a907e9ed56161ec471f2b0ba60593dee453e4ecd724fb61f91792
title: Criar uma tabela de texto
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/buildexamples_text.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/buildexamples_text.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f6acbe312958f542666e081d9cbbe1dfe8dbcd6c911cc9d8a97703ea80b0755c
description: Build a text table (cross-tab) by placing dimensions on shelves and a measure on Text.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Criar uma tabela de texto

No Tableau, normalmente você cria tabelas de texto (também chamadas de tabelas de referência cruzada ou tabelas dinâmicas) ao colocar uma dimensão na divisória Linhas e outra dimensão na divisória Colunas. Em seguida, você completa a exibição arrastando uma ou mais medidas até Texto no cartão Marcas.

Uma tabela de texto usa o tipo de marca de texto. O Tableau usa esse tipo de marca automaticamente caso a exibição seja construída usando-se apenas dimensões (pressupondo-se que o tipo de marca seja definido como Automático). Para obter mais informações sobre o tipo de marca de texto, consulte [Marca de texto](https://help.tableau.com/current/public/desktop/pt-br/viewparts_marks_marktypes.htm#TextMark).

## Criar uma tabela de texto com valores brutos

Para criar uma tabela de texto que mostre as vendas totais por ano e por categoria, siga estas etapas:

1. Conecte-se a **Exemplo - Superloja** fonte de dados (se necessário, você pode baixá-la do [Página de dados de exemplo do Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Arraste a dimensão Data do pedido até Colunas.
    
    O Tableau agrega as datas por ano e cria cabeçalhos de coluna.
3. Arraste a dimensão Subcategoria até Linhas.
    
    O Tableau cria cabeçalhos de linha. Colunas com cabeçalhos mais linhas com cabeçalhos indicam a existência de uma estrutura de tabela válida. Para obter mais informações sobre a alteração de layout para cabeçalhos de linha e coluna, consulte [Definir estrutura da tabela](https://help.tableau.com/current/public/desktop/pt-br/formatting_tableoptions.htm).
    
    Agora você pode adicionar uma medida à exibição para ver os dados reais.
4. Arraste a medida Vendas até Texto no cartão Marcas.
    
    O Tableau agrega a medida como uma soma.
    
    ![Uma tabela de vendas para cada subcategoria de 2011 a 2014.](/tableau/current/pt-br/public/desktop/pt-br/Img/text_3.png)
    
    O Tableau usa o texto como o tipo de marca. Cada célula na tabela exibe a soma das vendas para um ano e uma subcategoria específicos. Podemos ver que as subcategorias cadeiras e telefones registraram as maiores vendas em todos os anos.
5. Arraste a dimensão Região até Linhas e solte-a à esquerda de Subcategoria. Um pequeno triângulo aparece para indicar que o novo campo será inserido à esquerda do campo existente.
    
    ![A tabela detalha as vendas por subcategoria para 2011 e 2012.](/tableau/current/pt-br/public/desktop/pt-br/Img/text_8.png)
    
    A exibição agora detalha as vendas por região, além de ano e subcategoria: As regiões estão listadas em ordem alfabética.
    
    ![Uma tabela representando dados de vendas por região e subcategoria de 2011 a 2014.](/tableau/current/pt-br/public/desktop/pt-br/Img/text_9.png)
    
    Você pode arrastar Região à direita de Subcategoria, para organizar primeiro a exibição por subcategoria e depois por região.
    
    ![Tabela de vendas de material de escritório por subcategoria e região de 2011 a 2014.](/tableau/current/pt-br/public/desktop/pt-br/Img/text_12.png)

## Alterar os valores para porcentagens

1. Para criar um cálculo de tabela que mostre porcentagens, clique com o botão direito do mouse (clique pressionando a tecla Control, no Mac) no campo SUM(Sales) do cartão Marcas e selecione Adicionar cálculo de tabela.
    
    ![Um menu suspenso com opções para formatar, filtrar ou editar um cálculo de tabela.](/tableau/current/pt-br/public/desktop/pt-br/Img/text_11.png)
2. Na caixa de diálogo Cálculo de tabela, defina Tipo de cálculo como Percentual do total.
    
    As opções na caixa de diálogo mudam de acordo com o tipo de cálculo escolhido. Para obter mais informações sobre o uso de cálculos de tabela, consulte [Transformar valores com cálculos de tabela](https://help.tableau.com/current/public/desktop/pt-br/calculations_tablecalculations.htm).
    
    ![Um menu de cálculo de tabela para calcular a porcentagem do total de vendas.](/tableau/current/pt-br/public/desktop/pt-br/Img/text_13.png)
3. Para a definição do Cálculo, selecione Painel (Para baixo) e feche a caixa de diálogo Cálculo de tabela.
    
    Agora vemos percentagens calculadas dentro de cada região, por ano dentro de cada subcategoria. Os números dentro de cada painel (a área destacada) somam 100%.
    
    ![Uma tabela que exibe a soma das vendas por subcategoria para cada ano de 2020 a 2022.](/tableau/current/pt-br/public/desktop/pt-br/Img/text_14.png)
    
    Painel (Para baixo) é a escolha apropriada porque especifica que o cálculo deve ser realizado verticalmente em cada painel da tabela ou por ano.
    
    Como a tabela tem duas dimensões verticais, Tabela (Para baixo) calcularia o percentual do total de cima para baixo para toda a tabela, ignorando a dimensão Subcategoria.
    
    ![](/tableau/current/pt-br/public/desktop/pt-br/Img/text_14_tabledown.png "Uma tabela de cálculo mostrando a tabela (para baixo)")
    
    Painel calcularia no painel, calculando ao longo dos anos:
    
    ![](/tableau/current/pt-br/public/desktop/pt-br/Img/text_14_pane.png "Uma tabela de cálculo mostrando o painel")