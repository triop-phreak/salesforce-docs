---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e0a252caa68eba3214a592d911bbee176a7708ecba9d5e40f21759a71945d464
title: Parâmetros e operadores espaciais
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/spatial_parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/spatial_parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e94783f5da54f43e23b338d953ada093acbbe305e1bdd3d3edb09a0fe5639ed5
description: Create spatial parameters and use spatial operators in calculations.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Parâmetros e operadores espaciais

## Parâmetros espaciais

Você pode criar um parâmetro espacial para usar em cálculos de dados espaciais. Você pode carregar parâmetros espaciais de uma fonte de dados ou usar texto conhecido (WKT) para criar parâmetros espaciais no Tableau. Um parâmetro espacial pode ser um ponto, polígono, multipolígono, linha ou uma coleção homogênea desses tipos. Use parâmetros espaciais da mesma forma que usa outros parâmetros no Tableau, como controles de parâmetros, ações de parâmetros e valores dinâmicos.

A partir do Tableau 25.2, você pode usar um parâmetro de janela de visualização de mapa dinâmico para definir um parâmetro de valor de dados espaciais para o retângulo que é a janela de visualização do mapa. Esse recurso permite criar visualizações de mapa mais interativas e responsivas. Para saber mais, consulte [Parâmetros de janela de visualização de mapa.](https://help.tableau.com/current/pro/desktop/pt-br/Map_Viewport_Parameters.htm)

**Observação:** parâmetros espaciais só podem ser criados com campos de dados espaciais, como coordenadas de latitude e longitude. Eles não podem ser criados com campos de sequência de texto. Por exemplo, um campo de país é uma sequência de texto que tem uma função geográfica aplicada, mas ainda é uma sequência de texto.

### Criar um parâmetro espacial

Para criar um parâmetro no painel Dados:

1. clique na seta suspensa no canto superior direito e selecione Criar parâmetro.
    
    Alternativamente, você pode clicar com o botão direito do mouse em um campo e selecionar Criar parâmetro.  
      
    ![Caixa de diálogo para criar um parâmetro.](/tableau/current/pt-br/public/desktop/pt-br/Img/parameter_create.png)
2. Na caixa de diálogo Criar parâmetro, nomeie seu parâmetro espacial.
3. Abra o menu suspenso Tipo de dados e selecione Espacial.  
      
    ![Menu suspenso de tipo de dados na caixa de diálogo para criar um parâmetro com o tipo espacial destacado.](/tableau/current/pt-br/public/desktop/pt-br/Img/spatialtype_parameter.png)
4. Em Valores permitidos, selecione Todos ou Lista.  
    Selecione Lista para preencher os valores usando WKT ou de um campo. Para parâmetros de domínio de lista, recomendamos que você use um alias ao nomear seu parâmetro. Por exemplo, em vez de nomear seu parâmetro espacial PONTO(-73.9856 40.7484079), nomeie-o como Empire State Building. O uso de um alias só está disponível para parâmetros de domínio de lista.
5. Abra o menu suspenso ao lado de Adicionar valores de e selecione um campo. Você também pode digitar os valores WKT diretamente na grade.
6. Selecione OK.

O parâmetro espacial aparece na parte inferior do painel Dados, na seção Parâmetros.

### Visualize seu parâmetro espacial

Para visualizar o parâmetro espacial, use o parâmetro em um cálculo.

1. Selecione Análise > Criar campo calculado.
2. No Editor de cálculo aberto, nomeie o campo calculado.
3. No Editor de Cálculo, arraste seu parâmetro e solte-o na fórmula.
4. Selecione OK.

O novo campo calculado é adicionado ao painel Dados. Ele tem um = na frente do ícone do tipo de dados para mostrar que é um campo calculado. Agora você pode visualizar seu parâmetro soltando-o em uma camada do mapa ou clicando duas vezes na pílula.

Você pode alterar os valores dos parâmetros usando um controle de parâmetro, uma ação de parâmetro ou um parâmetro dinâmico.

### Mostrar um controle de parâmetros espacial na visualização

Um controle de parâmetro é um cartão de planilha que modifica o valor do parâmetro. Eles são similares aos cartões de filtro, pois contêm controles que modificam a exibição.

Para mostrar o controle de parâmetro espacial, clique com o botão direito do mouse (clique pressionando a tecla Control no Mac) no parâmetro, no painel de Dados e selecione Mostrar parâmetro.  
  
![Menu de contexto de parâmetros com opção para Mostrar parâmetros destacada.](/tableau/current/pt-br/public/desktop/pt-br/Img/parameter_save.png)  

O controle de parâmetros espaciais pode ser usado de várias maneiras diferentes. Como um controle de digitação, você pode digitar WKT para definir o valor do seu parâmetro ou pode digitar o alias do parâmetro. Você também pode usar controles de lista ou suspensos para visualizar seu parâmetro espacial.

Para saber mais sobre parâmetros e como usá-los, consulte [Criar parâmetros](https://help.tableau.com/current/pro/desktop/pt-br/parameters_create.htm).

## Operadores espaciais

A partir da versão 24.3 do Tableau, você pode usar operadores espaciais em um cálculo.

Para saber mais sobre campos calculados e como usá-los, consulte [Criar um campo calculado simples no Tableau](https://help.tableau.com/current/pro/desktop/pt-br/calculations_calculatedfields_formulas.htm).

### Crie um campo calculado usando um operador espacial

1. Em uma planilha no Tableau, selecione Análise > Criar campo calculado.
2. No Editor de cálculo aberto, nomeie o campo calculado.
3. No Editor de Cálculos, use um operador espacial na fórmula.
    
    Por exemplo: UNION(\[Geometria\])
4. Selecione OK.

O novo campo calculado é adicionado ao painel Dados com um ícone ![Sinal de igual e ícone de globo para indicar um campo espacial calculado.](/tableau/current/pt-br/public/desktop/pt-br/Img/spatialcalculatedfieldlogo_28x15.png)precedendo o ícone do tipo de dados, indicando que se trata de um campo calculado usado com um operador espacial.

### Operadores espaciais disponíveis no Tableau

#### DIFFERENCE

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Operador</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>DIFFERENCE</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Definição</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Calcula as porções de regiões restantes quando todas as regiões no segundo argumento são extraídas do primeiro argumento em áreas que se sobrepõem. Descarta regiões do segundo argumento em áreas que não se sobrepõem.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Exemplo</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/spatialoperator_difference.png" alt="Diagrama de Venn com apenas o lado esquerdo preenchido e não o meio, ao lado de duas áreas geográficas mostrando apenas a diferença entre as duas."></p></td></tr></tbody></table>

#### INTERSECTION

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Operador</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>INTERSECTION</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Definição</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Calcula e retorna as partes de regiões no segundo argumento que se sobrepõem às regiões no primeiro argumento.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Exemplo</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/spatialoperator_intersection.png" alt=""></p></td></tr></tbody></table>

#### SYMDIFFERENCE

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Operador</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>SYMDIFFERENCE</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Definição</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Calcula quaisquer porções de regiões do segundo argumento que se sobrepõem às regiões do primeiro argumento e descarta ambas. Retorna as porções restantes das regiões de ambos os argumentos.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Exemplo</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/spatialoperator_symdifference.png" alt="Diagrama de Venn com a porção do meio descartada ao lado de um mapa de dois conjuntos de dados espaciais com área sobreposta descartada."></p></td></tr></tbody></table>

#### UNION

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Operador</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>UNION</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Definição</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><strong>União monádica (um parâmetro) </strong></p><p>Sintaxe: <code>Union (Spatial)</code></p><ul><li><p>Pontos e cadeias de linhas: retorna a entrada original.</p></li><li><p>Polígonos: calcula a união espacial, dissolvendo todos os polígonos distintos em um multipolígono em polígonos maiores onde quer que se sobreponham. Retorna um multipolígono (que pode consistir às vezes em um polígono).</p></li></ul><p><strong>União diádica (dois parâmetros) </strong></p><p>Sintaxe: <code>Union (Spatial, Spatial)
</code></p><ul><li><p>Pontos e cadeias de linha: combina todos os elementos de cada tipo de ambos os parâmetros.</p></li><li><p>Polígonos: realiza a união espacial, dissolvendo todos os polígonos de ambos os parâmetros em polígonos maiores, onde quer que se sobreponham. Retorna um multipolígono (que pode consistir às vezes em um polígono).</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Exemplo</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/spatialoperator_union.png" alt="Um mapa do estado de Washington com todas as cidades indicadas por seu próprio polígono ao lado de um contorno do estado de Washington após o operador espacial Union ter sido usado em um campo calculado."></p></td></tr></tbody></table>