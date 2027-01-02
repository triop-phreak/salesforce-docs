---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2ae9f7b58d9b41b6fa2495b59ca5571fbb23400d61832503c4451548fa57a210
title: Criar um gráfico de Gantt
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/buildexamples_gantt.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/buildexamples_gantt.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b50345968f4f6b90453040436203dad2884b10a896e655891ce163bc179eb88
description: Build a Gantt chart to show the duration of events or activities over time.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Criar um gráfico de Gantt

Use os gráficos de Gantt para mostrar a duração dos eventos ou atividades.

Em um gráfico de Gantt, cada marca separada (normalmente uma barra) mostra uma duração. Por exemplo, você pode usar um gráfico de Gantt para exibir um tempo de entrega médio para uma gama de produtos.

Os principais elementos de um gráfico de Gantt são:

- **Tipo de marca**: automático ou barra de Gantt. Para obter mais informações sobre o tipo de marca de barra de Gantt, consulte [Marca de barra de Gantt](https://help.tableau.com/current/pro/desktop/pt-br/viewparts_marks_marktypes.htm#GanttBarMark).
- **Divisória de Colunas**: campos de data ou hora (medida contínua)
- **Divisória de linhas**: dimensão(ões)
- **Tamanho**: medida contínua

Para criar um gráfico de Gantt que mostre quantos dias, em média, decorrem entre a data do pedido e a data de envio, siga essas etapas.

1. Conecte-se a **Exemplo - Superloja** fonte de dados (se necessário, você pode baixá-la do [Página de dados de exemplo do Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Arraste a dimensão Data do pedido até Colunas. O Tableau agrega as datas por ano e cria cabeçalhos de coluna com rótulos para os anos.
3. Na divisória Colunas, clique na seta suspensa Ano (Data do pedido) e, em seguida, selecione Número indicativo de semana.
    
    ![Menu de contexto de Dimensão.](/tableau/current/pt-br/pro/desktop/pt-br/Img/gantt_5.png)
    
    Os cabeçalhos de coluna mudam. As semanas individuais são indicadas por marcas de escala porque existem 208 semanas em um período de quatro anos, muitas para mostrar como rótulos na exibição.
    
    ![Um gráfico de Gantt que mostra a semana da data do pedido.](/tableau/current/pt-br/pro/desktop/pt-br/Img/gantt_6.png)
4. Arraste as dimensões Subcategoria e Modo de envio até a divisória Linhas. Arraste Modo de envio para a direita de Subcategoria. Isso cria uma hierarquia aninhada em dois níveis de dimensões ao longo do eixo esquerdo.
    
    ![Um gráfico de Gantt que exibe a distribuição do modo de transporte por subcategoria ao longo do tempo.](/tableau/current/pt-br/pro/desktop/pt-br/Img/gantt_7_762x466.png)

Em seguida, queremos dimensionar as marcas segundo o tamanho do intervalo entre a data do pedido e a data de envio. Para fazer isso, crie um campo calculado para capturar esse intervalo.

1. No menu da barra de ferramentas, clique em Análise > Criar campo calculado. Você também pode clicar com o botão direito do mouse (clicar pressionando a tecla Control, no Mac) em qualquer campo no painel Dados e selecionar Criar > Campo calculado.
2. Na caixa de diálogo do cálculo, nomeie o seu campo calculado como OrderUntilShip.
3. Na caixa Fórmula, insira a fórmula a seguir e clique em OK:
    
    `DATEDIFF('day',[Order Date],[Ship Date])`
    
    A fórmula cria uma medida personalizada que captura a diferença entre os valores Data do pedido e Data de envio em dias.
4. Arraste a medida OrderUntilShip até Tamanho no cartão Marcas.

A agregação padrão para OrderUntilShip é Sum, mas neste caso faz mais sentido fazer uma média dos valores.

1. Clique com o botão direito do mouse (clique pressionando a tecla Control, no Mac) no campo SUM(OrderUntilShip) no cartão Marcas e, em seguida, selecione Medida (Soma) \> Média.
    
    ![Um menu de contexto de campo alterando a medida de Soma para Média.](/tableau/current/pt-br/pro/desktop/pt-br/Img/gantt_9.png)

A exibição acompanha. Mas existem muitas marcas apertadas na exibição.

![Um gráfico de Gantt que exibe as datas dos pedidos por subcategoria e modo de envio.](/tableau/current/pt-br/pro/desktop/pt-br/Img/gantt_10.png)

Podemos deixar nossos dados mais legíveis filtrando em uma janela de tempo menor.

1. Mantenha a tecla Ctrl (tecla Option, no Mac) pressionada e arraste o campo Week(Order Date) da divisória Colunas até a divisória Filtro.
    
    Mantendo a tecla Ctrl pressionada (ou a tecla Option), você informa ao Tableau que deseja copiar o campo para o novo local, com qualquer personalização adicionada, sem removê-lo do local anterior.
2. Na caixa de diálogo Filtrar Campo, selecione Intervalo de Datas e clique em Avançar.
3. Defina o intervalo como um período de três meses, por exemplo, 1/1/2021 a 31/3/2021, e clique em OK.
    
    Pode ser difícil obter a data exata usando os controles deslizantes. É mais fácil digitar os números desejados diretamente nas caixas de data ou usar o calendário para selecionar as datas.
    
    ![Uma caixa de diálogo de filtro de data que permite filtrar por intervalo de datas, data de início, data de término ou filtros de data especiais.](/tableau/current/pt-br/pro/desktop/pt-br/Img/gantt_1.png)
4. Arraste a dimensão Modo de envio até Cor no cartão Marcas. Agora a sua exibição permite ver todos os tipos de informações sobre o atraso entre as horas de pedido e de envio.
    
    ![Um gráfico de Gantt ilustrando o volume de remessas por modo de envio e subcategoria.](/tableau/current/pt-br/pro/desktop/pt-br/Img/gantt_13.png)
    
    Por exemplo, você pode ver qual modo de envio é mais propenso a atrasos, se o atraso varia por categoria e se o atraso é consistente no decorrer de um período.

**Observação:** se você publicar essa exibição no Tableau Server, poderá incluir filtros rápidos que permitem que os usuários interajam com a exibição variando o intervalo de tempo ou filtrando diversas subcategorias ou modos de envio. Para obter mais informações, consulte [Publicar fontes de dados e pastas de trabalho](https://help.tableau.com/current/pro/desktop/pt-br/publish_overview.htm).