---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 731a52b4c069ad186ca070456bb419e09e91791d73e2ae7d4ef6f2584bee50f4
title: Obter detalhes sobre campos e planilhas em uma pasta de trabalho
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/inspectdata_describe.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/inspectdata_describe.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 35591a55e65f52d7325c33cd4e585013063873bd4c7a9029f96915d52056d291
description: Get details about fields and sheets in a workbook using Describe Sheet and Describe.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Obter detalhes sobre campos e planilhas em uma pasta de trabalho

Quando quiser ver detalhes sobre os elementos em uso em uma visualização, selecione o menu **Planilha** e, em seguida, clique em **Descrever planilha**.

Para obter detalhes sobre um campo (como função de dados, tipo de dados, domínio, agregação, fórmula de cálculo), clique em **Descrever** no menu de contexto do campo, no painel **Dados**. Em seguida, compartilhe esses detalhes com outra pessoa copiando esse texto de resumo.

**Observação**: para obter informações relacionadas, consulte estas publicações no blog do Tableau Zen Visionaries Ryan Sleeper (PlayfairData) e Bridget Cogley (TableauFit): [3 maneiras que o recurso Descrever pode ajudá-lo a usar o Tableau](https://playfairdata.com/3-ways-describe-feature-can-help-use-tableau/) e [10 dicas de introdução do Tableau quando você recebe pastas de trabalho de outra pessoa](https://www.tableaufit.com/10-intro-tips-tableau-youre-handed-someone-elses-workbooks/).

## Detalhes da planilha de exibição

Clicar em Planilha > Descrever planilha ao editar uma visualização para exibir uma descrição da pasta de trabalho, da fonte de dados, dos campos e do layout da planilha atual. Esse resumo inclui a Legenda na primeira linha, mas fornece outras informações de resumo importantes. Em seguida, copie e cole essas informações em outros aplicativos.

![Descreva uma planilha por meio da guia planilha.](/tableau/current/pt-br/public/desktop/pt-br/Img/describesheet.gif)

**Observação:** Se as Linhas de tendência estiverem ativadas, a caixa de diálogo Descrever planilha incluirá informações sobre o modelo de linha de tendência. Para obter mais informações, consulte [Avaliar a importância da linha de tendência](https://help.tableau.com/current/public/desktop/pt-br/trendlines_add.htm#significance). Se a Previsão estiver ativada, a caixa de diálogo Descrever planilha incluirá informações sobre os dados estimados. Para obter mais informações, consulte [Descrições da previsão](https://help.tableau.com/current/public/desktop/pt-br/forecast_describe.htm).

## Detalhes do campo de exibição

Ao clicar em Descrever no menu de contexto de um campo do painel Dados, você pode ver uma descrição da pasta de trabalho, da fonte de dados, dos campos e do layout da planilha atual. Esse resumo inclui a Legenda na primeira linha, mas fornece outras informações de resumo importantes. Em seguida, copie e cole essas informações em outros aplicativos.

![Descreva um campo no painel de dados.](/tableau/current/pt-br/public/desktop/pt-br/Img/describefield.gif)

## Localizar um campo no painel Dados

Em um campo na exibição, você pode localizar facilmente o mesmo campo no painel Dados. Isso pode ser útil quando você precisa trabalhar um campo específico em uma longa lista de campos ou quando os campos têm nomes semelhantes.

Para localizar um campo no painel de dados:

1. Clique com o botão direito do mouse na pílula na exibição para abrir o menu suspenso.
2. Selecione **Localizar no painel Dados**.

O campo no painel Dados é destacado, assim como aparece quando você clica nele.

![o menu suspenso do campo Gênero e o mesmo campo destacado no painel Dados](/tableau/current/pt-br/public/desktop/pt-br/Img/inspectdata_find-in-data-pane.png)