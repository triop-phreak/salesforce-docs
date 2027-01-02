---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8df48591801da6e911b531431aa35746d08f76516dfbfb018fad3ead742801f2
title: Cartão de resumo
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/public/desktop/inspectdata_summary.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/pt-br/inspectdata_summary.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 40278a6e5ad854f6135d9da2ff9eed952b95343426cdd12dd3d91635667a617d
description: Use the Summary Card to see quick statistics about a selection or data source.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Cartão de resumo

O cartão de resumo, disponível no menu de barra de ferramentas Mostrar/ocultar cartões ![O ícone Mostrar/ocultar cartões.](/tableau/next/pt-br/public/desktop/pt-br/Img/worksheet_windows.png), oferece uma exibição rápida das informações sobre uma seleção ou de toda a fonte de dados.

Quando você seleciona dados na exibição, o Cartão de resumo é atualizado para mostrar informações somente em relação aos dados dentro da seleção.

![Um gráfico de dispersão e seu resumo são exibidos, e cinco marcas são selecionadas. Uma segunda versão desse gráfico de dispersão mostra um resumo apenas para essas 5 marcas.](/tableau/next/pt-br/public/desktop/pt-br/Img/viewmarks_11.png)

Por padrão, o cartão de resumo mostra os valores Soma, Média, Mínimo, Máximo e Mediano para os dados na exibição. Os valores do cartão de resumo são atualizados para mostrar esses valores para a seleção atual de pontos de dados. (A média é computada pela soma de todos os valores relevantes seguida da divisão pelo número total de valores. Mediano é calculado classificando os valores do menor para o maior e depois selecionando o valor médio). O valor Contagem na parte superior do cartão indica o número de marcas na exibição ou seleção.

É possível usar o menu suspenso do Cartão de resumo para mostrar estatísticas adicionais.

- **Desvio padrão**
    
    Uma medida de distribuição de dados em torno da média, medida nas mesmas unidades que os dados em si. O desvio padrão de exemplo é uma estimativa imparcial do desvio padrão da população dada uma ligeira correção. Esse desvio padrão inclui a correção.
- **Primeiro quartil**
    
    Uma medida de local que normalmente é usada com outros quartis para fornecer uma medida sólida de distribuição. Robusto, nesse caso, significa não tão sensível aos valores discrepantes quanto o desvio padrão. O primeiro quartil é o 25º percentil, geralmente a linha inferior em um diagrama de caixa
- **Terceiro quartil**
    
    Uma medida de local que normalmente é usada com outros quartis para fornecer uma medida sólida de distribuição. Robusto, nesse caso, significa não tão sensível aos valores discrepantes quanto o desvio padrão. O terceiro quartil é o 75º percentil, geralmente a linha superior em um diagrama de caixa.
- **Distorção**
    
    Uma medida da tendência de seus dados para ter valores extremos em um lado. Distorção positiva significa que os valores extremos ficam à direita, enquanto que distorção significa que os valores extremos ficam à esquerda.
- **Excesso de curtose**
    
    Uma medida da tendência de seus dados para ter valores mais extremos ou distantes da distribuição normal. Uma distribuição normal tem curtose de 3; portanto, esse valor é a curtose menos três.