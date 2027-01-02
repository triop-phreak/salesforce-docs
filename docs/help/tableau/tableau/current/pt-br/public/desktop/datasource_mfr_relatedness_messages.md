---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2bfe977b2f61339e887ecda09fb693029ae68292265f55dad286000eb6e79bae
title: Entenda as dicas de ferramentas para modelos de dados de relação de vários fatos
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/datasource_mfr_relatedness_messages.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/datasource_mfr_relatedness_messages.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d6709fbabd8cb26ecd901c2cc9143c0b58ca9c4d254e5332e14eb46af3c8f7b8
description: Interpret field relatedness tooltips in multi-fact relationship data models.
products:
  - Tableau Desktop
  - Tableau Public
---
[Pular para o conteúdo principal](#main-content)

# Entenda as dicas de ferramentas para modelos de dados de relação de vários fatos

**Observação**: para fontes de dados de tabela única ou fontes de dados de tabela de base única, todas as tabelas estão relacionadas. Tudo nesta página se refere a diversas fontes de dados da tabela base.

## Relação em nível de campo

Os modelos de dados com múltiplas tabelas base têm muita flexibilidade na forma como as tabelas podem se relacionar — ou não — entre si. A relação entre _tabelas_ é uma constante baseada no modelo de dados. No entanto, a relação entre _Campos_ em uma visualização depende de quais campos estão ativos (ou seja, quais campos estão em uso nas divisórias da planilha como pílulas). No nível de uma única visualização, o Tableau avalia os campos ativos em pares para determinar [como eles se relacionam](https://help.tableau.com/current/pro/desktop/pt-br/datasource_mfr_multiple_base_tables.htm#fieldlevel).

Um ícone não relacionado ![ícone não relacionado](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_icon_unrelated.png) em um campo significa que ele não está relacionado a pelo menos outro campo na visualização. Este ícone pode aparecer em um comprimido em uma divisória ou no painel Dados. (Em alguns casos, pode haver um ícone relacionado ![](/tableau/current/pt-br/public/desktop/pt-br/Img/MFR_icon_related.png "ícone de relacionamento").) Passar o mouse sobre o ícone abre uma dica com mais informações. Existem mensagens diferentes para diferentes tipos de relacionamento de campo, incluindo:

- Pares dimensão-dimensão não relacionados
- Pares de dimensão-medida não relacionados
- Dimensões de junção
- Pares de filtros não relacionados

> [!TIP]
> 
> **Dica**: no Tableau, as dimensões agregadas, como ATTR(dimensão) ou MIN(dimensão), agem como medidas.

As mensagens também variam um pouco dependendo se o campo está em uso em uma divisória ou no painel Dados.

- **Em uma divisória**: a dica de ferramenta para pílulas nas divisórias fornece informações sobre como os campos na visualização estão relacionados entre si e qual o impacto disso na forma como o Tableau calculou os resultados.
- **No painel Dados**: a dica de ferramenta para campos no painel de dados fornece informações sobre o que _aconteceria_ se esse campo fosse adicionado à visualização. Os campos no painel Dados também podem ser destacados com texto cinza claro se não estiverem relacionados a nenhum campo na visualização.

Existem vários recursos que podem ser adicionados ao comentário do campo, como cálculos de tabela e comentários fornecidos pelo usuário. Todas essas informações são exibidas em uma dica de ferramenta unificada.

![](/tableau/current/pt-br/public/desktop/pt-br/Img/unified_tooltip.png "Dica de ferramenta para um campo com informações sobre relacionamento, cálculos de tabela e um comentário do usuário")

### Conheça o seu modelo de dados

Sempre que você estiver trabalhando com um modelo de dados que contém relações multifatoriais, é útil consultar o modelo regularmente na página. Use a opção [Exibir modelo de dados](https://help.tableau.com/current/pro/desktop/pt-br/viewdatamodel.htm) (menu Planilha > Exibir modelo de dados) para abrir uma caixa de diálogo com o modelo de dados que você pode consultar em uma guia de planilha.

Os exemplos neste tópico são baseados em um modelo de dados com duas tabelas base, Classes e Clubes, e duas tabelas compartilhadas, Alunos e Salas.

![um modelo de dados com duas tabelas base, Classes e Clubes, e uma tabela compartilhada, Alunos](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_basic_4table_model.png)

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 25%;"><col style="width: 25%;"></colgroup><tbody><tr><td><p><b>Classes</b></p></td><td><p><b>Clubes</b></p></td><td><p><b>Alunos</b></p></td><td><b>Salas</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/mfr_ex_viewdata_classes_r.png" alt="Visualize os dados da tabela Classes, mostrando três campos e seus valores"></td><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/mfr_ex_viewdata_clubs_r.png" alt="Visualize os dados da tabela Clubes, mostrando três campos e seus valores"></td><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/mfr_ex_viewdata_students_r.png" alt="Visualize os dados da tabela Alunos, mostrando três campos e seus valores"></td><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/mfr_ex_viewdata_rooms_r.png" alt="Visualize os dados para a tabela Salas, mostrando três campos e seus valores"></td></tr><tr><td><p>Campos:</p><ul><li><b>Classes</b>, uma dimensão com valores de Noções básicas de aninhamento, músicas avançadas, voo para iniciantes e chamadas de alarme 101</li><li><b>Sala</b>, uma dimensão usada para se relacionar com a tabela Salas</li><li><b>Aluno</b>, uma dimensão usada para se relacionar com a tabela Alunos</li><li><b>Comprimento</b>, uma medida</li></ul></td><td><p>Campos:</p><ul><li><b>Clube</b>, uma dimensão com valores de Fotografia, Viagem, Malabarismo, Arte e Primeiros Socorros</li><li><b>Sala</b>, uma dimensão usada para se relacionar com a tabela Salas</li><li><b>Aluno</b>, uma dimensão usada para se relacionar com a tabela Alunos</li><li><b>Taxas</b>, uma medida</li></ul></td><td><p>Campos:</p><ul><li><b>Piloto de ônibus</b>, uma dimensão com valores de sim ou não</li><li><b>Aluno</b>, uma dimensão com valores de Finch, Cardinal, Sparrow, Robin e Jay. Usado para relacionar com as tabelas de base</li><li><b>Idade</b>, uma medida</li></ul></td><td><p>Campos:</p><ul><li><b>Sala</b>, uma dimensão com valores de Cedro, Amieiro, Bordo, Abeto e Madrone</li><li><b>Galhos</b>, uma medida</li></ul></td></tr></tbody></table>

## Par dimensão-dimensão não relacionado

Dimensões não relacionadas são unidas de forma cruzada, o que pode resultar em combinações de membros de dimensão nos cabeçalhos que não refletem combinações reais de dados nas tabelas subjacentes.

A mensagem para um par dimensão-dimensão não relacionado é:

- **Em uma divisória**: dimensões não relacionadas mostram todas as combinações possíveis de valores. Não relacionado a: _<list of dimensions>_
- **No painel Dados**: se usada, esta dimensão mostrará todas as combinações possíveis de valores com dimensões não relacionadas: _<list of dimensions>_
- **Acinzentado no painel Dados**: esta dimensão não está relacionada a nenhuma dimensão na viz. Se usada, ela mostrará todas as combinações possíveis de valores com outras dimensões não relacionadas.

E para um filtro não relacionado é:

- **Na visualização**: este campo não é filtrado por filtros não relacionados: _<filters>_
- **No painel Dados**: se usado, este campo será ignorado por filtros não relacionados: _<filters>_

Uniões de coluna cruzadas podem ser operações caras que prejudicam o desempenho. Por isso, o Tableau também exibirá um [Caixa de diálogo de aviso de relação](https://help.tableau.com/current/public/desktop/pt-br/datasource_mfr_multiple_base_tables.htm#Relatedn) se você adicionar uma dimensão não relacionada à visualização.

## Dimensões de junção

Embora existam razões analiticamente relevantes para visualizar dimensões não relacionadas sozinhas, um “caminho feliz” comum para análise com várias tabelas base é usar uma dimensão de junção adicional. Na presença de uma dimensão de junção, as dimensões não relacionadas não são mais unidas de forma cruzada, mas sim com uniões de coluna externas. As uniões de coluna externas ainda podem introduzir valores nulos, mas os cabeçalhos dos membros de dimensão são reduzidos de todas as combinações possíveis para combinações que são relevantes para pelo menos um lado da união de coluna externa. Elas também não têm o mesmo potencial de impactos no desempenho que as uniões de coluna cruzadas. Se não houver outros problemas de relacionamento que exijam um ícone não relacionado, uma dimensão de junção mostrará, em vez disso, um ícone relacionado ![](/tableau/current/pt-br/public/desktop/pt-br/Img/MFR_icon_related.png "ícone relacionado").

A mensagem para uma dimensão de junção é:

- **Em uma divisória**: esta dimensão une os seguintes campos: lista de campos: _<list of fields>_
- **No painel Dados**: se usada, essa dimensão unirá os seguintes campos: lista de campos: _<list of fields>_
- **Esmaecido no painel Dados**: _não se aplica, a junção ocorre apenas em uma visualização_

Comparando dimensões não relacionadas com dimensões em junção

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>Não relacionado: união de colunas cruzada</p></td><td><p>União: união de colunas externa de uniões de colunas internas intermediárias</p></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/mfr_tt_unrelateddims.png" alt="Uma união de colunas cruzada com uma linha para cada combinação de Classe e Clube"><p><span class="caption">Uma visualização mostrando uma união de colunas cruzada de Classe e Clube com linhas para cada combinação de Músicas Avançadas/Chamadas de Alarme 101/Voo para iniciantes/Noções Básicas de Aninhamento com Arte/Primeiros Socorros/Malabarismo/Fotografia. </span></p></td><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/mfr_tt_unrelateddimsstitched_252.png" alt="Uma união de colunas externa dos resultados da classe estudantil e do clube estudantil"><p><span class="caption">Uma visualização que mostra os resultados de uma união de colunas externa da união de colunas interna Aluno-Classe e da união de colunas interna Aluno-Clube. Nem todas as combinações de classes e clubes estão representadas e há filas para alunos e clubes sem turma.</span></p></td></tr></tbody></table>

## Par dimensão-medida não relacionado

Para obter informações sobre como os valores de medida são calculados e por que a relação das dimensões é importante, consulte [Uma observação sobre como os valores de medida são calculados](#computemeasures).

A mensagem da medida é:

- **Em uma divisória**: esta medida não pode ser dividida em dimensões não relacionadas listadas>: _<list of dimensions>_.
- **No painel Dados**: se usada, esta medida não será dividida por dimensões não relacionadas: _<list of dimensions>_
- **Esmaecido no painel Dados**: esta medida não está relacionada a nenhuma dimensão na visualização. Se usada, ela não será quebrada.

A mensagem para a dimensão é:

- **Em uma divisória**: esta dimensão não pode decompor medidas não relacionadas: _<list of measures>_
- **No painel Dados**: se usada, esta dimensão não quebrará medidas não relacionadas: _<list of measures>_
- **Esmaecido no painel Dados**: esta dimensão não está relacionada a nenhuma medida na visualização. Se usada, ela não quebrará valores de medida.

E para um filtro não relacionado é:

- **Na visualização**: este campo não é filtrado por filtros não relacionados: _<filters>_
- **No painel Dados**: se usado, este campo será ignorado por filtros não relacionados: _<filters>_

O resultado em uma visualização é um valor repetido para a medida nos valores da dimensão não relacionada. Esse comportamento é semelhante a quando uma expressão LOD é usada para definir o nível de agregação de uma medida em um nível de detalhe diferente da granularidade nativa da visualização. Uma dimensão não relacionada é essencialmente EXCLUÍDA do cálculo do valor agregado da medida.

![](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_measures_repeated.png "Uma visualização onde o valor das quotas está vinculado ao clube, e os clubes são repetidos em todas as classes")

## Ainda não relacionado

Campos com relacionamentos potenciais são chamados [ainda não relacionado](https://help.tableau.com/current/pro/desktop/pt-br/datasource_mfr_multiple_base_tables.htm#notyet) e são avaliados como não relacionados na visualização. [Resolver](https://help.tableau.com/current/pro/desktop/pt-br/datasource_mfr_multiple_base_tables.htm#resolve) campos ainda não relacionados é feito de forma diferente da resolução de campos realmente não relacionados (que só podem ser unidos), então a dica de ferramenta indica por que eles são considerados não relacionados.

A mensagem para a dimensão depende se ela ainda não está relacionada a outra dimensão, medida ou filtro.

- Para um par dimensão-dimensão, a mensagem para a dimensão é: 
    - **Em uma divisória**: dimensões não relacionadas mostram todas as combinações possíveis de valores. Essa dimensão ainda não está relacionada e, portanto, é tratada como não relacionada ao seguinte: _<list of dimensions>_
    - **No painel Dados**: se usada, esta dimensão ainda não estará relacionada e, portanto, será tratada como não relacionada ao seguinte: _<list of dimensions>_
- Para um par dimensão-medida, a mensagem para a dimensão é: 
    - **Em uma divisória**: esta dimensão ainda não está relacionada e, portanto, não pode ser decomposta no seguinte: _<list of measures>_
    - **No painel Dados**: se usada, esta dimensão ainda não estará relacionada e, portanto, não quebrará o seguinte: _<list of measures>_
- Para um par dimensão-filtro, a mensagem para a dimensão é: 
    - **Em uma divisória**: este campo ainda não está relacionado e, portanto, é ignorado por estes filtros: _<list of filters>_
    - **No painel Dados**: se usado, este campo ainda não estará relacionado e, portanto, será ignorado por filtros não relacionados: _<list of filters>_

A mensagem da medida depende se ela ainda não está relacionada a uma dimensão ou a um filtro.

- Para um par medida-dimensão, a mensagem para a medida é: 
    - **Em uma prateleira**: esta medida ainda não está relacionada e, portanto, não pode ser decomposta no seguinte: _<list of dimensions>_
    - **No painel Dados**: se usada, essa medida ainda não estará relacionada e, portanto, não será dividida pelo seguinte: _<list of dimensions>_
- Para um par medida-filtro, a mensagem para a medida é: 
    - **Em uma divisória**: este campo ainda não está relacionado e, portanto, é ignorado por estes filtros: _<list of filters>_
    - **No painel Dados**: se usado, este campo ainda não estará relacionado e, portanto, será ignorado por filtros não relacionados: _<list of filters>_

Para obter informações sobre como os valores de medida são calculados e por que a relação das dimensões é importante, consulte [Uma observação sobre como os valores de medida são calculados](#computemeasures).

## Relacionado ambiguamente

Campos com mais de um possível relacionamento ativo são chamados [ambiguamente relacionado](https://help.tableau.com/current/pro/desktop/pt-br/datasource_mfr_multiple_base_tables.htm#ambiguamente) e são avaliados como não relacionados na visualização. [Resolver](https://help.tableau.com/current/pro/desktop/pt-br/datasource_mfr_multiple_base_tables.htm#resolve) campos ambiguamente relacionados é feito de forma diferente do que resolver campos realmente não relacionados (que só podem ser unidos), então a dica de ferramenta explica por que eles são considerados não relacionados.

A mensagem para a dimensão é:

- **Em uma divisória**: esta dimensão está relacionada de forma ambígua e, portanto, não pode ser decomposta no seguinte: _<list of measures>_
- **No painel Dados**: se usada, esta dimensão estará ambiguamente relacionada e, portanto, não será decomposta no seguinte: _<list of measures>_

A mensagem para a medida depende se a ambiguidade está em uma dimensão ou em um filtro.

- Para um par medida-dimensão, a mensagem para a medida é: 
    - **Em uma divisória**: esta medida está ambiguamente relacionada e, portanto, não pode ser decomposta no seguinte: _<list of dimensions>_
    - **No painel Dados**: se usada, essa medida estará ambiguamente relacionada e, portanto, não será dividida pelo seguinte: _<list of dimensions>_
- Para um par medida-filtro, a mensagem para a medida é: 
    - **Em uma divisória**: esta medida está ambiguamente relacionada e, portanto, é ignorado por estes filtros: _<list of filters>_
    - **No painel Dados**: se usada, esta medida será relacionada ambiguamente e, portanto, ignorada pelos seguintes filtros: _<list of filters>_

Para obter informações sobre como os valores de medida são calculados e por que a relação das dimensões é importante, consulte [Uma observação sobre como os valores de medida são calculados](#computemeasures).

## Medir de uma tabela compartilhada

Quando uma dimensão de uma tabela compartilhada (como Alunos) é usada, ela une as dimensões de tabelas não relacionadas (como Classes e Clubes). Mas e se, em vez de uma dimensão, você usar uma medida da tabela Alunos? Medidas não podem ter junção.

![um modelo de dados com duas tabelas base, Classes e Clubes, e uma tabela compartilhada, Alunos](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_basic_3table_model.png)

Em um caso em que há dimensões não relacionadas visualizadas juntas, a medida não pode ser dividida por essas dimensões simultaneamente. (Para obter informações sobre como os valores de medida são calculados e por que a relação das dimensões é importante, consulte [Uma observação sobre como os valores de medida são calculados](#computemeasures).) Nesse caso, tratamos a medida como não relacionada à combinação de dimensões, mesmo que ela esteja relacionada a qualquer dimensão individualmente.

Para resolver esse tipo de ambiguidade e evitar que a medida seja delimitada por tabela, as dimensões não relacionadas podem ser unidas ou uma ou mais dimensões podem ser removidas até que haja um caminho de relacionamento claro para agregar a medida.

### Todas as dimensões não estão relacionadas entre si

A mensagem para uma medida compartilhada entre dimensões não relacionadas é:

- **Em uma divisória**: esta medida só pode ser decomposta por uma destas dimensões de cada vez: _<bulleted list of dimensions>_
- **No painel Dados**: se usada, esta medida só pode ser dividida em uma destas dimensões por vez: _<bulleted list of dimensions>_

A mensagem para cada dimensão é:

- **Em uma divisória**: esta dimensão não pode decompor a medida _<measure>_ em combinação com as seguintes dimensões: _<bulleted list of dimensions>_
- **No painel Dados**: se usada, esta dimensão não pode decompor a medida _<measure>_ em combinação com os as seguintes dimensões: _<bulleted list of dimensions>_

### Algumas dimensões estão relacionadas entre si

Se algumas das dimensões estiverem relacionadas entre si, as dimensões relacionadas poderão dividir a medida sem a presença da dimensão não relacionada. É útil saber se alguma das dimensões está relacionada entre si. (Por exemplo: se uma visualização for feita com dimensões relacionadas Dim1 e Dim2 e uma dimensão DimA que não esteja relacionada a nenhuma delas, uma medida da tabela compartilhada não estará igualmente relacionada a todas as três dimensões. Dim1 e Dim2 não entram em conflito um com o outro, mas ambos entram em conflito com DimA. Para resolver removendo campos, você pode remover apenas DimA ou Dim1 e Dim2.)

Nessa situação, as dimensões são listadas em grupos na mensagem de dica de ferramenta.

A mensagem para a medida compartilhada entre grupos de dimensões não relacionadas é:

- **Em uma divisória**: esta medida só pode ser decomposta por um dos seguintes grupos de dimensões de cada vez: _<bulleted list of dimensions>_
- **No painel Dados**: se usada, esta medida só pode ser decomposta em um dos seguintes grupos de dimensões por vez: _<bulleted list of dimensions>_

A mensagem para cada dimensão é:

- **Em uma divisória**: esta dimensão não pode decompor a medida _<measure>_ em combinação com os seguintes grupos de dimensões: _<bulleted list of dimensions>_
- **No painel Dados**: se usada, grupos de esta dimensão não pode decompor a medida _<measure>_ em combinação com os seguintes grupos de dimensões: _<bulleted list of dimensions>_

## Medida relacionada

Quando uma medida está relacionada a algumas dimensões na visualização, mas não a outras, a medida pode ter uma mensagem adicional na dica de ferramenta que explica a quais dimensões ela está relacionada. Isso pode ajudar a explicar como a medida é agregada. Esta mensagem só aparece quando a medida também não está relacionada a uma dimensão na visualização. Caso contrário, é um comportamento padrão que a medida seja agregada ao nível de detalhe de suas medidas relacionadas.

A mensagem da medida é:

- **Em uma divisória**: esta medida é agregada ao nível de detalhe das dimensões relacionadas: _<dimensions in the viz this measure is related to>_
- **No painel Dados**: se usada, esta medida será agregada ao nível de detalhe das dimensões relacionadas: _<dimensions in the viz this measure is related to>_

Essa mensagem tem como objetivo ajudar a identificar as dimensões que são consideradas quando o valor da medida é calculado. Para obter informações sobre como os valores de medida são calculados e por que a relação das dimensões é importante, consulte [Uma observação sobre como os valores de medida são calculados](#computemeasures).

## Filtros

A relação também é avaliada para campos na divisória de filtros em comparação com campos ativos na visualização.

Um ícone e uma dica de ferramenta aparecem quando um filtro não está relacionado a pelo menos um campo da visualização. O campo de filtro e o campo na visualização têm uma dica de ferramenta.

A mensagem para um filtro é: 

- **Filtro não relacionado**: este filtro não se aplica a campos não relacionados: _<fields>_
- **Filtro ambíguo**: este filtro ignora as seguintes medidas porque está ambiguamente relacionado a elas: _<list of measures>_
- **Filtro ainda não relacionado**: filter ignora os seguintes campos porque ainda não está relacionado a eles: lista de campos: _<list of fields>_

O comportamento dos filtros também depende da sua relação com outros campos na visualização. Um filtro não afeta os valores dos campos aos quais não está relacionado. A menos que o filtro não seja definido como nenhum valor (excluindo tudo ou incluindo nada), a visualização permanecerá inalterada para quaisquer campos que não estejam relacionados ao filtro. No entanto, desmarcar todas as opções do filtro retornará uma visualização em branco.

![Uma visualização com um filtro não relacionado mostrando que desmarcar opções no controle de filtro interativo não afeta a visualização](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_tt_unrelatedfilter.png)

Duas capturas de tela da visualização com um filtro não relacionado, mostrando que desmarcar opções no controle de filtro interativo não afeta a visualização

Os campos relacionados são filtrados conforme esperado. Em uma visualização mais complexa com uma combinação de campos relacionados e não relacionados (como em um contexto de união), o filtro afetará apenas os valores relacionados ao campo de filtro.

## Uma observação sobre como os valores de medida são calculados

Quando uma medida não está relacionada a uma dimensão, ela não pode ser dividida pelos membros dessa dimensão (ou seja, você não pode dividir a duração média da turma por clube quando os clubes não têm duração de turma). Em vez disso, a medida será agregada em um nível diferente dos cabeçalhos do membro da dimensão na exibição.

Terminologia para dimensões e medidas

No quadro, _medidas_ são _agregações_ – elas são agregadas até a _granularidade_ definida pelas _dimensões_ na exibição. O valor de uma medida depende, portanto, do contexto das dimensões. Por exemplo, “número de caixas de cereais” depende se nos referimos ao estoque total ou ao número de caixas por marca.

_Dimensões_ geralmente são campos categóricos, como país ou marca. No Tableau, as dimensões definem a granularidade ou o _nível de detalhe_, da exibição. Normalmente, queremos agrupar nossos dados em marcas por alguma combinação de categorias. As dimensões que usamos para criar a exibição determinam quantas marcas temos.

_Agregação_ refere-se a como os dados estão combinados. A agregação padrão do Tableau é SUM. Você pode alterar a agregação para outras opções, incluindo: média, mediana, contagem distinta, mínimo e assim por diante. _Granularidade_ refere-se ao nível de detalhamento da medida, o que é controlado pelas Relacionado dimensões relacionadas. A menos que a granularidade da medida esteja no nível da linha (também conhecida como desagregada), seu valor deverá ser agregado.

#### Exemplo

![uma tabela de valores para o número de caixas de cereais, em cinco marcas e três tamanhos de caixas](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_ex_cereal_rawdata.png)

**Qual é o valor de “número de caixas de cereal?”**

Bem, isso depende do tipo de agregação e da granularidade definida pelas dimensões.

- Agregações:
    - Soma (ou total)
    - Average
- Granularidade:
    - Escopo da tabela/totalmente agregada (as barras azuis no exemplo)
    - Dividido pela dimensão **Marca** (as barras coloridas no exemplo)

![Um painel com quatro visualizações, uma para o número de caixas no escopo da tabela resumida (54), uma com o número médio de caixas no escopo da tabela (6) e, em seguida, versões dessas duas divididas pelas cinco marcas](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_ex_cereal.png)

### O valor de uma medida segue os membros da dimensão

O valor de uma medida é determinado pelas dimensões às quais ela está relacionada. Uma medida sem uma dimensão relacionada é delimitada por tabela. Uma medida com uma dimensão relacionada é dividida pelos membros da dimensão relacionada (ou seja, o valor da medida é calculado para cada membro da dimensão). Se os membros de uma dimensão relacionada forem repetidos devido à presença de uma dimensão não relacionada, os valores da medida serão repetidos com base nos membros da dimensão.

1. Uma medida sem uma dimensão é delimitada por uma tabela para o valor geral.
    
    ![](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_measures_tablescoped.png)
2. Uma medida, na presença apenas de uma dimensão não relacionada, tem escopo de tabela e é repetida para os membros da dimensão não relacionada.
    
    ![](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_measures_tablescoped_unrelated.png)
3. Uma medida na presença de uma dimensão relacionada é dividida de forma mais granular e seu valor é calculado por membro da dimensão relacionada.
    
    ![](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_measures_broken_down.png)
4. Uma medida, na presença de uma dimensão não relacionada e uma dimensão relacionada, é dividida pela dimensão à qual está relacionada. Sempre que esses membros de dimensão relacionados forem repetidos para dimensões não relacionadas, o valor da medida será rastreado junto com seu membro de dimensão relacionado.
    
    ![](/tableau/current/pt-br/public/desktop/pt-br/Img/mfr_measures_broken_down_and_repeated.png)
    
    Como as mensalidades são por clube, o valor das mensalidades de cada clube é repetido toda vez que o clube é repetido.