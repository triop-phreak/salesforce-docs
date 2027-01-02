---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b4ccb095b005e3ddac3ca0a2e2ba39d677930364e645917352c4ce70979af60b
title: Campos analisados em Explique os dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/explain_data_lm_status.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/explain_data_lm_status.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eae29153567478cbabb2e02cc49abbaf55f4d292253f6a8f3a21f19c72472008
description: View and change the fields Explain Data uses for its statistical analysis.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Campos analisados em Explique os dados

O Explique os dados executa uma análise estatística em um painel ou planilha para localizar marcas discrepantes ou especificamente em uma marca selecionada. A análise também considera pontos de dados possivelmente relacionados da fonte de dados que não estão representados na exibição atual.

O Explique os dados pode não incluir todas as colunas da fonte de dados na análise. Em muitos casos, alguns tipos de campos serão automaticamente excluídos da análise. Para obter mais informações, consulte [Campos excluídos por padrão](#DefaultExcFields).

![Exiba campos analisados da exibição Explique os dados.](/tableau/current/pt-br/public/desktop/pt-br/Img/explaindata_viewfields.gif)

**Observação**: dimensões com mais de 500 valores exclusivos não serão consideradas para análise (a menos que permitido pelo autor em Configurações de Explique os dados).

Todos os usuários podem visualizar informações sobre quais campos estão incluídos ou excluídos na análise atual. Criators e Explorers com permissão de edição podem editar os campos usados pelo Explique os dados para análise estatística.

## Ver campos analisados por Explique os dados

Quando você expande uma explicação para uma medida que está contribuindo para o valor da marca, um link que indica o número de campos considerados na análise é exibido na parte inferior do painel Guia de dados.

![Detalhes do Explique os dados com um link para visualizar 14 dos 23 campos que são relevantes para o valor de soma mais alto.](/tableau/current/pt-br/public/desktop/pt-br/Img/explaindata_fieldslink.png)

Clique no link para ver a lista de campos incluídos ou excluídos da análise estatística atual.

Quando uma fonte de dados contém mais de 1.000 dimensões ou medidas não visualizadas, você pode ver um alerta perguntando se deseja que o Explique os dados considere mais campos. Clique em Explicar tudo para executar uma análise que inclua mais campos. A análise pode demorar mais para ser concluída.

#### Para visualizar os campos usados pelo Explique os dados para análise estatística

1. [Executar Explique os dados no painel, planilha ou marca](https://help.tableau.com/current/public/desktop/pt-br/explain_data_basics.htm#RunExD).
2. No painel Guia de dados, em **Contribuindo com o valor de**, clique no nome de uma medida.  
      
    ![Detalhes do Explique os dados sobre uma marca analisada, com texto destacado que descreve um valor de soma de distância de viagem maior que o esperado de 8.800.](/tableau/current/pt-br/public/desktop/pt-br/Img/explaindata_viewfields1.png)
3. Clique no link _number-of-fields_ na parte inferior do painel.  
      
    ![Detalhes do Explique os dados sobre uma marca analisada, com o texto destacado dizendo "12 de 23 campos".](/tableau/current/pt-br/public/desktop/pt-br/Img/explaindata_viewfields2.png)

## Alterar campos usados para análise estatística

Creators e Explorers com permissões de edição podem selecionar campos a serem incluídos ou excluídos da análise estatística na guia Campos da caixa de diálogo Configurações de Explique os dados.

![Janela de Configurações de Explicar dados que fornece informações sobre as configurações de dados, incluindo campos e tipos de dados.](/tableau/current/pt-br/public/desktop/pt-br/Img/explaindata_settings.png)

Quando uma fonte de dados contém dimensões com um grande número de valores únicos (até 500), esses campos não serão considerados para análise.

#### Para editar o os campos usados pelo Explique os dados para análise estatística

As configurações dos campos analisados são aplicadas no nível da fonte de dados.

1. Execute Explique os dados em uma marca ao editar uma vista.
2. No painel Guia de dados, clique no ícone de configurações na parte inferior. Ou clique no botão Edit (Editar) na visualização Campos analisados ([como abrir campos analisados](#ViewAnalyzed)).  
      
    ![Botão Editar no painel Campos analisados.](/tableau/current/pt-br/public/desktop/pt-br/Img/explaindata_editfields.png)
3. Na caixa de diálogo Configurações de Explique os dados, clique na guia Campos.
4. Clique em uma seta suspensa ao lado do nome de um campo, selecione Automático ou Nunca incluir e clique em OK.  
      
    Observe que os campos devem ter menos de 500 valores exclusivos para serem incluídos na análise.  
      
    ![Janela de configurações do Explique os dados com uma medida selecionada e o menu suspenso expandido para revelar opções de inclusão ou exclusão do campo.](/tableau/current/pt-br/public/desktop/pt-br/Img/explaindata_excludefield.png)

## Campos excluídos por padrão

<table class="table--stripes" style="width: 100%; margin-left: 0; margin-right: auto;"><colgroup><col style="width: 45%;"><col style="width: 55%;"></colgroup><thead><tr><th>Campos excluídos por padrão</th><th>Razões para exclusão</th></tr></thead><tbody><tr><td><p>Todas as medidas não visualizadas quando existem mais de 1.000 medidas na fonte de dados.</p><p>Todas as dimensões não visualizadas quando existem mais de 1.000 dimensões na fonte de dados.</p></td><td><p>O cálculo de explicações para mais de 1.000 medidas ou dimensões não visualizadas pode levar mais tempo para ser realizado, às vezes vários minutos. Por padrão, estes campos são excluídos da análise inicial, mas você pode optar por incluí-los para uma análise posterior.</p><p>Nesta situação, você pode ver um alerta perguntando se deseja que o Explique os dados considere mais campos. Clique no link do alerta para obter mais informações. Clique em <span class="uicontrol">Explicar tudo</span> para executar uma análise que inclua mais campos.</p></td></tr><tr><td>Campos que usam geometria, latitude ou longitude</td><td>A geometria, latitude ou longitude em si não pode ser explicações. É altamente provável que quando a latitude ou a longitude for chamada como uma explicação, isso seja resultante de uma correlação falsa, e não uma possível explicação.</td></tr><tr><td>Dimensões com alta cardinalidade (dimensões com &gt; 500 membros)</td><td><p>As dimensões de cardinalidade levam mais tempo para serem calculadas. Dimensões com mais de 500 valores únicos não serão consideradas para análise.</p></td></tr><tr><td>Grupos, compartimentos ou conjuntos</td><td>Sem suporte no momento.</td></tr><tr><td>Cálculos de tabela</td><td>Os cálculos de tabela não podem ser analisados quando os cálculos da tabela estão em um nível de detalhe diferente da exibição.</td></tr><tr><td>Medidas não visualizadas que não podem ser calculadas como média</td><td>As medidas não visualizadas que não podem ser calculadas como média incluem aquelas que são campos calculados em que a expressão de cálculo inclui agregações (exibição como campos AGG(), quando adicionados à planilha).</td></tr><tr><td>Medidas discretas e dimensões contínuas</td><td>Sem suporte no momento.</td></tr><tr><td>Campos ocultos</td><td>Não disponível.</td></tr><tr><td>Campos calculados com erros</td><td>Não há valores presentes para analisar.</td></tr></tbody></table>