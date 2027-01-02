---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f937507f649dc942367083ee5dfdd7b1b573f26369b4951cb30d887084307b1e
title: "Etapa 6: criar um painel para mostrar suas informações"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/guides/get-started-tutorial/get-started-tutorial-build.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/pt-br/get-started-tutorial-build.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 915c91791966cc0d999779cb24c8dcf6b12b4651fe71f19ca73d062a3a6f9019
description: "Tutorial step 6: build a dashboard to show your insights and add interactivity."
---
[Pular para o conteúdo principal](#main-content)

# Etapa 6: criar um painel para mostrar suas informações

Você criou quatro planilhas e elas estão comunicando informações importantes que seu chefe precisa saber.Agora você precisa de uma maneira de mostrar os lucros negativos no Tennessee, Carolina do Norte e Flórida e explicar alguns dos motivos pelos quais os lucros são baixos.

Para fazer isso, é possível usar painéis para exibir várias planilhas de uma vez e, se desejar, fazer com que elas interajam umas com as outras.

Para recursos e vídeos relacionados, consulte [Criar painéis no Tableau Desktop](https://www.tableau.com/pt-br/node/106947?playlist=509089).

## Configurar seu painel

Você poderá querer enfatizar que determinados itens vendidos em determinados lugares estão tendo um desempenho ruim.A sua exibição de gráfico de barras do lucro e a sua exibição de mapa demonstram bem este ponto.

1. Clique no botão **Novo painel**.
    
    ![O ícone do Novo painel](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/gs_Build1.png)
2. No **Painel** à esquerda, você verá as planilhas que criou.Arraste **Vendas no Sul** para o seu painel vazio.
3. Arraste **Mapa de lucro** até o seu painel e arraste-o para cima de Vendas na exibição Sul.

O painel será atualizado para:

![Um painel com o Mapa de lucro e as vendas nas planilhas Sul](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/gs_Build2.png)

Agora você pode ver ambas as exibições ao mesmo tempo!

Porém, infelizmente, o gráfico em barras está um pouco espremido, o que não ajuda a compreensão dos seus dados.

## Organizar seu painel

Não é fácil ver detalhes de cada item na **Subcategoria** do seu gráfico de barras de Vendas no Sul.

Ao solucionar este problema, você terá mais espaço para comunicar as informações necessárias.

1. Em Vendas no Sul, clique com o botão direito do mouse em um valor no cabeçalho da coluna **Categoria** e apague **Mostrar cabeçalho**.
    
    ![Um menu que tem Mostrar cabeçalho selecionado](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/gs_Build3.png)
2. Em Vendas no Sul, clique com o botão direito do mouse no cabeçalho Data do pedido/subcategoria e selecione Ocultar rótulos de campo para colunas.
    
    ![O menu para rótulos de campo de coluna](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/gs_build4.png)
    
    Agora, você ocultou informações desnecessárias do seu painel, preservando a divisão dos seus dados.O espaço extra torna mais fácil ver os dados em seu painel, mas vamos mostrar mais atualizações.
3. Clique com o botão direito do mouse no título **Mapa de lucro** e selecione **Ocultar título**.
    
    O Mapa de lucro do título é oculto do painel e mais espaço é criado.
4. Repita esta etapa para o título da exibição **Vendas no sul**.
5. Cada vez que você trazia uma planilha, seus filtros também vinham.Isso significa que há filtros duplicados sendo exibidos.Selecione o primeiro cartão filtro **Subcategoria** à direita da sua exibição e, na parte superior do cartão, clique no ícone **Remover**![O ícone Remover do Painel](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/gs_build5.png).
6. Repita essa etapa para o segundo cartão Filtro **Subcategoria** e para um dos cartões Filtro **Ano da data do pedido**.
7. Clique em **Legenda de cor de lucro** e arraste-a da direita para a parte de baixo de Vendas no sul.
8. Por fim, selecione o filtro **Ano da data do pedido**, clique na seta suspensa e, em seguida, selecione **Flutuante**.Mova-o para espaço em branco na exibição de mapa.Nesse exemplo, ele é colocado logo após a Costa Leste, no oceano Atlântico.

Tente selecionar anos diferentes no filtro Ano da data do pedido.Seus dados são filtrados rapidamente para mostrar que o desempenho do estado varia a cada ano.Isso é legal, mas pode ficar ainda mais fácil de comparar.

10. Clique na seta suspensa na parte superior do filtro **Ano da data do pedido** e selecione **Valor único (controle deslizante)**.

A aparência de sua exibição é atualizada para:

![Um painel com o Mapa de lucro e vendas nas planilhas do Sul com menos cabeçalhos de coluna e filtros](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/gs_build6.png)

Saiba mais: diferenciar objetos Flutuantes e Fixos em um painel

Os objetos em um painel podem ser definidos como **Fixos** ou **Flutuantes**.

Os itens fixos são automaticamente ajustados à zona na qual você os solta. Os itens flutuantes podem ser movidos e ajustados livremente de outros objetos no painel.Se desejar, é possível ter os itens flutuantes e fixos no mesmo painel.

**Mais sobre a organização de seu painel** na Biblioteca de aprendizado (no menu superior).

Agora seu painel está com uma aparência muito boa!Agora, você pode comparar facilmente o lucro e as vendas por ano.Mas isso não é tão diferente de algumas imagens na apresentação, e você está usando o Tableau!Vamos tornar seu painel mais atraente.

Verifique seu trabalho!Assista a "Organizar seu painel" em ação

_Clique na imagem para reproduzi-la_  

**Observação**: os detalhes neste gif podem não corresponder exatamente ao que está na tela.

## Adicionar interatividade

Não seria ideal se você pudesse visualizar quais subcategorias são lucrativas em certos estados?

1. Selecione **Mapa de lucro** no painel e clique no ícone **Usar como filtro**![O ícone Usar como Filtro](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/gs_build7.png) no canto superior direito.
2. Selecione um estado na região sul do mapa.
    
    O gráfico de barras Vendas no sul é atualizado automaticamente para mostrar somente as vendas de subcategoria no estado selecionado.É possível ver rapidamente quais subcategorias são lucrativas.
3. Clique em uma área do mapa diferente dos estados coloridos do sul para limpar sua seleção.

Você também deseja que os visualizadores sejam capazes de ver a alteração nos lucros com base na data do pedido.

5. Selecione o filtro **Ano da data do pedido**, clique na seta suspensa e selecione **Aplicar a planilhas** > **Tudo usando esta fonte de dados**.

Explore o desempenho do estado por ano com seu novo e interativo painel!

Verifique seu trabalho!Assista a "Adicionar interatividade" em ação

Aqui, filtramos Vendas no sul somente para itens vendidos na Carolina do Norte e, em seguida exploramos o lucro anual.

_Clique na imagem para reproduzi-la_  

**Observação**: os detalhes neste gif podem não corresponder exatamente ao que está na tela.

## Renomear e prosseguir

Você mostra o painel para sua chefe e ela o adora.Ela o chamou de "Vendas e lucro regionais", e você faz o mesmo ao clicar duas vezes na guia **Painel 1** e digitar **Vendas e lucro regionais**.

Em suas investigações, sua chefe também descobre que a decisão de introduzir máquinas no mercado da Carolina do Norte em 2025 foi uma _ideia ruim_.

Sua chefe está feliz de ter esse painel para explorar, mas ela também quer que você apresente um plano de ação claro para uma equipe maior.Ela pede que você crie uma apresentação com suas descobertas.

O bom é que você conhece o recurso de histórias no Tableau.

Continue para [Etapa 7: Criar uma história para apresentar](https://help.tableau.com/current/guides/get-started-tutorial/pt-br/get-started-tutorial-story.htm).