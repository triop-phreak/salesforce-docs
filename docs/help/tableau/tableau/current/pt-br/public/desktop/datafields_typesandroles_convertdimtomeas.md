---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dedcbc3c7c0f00e52f9e0626c8bf7cbf845d438963b02a5df9c1268986af6e0b
title: Converter uma medida em uma dimensão
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/datafields_typesandroles_convertdimtomeas.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/datafields_typesandroles_convertdimtomeas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 813359c9c350e8065623758db9d4f45634fb7ea4b2ad0fedb85b5abd3a2f961e
description: Convert a measure to a dimension in the view or across the workbook in the Data pane.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Converter uma medida em uma dimensão

Você pode converter um campo de uma medida para uma dimensão na exibição atual. Ou, se desejar alterar para afetar todos os usos futuros do campo em uma pasta de trabalho, é possível converter um campo no painel Dados de uma medida para uma dimensão. Para obter mais informações sobre dimensões e medidas, consulte [Dimensões e medidas, azul e verde](https://help.tableau.com/current/public/desktop/pt-br/datafields_typesandroles.htm).

Tambpem é possível [Converter campos entre discretos e contínuos](https://help.tableau.com/current/public/desktop/pt-br/datafields_typesandroles_convertdisctocont.htm).

## Converter uma medida na exibição em uma dimensão discreta

É possível arrastar uma medida do painel Dados, mas usá-lo como uma dimensão na exibição. Por exemplo, digamos que você quer saber os totais de vendas agregadas de todas as taxas de desconto disponíveis. A exibição que você quer tem esta aparência:

![Um gráfico de barras que exibe vendas por desconto.](/tableau/current/pt-br/public/desktop/pt-br/Img/fieldTypes3.png)

O campo Desconto contém dados numéricos, dessa forma, quando você se conecta à fonte de dados, o Tableau o atribui à área Medidas no painel Dados. Na fonte de dados Exemplo - Superloja, que acompanha o Tableau Desktop, os valores de Desconto vão de 0% a 80%.

Estas são as etapas para criar a exibição mostrada acima:

1. Arraste Vendas para Linhas e Desconto para Colunas. O Tableau mostra um gráfico de dispersão, esse é o tipo de gráfico padrão quando você coloca uma medida em Linhas e outra em Colunas.
    
    ![Um gráfico de dispersão ilustrando um único ponto de dados com níveis elevados de vendas e descontos.](/tableau/current/pt-br/public/desktop/pt-br/Img/fieldTypes1.png)
    
    O Tableau agrega Desconto como AVG e Vendas como SUM. Os campos são contínuos, sendo assim, ao longo da parte inferior e do lado esquerdo da exibição, o Tableau exibe eixos (e não em cabeçalhos de coluna ou de linha).
2. Para tratar Desconto como uma dimensão, clique na seta suspensa no campo (na divisória Colunas) e selecione Dimensão no menu de contexto. O Tableau não agrega mais os valores de Desconto, o que você vê agora é uma linha. Mas os valores em Desconto ainda são contínuos, dessa forma, o Tableau ainda mostra eixos contínuos para ambos os campos:
    
    ![Um gráfico de linhas ilustrando a relação inversa entre desconto e vendas.](/tableau/current/pt-br/public/desktop/pt-br/Img/fieldTypes2.png)
3. Para concluir o processo, clique na seta suspensa em Desconto novamente e selecione Discreto no menu de contexto. A transformação de Desconto está concluída. Você agora vê o gráfico de barras como na imagem inicial no início deste tópico. Ao longo da parte inferior, você vê cabeçalhos de coluna (0%, 10%, 20% etc.) em vez de um eixo.
    
    Vamos rever como chegamos a esse ponto:
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Ação</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Resultado</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Converter <span class="uicontrol">Desconto</span> de um medida em uma dimensão...</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Os valores de vendas não são mais agregados de acordo com a taxa de desconto, resultando em um gráfico de linha em vez de um gráfico de dispersão.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Converter <span class="uicontrol">Desconto</span> de contínuo em discreto...</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">O Tableau mostra cabeçalhos na parte inferior da exibição, em vez de um eixo contínuo.</td></tr></tbody></table>
    
    A única coisa que falta fazer é arrastar Vendas para Rótulo e formatar os rótulos para facilitar a leitura.

O gráfico resultante é relativamente útil, pois há apenas 12 valores únicos de Desconto na fonte de dados. Se houvesse um valor exclusivo em cada linha, o que não seria incomum em um campo numérico, o número de barras individuais na exibição resultante seria igual ao número de linhas na fonte de dados e isso, provavelmente, não resultaria em uma visualização útil.

## Conversão de uma medida no painel Dados em uma dimensão

Na primeira vez que você se conecta a uma fonte de dados, o Tableau atribui a maioria dos campos que contêm informações quantitativas e numéricas (isto é, campos nos quais os valores são números) como campos de medida no painel Dados. A excessão é para campos cujo nome sugere o tipo de dados, por exemplo, Ano ou Mês (o Tableau os identificaria como dimensões de Data) ou campos contendo palavras como “ID” e “Tecla”, pois o Tableau os categorizaria como dimensões, mesmo de forem numéricos.

Contudo, talvez você prefira que alguns desses campos, categorizados pelo Tableau como medidas, na realidade sejam dimensões. Códigos postais são um exemplo clássico: eles frequentemente são formados apenas por números, mas as informações são absolutas, não contínuas, você não gostaria de agregar códigos postais adicionando-os ou fazendo a média deles. Da mesma forma, um campo contendo idades de indivíduos pode ser categorizado como uma medida por padrão no Tableau porque ele contém dados numéricos. Em alguns casos, você poderá querer adicionar idades ou fazer uma média delas, mas também poderá querer ver a idade de cada indivíduo como uma categoria ou um compartimento, nesse caso, você gostaria que o Tableau criasse cabeçalhos para esse campo, em vez de um eixo. Se desejar usar as idades em sua exibição dessa forma, é possível converter o campo em uma dimensão.

Para converter uma medida em uma dimensão no painel Dados, execute uma das ações a seguir.

- Clique e arraste o campo de uma área de medidas do painel Dados e cole-o em uma área de dimensões (acima da linha).
    
    ![Arraste um campo de medida para a seção de dimensões para transformá-lo em uma dimensão.](/tableau/current/pt-br/public/desktop/pt-br/Img/data_model_datapane_intro.gif)
- Clique com o botão direito do mouse (clique pressionando a tecla Control, no Mac) na medida no painel Dados e selecione Converter em dimensão.

Se você colocar um campo que converteu de medida em dimensão em uma divisória, ele agora produzirá cabeçalhos em vez de um eixo.

![Um campo convertido de uma medida para uma dimensão agora é exibido como um cabeçalho em vez de um eixo.](/tableau/current/pt-br/public/desktop/pt-br/Img/schema_convert7.png)

## Use a caixa de diálogo Soltar campo

Como um atalho em alguns casos de uso, você pode clicar com o botão direito do mouse e arrastar (Opção arrastar no Mac) um campo do painel Dados para a exibição. Isso abre a caixa de diálogo Soltar campo com vários formatos do campo. As opções disponíveis dependem do tipo de dados do campo que está sendo arrastado. O objetivo principal desta caixa de diálogo é escolher a agregação, mas pode oferecer opções para mudar de uma dimensão para uma medida ou escolher entre contínua e discreta.

![](/tableau/current/pt-br/public/desktop/pt-br/Img/dropfield_string.png "A caixa de diálogo Soltar campo para uma dimensão de cadeia de caracteres")

Selecione a opção que deseja usar e clique em OK para concluir a ação de arrastar.