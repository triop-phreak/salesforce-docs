---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a58c159392b7ceaec54667ba3d3f1758e61160c5fddfbb111ee84fc974ee56fa
title: "Início rápido: Gráficos de combinação"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/qs_combo_charts.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/qs_combo_charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8415c748aa5f179ac492fe28d9db29f6cda5a5082193ce9ba657ee54435e9722
description: "Quick start: build a combination chart using multiple mark types."
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Criar um gráfico de combinação

Gráficos de combinação são exibições que usam vários tipos de marca na mesma visualização. Por exemplo, você pode mostrar a soma do lucro como barras, com uma linha através das barras mostrando a soma das vendas. Você também pode usar gráficos de combinação para mostrar vários níveis de detalhe na mesma exibição. Por exemplo, você pode ter um gráfico de linhas com linhas individuais mostrando as vendas médias ao longo do tempo para cada segmento de clientes, em seguida você pode ter uma outra linha que mostra a média combinada em todos os segmentos de clientes.

Para criar um gráfico de combinação, siga as etapas abaixo:

1. Conecte-se a Exemplo - Superloja fonte de dados (se necessário, você pode baixá-la do Página de dados de exemplo do Tableau Public).
2. Navegue até uma nova planilha.
3. No painel **Dados**, arraste Data do pedido até a divisória Colunas.
4. Na divisória Colunas, clique com o botão direito do mouse no campo ANO (Data do pedido) e selecione Mês.
    
    ![Menu de filtro com a opção Mês selecionada e destacada.](/tableau/current/pt-br/public/desktop/pt-br/Img/area_charts1.2.png)
5. No painel **Dados**, arraste Vendas até a divisória Linhas.
6. Do painel **Dados**, arraste Lucro até a divisória Linhas e coloque-o à direita de SUM(Sales).
7. Na divisória Linhas, clique com o botão direito do mouse no campo SUM(Profit) e selecione Eixo duplo.
    
    ![Um gráfico de linhas com o menu de contexto expandido e a opção Eixo Duplo selecionada.](/tableau/current/pt-br/public/desktop/pt-br/Img/combo_chart3.png)
    
    As atualizações de exibição. Nomes de medida são adicionados à Cor no cartão Marcas para diferenciar as linhas.
    
    ![Visualização de um gráfico de linhas que exibe lucro e vendas por mês, com lucro mostrado em azul e vendas mostradas em laranja.](/tableau/current/pt-br/public/desktop/pt-br/Img/combo_chart2.png)
    
    **Observação**: algumas marcas podem ser escondidas atrás de outras. Para mover as marcas para a frente ou para o fundo, clique com o botão direito do mouse em um dos eixos da exibição e selecione Mover marcas para trás ou Mover marcas para frente.
8. No SUM(Profit) do cartão Marcas, clique no menu suspenso Tipo de marca e selecione Barra.
    
    ![Cartão de marcas com a marca Soma de lucros selecionada e um menu suspenso expandido com a opção de gráfico de barras selecionada.](/tableau/current/pt-br/public/desktop/pt-br/Img/combo_chart4.png)
9. Na visualização, clique com o botão direito do mouse no eixo Lucro e selecione Sincronizar eixos.
    
    ![Gráfico de barras com menu de contexto expandido e a opção de sincronizar eixo selecionada.](/tableau/current/pt-br/public/desktop/pt-br/Img/combo_chart5.png)
    
    A exibição é atualizada para ficar assim:
    
    ![Uma visualização que exibe lucro e vendas por mês, com o lucro mostrado em barras azuis e as vendas mostradas em uma linha laranja.](/tableau/current/pt-br/public/desktop/pt-br/Img/combo_chart6.png)