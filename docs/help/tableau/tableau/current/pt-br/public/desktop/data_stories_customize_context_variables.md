---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b10ac5412274d114d3706b4cfd35e676bc0f70e48f3b67d0b9676d2571d18daa
title: "Personalizar a história com dados do Tableau: variáveis de contexto"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/data_stories_customize_context_variables.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/data_stories_customize_context_variables.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e555cdbb05f653e8aeab18a6a954846aea470e2088fe2323bc1357ad547b9ea7
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Personalizar a história com dados do Tableau: variáveis de contexto

**Mudanças importantes para Histórias de dados do Tableau**

As Histórias de dados do Tableau serão descontinuadas em Tableau Desktop, Tableau Cloud e Tableau Server em janeiro de 2025 (2025.1). Com os avanços nas tecnologias de linguagem natural, estamos desenvolvendo uma interface aprimorada que tornará mais fácil fazer perguntas sobre seus dados e ficar por dentro das mudanças. Para obter mais informações, veja [Como o Tableau Pulse com tecnologia Tableau AI está reimaginando a experiência de dados](https://www.tableau.com/pt-br/blog/tableau-pulse-and-tableau-ai)

Variáveis de contexto são funções que podem ser referenciadas por outras funções. Em outras palavras, você pode usar variáveis de contexto para aninhar funções dentro de outras funções.

Depois de definir sua variável de contexto, ela aparece como uma função que você pode usar ao adicionar novas funções à sua História com dados do Tableau.

**Observação:** você pode ter várias variáveis de contexto definidas para cada frase personalizada, mas deve definir cada variável de contexto separadamente para cada parte do conteúdo personalizado.

## Definir uma variável de contexto

1. Em sua História com dados, clique em Editar para abrir a caixa de diálogo Editar.
2. Clique em Adicionar item personalizado.
3. Clique no menu no lado direito da caixa de conteúdo personalizado e selecione Definir contexto.  
      
    ![Caixa de diálogo Editar história em que uma frase da história é selecionada, para que o menu seja aberto. A opção “Definir contexto” é destacada.](/tableau/current/pt-br/public/desktop/pt-br/Img/data_stories_context_set.png)
4. Clique em Adicionar contexto.
5. Nomeie a variável de contexto e clique em Definir função.
6. Defina sua função personalizada e escolha uma dimensão.  
      
    ![Um campo aberto para nomear uma variável de contexto, um botão “Adicionar contexto” e campos para definir a função personalizada.](/tableau/current/pt-br/public/desktop/pt-br/Img/data_stories_context_add.png)
7. Clique em Adicionar à seção.
8. Clique de volta na frase onde você definiu sua variável de contexto.
9. Siga as etapas para [Adicionar funções](https://help.tableau.com/current/public/desktop/pt-br/data_stories_customize.htm#Add).  
      
    ![A caixa de diálogo da função está aberta e o campo para definir a função personalizada tem as opções de contexto personalizadas listadas.](/tableau/current/pt-br/public/desktop/pt-br/Img/data_stories_context_shows.png)

Agora, sua variável de contexto é listada como uma opção na lista suspensa Valor da dimensão ao adicionar sua função.  

## Quando usar uma variável de contexto: faça referência a duas ou mais medidas  

Digamos que você queira fazer referência a duas ou mais medidas em uma frase analítica em sua História com dados. Sem uma variável de contexto, podemos escrever uma frase para apenas uma medida de cada vez. Mas se usarmos uma variável de contexto, podemos fazer referência a mais de uma medida em uma frase.  

Para fazer referência a duas ou mais medidas com uma variável de contexto, sua História com dados deve ter:

> - 1 dimensão
> - 2 ou mais medidas

1. Em sua História com dados, clique em Editar para abrir a caixa de diálogo Editar.
2. Clique em Adicionar item personalizado.
3. Clique no menu no lado direito da caixa de conteúdo personalizado e selecione Definir contexto.
4. Clique em Adicionar contexto.
5. Nomeie a variável de contexto e clique em Definir função.
6. Defina sua função personalizada e escolha uma dimensão.
7. Clique em Adicionar à seção.  
      
    ![Imagem que mostra uma variável de contexto com uma função definida de rótulo descendente de classificação, medida de SUM(PIB), Classificação 1 e Dimensão de País/Região](/tableau/current/pt-br/public/desktop/pt-br/Img/data_stories_context_setfuction.png)
8. Clique de volta na frase onde você definiu sua variável de contexto.
9. Adicione sua primeira função e preencha os campos obrigatórios. Neste exemplo, selecionamos DimensionValueLabel e, em seguida, escolhemos País/Região de Dimensão e, em seguida, país com o PIB mais alto (nossa variável de contexto) de Valor de dimensão.  
      
    ![A caixa de diálogo de função é aberta e as opções listadas na etapa 9 são selecionadas.](/tableau/current/pt-br/public/desktop/pt-br/Img/data_stories_custom_context_func1.png)

1. Clique em Adicionar à seção.
2. Adicione sua segunda função e preencha os campos obrigatórios. Neste exemplo, selecionamos Valor e, em seguida, escolhemos País/Região de Dimensão, SUM(Juros para empréstimos) de Medida e país com o PIB mais alto (nossa variável de contexto) de Valor de dimensão.  
      
    ![A caixa de diálogo de função é aberta e as opções listadas na etapa 10 são selecionadas.](/tableau/current/pt-br/public/desktop/pt-br/Img/data_stories_custom_context_func2.png)

1. Clique em Adicionar à seção.
2. Clique em Salvar.

Sua História com dados escreve uma frase que nos dá uma visão de uma medida secundária (Juros para empréstimos) para o país em que estamos interessados (o país com o maior PIB).  
  
![Imagem que mostra uma frase renderizada na história de dados informando que os Estados Unidos têm o AVG (PIB) mais alto e uma participação de empréstimo de US$ 0,7 bilhão nesse conjunto de dados.](/tableau/current/pt-br/public/desktop/pt-br/Img/data_stories_context_sentence.png)  

## Quando usar uma variável de contexto: análise período a período

Uma variável de contexto é útil quando você deseja analisar o desempenho em dois períodos diferentes em sua história com dados. Você pode criar uma frase personalizada que escreve sobre uma medida exibida em sua seção de pesquisa e compara a medida com diferentes períodos, como ano a ano ou mês a mês.  

Para configurar uma análise período a período, sua história de dados deve ter:

> - 2 dimensões: 1 dimensão de período (primária) e 1 dimensão de não período (secundária)
> - 1 a 3 medidas

1. Criar História com dados.
2. Na caixa de diálogo Campos, certifique-se de que a dimensão do período de tempo esteja ordenada primeiro e clique em Avançar.
3. Na caixa de diálogo História, selecione Contínuo e clique em Concluído.
4. Abra a caixa de diálogo Editar e selecione Adicionar item personalizado na primeira área de pesquisa.
5. Crie duas variáveis de contexto que representam seus períodos. Por exemplo, "Trimestre atual" e "Trimestre anterior".  
      
    ![Imagem que mostra duas variáveis de contexto definidas, uma para um trimestre atual e outra para um trimestre anterior](/tableau/current/pt-br/public/desktop/pt-br/Img/data_stories_context_quarters.png)
6. Crie uma frase _aumentada_ adicionando linguagem e funções personalizadas. O conteúdo desta frase resulta em "\[CurrentDimensionValueLabel\] aumentou \[X%\] no trimestre."
7. Digite a função seguida da palavra "aumentou" na caixa de texto personalizada.
8. Adicione a função que retorna a alteração percentual de sua medição durante o período.  
      
    ![A caixa de diálogo de função é aberta e as opções listadas nas etapas 1 a 8 são escolhidas.](/tableau/current/pt-br/public/desktop/pt-br/Img/data_stories_context_increased.png)
9. Clique em Adicionar à seção.
10. [Conteúdo personalizado duplicado](https://help.tableau.com/current/public/desktop/pt-br/data_stories_customize.htm#Duplicat) e crie uma versão _reduzida_ substituindo a palavra "aumentado" por "diminuído". As funções permanecem as mesmas.  
      
    ![Caixa de diálogo Editar história em que uma frase da história é selecionada, para que o menu seja aberto. A opção “Duplicar” é destacada.](/tableau/current/pt-br/public/desktop/pt-br/Img/data_stories_context_duplicate.png)
11. [Adicionar condições](https://help.tableau.com/current/public/desktop/pt-br/data_stories_customize.htm#Add2) para cada frase para que apenas uma seja escrita, dependendo dos dados.  
      
    ![A caixa de diálogo de condição é aberta e o conteúdo personalizado é inserido para o aumento do trimestre anterior.](/tableau/current/pt-br/public/desktop/pt-br/Img/data_stories_context_addcondition.png)
12. Para a sentença _aumentada_ , defina as condições de acordo com o exemplo a seguir:

> Argumento esquerdo = Função valor
> 
> Dimensão = Trimestre(OrderDate). Selecione sua dimensão de período
> 
> Medida = SOMA(Total de Pedidos). Selecione a medida que você usou para o cálculo
> 
> Valor da dimensão = Trimestre atual. Uma das variáveis de contexto
> 
> Valor da dimensão do filtro = valor da região atual (dinâmico). Essa é a variável de contexto predefinida
> 
> Argumento do meio = > (maior que)
> 
> Argumento direito = Função valor
> 
> Dimensão = Trimestre(OrderDate). Selecione sua dimensão de período
> 
> Medida = Total(Total de Pedidos). Selecione a medida que você usou para o cálculo
> 
> Valor da dimensão = Trimestre anterior. Uma das variáveis de contexto
> 
> Valor da dimensão do filtro = valor da região atual (dinâmico). Essa é a variável de contexto predefinida  
>   
> ![A caixa de diálogo de condição é aberta, e o conteúdo personalizado é inserido conforme descrito na etapa 12.](/tableau/current/pt-br/public/desktop/pt-br/Img/data_stories_context_period_analysis.png)  

1. Para a sentença _diminuída_, defina as mesmas condições, mas substitua o sinal > (maior que) pelo sinal < (menor que). Os argumentos da direita e da esquerda permanecem os mesmos.
2. Clique em Salvar e sua História com dados escreve uma frase que inclui as informações da análise dos dois períodos.