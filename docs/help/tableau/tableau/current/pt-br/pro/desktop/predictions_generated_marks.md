---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 777e9db022006e10d884d0544d94cddaab08e16d8426dc2a78e8a14ecc51a62a
title: Modelagem preditiva com marcas geradas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/predictions_generated_marks.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/predictions_generated_marks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c90ff1a3ce7ce925ba2f98c3b362a10bedd31762bc2040c72285af835be12298
description: Use predictive modeling with generated marks to predict missing values.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Modelagem preditiva com marcas geradas

Se você já usa o Tableau há algum tempo, talvez já tenha ouvido a frase “densificação de dados”. Isso se refere a um processo em que marcas são geradas pelo Tableau e adicionadas à exibição, embora essas marcas não sejam aceitas pelos registros na fonte de dados subjacente. Pode ser feito para estender um eixo de data ou, se você estiver trabalhando com [funções de modelagem preditiva](https://help.tableau.com/current/pro/desktop/pt-br/predictions_overview.htm), para mostrar previsões.

**Assista a um vídeo**: para uma discussão detalhada sobre a densificação de dados, confira esta apresentação do TC19: [O que você fez com seus dados? Uma análise detalhada sobre imputação e densificação de dados](https://tc19.tableau.com/learn/sessions/zen-master-you-did-what-your-data-deep-dive-imputing-and-densifying-data).

Saiba mais: veja esta publicação no blog sobre [densificação de dados](https://www.dataplusscience.com/DataDensification.html) da [Data Plus Science](https://www.dataplusscience.com/).

## Cálculo de previsões sobre valores ausentes

Por exemplo, você pode querer adicionar previsões para datas futuras. Por padrão, os [valores ausentes](https://help.tableau.com/current/pro/desktop/pt-br/missing_values.htm) no Tableau não são mostrados, mas você pode gerar essas marcas da seguinte forma:

1. Clique com o botão direito do mouse (clique pressionando a tecla Control, no Mac) na data ou no cabeçalho do compartimento.
2. Selecione Mostrar valores ausentes.
    
    ![menu de contexto da pílula com Mostrar valores ausentes selecionado](/tableau/current/pt-br/pro/desktop/pt-br/Img/predict_densify1.png)

Mas isso não é suficiente para permitir que você faça previsões sobre essas marcas geradas. Se você tentasse realizar um cálculo sobre elas (seja um cálculo de previsão ou não), o Tableau devolveria [valores nulos](https://help.tableau.com/current/pro/desktop/pt-br/datafields_specialvalues.htm#null-numbers-and-dates-and-negative-values-on-log-axes). Isso é esperado, uma vez que essas marcas são baseadas em valores ausentes que não existem.

Para fazer previsões sobre esse valores ausentes, abra o menu Análise na parte superior e selecione Inferir propriedades de valores ausentes.

![Menu de análise com Inferir propriedades de valores ausentes selecionados](/tableau/current/pt-br/pro/desktop/pt-br/Img/predict_densify2.png)

**Observação**: por padrão, a configuração Inferir propriedades de valores ausentes fica desativada, mesmo que Mostrar valores ausentes esteja ativada. Qualquer campo ou eixo que possa ser expandido usando Mostrar valores ausentes pode ter essa configuração aplicada.

## Exemplo de previsões sobre marcas geradas

Agora vamos conhecer melhor esse comportamento. Vamos comparar três ilustrações diferentes indicando como as configurações Mostrar valores ausentes e Inferir propriedades de valores ausentes podem afetar a visualização, dependendo se uma ou ambas estão ativadas ou desativadas. Para acompanhar, baixe a seguinte pasta de trabalho no Tableau Public: [Previsões sobre valores ausentes](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/PredictionsonMissingValues/ShowMissingValuesONInferProperitesfromMissingValuesON).

Incluímos previsões usando ATTR(DAY(\[Order Date) como preditor. Esse não é o melhor preditor para os dados (e produz previsões inadequadas), mas para a finalidade deste artigo, é uma boa ilustração de Inferir propriedades de valores ausentes.

Cada visualização inclui as mesmas quatro medidas da divisória Linhas, conforme descrito abaixo:

- Linha 1: `SUM([Profit])`
- Linha 2: `RUNNING_SUM(SUM([Profit]))`
- Linha 3: `ATTR(DAY([Order Date]))`
- Linha 4: `MODEL_QUANTILE(0.5, SUM([Profit]),ATTR(DAY([Order Date])))`

### Ilustração 1

![Ilustração 1](/tableau/current/pt-br/pro/desktop/pt-br/Img/predict-infer1.png)

Na imagem acima, as configurações Mostrar valores ausentes e Inferir propriedades de valores ausentes estão desativadas, o que corresponde ao padrão no Tableau.

Você veria a mesma visualização, se Inferir propriedades de valores ausentes estivesse ativada e Mostrar valores ausentes estivesse desativada. Isso ocorre porque Inferir propriedades de valores ausentes depende da ativação de Mostrar valores ausentes.

### Ilustração 2

![Ilustração 2](/tableau/current/pt-br/pro/desktop/pt-br/Img/predict-infer2.png)

Na imagem acima, Mostrar valores ausentes está ativada e Inferir propriedades de valores ausentes está desativada. Por padrão, a configuração Inferir propriedades de valores ausentes fica desativada, mesmo que Mostrar valores ausentes esteja ativada.

Observe que nessa situação, não calculamos um valor para ATTR no DAY(\[Order Date\]) para os valores ausentes (Linha 3). Geramos uma previsão para as datas densificadas, mas elas são idênticas para todas as datas ausentes, já que não é possível inferir o ATTR(DAY(\[Order Date\]), como mostrado na linha 3. Efetivamente, essas marcas estão sendo contabilizadas como se DAY(\[Order Date\]) fosse nulo.

### Ilustração 3

![Ilustração 3](/tableau/current/pt-br/pro/desktop/pt-br/Img/predict-infer3.png)

Nesta imagem, Mostrar valores ausentes e Inferir propriedades de valores ausentes estão ativadas, ilustrando a configuração Inferir propriedades de valores ausentes em ação.

Como você pode ver, como foi possível inferir o ATTR(DAY(\[Order Date\]) (Linha 3), podemos usá-lo nas previsões da Linha 4, o que retorna uma bela curva suave de previsões.