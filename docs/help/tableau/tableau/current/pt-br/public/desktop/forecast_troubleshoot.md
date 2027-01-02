---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dbb68a7c7eab3d6c1dbfbeb397b776926b6a21eedba33e7da9a298bfeda9568b
title: Solução de problemas de previsão
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/forecast_troubleshoot.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/forecast_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: de4b68ff36105d79e69566b739fa80f5bbbc85633c6eb9509e9356c06712ba73
description: Troubleshoot forecasting issues, including null forecasts.
products:
  - Tableau Desktop
  - Tableau Public
---
[Pular para o conteúdo principal](#main-content)

# Solução de problemas de previsão

Este tópico aborda alguns problemas que podem surgir enquanto você usa a previsão no Tableau.

## Previsões nulas

Uma previsão nula resulta quando você está usando a previsão e modifica a exibição de maneira que seja incompatível com a previsão. A indicação mais óbvia de que você tem uma previsão nula é que nenhum dado de previsão é mostrado em sua exibição e que o texto Sem previsão é mostrado. Focalize essa mensagem para ver por que o Tableau não consegue criar uma previsão:

![Uma previsão não pode ser calculada porque a opção "Preencher valores ausentes com zeros" não foi selecionada.](/tableau/current/pt-br/public/desktop/pt-br/Img/forecast_null_indicator2.png)

Outra indicação é que o campo Indicador de previsões no cartão Marcas mostra valores Reais, mas não valores de Estimativa:

![Um quadrado azul representa os dados reais em um indicador de previsão.](/tableau/current/pt-br/public/desktop/pt-br/Img/forecast_null_indicator.png)

Para diagnosticar uma previsão nula, abra a caixa de diálogo Descrever previsão (**Análise >** **Previsão >** Descrever previsão) para ver a mensagem de erro. Em seguida, consulte [Resolução de erros de previsão](https://help.tableau.com/current/public/desktop/pt-br/forecast_resolve_errors.htm) para ver uma sugestão de resolução.

O Tableau também exibe a mensagem de erro na caixa de diálogo Opções de previsão (**Análise >** **Previsão >** Opções de previsão).

Como uma previsão não pode ser calculada para uma série de período com valores de data nulos no meio, as ações que filtram dados, seja explícita ou implicitamente, podem disparar uma previsão nula. Os comandos Manter apenas e Excluir nas dicas de ferramenta são exemplos de ações que podem filtrar dados implicitamente; em alguns casos, esses comandos são removidos quando uma previsão é mostrada. Por exemplo, se você tiver uma série de período de vendas para cada trimestre de 2008 até 2012 e excluir o valor de Vendas do segundo trimestre de 2010, você obterá uma previsão nula porque a série do período é irregular. Se, em vez disso, você excluir o primeiro trimestre de 2008, você terá reduzido a série do período, mas ele permanecerá regular. Assim, uma previsão válida ainda é possível.