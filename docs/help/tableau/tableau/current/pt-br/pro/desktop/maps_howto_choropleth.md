---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 532068e8898379905b7e2b27667ddb0785c26f36b205e447d57f7ac9acbb08e1
title: Criar mapas que mostram dados de proporção ou agregados no Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/maps_howto_choropleth.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/maps_howto_choropleth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d2c4469658025083576cee8473050b8d26b73e0c63f91f20a928c15b9944852d
description: Create choropleth (filled) maps that show ratio or aggregated data in Tableau.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Criar mapas que mostram dados de proporção ou agregados no Tableau

Você pode criar mapas no Tableau Desktop que mostram dados de proporção ou agregados, similares ao exemplo a seguir. Esses tipos de mapas são chamados de mapas coropléticos ou preenchidos.

Os mapas coropléticos são ideais para mostrar os dados de proporção ou agregados para polígonos. Esses polígonos podem ser municípios, regiões, estados, ou qualquer área ou local que pode ser codificado geograficamente no Tableau. Eles podem ser até mesmo territórios personalizados criados no Tableau. Para obter mais informações, consulte [Criar territórios em um mapa](https://help.tableau.com/current/pro/desktop/pt-br/maps_custom_territories.htm).

![mapa coroplético](/tableau/current/pt-br/pro/desktop/pt-br/Img/choropleth_maps1.png)

Observação: ao usar dados agregados, tenha cuidado ao usar contagens. As contagens geralmente estão relacionadas ao tamanho ou à população das regiões. Por exemplo, é provável que você tenha uma contagem mais alta de vendas em regiões com uma contagem mais alta de pessoas.

Este tópico ilustra como criar um mapa coroplético usando um exemplo. Siga o exemplo desse tópico para saber como configurar a fonte de dados e criar a visualização de um mapa coroplético.

## Sua fonte de dados

Para criar um mapa coroplético, sua fonte de dados deve incluir os seguintes tipos de informações:

- Valores quantitativos ou qualitativos.
- Nomes de locais (se reconhecidos pelo Tableau) ou polígonos personalizados. Para obter mais informações, consulte [Criar mapas do Tableau com arquivos espaciais](https://help.tableau.com/current/pro/desktop/pt-br/maps_shapefiles.htm).

A tabela a seguir é um fragmento da fonte de dados countyObesity + (Obesity\_State\_County), incluída na [Pasta de trabalho de exemplo de Criar mapas coropléticos no Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateChoroplethMapsinTableauExampleWorkbook/County_Obesity_Map) no Tableau Public. Ela contém colunas para Estado, Município e Percentual de obesidade - 2012.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Estado</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Município</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Percentual de obesidade - 2012</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Município de Autauga</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">30,9000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Município de Baldwin</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">26,7000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Município de Barbour</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">40,8000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Município de Bibb</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">40,1000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Município de Blount</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">32,4000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Município de Bullock</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">44,5000</td></tr></tbody></table>

## Fundamentos básicos de mapa:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Divisória Colunas</b>:</td><td><i>Longitude</i> (medida contínua, função geográfica de longitude atribuída)</td></tr><tr><td><b>Divisória Linhas</b>:</td><td><i>Latitude</i> (medida contínua, função geográfica de latitude atribuída)</td></tr><tr><td><b>Detalhe</b>:</td><td>uma ou mais <i>unidades geográficas</i> (dimensões com funções geográficas atribuídas)</td></tr><tr><td><b>Cor</b>:</td><td><i>medida</i> ou <i>dimensão</i></td></tr><tr><td><b>Tipo de marca</b>:</td><td><i>automático</i> ou <i>mapa</i></td></tr></tbody></table>

## Criar a visualização de mapa

Para continuar com este exemplo, baixe a [Pasta de trabalho de exemplo - Criar mapas coropléticos no Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateChoroplethMapsinTableauExampleWorkbook/County_Obesity_Map) do Tableau Public e abra-a no Tableau Desktop.

1. Abra uma nova planilha.
2. No painel **Dados**, na pasta Estado, País, clique duas vezes em **Estado**.
    
    O Estado é adicionado aos Detalhes no cartão Marcas e Longitude e Latitude são adicionadas às divisórias Colunas e Linhas. Uma visualização de mapa é criada com um ponto de dados para cada Estado na sua fonte de dados.
3. Na visualização de mapa, selecione os pontos de dados **Alasca** e **Havaí** e, em seguida, clique em Excluir na dica de ferramenta exibida.  
      
    ![Um close de um ponto de dados em um mapa coroplético dos Estados Unidos para o estado do Alasca, com as opções Manter Apenas ou Excluir mostradas.](/tableau/current/pt-br/pro/desktop/pt-br/Img/choropleth_maps2.png)
4. No cartão Marcas, clique no ícone de mais no campo **Estado** para detalhar ao nível de Município.
    
    Agora, há um ponto de dados para cada país na sua fonte de dados.
5. No painel Dados, na pasta CountyObesity$, arraste **Percentual-2012** para Cor no cartão Marcas.
    
    A visualização de mapa é alterada para um tipo de marca preenchida e os polígonos ficam verdes. Observe que a agregação padrão para a medida Percentual-2012 é SUM por padrão.  
      
    ![Um mapa coroplético dos Estados Unidos com condados sombreados por uma porcentagem do valor total.](/tableau/current/pt-br/pro/desktop/pt-br/Img/choropleth_maps3.png)
6. No cartão Marcas, clique com o botão direito no campo **Percentual-2012** e selecione Atributo.
    
    Como os dados neste campo já são uma porcentagem, não faz sentido agregá-los como uma soma.
7. No cartão Marcas, clique em Cor e selecione Editar cores.  
      
    ![Cartão Marcas com configurações de cor, tamanho, rótulo e efeitos para marcas.](/tableau/current/pt-br/pro/desktop/pt-br/Img/choropleth_maps4.png)
8. Na caixa de diálogo Editar cor, clique no menu suspenso de cor, selecione Laranja e clique em OK.
9. No cartão Marcas, clique em Cor e, em seguida, em Efeitos, clique no menu suspenso **Borda** e selecione Nenhuma.  
      
    ![Cartão Marcas com as opções de cores de borda mostradas.](/tableau/current/pt-br/pro/desktop/pt-br/Img/choropleth_maps5.png)

Seu mapa coroplético está completo. Há um percentual de obesidade para cada polígono (município) na visualização de mapa.  
![Um mapa coroplético dos Estados Unidos com condados sombreados por uma porcentagem de valor de atributo.](/tableau/current/pt-br/pro/desktop/pt-br/Img/choropleth_maps6.png)

### Adicionar contexto espacial adicional

Você pode adicionar contexto espacial adicional, como limites de estado, adicionando outra camada ao seu mapa.

1. No painel Dados, arraste Estado para a planilha e solte-o em Adicionar uma camada de marcas.  
      
    ![A dimensão do estado foi colocada em Adicionar uma camada de marcas.](/tableau/current/pt-br/pro/desktop/pt-br/Img/maps_choropleth_layer.png)  
    Agora você pode ver duas camadas no seu cartão Marcas: Estado e País.
2. Na camada Estado do seu cartão Marcas, defina o tipo de marca como Mapa.
3. Clique em Cor e arraste a porcentagem de opacidade de 80% para 0%.  
      
    ![Mapa coroplético dos Estados Unidos.](/tableau/current/pt-br/pro/desktop/pt-br/Img/maps_choropleth_layer_color.png)

Seu mapa é atualizado para mostrar os limites do estado para um contexto adicional sobre os dados do condado.

### Observação sobre a distribuição de cores

A distribuição que você especifica para a cor dos polígonos afeta muito o modo como as pessoas interpretam os dados. Por exemplo, o mapa criado na seção [Criar a visualização de mapa](#Build) usou a distribuição de cores padrão do Tableau. A distribuição da cor foi igual em todos os valores. Esta é a visualização do mapa:  
  
![Um mapa coroplético dos Estados Unidos.](/tableau/current/pt-br/pro/desktop/pt-br/Img/choropleth_maps8.png)  

No entanto, se você decidir distribuir os valores em cinco cores (cor de nível, no Tableau), esta será a visualização do mapa:  
  
![Um mapa coroplético dos Estados Unidos.](/tableau/current/pt-br/pro/desktop/pt-br/Img/choropleth_maps8.png)  

Ou então, talvez prefira ver quartis. Se você usar percentis em seus dados e, em seguida, usar cores escalonadas para quatro etapas, cada etapa terá 25% dos dados e poderá ter esta aparência:  
  
![Um mapa coroplético dos Estados Unidos.](/tableau/current/pt-br/pro/desktop/pt-br/Img/choropleth_maps9.png)  

Observe como as altas taxas de obesidade no sul são mais visíveis quando você usa quartis?

A distribuição de cores escolhidas depende das informações que você está tentando mostrar.

Por exemplo, se você desejar mostrar que as taxas de obesidade são mais altas no sul, poderá escolher o exemplo de quartil. No entanto, caso mostre que as taxas de obesidade, em geral, são altas nos Estados Unidos, opte pelo primeiro exemplo que tem a distribuição uniforme de cores. Nenhum desses mapas está certo ou errado; eles apenas mostram histórias diferentes.

### Observação sobre o nível de detalhe

O nível de detalhe que você especificar em um mapa coroplético determina os padrões que deseja ver nos dados. Se você deseja ver um padrão simplificado, considere agregar até um nível mais alto de detalhe. Se você deseja se aprofundar para encontrar tendências menores, considere agregar até um nível mais baixo de detalhe.

Por exemplo, a visualização de mapa criada na seção [Criar a visualização de mapa](#Build) foi agregada no nível de detalhe de Município. O nível de detalhe de município era o menor na fonte de dados. Se for apropriado para seu conjunto de dados, você poderá agregar a um nível de detalhe mais alto, como estado.

## Consulte também:

[Mapeamento de conceitos no Tableau](https://help.tableau.com/current/pro/desktop/pt-br/maps_build.htm)

[Atribuir funções geográficas](https://help.tableau.com/current/pro/desktop/pt-br/maps_geographicroles.htm)

[Criar mapas que mostram valores quantitativos no Tableau](https://help.tableau.com/current/pro/desktop/pt-br/maps_howto_symbol.htm)

[Criar territórios em um mapa](https://help.tableau.com/current/pro/desktop/pt-br/maps_custom_territories.htm)