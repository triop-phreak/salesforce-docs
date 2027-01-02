---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 33253dd01bdd554b48035d66fae98174731674d73e48f080af3388b32f4a0455
title: Criar um gráfico de bolhas em pacotes
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/buildexamples_bubbles.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/buildexamples_bubbles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 906564643d07c13eb0a752d728c25e5d6a51ccdecf3add96a58be34fcf0eb37e
description: Build a packed bubble chart to show dimensions as circles sized and colored by measures.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Criar um gráfico de bolhas em pacotes

Use gráficos de bolhas de ar para exibir dados em um grupo de círculos. As dimensões definem as bolhas individuais, e medidas definem o tamanho e a cor dos círculos individuais.

Os principais elementos de um gráfico de bolhas são:

- **Tipo de marca**: círculo
- **Detalhe**: dimensão
- **Tamanho**: medir
- **Cor**: dimensão ou medida
- **Etiqueta (opcional)**: dimensão ou medida

Para criar um gráfico de bolhas de ar básico que mostre as informações das vendas e dos lucros para diferentes categorias de produtos, siga essas etapas.

1. Conecte-se à fonte de dados Exemplo - Superloja (se necessário, você pode baixá-la na [página de dados de exemplo do Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Arraste a dimensão Categoria até Colunas. Um eixo horizontal mostra categorias de produto.
3. Arraste a medida Vendas até Linhas. A medida é agregada como uma soma e um eixo vertical é exibido. O Tableau cria um gráfico de barras (o tipo de gráfico padrão) quando existe uma dimensão na divisória Colunas e uma medida na divisória Linhas.
4. Clique em Mostre-me na barra de ferramentas e selecione o tipo de gráfico bolhas de ar.
    
    ![Painel Mostre-me com várias opções de tipo de visualização. Bolhas compactadas são selecionadas e o texto diz "Para bolhas compactadas, tente 1 ou mais dimensões, 1 ou 2 medidas".](/tableau/current/pt-br/public/desktop/pt-br/Img/bubbles_1.png)
    
    O Tableau cria este gráfico de bolhas compacto:
    
    ![Gráfico de bolhas com três círculos separados rotulados com as seguintes categorias: Móveis, Material de escritório e Tecnologia.](/tableau/current/pt-br/public/desktop/pt-br/Img/bubbles_2_10.0.png)
5. Arraste Região até Detalhe no cartão Marcas para adicionar mais bolhas à exibição.
    
    ![Gráfico de bolhas com quatro círculos separados para cada uma das seguintes categorias: Móveis, Material de escritório e Tecnologia.](/tableau/current/pt-br/public/desktop/pt-br/Img/bubbles_3_10.0.png)

Em seguida, você adicionará outra camada de informações à exibição.

1. Arraste Lucro até Cor no cartão Marcas:
    
    ![Gráfico de bolhas com círculos separados classificados em regiões Leste, Central, Sul e Oeste para cada uma das seguintes categorias: Móveis, Material de Escritório e Tecnologia. As cores das bolhas variam para refletir a medida Soma (Lucro).](/tableau/current/pt-br/public/desktop/pt-br/Img/bubbles_4_10.0.png)
2. Arraste Região até **Rótulo** no cartão Marcas para esclarecer o que cada bolha representa.
    
    ![Gráfico de bolhas com quatro círculos separados para cada uma das seguintes categorias: Móveis, Material de escritório e Tecnologia. As cores das bolhas variam para refletir a medida Soma (Lucro).](/tableau/current/pt-br/public/desktop/pt-br/Img/bubbles_5_10.0.png)
    
    O tamanho das bolhas mostra as vendas para diferentes combinações de região e categoria. A cor das bolhas mostra o lucro (quanto mais escuro o azul, maior o lucro).
    
    Para informações sobre rótulos de marca, consulte [Mostrar, ocultar e formatar rótulos de marca](https://help.tableau.com/current/public/desktop/pt-br/annotations_marklabels_showhideworksheet.htm).

Para desenvolver ainda mais essa exibição, é possível editar as cores de Lucro para mostrar o lucro negativo em outra cor. Como alternativa, crie um campo calculado que mostre o lucro dividido pelas vendas (ou seja, a margem de lucro) e solte-o em Cor , em vez do lucro absoluto. Para obter mais informações, consulte [Paletas de cores e efeitos](https://help.tableau.com/current/public/desktop/pt-br/viewparts_marks_markproperties_color.htm).