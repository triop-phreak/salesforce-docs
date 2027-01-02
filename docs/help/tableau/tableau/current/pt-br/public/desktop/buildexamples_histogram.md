---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c28458d804e04c74a232aaee64f70a5f976440386963f54d0d73f6394bce2f2f
title: Criar um histograma
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/buildexamples_histogram.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/buildexamples_histogram.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 93c6d7ebd0b3dcabe7d5c42876b469c8ed785a88873d1babfd7df05cdabeb3da
description: Build a histogram to display the distribution of a continuous measure grouped into bins.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Criar um histograma

Um histograma é um gráfico que exibe a forma de uma distribuição. Um histograma parece um gráfico de barra mas agrupa os valores para uma medida contínua em intervalos ou compartimentos.

Os principais elementos de um histograma são:

- **Tipo de marca**: automático
- **Divisória Linhas**: Medida contínua (agregada por Contagem ou Contagem distinta)
- **Divisória Colunas**: Compartimento (contínuo ou discreto)._**Observação**: este compartimento deve ser criado a partir da medida contínua na divisória Linhas. Para obter mais informações sobre como criar compartimentos de uma medida contínua, consulte [Criar compartimentos de uma medida contínua](https://help.tableau.com/current/public/desktop/pt-br/calculations_bins.htm)._

No Tableau, você pode criar um histograma usando Mostre-me.

1. Conecte-se a **Exemplo - Superloja** fonte de dados (se necessário, você pode baixá-la do [Página de dados de exemplo do Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Arraste Quantidade para Colunas.
3. Clique em Mostre-me na barra de ferramentas e selecione o tipo de gráfico histograma. O tipo de gráfico histograma está disponível em Mostre-me quando a exibição contém uma única medida e nenhuma dimensão.
    
    ![Menu Mostre-me com um histograma selecionado.](/tableau/current/pt-br/public/desktop/pt-br/Img/histogram1.png)
    
    Três ações ocorrem depois que você clica no ícone de histograma em Mostre-me:
    
    - A exibição é alterada para mostrar as barras verticais, com um eixo x contínuo (1 – 14) e um eixo y contínuo (0 – 5.000).
    - A medida Quantidade que você colocou na divisória Colunas, agregada como SUM, é substituída por uma dimensão Quantidade (compartimento) contínua. (A cor verde do campo na divisória Colunas indica que o campo é contínuo.)
    - A medida Quantidade é movida para a divisória Linhas e a agregação muda de SUM para CNT (Count).
    
    ![Um histograma exibindo a distribuição de quantidade.](/tableau/current/pt-br/public/desktop/pt-br/Img/histogram3_10.0.png)

A medida Quantidade captura o número de itens em uma determinada ordem. O histograma mostra que cerca de 4.800 pedidos continham dois itens (a segunda barra), cerca de 2.400 pedidos continham 4 itens (a terceira barra) etc. O tamanho do compartimento é 1,77, então as barras não se alinham com as marcas de escala do eixo. (Para ver ou alterar o compartimento, no painel Dados, clique com o botão direito do mouse e selecione Editar.)

![A caixa de diálogo Editar caixas mostrando o tamanho da caixa](/tableau/current/pt-br/public/desktop/pt-br/Img/histogram_binsize.png)

Vamos levar essa exibição uma etapa para frente, adicionando Segmento à Cor para ver se podemos detectar uma relação entre o segmento do cliente (cliente, corpotativo ou home office) e a quantidade de itens por pedido.

1. Arraste Segmento até Cor.
    
    ![Um histograma empilhado exibindo a distribuição de quantidade por segmento.](/tableau/current/pt-br/public/desktop/pt-br/Img/histogram4_10.0.png)
    
    As cores não mostram uma tendência clara. Vamos mostrar a porcentagem de cada barra pertencente a cada segmento.
2. Mantenha a tecla Ctrl pressionada e arraste o campo CNT(Quantity) da divisória Linhas até Rótulo.
    
    Pressionar a tecla Ctrl copia o campo para o novo local sem removê-lo do local original.
3. Clique com o botão direito do mouse (clique pressionando a tecla Control no Mac) no campo CNT(Quantity) no cartão Marcas e selecione Cálculos de tabela rápidos > Percentual do total.
    
    Agora, cada seção colorida de cada barra mostra o seu respectivo percentual da quantidade total:
    
    ![Um histograma empilhado exibindo a contagem de quantidade por segmento e compartimento.](/tableau/current/pt-br/public/desktop/pt-br/Img/histogram6_10.0.png)
    
    Mas desejamos que as porcentagens sejam de acordo com cada barra.
4. Clique com o botão direito do mouse no campo CNT(Quantity) no cartão Marcas novamente e selecione Editar cálculo de tabela.
5. Na caixa de diálogo Cálculo de tabela, altere o valor do campo Calcular usando para Célula.
    
    ![Uma janela de cálculo de tabela que demonstra o processo de cálculo da porcentagem da contagem da quantidade total.](/tableau/current/pt-br/public/desktop/pt-br/Img/histogram7_10.0.png)

Agora temos a exibição desejada:

![Um histograma empilhado mostrando a contagem de quantidade por segmento.](/tableau/current/pt-br/public/desktop/pt-br/Img/histogram8_10.0.png)

Ainda não há evidência de que as porcentagens por segmento de cliente mostrem tendências na medida que aumenta o número de itens.