---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a730d6e5be860c691f46c2be67c4a033aee286afb774df8c3e8004cc31dc77bb
title: Converter um campo em um campo de data
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/data_dateparse.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/data_dateparse.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2d3cd1b1a9e131fe5da4bae425c5406de5ad6171e8bbb3b42bbcd4758729fa9d
description: Convert a text or numeric field to a date using data type changes and the DATEPARSE function.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Converter um campo em um campo de data

Cada banco de dados armazena campos de dados de formas um pouco diferentes. O Tableau faz o melhor para interpretar os campos de dados, mas certas vezes um campo pode ser importado para o Tableau como uma cadeia de caracteres de texto ou um campo numérico. Se isso acontecer, há algumas etapas para solucionar o problema.

> [!TIP]
> 
> **Dica**: as informações a seguir tratam da alteração do tipo de dados de um campo para data. Para formatar um campo de data existente e controlar como ele aparece em uma visualização, consulte [Personalizar formatos de data](https://help.tableau.com/current/pro/desktop/pt-br/dates_custom_date_formats.htm).

## Verificar campos de data

Um campo de data pode aparecer como uma cadeia de caracteres, com um ícone de tipo de dados Abc ![Valores de texto ou cadeia de caracteres.](/tableau/current/pt-br/public/desktop/pt-br/Img/symbol_text_row.png).

Quando as datas forem interpretadas como cadeias de caracteres, você perderá todos os recursos e conveniências de trabalhar com campos de dados, como detalhamento, usar cálculos de data e alternar entre medidas Contínua e Discreta.

Se suas datas não forem interpretadas corretamente, siga as etapas a seguir na ordem:

1. [Alterar o tipo de dados do campo](#type)
2. [Criar um cálculo usando a função DATEPARSE](#dateparse)
3. [Criar um cálculo com a função DATE](#date)

## Alterar o tipo de dados do campo

A primeira etapa para solucionar um problema de interpretação do campo de data é certificar-se de que o tipo de dados esteja definido como Data ou Data e hora.

1. No painel Fonte de dados ou Dados, clique no ícone de tipo de dados para o campo de data e altere o tipo para Data ou Data e hora
    
    ![Um menu suspenso exibe os tipos de dados para um campo, com a opção de data e hora destacada.](/tableau/current/pt-br/public/desktop/pt-br/Img/dateparse_type.png)
2. Analise os dados na exibição ou no painel Fonte de dados. Caso veja muitos valores Nulos, retorne o tipo de dados para Cadeia de caracteres e prossiga para [Criar um cálculo usando a função DATEPARSE](#dateparse) para corrigir o problema.
    
    ![Valores nulos exibidos na tela Fonte de dados.](/tableau/current/pt-br/public/desktop/pt-br/Img/dateparse_example_3.png "Os valores nulos são presentes.")

## Criar um cálculo usando a função DATEPARSE

As datas são armazenadas em uma matriz quase infinita de formatos. Alguns campos de data têm anos antes de meses, outros separam as partes da data com períodos e outros usam uma combinação de formatos. Quando o Tableau não consegue interpretar um campo de data, pode ser devido ao fato de que determinado formato não pode ser traduzido.

A função DATEPARSE permite definir que partes do campo são as partes de uma data. Em suma, você está criando um mapa que o Tableau pode usar para traduzir a cadeia de caracteres para um campo de data. Este mapa é chamado de formato.

**Observação:** essa função está disponível para os seguintes conectores: conexões não herdadas de arquivos de texto e do Excel, Amazon EMR, Hadoop Hive, Cloudera Hadoop, Planilhas Google, Hortonworks Hadoop Hive, MapR Hadoop Hive, MySQL, Oracle, PostgreSQL e extrações do Tableau. Alguns formatos talvez não estejam disponíveis para todas as conexões.  
  
DATEPARSE não é compatível nas variantes de Hive. Apenas Denodo, Drill e Snowflake são aceitos.

### Criar um cálculo DATEPARSE

1. Analise o formato atual do seu campo de data. Observe onde meses, anos, horas e dias estão exibidos no campo. Essa informação será necessária para a função DATEPARSE.
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/dateparse_example4.png" alt="Fórmula de análise de data com partes da fórmula rotuladas como A, B, C e D."></td><td><p><span class="uicontrol">A</span>. Dia do mês</p><p><span class="uicontrol">B</span>. Mês</p><p><span class="uicontrol">C</span>. Ano</p><p><span class="uicontrol">D</span>. Hora, minuto, segundo, milissegundo, período</p></td></tr></tbody></table>
2. Clique com o botão direito do mouse no painel Dimensões e selecione Criar \> Campo calculado.
3. Na caixa de diálogo, escreva a função DATEPARSE. A função DATEPARSE tem duas partes: o formato e a cadeia de caracteres. A cadeia de caracteres é o campo que você deseja converter e deve ser um tipo de dado de cadeia de caracteres ![Valores de texto ou cadeia de caracteres.](/tableau/current/pt-br/public/desktop/pt-br/Img/symbol_text_row.png).
    
    <table class="table--plain" style="width: 100%;"><colgroup><col style="width: 569px;"><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/dateparse_example_5.png" alt="Fórmula de análise de dados com partes da fórmula rotuladas como A e B."></td><td><p><span class="uicontrol">A</span>. Formato</p><p><span class="uicontrol">B</span>. Cadeia de caracteres</p></td></tr></tbody></table>
    
    O formato é o guia que o Tableau usará para interpretar a cadeia de caracteres como uma data. Cada parte de uma cadeia de caracteres de data ou hora possui um símbolo correspondente, como mostrado na tabela abaixo. O formato deve duplicar exatamente a forma que a data é exibida. Por exemplo, se um código de ano único ("Y") for usado quando a cadeia de caracteres tiver um código de ano de dois dígitos ("26"), o cálculo pode retornar valores nulos.
    
    Observação: a exceção ao formato duplicar exatamente a cadeia de caracteres exibida é que as partes de forma longa ("Setembro") podem ser formatadas com quatro símbolos ("Setembro" = "MMMM").
    
    O formato deve incluir todos os espaços, hifens e outros símbolos não alfanuméricos para interpretar a cadeia de caracteres corretamente.
    
    ### Símbolos do campo de data
    
    <table class="table-plain"><colgroup><col class="Column-Column1"><col class="Column-Column1"><col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><th class="BodyE-Column1-Body1" style="font-weight: bold;">Parte da data</th><th class="BodyE-Column1-Body1" style="font-weight: bold;">Símbolo</th><th class="BodyE-Column1-Body1" style="font-weight: bold;">Saída de exemplo</th></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Ano</td><td class="BodyE-Column1-Body2"><p>yy</p><p>y, yyyy</p><p>Y</p></td><td class="BodyE-Column1-Body2"><p>26</p><p>2026</p><p>2026 (usado para calendários baseados na Semana do ano)</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Trimestre do ano</td><td class="BodyE-Column1-Body1"><p>Q</p><p>QQ</p><p>QQQ</p><p>QQQQ</p></td><td class="BodyE-Column1-Body1"><p>2</p><p>02</p><p>Q2</p><p>Segundo trimestre</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Mês</td><td class="BodyE-Column1-Body1"><p>M</p><p>MM</p><p>MMM</p><p>MMMM</p></td><td class="BodyE-Column1-Body1"><p>9</p><p>09</p><p>Set</p><p>Setembro</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Semana do ano</td><td class="BodyE-Column1-Body2">w, ww</td><td class="BodyE-Column1-Body2">47</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Dia da semana</td><td class="BodyE-Column1-Body2"><p>E, EE, EEE</p><p>EEEE</p><p>EEEEE</p></td><td class="BodyE-Column1-Body2"><p>Seg</p><p>Segunda-feira</p><p>M</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Dia do mês</td><td class="BodyE-Column1-Body1"><p>d</p><p>dd</p></td><td class="BodyE-Column1-Body1"><p>1, 15</p><p>01, 15</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Dia do ano (1-365)</td><td class="BodyE-Column1-Body2">D</td><td class="BodyE-Column1-Body2">23, 143</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2"><p>Hora (1-12)</p></td><td class="BodyE-Column1-Body2"><p>h</p><p>hh</p></td><td class="BodyE-Column1-Body2"><p>8</p><p>08</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Hora (0-23)</td><td class="BodyE-Column1-Body2"><p>H</p><p>HH</p></td><td class="BodyE-Column1-Body2"><p>8</p><p>08</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Minuto</td><td class="BodyE-Column1-Body1"><p>m</p><p>mm</p></td><td class="BodyE-Column1-Body1"><p>8</p><p>08</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Segundo em um minuto</td><td class="BodyE-Column1-Body2"><p>s</p><p>ss</p></td><td class="BodyE-Column1-Body2"><p>5</p><p>05</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Segundo fracionado</td><td class="BodyE-Column1-Body1"><p>S</p><p>SS</p><p>SSS</p><p>SSSS</p></td><td class="BodyE-Column1-Body1"><p>2</p><p>23</p><p>235</p><p>2350</p></td></tr><tr class="Body-Body2"><td class="BodyB-Column1-Body2">Milissegundos durante o dia</td><td class="BodyB-Column1-Body2">A</td><td class="BodyB-Column1-Body2">34532</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Período (marcador am/pm)</td><td class="BodyE-Column1-Body1">a, aa, aaa</td><td class="BodyE-Column1-Body1">AM, am, PM</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Fuso horário</td><td class="BodyE-Column1-Body2"><p>z, zz, zzz</p><p>zzzz</p><p>Z, ZZ, ZZZ</p><p>ZZZZ</p></td><td class="BodyE-Column1-Body2"><p>PDT</p><p>Horário de Verão do Pacífico</p><p>-0800</p><p>PST-08:00</p></td></tr></tbody></table>
    
    Para obter uma lista completa de símbolos de data, consulte [Visão geral da formatação de data e nos Componentes internacionais](https://unicode-org.github.io/icu/userguide/format_parse/datetime/) de uma página Unicode.
    
    **Observação:** Alguns formatos de data não são compatíveis com todos os tipos de bancos de dados e arquivos.
4. Verifique seu formato em comparação com a cadeia de caracteres exibida no Tableau. Se os símbolos e a formatação estiverem corretos, selecione OK para criar um novo campo calculado. O campo calculado agirá como um campo de data em sua exibição.
    
    ![Um diagrama da função DATEPARSE.](/tableau/current/pt-br/public/desktop/pt-br/Img/dateparse_example_6.png "Compare o formato com a cadeia de caracteres.")

### Extrações hyper

Para fontes de dados de extração .hyper, os símbolos são definidos pelo Consórcio Unicode. Para obter mais informações, acesse [Sintaxe de formato na função DATEPARSE para fontes de dados de extração](https://help.tableau.com/current/public/desktop/pt-br/dates_custom_date_formats.htm#dateparse) para ver um subconjunto de tipos de campo e de símbolos que podem ser usados com a função DATEPARSE em extrações .hyper.

### Considerações locais

A função DATEPARSE depende do idioma especificado pelas configurações do computador para interpretar e exibir as cadeias de caracteres que você deseja converter. Mais especificamente, o arquivo de registro será afetado se um determinado formato puder ser reconhecido. Isto significa que, se um formato não é suportado pelo idioma, você poderá ver um valor nulo ou nenhum valor retornado. Por exemplo, suponha que você tenha a seguinte cadeia de caracteres em seus dados:

`12Sep2026:9:8:8.6546`

Os valores retornados da função DATEPARSE para essa cadeia de caracteres são diferentes de acordo com o arquivo de registro. No arquivo de registro em inglês você terá um certo valor, mas para o arquivo de registro em japonês não terá nenhum valor. Neste caso, nenhum valor é retornado porque a localidade japonesa não reconhece o mês “Set”.

**Valor de data/hora**

| Em inglês | Em japonês |
| --- | --- |
| #9/12/2026 9:08:09 AM# | \- |

Como acontece com todas as datas, após ter usado a função DATEPARSE para converter uma cadeia de caracteres para um tipo de data e hora, por padrão o Tableau exibirá o valor de data e hora no formato padrão do seu arquivo de registro. Se o idioma for alterado, o resultado da função DATEPARSE poderá exibir o novo valor de data/hora em um formato diferente.

## Criar um cálculo com a função DATE

Se a função DATEPARSE não estiver disponível para os dados com os quais você está trabalhando ou o campo que está tentando converter for um tipo de dados de número, você poderá usar a função DATE.

A função DATE converte um número, uma cadeia de caracteres ou uma expressão de data em um tipo de data. Quando você cria um cálculo que usa a função DATE, o Tableau cria um novo campo na sua fonte de dados do Tableau que permite interagir com os dados de data como uma data. Para produzir com êxito os valores de data de um número, uma cadeia de caracteres ou uma expressão de data usando a função DATE, o Tableau precisa interpretar os componentes da cadeia de caracteres em partes de data. Depois que os componentes da data são identificados, o Tableau usa o idioma do computador para determinar o formato padrão da data.

Por exemplo, suponha que a tabela com a qual está trabalhando contenha uma coluna de dados de data chamada "Data original". A coluna "Data original" é um tipo de cadeia de caracteres.

- **Data original**: 03Jan2026, 05Jan2026, 07Mar2026, 19Mar2026, 30Apr2026

Nesse caso, você pode criar um campo calculad chamado "Nova data" que usa uma expressão em uma função DATE para converter os valores da cadeia de caracteres no "Data original" em valores de data.

`DATE (LEFT([Original Date], 2) + "/" + MID([Original Date],3,3) + "/" + RIGHT([Original Date],4))`

Para este exemplo, a expressão de data consiste na função LEFT para isolar o componente de dia, na função MID para isolar o componente de mês e na função RIGHT para isolar o componente de ano.

O usuário "Nova data" gera a seguinte coluna:

- **Nova data**: 1/3/2026, 1/5/2026, 3/7/2026, 3/19/2026, 4/30/2026

Nesse exemplo, os valores da nova data estão baseados em uma localidade de domínio do inglês e formatação padrão.

## Consulte também

[Formatos de data personalizados](https://help.tableau.com/current/public/desktop/pt-br/dates_custom_date_formats.htm)

[Formatos de data com semanas e anos ISO-8601](https://help.tableau.com/current/public/desktop/pt-br/dates_custom_date_formats_week.htm)

[Funções de data](https://help.tableau.com/current/public/desktop/pt-br/functions_functions_date.htm)

[Todas as funções (por Categoria): data](https://help.tableau.com/current/public/desktop/pt-br/functions_all_categories.htm#Date)

[A função STR() ignora a data padrão e o formato de número](http://kb.tableau.com/articles/Issue/str-function-ignores-date-and-number-formatting?lang=pt-br) (base de dados de conhecimento do Tableau)