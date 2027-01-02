---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 08860cdb9df20f3c7990a5590219bac2a20a9aa5fb39216ec2770b96364f677e
title: Exemplo - Explore a expectativa de vida das mulheres com as funções de modelagem preditiva
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/predictions_example.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/predictions_example.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9fa61257a82bec29ea6a8003340393319f60b7f9205b20a9dfbbadc85b4bec1c
description: "example: explore female life expectancy with MODEL_PERCENTILE and MODEL_QUANTILE."
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Exemplo - Explore a expectativa de vida das mulheres com as funções de modelagem preditiva

Este exemplo usa a fonte de dados salva Indicadores Mundiais, que acompanha o Tableau. Usaremos as [funções de modelagem preditiva](https://help.tableau.com/current/pro/desktop/pt-br/predictions_overview.htm) MODEL\_QUANTILE e MODEL\_PERCENTILE para explorar as relações entre despesas com saúde per capita, expectativa de vida das mulheres e taxa de natalidade.

Vamos começar com uma visualização que compara as despesas com saúde de cada país com a expectativa de vida das mulheres. Para acessar e acompanhar as exibições e os painéis pré-criados ou para exibir a solução, baixe a seguinte pasta de trabalho do Tableau Public: [Modelo preditivo da expectativa de vida das mulheres](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/PredictiveModelingofFemaleLifeExpectancy/PercentileStarter).

![gráfico de dispersão da expectativa de vida feminina](/tableau/current/pt-br/public/desktop/pt-br/Img/life-expect1.png)

## Uso de MODEL\_PERCENTILE

Primeiro vamos avaliar a expectativa de vida e as despesas com saúde para todas as marcas visíveis. Isso permitirá que o Tableau crie um modelo a partir dessas marcas e retorne o percentil para cada uma dentro do modelo.

### Etapa 1: criar o cálculo de previsão

Se você também tiver o Tableau Server ou Tableau Cloud e quiser fazer a criação na Web, em vez de fazê-la no Tableau Desktop, publique a pasta de trabalho no servidor do Tableau, clique em Pastas de trabalho, selecione a pasta de trabalho, em seguida, clique em Ações e escolha Editar pasta de trabalho.

Após abrir a pasta de trabalho, você verá que ela tem várias planilhas. Você usará essas planilhas para criar as exibições.

1. Na pasta de trabalho do iniciador, clique na planilha **Percentil do iniciador**.
2. Abra o menu Análise na parte superior e selecione Criar campo calculado.
3. No Editor de cálculo, faça o seguinte:

- Nomeie o cálculo: **Percentil de expectativa versus despesas**

**Observação:** se você estiver acompanhando a pasta de trabalho do iniciador, verá nomes diferentes para os cálculos usados ao longo deste exemplo. Isso é para que você possa nomear os campos como descrito aqui, sem criar duplicatas. A solução pode ter nomes diferentes, mas as visualizações devem ser iguais.

- Insira a fórmula a seguir:
    
    `MODEL_PERCENTILE(AVG([Life Expectancy Female]), LOG(MEDIAN([Health Exp/Capita])))`

Este cálculo utiliza a expectativa de vida média como expressão de destino e as despesas com saúde medianas como preditor. Nesse caso, utilizamos uma transformação logarítmica no eixo de despesas com saúde, bem como no preditor.

**Observação:** como esse conjunto de dados se inclina para valores muito grandes, transformamos nossos dados usando uma [escala logarítmica](https://www.dataclaritycorp.com/the-power-of-logarithmic-scale/), que é útil ao analisar dados com alguns valores muito maiores que o restante e facilita a identificação de tendências e relações em nosso conjunto de dados.

5. Clique em OK.
    
    Agora o cálculo da previsão é adicionado como campo calculado no painel Dados.

### Etapa 2: adicionar o cálculo de previsão à exibição

Na visualização acima, você pode ver as despesas com saúde de cada país em relação à expectativa de vida das mulheres, filtradas para 2012.

Agora, vamos adicionar o cálculo MODEL\_PERCENTILE à exibição e ver quais informações podemos obter.

1. Arraste **Percentil de expectativa versus despesas** até Cor no cartão Marcas.
2. Clique na seta suspensa da pílula e selecione Uso de computação > País/região.
3. Clique em Cor no cartão Marcas e, em seguida, clique em Editar cores.

- Em Paleta, selecione Laranja-azul divergente.
- Marque a caixa de seleção Cor gradativa.
- Marque a caixa de seleção Invertido.

5. Clique em OK.

![enredo mostrando a expectativa de vida feminina em relação aos gastos](/tableau/current/pt-br/public/desktop/pt-br/Img/life-expect2.png)

Você pode ver a distribuição de países onde a expectativa de saúde é maior e menor do que o esperado, com base no nível de despesas. Observe que, geralmente, as marcas vermelhas escuras indicam que a expectativa de vida é alta em relação às despesas com saúde, o azul escuro significa que a expectativa de vida é baixa em relação às despesas com saúde e cinza significa que a expectativa de vida está próxima do que o modelo espera, com base no nível de despesas com saúde.

### Etapa 3: agrupar os resultados por cor

Para simplificar a análise, vamos usar o cálculo de previsão em um novo cálculo para agrupar os resultados. Criaremos grupos para que as marcas acima de 90% e abaixo de 10% sejam agrupadas. As marcas no intervalo de 80% a 90% e no intervalo de 10% a 20% estão agrupadas, e assim por diante. Também destacaremos as marcas com um valor nulo e as analisaremos posteriormente usando a outra função de modelagem preditiva, MODEL\_QUANTILE.

1. No Editor de cálculo, faça o seguinte:

- Nomeie o cálculo: **Percentil por cor.**
- Insira a fórmula a seguir:
    
    `IF   ISNULL([Percentile Expectancy vs Spending])   THEN "Null"   ELSEIF [Percentile Expectancy vs Spending] >=0.9 OR   [Percentile Expectancy vs Spending] <=0.1   THEN "<10th & >90th percentile"   ELSEIF [Percentile Expectancy vs Spending] >=0.8 OR   [Percentile Expectancy vs Spending] <=0.2   THEN "<20th & >80th percentile"   ELSEIF [Percentile Expectancy vs Spending] >=0.7 OR   [Percentile Expectancy vs Spending] <=0.3   THEN "<30th & >70th percentile"   ELSEIF [Percentile Expectancy vs Spending] >=0.6 OR   [Percentile Expectancy vs Spending] <=0.4   THEN "<40th & >60th percentile"   ELSE "50th percentile +-10"   END`

3. Adicione o novo cálculo à Cor no cartão Marcas.
4. Clique na seta suspensa da pílula e selecione Uso de computação > País/região.
5. Clique em Cor no cartão Marcas e, em seguida, clique em Editar cores.

- Ajuste as cores para ver melhor a tendência. Nesse caso, vamos usar a paleta de cores Semáforo e usaremos cinza para Nulos.

7. Clique em OK.
    
    ![gráfico mostrando resultados agrupados por cor](/tableau/current/pt-br/public/desktop/pt-br/Img/life-expect-fix1.png)
    
    Olhando para a marca laranja no canto, observe que os EUA gastam US$ 8.895,00 por mulher para uma expectativa de vida de 81 anos. Percorrendo o eixo X para a esquerda, você pode ver que outros países gastam menos e têm a mesma expectativa de vida.
    
    O modelo avalia a força da relação em cada ponto, onde os EUA estão próximos da extremidade superior do intervalo esperado do modelo.

### Etapa 4: comparar a expectativa de vida com a taxa de natalidade

Em seguida, vamos olhar uma visualização que compara a expectativa de vida das mulheres com a taxa de natalidade. Observe que há uma correlação negativa entre as taxas de natalidade e a expectativa de vida das mulheres. No entanto, isso não significa que taxas de natalidade mais altas causem menor expectativa de vida das mulheres. Provavelmente, há fatores adicionais que afetam tanto as taxas de natalidade quanto a expectativa de vida das mulheres e que não são visíveis nessa exibição dos dados. Mas vamos adicionar o modelo e ver onde o modelo espera que a expectativa de vida das mulheres seja maior ou menor, considerando as despesas com saúde.

![expectativa de vida por taxa de natalidade](/tableau/current/pt-br/public/desktop/pt-br/Img/birth-rate1.png)

1. Na planilha **Taxa de natalidade**, adicione o cálculo de previsão **Percentil por cor** à Cor no cartão Marcas para trazê-lo para a exibição.
2. Clique na seta suspensa da pílula e selecione Uso de computação > País/região.
3. Clique em Cor no cartão Marcas e selecione Editar cores. Edite as cores como anteriormente, usando a paleta Semáforo e cinza para Nulo.
4. Clique em OK.
    
    ![gráfico com foco nos resultados na Albânia e na Armênia](/tableau/current/pt-br/public/desktop/pt-br/Img/birth-rate2.png)
    
    Agora os dados estão muito mais distribuídos. A faixa vermelha no canto inferior direito é onde a expectativa de vida é mais baixa, mas a taxa de natalidade é mais alta e as despesas com saúde em relação à expectativa de vida são baixas. Destacando as duas marcas vermelhas no quadrante superior esquerdo, que pertencem à Albânia e à Armênia, você notará que ambos os países têm uma alta expectativa de vida das mulheres, taxas de natalidade menores e baixas despesas com saúde.
    
    Como você pode ver, pudemos usar MODEL\_PERCENTILE para identificar que esses dois países são exceções: embora ambos tenham despesas com saúde relativamente baixas, ainda têm expectativas de vida relativamente altas, colocadas no contexto da taxa de natalidade.
    
    ![dica mostrando que a Albânia tem alta expectativa de vida, mesmo com baixos gastos com saúde](/tableau/current/pt-br/public/desktop/pt-br/Img/birth-rate3.png)

Agora, vamos ver como você pode usar a outra função de modelagem preditiva, MODEL\_QUANTILE, para continuar a análise.

## Uso de MODEL\_QUANTILE

A função MODEL\_QUANTILE é usada para gerar previsões numéricas, considerando um percentil de destino, a expressão de destino e os preditores. É o inverso de MODEL\_PERCENTILE.

Lembre-se que temos vários valores nulos em nossos resultados, o que significa que alguns países não têm dados de despesas com saúde. Usaremos MODEL\_QUANTILE para estimar os valores ausentes.

### Etapa 1: criar os cálculo de previsão

Estamos trabalhando com este cálculo:

`MODEL_PERCENTILE(AVG([Life Expectancy Female]), LOG(MEDIAN([Health Exp/Capita])))`

Em primeiro lugar, queremos inverter essa função para obter uma previsão para as despesas com saúde, com base na expectativa de vida das mulheres.

1. Na pasta de trabalho do iniciador, clique na planilha **Quantil do iniciador**.
2. Abra o menu Análise na parte superior e selecione Criar campo calculado.
3. No Editor de cálculo, faça o seguinte:
    
    - Nomeie o cálculo: **Quantil de expectativa de vida versus despesas**
    - Insira a fórmula a seguir:
        
        `POWER(10, MODEL_QUANTILE(0.5, LOG(MEDIAN([Health Exp/Capita])), AVG([Life Expectancy Female])))`
        
        Vamos dividir esse cálculo para melhor entendê-lo:
        
        - Começamos com MODEL\_QUANTILE, onde o primeiro argumento é 0,5, especificando qual percentil deve ser previsto.
        - A expressão de destino corresponde às despesas com saúde per capita medianas.
        - O preditor é a expectativa de vida das mulheres média.
        - Além disso, envolvemos a função dentro de uma função POWER para converter a expressão de destino transformada em log novamente para dólares.
4. Clique em OK.
    
    Agora o cálculo da previsão é adicionado como campo calculado no painel Dados.

### Etapa 2: adicionar o cálculo de previsão à exibição

1. Arraste Quantil de expectativa versus despesas até Dica de ferramenta no cartão Marcas.
2. Clique na seta suspensa da pílula e selecione Uso de computação > País/região.
3. Clique em Dica de ferramenta no cartão Marcas e adicione uma linha para a previsão de MODEL\_QUANTILE:
    
    - Nomeie a linha de dica de ferramentas: **Despesas com saúde previstas a partir da expectativa de vida das mulheres:**
    
    - Clique em Inserir e selecione o cálculo para garantir que a dica da ferramenta mostre dinamicamente a previsão única da marca, à medida que você interage com a visualização.
4. Clique em OK.
    
    ![dica para a Indonésia](/tableau/current/pt-br/public/desktop/pt-br/Img/quantile1.png)

Neste momento, nosso cálculo MODEL\_QUANTILE só tem um preditor: expectativa de vida das mulheres. À medida que você se move da esquerda para a direita, exibindo a dica de ferramenta para as marcas com a mesma expectativa de vida, observe que cada uma tem as mesmas despesas com saúde previstas. As despesas com saúde previstas a partir da expectativa de vida da Indonésia são US$ 336,00, mas também são as de Fiji, do Egito e de outros países que têm a mesma expectativa de vida das mulheres.

Isso porque o modelo fornece as mesmas despesas estimadas para cada marca. Como estamos usando apenas um preditor (expectativa de vida das mulheres), o modelo retorna os mesmos resultados para todas as marcas em que o preditor tem o mesmo valor. Você pode adicionar mais nuances ao modelo, adicionando preditores.

### Etapa 3: adicionar uma previsão com um segundo preditor

À medida que você cria as previsões, deve considerar quais campos serão bons preditores para os valores de destino e incluí-los nos cálculos. Você pode combinar qualquer número de dimensões e medidas. Por exemplo, poderíamos adicionar PIB, população e outros campos como preditores para melhorar nossas previsões. Neste caso, vamos adicionar Região.

1. No Editor de cálculo, faça o seguinte:
    
    - Nomeie o cálculo: **Quantil de despesas versus expectativa e região**
    - Digite a seguinte fórmula, que é a mesma do cálculo anterior, mas adiciona Região como preditor:
        
        `POWER(10, MODEL_QUANTILE(0.5, LOG(MEDIAN([Health Exp/Capita])), AVG([Life Expectancy Female]), ATTR([Region])))`
2. Clique em OK.
3. Em seguida, adicione o novo cálculo à dica de ferramenta no cartão Marcas.
4. Clique em Dica de ferramenta e adicione outra linha para descrever a nova previsão, como **Despesas com saúde previstas a partir da Expectativa de vida das mulheres e Região**.
    
    ![dica para a Indonésia](/tableau/current/pt-br/public/desktop/pt-br/Img/quantile2.png)
    
    Agora a dica de ferramenta mostra ambas as previsões.

### Etapa 4: comparar valores reais com valores previstos

Como a etapa final da análise, você também pode criar cálculos de previsão que combinam valores reais e previstos. Em nosso exemplo, vamos mostrar as despesas com saúde reais, quando disponíveis, e as despesas estimadas, quando indisponíveis.

1. No Editor de cálculo, faça o seguinte:
    
    - Nomeie o cálculo: **Despesas com saúde reais versus valor de previsão**
    - Digite a seguinte fórmula, que retornará o valor numérico da previsão:
        
        `ROUND(IFNULL(AVG([Health Exp/Capita]),[Quantile_HE/Cap_LEF,Region]),0)`
2. Clique em OK.
3. Crie outro cálculo da seguinte forma:
    
    - Nomeie o cálculo: **Despesas com saúde reais versus marca de previsão**
    - Digite a seguinte fórmula, que atuará como rótulo para o cálculo acima:
        
        `STR(IF ISNULL(AVG([Health Exp/Capita])) THEN "(Estimate)" ELSE "(Actual)" END)`
4. Clique em OK.
5. Em seguida, adicione os dois cálculo à Dica de ferramenta no cartão Marcas.
6. Clique em Dica de ferramenta e adicione outra linha para descrever os novos cálculos:
    
    - **Despesas com saúde per capita (reais ou estimadas):**
    
    - Insira os novos cálculos, um após o outro.
7. Clique em OK.
    
    ![dica para as Bermudas](/tableau/current/pt-br/public/desktop/pt-br/Img/quantile-estimated.png)
    
    Agora, à medida que você interage com a visualização, pode ver as despesas com saúde per capita de cada país ou exibir uma estimativa, caso o valor real esteja ausente (nulo) nos dados.
    
    Simples assim, você pode usar as funções de modelagem preditiva no Tableau para obter informações sobre os dados.