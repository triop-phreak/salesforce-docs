---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d26b3a4b55db199bc38f84bb98a0e8fa603108d8c67f43befa6f25869dc036f8
title: "Exemplo: adicionar um parâmetro a uma visualização de mapa"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/parameters_ex1parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/parameters_ex1parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 512d81a180b832196905ac0483333b24ce1fc7bfcf192cea3a1a2181b20072f6
description: "example: add a parameter to a map view to set a birth rate threshold."
products:
  - Tableau Desktop
  - Tableau Public
---
[Pular para o conteúdo principal](#main-content)

# Exemplo: adicionar um parâmetro a uma visualização de mapa

Este exemplo usa as fontes de dados de exemplo dos Indicadores Mundiais para demonstrar o seguinte:

- Como criar uma visualização de mapa que mostra a taxa de natalidade de cada país do mundo.
- Como criar um campo calculado que diferencia os países/regiões com baixa taxa de natalidade dos com alta taxa de natalidade.
- Como criar e exibir um parâmetro, de modo que os usuários possam definir o limite de taxa de natalidade baixa versus alta.

## Criar uma visualização de mapa

1. No painel Dados, clique duas vezes em Latitude e, em seguida, em Longitude.
    
    O Tableau coloca a Longitude em Colunas, Latitude em Linhas, e exibe um mapa do mundo.
2. Arraste a dimensão Ano até Filtros.
3. Na caixa de diálogo Filtrar campo \[ano\], escolha Anos e, em seguida, clique em Próximo:
    
    ![Uma caixa de diálogo de campo de filtro com uma lista de opções para filtrar dados por ano.](/tableau/current/pt-br/public/desktop/pt-br/Img/parameter_example1.png)
4. Na caixa de diálogo Filtrar \[ano\], selecione 2012 e clique em OK:
    
    ![Uma caixa de diálogo de filtro com caixas de seleção para selecionar anos de 2002 a 2012.](/tableau/current/pt-br/public/desktop/pt-br/Img/parameter_example2.png)
5. Arraste a dimensão País até Detalhe.
6. Defina o tipo de Marcas para Mapa:
    
    ![menu suspenso no cartão Marcas expandido para mostrar várias opções de tipo de gráfico, com o mapa selecionado.](/tableau/current/pt-br/public/desktop/pt-br/Img/filled_pie1.png)
7. Arraste a medida Taxa de natalidade até Rótulo.

Agora, você tem um mapa que mostra as taxas de natalidade para países/regiões em todo o mundo:

![Um mapa-múndi com rótulos de porcentagem.](/tableau/current/pt-br/public/desktop/pt-br/Img/parameter_example4.png)

Você pode ampliar/reduzir o mapa ou focalizar para ver a dica de ferramenta de qualquer país.

## Criar um campo calculado para definir um limite

Em seguida, você irá diferenciar uma taxa de nascimento baixa e alta.

1. No menu superior, selecione Análise > Criar campo calculado.
2. Nomeie o campo `High Birth Rate` e digite ou cole este cálculo no campo fórmula:
    
    `IF ([Birth Rate]) >= 0.014 THEN "High" ELSE "Low" END`
    
    O valor 0.014 é equivalente à 1,4%. A faixa de valores reais que podemos ver no mapa varia de abaixo de 1% até quase 5%.
    
    Quando você clica em OK para aplicar e salvar este cálculo, o Tableau o categoriza como uma dimensão.
3. Arraste High Birth Rate até Cor.
    
    O mapa agora mostra os países/regiões com taxa de natalidade baixa e alta em cores diferentes:
    
    ![Um mapa ilustrando as variações globais nas taxas de natalidade.](/tableau/current/pt-br/public/desktop/pt-br/Img/parameter_example6.png)
    
    Mas a definição de taxa de natalidade alta como algo igual ou maior que 1,4% é arbitrário - esse valor foi escolhido porque divide quase igualmente os países/regiões do mundo.
    
    Em vez disso, permita que os usuários definam esse limite ou ofereça a eles o controle para que vejam como a alteração do limite modifica o mapa. Para fazer isso, você cria um parâmetro.
    
    ## Criar um parâmetro

1. Clique com o botão direito do mouse (clique pressionando a tecla Control no Mac) no painel Dados e selecione Criar > Parâmetro.
    
    **Observação**: se você clicou em um campo no painel Dados, alguns campos podem estar preenchidos. Você pode alterar os campos conforme necessário.
2. Na caixa de diálogo Criar Parâmetro, nomeie o novo parâmetro `Set Birth Rate` e configure-o conforme mostrado:
    
    ![Um painel de edição de parâmetros com opções para nomear o parâmetro e definir propriedades e intervalo de valores.](/tableau/current/pt-br/public/desktop/pt-br/Img/parameter_example7.png)
    
    Para obter informações sobre os campos na caixa de diálogo Criar parâmetros, consulte [Criar parâmetros](https://help.tableau.com/current/public/desktop/pt-br/parameters_create.htm).
    
    Como o Tipo de dados é Flutuante, o controle de parâmetro, quando você exibi-lo no próximo procedimento, será em forma de controle deslizante. O motívo é que os valores de ponto flutuante são contínuos — há um número infinito de valores possíveis.
    
    O Valor atual define o padrão para o parâmetro: 0,019 é 1,9%. A seção Faixa de valores define os valores mínimo e máximo e o tamanho da etapa — ou seja, o menor montante pelo qual o valor pode ser alterado.
3. Clique em OK.

## Criar e exibir um controle de parâmetro

Agora você deve vincular o parâmetro ao campo Taxa de natalidade alta.

1. Clique com o botão direito do mouse em Taxa de natalidade alta, no painel Dados, e escolha Editar.
2. Substitua o valor 0.014 predefinido no códgo na definição do campo pelo nome do parâmetro:
    
    `IF ([Birth Rate]) >= [Set Birth Rate] THEN "High" ELSE "Low" END`
    
    Em seguida, clique em OK.
3. Clique com o botão direito do mouse no parâmetro Definir taxa de natalidade, no painel Dados, e selecione Mostrar controle de parâmetro.

Por padrão, o controle do parâmetro é exibido à direita. Agora, você e os usuários da sua exibição podem aumentar ou diminuir esse valor em incrementos para saber como alterar a definição de "taxa de natalidade alta" afeta o mapa.

![Um mapa ilustrando variações globais nas taxas de natalidade com uma caixa de parâmetros permitindo ao usuário visualizar marcas em um determinado nível.](/tableau/current/pt-br/public/desktop/pt-br/Img/parameter_example8.png)