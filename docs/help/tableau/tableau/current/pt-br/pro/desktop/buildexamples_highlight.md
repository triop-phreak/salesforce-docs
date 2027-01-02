---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 453fed942fc69eb3adfe14ae29229fa5de97664cf5d84a159091d2e7c3c5a2ba
title: Construir uma tabela de destaque ou mapa de variações
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/buildexamples_highlight.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/buildexamples_highlight.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 558fd829e955c63d3d822fa9257a6b91f197c214e4badcfc08104e92d8d5a73a
description: Build a highlight table or heat map to compare categorical data using color and cell size.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Construir uma tabela de destaque ou mapa de variações

Use as tabelas de destaques para comparar dados categorizados com o uso de cores.

No Tableau, crie uma tabelas de destaques colocando uma ou mais dimensões na divisória Colunas e uma ou mais dimensões na divisória Linhas. Em seguida, selecione Quadrado como tipo de marca e coloque uma medida de interesse na divisória Cor.

É possível aprimorar essa tabela de destaques básica configurando o tamanho e a forma das células da tabela para criar um mapa de variações.

Para criar uma tabela de destaques a fim de explorar como o lucro varia entre regiões, categorias de subproduto e segmentos de clientes, siga essas etapas:

1. Conecte-se a Exemplo - Superloja fonte de dados (se necessário, você pode baixá-la do [Página de dados de exemplo do Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Arraste a dimensão Segmento até Colunas.
    
    O Tableau cria cabeçalhos com rótulos derivados dos nomes de membros da dimensão.
3. Arraste as dimensões Região e Subcategoria até Linhas, soltando Subcategoria à direita de Região.
    
    Agora você tem uma tabela aninhada de dados categorizados (a dimensão Subcategoria é aninhada dentro da dimensão Região).
4. Arraste a medida Lucro até Cor no cartão Marcas.
    
    O Tableau agrega a medida como uma soma. A legenda da cor reflete o intervalo de dados contínuos.
    
    ![Um mapa de variações que exibe o lucro em segmentos, regiões e subcategorias.](/tableau/current/pt-br/pro/desktop/pt-br/Img/heat_6.png)
    
    Nessa exibição, você pode ver somente os dados da região Central. Role a tela para baixo para ver dados de outras regiões.
    
    Na região Central, as copiadoras são mostradas como a subcategoria mais lucrativa (azul escuro), e os fichários e utensílios as menos lucrativas (laranja escuro).
5. Clique em Cor no cartão Marcas para exibir opções de configuração. Na lista suspensa Borda, escolha uma cor cinza média para as bordas de célula. Agora ficou fácil ver as células individuais na exibição:
    
    ![Mapa de calor atualizado com cor cinza médio para as bordas das células.](/tableau/current/pt-br/pro/desktop/pt-br/Img/heat_8.png)
6. A paleta de cor padrão é Divergência laranja-azul. Uma paleta de Divergência vermelha-preta pode ser mais apropriada para o lucro. Para alterar a paleta de cores e diferenciar mais as cores, faça o seguinte:
    
    - Focalize o canto superior direito da legenda da cor de SUM(Profit) e clique na seta suspensa que aparece e selecione Editar Cores.
    - Na caixa de diálogo Editar Cores, no campo Paleta, selecione Divergência vermelha-preta na lista suspensa.
    - Marque a caixa de seleção Usar intervalo completo de cores e clique em Aplicar e, em seguida, clique em OK.
        
        ![Uma janela de paleta de cores com uma escala de cores divergente vermelho-preta. A escala de cores varia de US$ 5.300 negativos a US$ 12.790. A opção Usar intervalo de cores completo está selecionada.](/tableau/current/pt-br/pro/desktop/pt-br/Img/heat_10.png)
        
        Quando essa opção é selecionada, o Tableau atribui intensidade total ao número inicial e ao número final. Se a variação for de -10 a 100, a tonalidade da cor que representa números negativos será alterada muito mais rapidamente do que a cor que representa números positivos.
        
        Quando você não seleciona Usar variação de cores completa, o Tableau atribui a intensidade da cor como se a variação fosse de -100 a 100, de forma que a alteração no sombreamento seja igual em ambos os lados de zero. Esse efeito serve para deixar os contrastes de cor na sua exibição muito mais distintos.
        
        Para obter mais informações sobre as opções de cor, consulte [Paletas de cores e efeitos](https://help.tableau.com/current/pro/desktop/pt-br/viewparts_marks_markproperties_color.htm).
    
    ![Exibição atualizada com paleta de cores divergentes vermelho-preta.](/tableau/current/pt-br/pro/desktop/pt-br/Img/heat_11.png)

## Modifique o tamanho para criar um mapa de variação

1. Arraste a medida Vendas até Tamanho no cartão Marcas para controlar o tamanho das caixas de acordo com a medida Vendas. Você pode comparar números de vendas absolutos (pelo tamanho das caixas) e o lucro (pela cor).
    
    Inicialmente, as marcas parecem com o seguinte:
    
    ![Uma exibição que exibe os tamanhos iniciais das caixas.](/tableau/current/pt-br/pro/desktop/pt-br/Img/heat_12.png)
2. Para aumentar as marcas, clique em **Tamanho** no cartão Marcas para exibir um controle deslizante dimensionador:
    
    ![Um menu com opções de cor, tamanho, rótulo, detalhes e um controle deslizante. Há dois botões chamados "SUM(Profit)" e "SUM(Sales)".](/tableau/current/pt-br/pro/desktop/pt-br/Img/heat_13.png)
3. Arraste o controle deslizante para a direita até que as caixas na exibição tenham o tamanho ideal. Agora a sua exibição está completa:
    
    ![Uma exibição com caixas redimensionadas.](/tableau/current/pt-br/pro/desktop/pt-br/Img/heat_14.png)