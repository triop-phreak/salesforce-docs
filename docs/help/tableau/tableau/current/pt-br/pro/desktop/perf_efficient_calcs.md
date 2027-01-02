---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0cbd9cb493761bd5cf98e3bbb5e80dbdf700aff869edccded0ccf52da2f2af01
title: Criar cálculos eficientes
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/perf_efficient_calcs.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/perf_efficient_calcs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6e1b53ca436a7cb47ce2d97e84c1acea36553811be3ff76e8ad59a01c254b306
description: Create efficient calculations to improve workbook performance.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Criar cálculos eficientes

Quando os seus dados não fornecem todas as informações necessárias para responder às suas perguntas, você pode criar campos calculados para ajudar com a análise.

Em um campo calculado, você pode definir uma constante pré-progamada (como uma taxa fiscal), fazer operações matemáticas muito simples, como subtração ou multiplicação (por exemplo, receitas menos custo), usar fórmulas matemáticas mais complexas, realizar testes lógicos (IF/THEN, CASE), fazer conversões de tipo, enviar expressões a serviços externos, como R, e muito mais.

Existem tipos diferentes de cálculos no Tableau:

Cálculos básicos e agregados: esses tipos de cálculos são gerados como parte da consulta à fonte de dados subjacente e são calculados no banco de dados. Em geral, os cálculos básicos e agregados são escalonados de forma eficiente e há muitas técnicas de ajuste de banco de dados que podem melhorar a eficiência deles.

Cálculos de tabela: esses cálculos são calculados pelo Tableau no conjunto de resultados da consulta. Embora isso signifique mais trabalho para o Tableau, os cálculos de tabela geralmente são feitos em um conjunto muito menor de registros que os da fonte de dados original. Se o desempenho do cálculo de tabela for um problema (possivelmente pelo conjunto de resultados retornados ao Tableau ser muito grande) considere transferir alguns aspectos do cálculo para a camada de fonte de dados. Uma maneira de fazer isso é agregar os dados e, em seguida, realizar o cálculo nos dados agregados.

Expressões de nível de detalhe (LOD): As expressões LOD são geradas como parte da consulta à fonte de dados subjacente e são calculadas no banco de dados. Elas são expressas como uma _seleção agrupada_, portanto, dependem do desempenho do banco de dados. Um cálculo ou união de tabela pode ter melhor desempenho que uma expressão LOD ou vice-versa.

Se suspeitar que o desempenho esteja lento devido a uma expressão LOD, você pode tentar substituí-la por um cálculo de tabela ou combinação de dados, para ver se o desempenho melhora. Por exemplo, consulte o Exemplo 2 na [Ordem de operação do Tableau](https://help.tableau.com/current/pro/desktop/pt-br/order_of_operations.htm).

As expressões LOD podem ser afetadas pela separação de união, portanto consulte [Assumir a integridade referencial para uniões de colunas](https://help.tableau.com/current/pro/desktop/pt-br/joins_assume_refinteg.htm) se as suas consultas são executadas lentamente quando você usa as expressões LOD.

Para obter mais informações, consulte o documento do Tableau [Compreensão das expressões de nível de detalhe (LOD)](http://www.tableau.com/pt-br/learn/whitepapers/understanding-lod-expressions).

## Usar parâmetros para cálculos condicionais

Uma técnica comum no Tableau é mostrar um controle de parâmetro, para que os usuários possam selecionar um valor que determine como um cálculo é realizado. Normalmente, para fornecer ao usuário opções de fácil compreensão, faz mais sentido criar o parâmetro como um tipo de cadeia de caracteres. Mas os cálculos numéricos são muito mais rápidos que os cálculos de cadeia de caracteres, portanto utilize o recurso Exibir como dos parâmetros: ou seja, mostre os rótulos da tabela, porém use os valores inteiros subjacentes para a lógica do cálculo. Para obter mais informações, consulte [Criar parâmetros](https://help.tableau.com/current/pro/desktop/pt-br/parameters_create.htm).

## Converter campos de data

Os usuários frequentemente têm dados de data não armazenados nos formatos de data nativos, por exemplo, uma data pode ser uma cadeia de caracteres ou um carimbo de data e hora numérico. Você pode usar a função DATEPARSE se os seus dados forem compatíveis com ela — essa função está disponível para conexões não herdadas do Microsoft Excel e arquivo de texto, MySQL, Oracle, PostgreSQL e fontes de dados de extração de dados do Tableau. Caso contrário, analise o campo em uma cadeia de caracteres de data como “2012-01-01”. As cadeias de caracteres ISO são preferidas porque não são específicas ao local. Em seguida, passe o valor à função DATE. Se os dados de origem forem um campo numérico, convertê-los em uma cadeia de caracteres e, em seguida, em uma data é muito ineficiente. É muito melhor manter os dados como numéricos e usar DATEADD e valores literais de data para fazer o cálculo. Os ganhos no desempenho podem ser significativos com conjuntos de dados maiores. Consulte [Funções de data](https://help.tableau.com/current/pro/desktop/pt-br/functions_functions_date.htm) para obter mais informações sobre essas funções.

## Use as instruções de lógica CASE

Ao trabalhar com instruções lógicas complexas, as instruções CASE podem ser mais rápidas do que as instruções IF ou ELSEIF.

Lembre-se de que ELSEIF é mais rápida que ELSE IF, porque uma IF agrupada calcula uma segunda instrução IF em vez de ser calculada como parte da primeira.

Para obter mais informações, consulte o white paper [Projeção de pastas de trabalho eficientes.](https://www.tableau.com/pt-br/learn/whitepapers/designing-efficient-workbooks).

## Agregar medidas

Se as exibições criadas estiverem lentas, verifique se você está trabalhando com medidas agregadas. Ao desagregar os dados, você pode estar tentando exibir muitas linhas de dados ao mesmo tempo. É possível reduzir o número de linhas agregando os dados. Ao fazer isso, selecione Análise \> Agregar medidas.

## Dicas de cálculo

Há muitas pequenas ações que você pode realizar para melhorar o desempenho do cálculo.

- Os valores de contagem distinta é um dos tipos de agregação mais lentos em quase todas as fontes de dados. Use a agregação COUNTD com moderação.
- Usar os parâmetros com um escopo amplo de impacto (por exemplo, em uma instrução SQL personalizada) pode afetar o desempenho do cache.
- Filtrar cálculos complexos pode fazer com que os índices sejam ignorados nos dados subjacentes.
- Funções de script como RAWSQL e SCRIPT\_\* para integração aos serviços externos podem ser lentas, especialmente, se há muitos valores que precisam ser transferidos para dentro e para fora do servidor DBMS/R.
- Use NOW somente se você precisar do nível de detalhe de carimbo de data e hora. Use TODAY para cálculos de nível de data.
- Lembre-se de que todos os cálculos básicos passam pelos dados subjacentes — mesmo os cálculos literais como cadeias de caracteres de rótulo. Se você criar rótulos (por exemplo, para cabeçalhos de coluna) e os seus dados forem muito grandes, crie uma fonte de dados de texto simples/arquivo do Excel com somente um registro para guardá-los de modo que não sobrecarreguem a fonte de dados grande.