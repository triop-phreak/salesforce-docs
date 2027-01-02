---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: de06841f835fe02e5232f9bf88044ab4e23662dce95a679d51b9c82fe8fa6c3f
title: Criar mapas que mostram valores quantitativos no Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/maps_howto_symbol.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/maps_howto_symbol.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7e99ac2631000413222814182df08e6b4860cc4db6002c29445dea9ff692808f
description: Create proportional symbol maps that show quantitative values for locations.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Criar mapas que mostram valores quantitativos no Tableau

Você pode criar mapas no Tableau Desktop que mostram valores quantitativos. Esses tipos de mapas são chamados de mapas de símbolos proporcionais.

Os mapas de símbolo proporcionais são ideais para mostrar valores quantitativos de locais individuais. Podem mostrar um ou dois valores quantitativos por local (um valor codificado com tamanho e, se necessário, outro codificado com cor). Por exemplo, você pode plotar terremotos registrados entre 1981 e 2014 ao redor do mundo e dimensioná-los por magnitude. Também é possível colorir os pontos de dados por magnitude para obter mais detalhes visuais.

![Um mapa que exibe epicentros de terremotos e limites de placas.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_symbol6.png)

Este tópico ilustra como criar um mapa de símbolo proporcional usando um exemplo. Siga o exemplo para saber como configurar sua fonte de dados e criar a visualização do mapa de símbolo proporcional.

## Sua fonte de dados

Para criar um mapa de símbolo proporcional, sua fonte de dados deve incluir os seguintes tipos de informações:

- Valores quantitativos
- Coordenadas de Latitude e Longitude ou nomes de local (se reconhecidos pelo Tableau).

Também recomenda-se que os seus dados contenham uma grande variação de valores, caso contrário, seus símbolos parecerão aproximadamente do mesmo tamanho na visualização.

A tabela a seguir é um fragmento da fonte de dados Terremoto, incluída na [Pasta de trabalho de exemplo de Criar mapas de símbolo proporcional no Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateProportionalSymbolMapsinTableauExampleWorkbook/Map) no Tableau Public. Ela contém colunas para magnitude de terremoto e magnitude em potência de base 10, bem como colunas para valores de latitude e longitude. Ela também contém uma coluna para a data e a ID do terremoto, para fins de clareza e organização.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Hora e data do terremoto</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ID</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Magnitude</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Magnitude^10</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitude</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Longitude</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/1/73</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">centennial19730101114235</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6,00000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">17.488.747,04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-35,570</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-15,427</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">02/01/1973</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730102005320300_66</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5,50000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">25.329.516,21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-9,854</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">117,427</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">03/01/1973</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730103022942800_33</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4,80000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6.492.506,21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1,548</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">126,305</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">04/01/1973</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730104003142000_33</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4,50000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3.405.062,89</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41,305</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-29,272</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">05/01/1973</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730105003948200_36</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4,70000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5.259.913,22</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">0,683</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-80,018</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">06/01/1973</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">pde19730106061852300_83</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">4,90000</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7.979.226,63</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">-22,354</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-69,310</td></tr></tbody></table>

## Fundamentos básicos de mapa:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Divisória Colunas</b>:</td><td><i>Longitude</i> (medida contínua, função geográfica de longitude atribuída)</td></tr><tr><td><b>Divisória Linhas</b>:</td><td><i>Latitude</i> (medida contínua, função geográfica de latitude atribuída)</td></tr><tr><td><b>Detalhe</b>:</td><td>Um ou mais campos de dimensão</td></tr><tr><td><b>Tamanho</b>:</td><td>Um campo de medida (agregado)</td></tr><tr><td><b>Tipo de marca</b>:</td><td><i>Automático</i></td></tr></tbody></table>

## Criar a visualização de mapa

Para continuar com este exemplo, baixe a [Pasta de trabalho de exemplo - Criar mapas de símbolo proporcional no Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateProportionalSymbolMapsinTableauExampleWorkbook/Map) do Tableau Publice abra-a no Tableau Desktop.

1. Abra uma nova planilha.
2. No painel Dados, clique duas vezes em **Latitude** e em **Longitude**.
    
    A Latitude é adicionada à divisória Linhas e a Longitude é adicionada à divisória Colunas. Uma exibição de mapa com um ponto de dados é criada.
3. No painel Dados, arraste **ID** até Detalhe no cartão Marcas. Se uma caixa de diálogo de aviso aparecer, clique em Adicionar todos os membros.
    
    Um nível de detalhe menor é adicionado à visualização.
    
    ![Um mapa global exibindo os locais dos terremotos.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_symbol1.png)
