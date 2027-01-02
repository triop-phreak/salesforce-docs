---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f4e8e575dcf659e27a32a75cd745f9307338aec527e0af746181d434ae449f7a
title: Expressões de nível de detalhe FIXED
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/calculations_calculatedfields_lod_fixed.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/calculations_calculatedfields_lod_fixed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2364f268c4ee52fdf185074510bfee4751c8806bd6296ed8beab6c4a6281bd65
description: Use FIXED LOD expressions to compute values from specified dimensions, ignoring the view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[Pular para o conteúdo principal](#main-content)

# Expressões de nível de detalhe FIXED

As expressões de nível de detalhe FIXED calculam um valor usando as dimensões especificadas, sem fazer referência às dimensões na exibição.

Os exemplos a seguir podem ser recriados com o uso da fonte de dados Exemplo - Superloja.

## Exemplo 1

A exibição a seguir mostra o intervalo entre a data da primeira compra do cliente e qualquer outra compra subsequente:

![Um gráfico de linhas que exibe as vendas médias ao longo do tempo, com uma caixa de texto apontando para um ponto distinto no gráfico de linhas que diz: "os primeiros clientes tendem a fazer compras iniciais maiores e continuam comprando mais".](/tableau/current/pt-br/public/desktop/pt-br/Img/calculations_lod_fixed_ex1_758x524.png)

### Passo a passo:

Veja como criar a exibição acima, usando a fonte de dados de Exemplo - Superloja fornecida com o Tableau Desktop:

1. Crie dois campos calculados: um nível de detalhe de expressão FIXED e uma subtração de data.
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Nome</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Fórmula</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Data da primeira compra</span></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">{FIXED [Customer Name] : MIN([Order Date])}</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><span class="uicontrol">Dias desde a primeira compra</span></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">DATETRUNC('day', [Order Date])-DATETRUNC('day', [First Purchase Date])</td></tr></tbody></table>
2. Arraste Dias desde a primeira compra da área Medidas do painel Dados para a área Dimensões.
    
    Como esse campo calculado contém uma operação de subtração, o resultado é um número, então o Tableau o designa à categoria de medida. Porém, você estará usando tal campo como uma dimensão.
3. Arraste Dias desde a primeira compra para Colunas.
4. Clique em Dias desde a primeira compra nas Colunas e escolha Contínuo.
5. Arraste Vendas até Linhas.
6. Altere a coleção para Vendas em Fileiras de SOMA para MÉDIA.
7. Adicione um cálculo de tabela rápido a Vendas em Fileiras:
8. Arraste Data da primeira compra até Cor.
9. Clique em + no campo ANO (Data da primeira compra) em Cor para adiconar o próximo nível para baixo na hierarquia de data: TRIMESTRE (Data da primeira compra).
    
    ![Uma pílula no cartão Marcas é colocada sobre ela, revelando uma dica de ferramenta que diz: "ano da data da primeira compra".](/tableau/current/pt-br/public/desktop/pt-br/Img/calculations_lod_fixed_ex1b.png)
10. Tableau não colocará dois campos em Cor de forma automática, mas você pode colocar clicando no ícone à esquerda do campo TRIMESTRE (Data da primeira compra) e selecionando Cor:
    
    ![Um menu suspenso ao lado de uma pílula no cartão Marcas é expandido, revelando diversas opções, das quais a Cor é selecionada.](/tableau/current/pt-br/public/desktop/pt-br/Img/calculations_lod_fixed_ex1c.png)
11. Arraste a legenda de Cor até o lado esquerdo da exibição, abaixo do cartão Marcas.
    
    Agora, a exibição deve ficar mais ou menos assim:
    
    ![Um gráfico de linhas que exibe a média acumulada de vendas por trimestre de 2013 a 2016.](/tableau/current/pt-br/public/desktop/pt-br/Img/calculations_lod_fixed_ex1d.png)

A visualização gera informações ao interagir com ela. Selecione trimestres individuais na legenda de cor à esquerda para ver como os clientes adquiridos em trimestres individuais específicos continuaram a gastar nos trimestres seguintes. Observe que clientes adquiridos no princípio (2013) tendem a gastar uma taxa mais elevada, mesmo considerando que tiveram mais tempo para isso—sendo assim, as linhas em azul (de 2013) estão mais altas no eixo x que qualquer outra linha. Seria mais fácil criar a exibição com o valor de data padrão no eixo y, mas as linhas não começariam nas mesmas coordenadas e, então, seria mais difícil de comparar as taxas de aquisição.

Você também pode arrastar YEAR(First Purchase Date) ou QUARTER(First Purchase Date) da cor para ver as tendências sazonais ou anuais mais claramente.

## Exemplo 2

A expressão de nível de detalhe FIXED a seguir calcula a soma das vendas por região:

`{FIXED [Region] : SUM([Sales])}`

Essa expressão de nível de detalhe, denominada \[Vendas por região\], é então colocada em Texto para mostrar o total de vendas por região:

![Uma tabela que mostra a soma das vendas por estado dos EUA, organizada por região.](/tableau/current/pt-br/public/desktop/pt-br/Img/calculations_lod_fixed_states.png)

O nível de detalhe da exibição é \[**Region**\] mais \[**State**\], mas, como as expressões de nível de detalhe FIXED não consideram o nível de detalhe da exibição, o cálculo utiliza apenas a dimensão \[**Region**\] e, portanto, os valores dos estados individuais em cada região são idênticos. Consulte [Expressões de nível de detalhe e agregação](https://help.tableau.com/current/public/desktop/pt-br/calculations_calculatedfields_lod_replication.htm) para obter uma explicação do motivo para isso ocorrer.

Se a palavra-chave INCLUDE tivesse sido usada na expressão de nível de detalhe em vez de FIXED, os valores seriam diferentes para cada estado, porque o Tableau acrescentaria a dimensão na expressão (\[Region\]) com as dimensões adicionais na exibição (\[State\]) a fim de determinar valores para a expressão. O resultado seria:

![Uma tabela que mostra as populações dos estados por região.](/tableau/current/pt-br/public/desktop/pt-br/Img/calculations_fixed_states_include.png)