4. No painel Dados, arraste **Magnitude^10** até Tamanho no cartão Marcas.
    
    Observe que o campo Magnitude^10 é usado para codificar o tamanho, em vez do campo Magnitude. Isso é porque Magnitude^10 contêm um intervalo maior de valores, portanto as diferenças entre os valores podem ser observadas.
    
    ![Um mapa de pontos dos Estados Unidos.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_symbol4.png)
    
    Agora, você tem um mapa de símbolo proporcional. Os pontos de dados maiores representam terremotos com mais magnitudes e os pontos de dados representam terremotos com menos magnitudes.
    
    Na maioria dos casos, é o máximo que você precisa para mostrar valores quantitativos de únicos locais. No entanto, neste caso, como há muitos pontos de dados na visualização, mais detalhes visuais são necessários para ajudá-lo a diferenciar as magnitudes do terremoto e a identificar qualquer tendência.
5. No painel Dados, arraste **Magnitude** até Cor no cartão Marcas.
6. No cartão Marcas, clique em Cor \> Editar cores.
7. Na caixa de diálogo Editar cores, faça o seguinte:

- Clique no menu suspenso de cores e selecione a paleta Divergência laranja-azul na lista.
- Selecione Cor de nível e, em seguida, insira 8.
    
    Isto cria oito cores: quatro tons de laranja e quatro tons de azul.
- Selecione Revertido.
    
    Isto reverte a paleta para que o laranja represente uma magnitude maior do que o azul.
- Clique em Avançado, selecione Centralizar e, em seguida, insira **7**.
    
    Isso altera a paleta de cores e garante que qualquer terremoto com magnitude superior a 7,0 seja exibido na cor laranja e qualquer terremoto com magnitude inferior a 7,0 seja exibido na cor azul.
- Clique em OK.

9. No cartão Marcas, clique em Cor novamente e faça o seguinte:

- Para **Opacidade**, insira **70%**.
- Em Efeitos, clique no menu suspenso **Borda** e selecione uma borda de cor azul-escura.

A visualização de mapa é atualizada com as novas cores. Os pontos de dados laranjas-escuros representam os terremotos com magnitudes maiores, enquanto os pontos de dados azuis-escuros representam os terremotos com magnitudes menores. A opacidade das marcas é de 70%, para que você possa ver onde os pontos de dados se sobrepõem.

![Um mapa mundial com marcas codificadas com tamanho e cor para mostrar a magnitude dos terremotos.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_symbol2.png)

13. No cartão Marcas, clique com o botão direito do mouse no campo **ID** e selecione Classificar.
14. Na caixa de diálogo Classificar, faça o seguinte:

- Para Classificar por, selecione Campos e, em seguida, no menu suspenso, selecione **Magnitude**.
- Para a Ordem de classificação, selecione Descendente.
- Clique em OK.

Isso classifica os pontos de dados na exibição para que as magnitudes maiores sejam exibidas na parte superior.

Seu mapa de símbolo proporcional agora está completo.

![Um mapa mundial com marcas codificadas com tamanho e cor para mostrar a magnitude dos terremotos.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_symbol3.png)

## Localização do ponto e significado do atributo

É importante observar que, às vezes, os símbolos em um mapa podem ser erroneamente interpretados como representações reais do terreno. Por exemplo, caso tenha uma visualização de mapa que trace crateras de impacto da Terra em toda a América do Norte e dimensione cada símbolo pelo diâmetro (em quilômetros) da área de impacto, você pode obter uma visualização de mapa semelhante a esta:

![Um mapa de pontos dos Estados Unidos com marcas codificadas por tamanho.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_symbol5.png)

Neste caso específico, pode ser muito fácil interpretar o tamanho desses pontos de dados como a representação real do terreno das crateras. Seu público pode supor que a maior parte do sudoeste de Montana, um estado nos EUA, foi destruída por uma cratera, o que não é exato. Na realidade, a cratera em Montana era simplesmente uma das maiores crateras na fonte de dados e foi dimensionada de acordo.

Para evitar interpretações erradas, pode ser útil incluir anotações ou explicações sobre o que representa realmente o tamanho. Mesmo que pareça óbvio.

## Consulte também:

[Mapeamento de conceitos no Tableau](https://help.tableau.com/current/public/desktop/pt-br/maps_build.htm)

[Atribuir funções geográficas](https://help.tableau.com/current/public/desktop/pt-br/maps_geographicroles.htm)