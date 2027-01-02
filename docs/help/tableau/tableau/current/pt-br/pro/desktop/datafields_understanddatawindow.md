---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 57c4941b62bed658633be00e65161d70880deeb182ad24623db37847c1639b7f
title: Trabalhar com campos de dados no painel Dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/datafields_understanddatawindow.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/datafields_understanddatawindow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 10e7771fefbf70cf810137b33d520b137bc1f8ce8d931bf2afc8787b4f344095
description: Work with the Data pane, including auto-created fields like Measure Names and generated Latitude.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Trabalhar com campos de dados no painel Dados

O Tableau mostra suas conexões de fontes de dados e campos de dados no painel Dados do lado esquerdo da área de trabalho.

**Observação**: Para obter detalhes sobre como começar a criar visualizações, consulte [Introdução](https://help.tableau.com/current/pro/desktop/pt-br/gettingstarted_overview.htm). Para obter detalhes sobre as várias maneiras de personalizar os campos no painel Dados, consulte [Organizar e personalizar campos do painel Dados](https://help.tableau.com/current/pro/desktop/pt-br/datafields_dwfeatures.htm) e [Editar configurações padrão para campos](https://help.tableau.com/current/pro/desktop/pt-br/datafields_fieldproperties.htm).

## Áreas do painel Dados

Após se conectar com os dados e compilar a fonte de dados, as conexões e os campos aparecem do lado esquerdo da pasta de trabalho no painel Dados. Para obter detalhes sobre a conexão aos dados, consulte [Conectar aos dados e preparar os dados](https://help.tableau.com/current/pro/desktop/pt-br/data.htm).

As conexões de fonte de dados atuais são listadas na parte superior do painel Dados. Quando houver várias conexões disponíveis, clique em uma conexão para selecioná-la e começar a trabalhar com esses dados.

Para criar visualizações, adicione campos do painel Dados à exibição. Para obter detalhes, consulte [Começar a criar uma Visualização arrastando campos para a exibição](https://help.tableau.com/current/pro/desktop/pt-br/buildmanual_dragging.htm).

Os campos podem ser organizados por tabela (Agrupar por tabela de fontes de dados) ou (Agrupar por pastas de trabalho). As dimensões aparecem acima da linha cinza e as medidas, abaixo da linha cinza para cada tabela ou pasta. Em alguns casos, uma tabela ou pasta pode conter apenas as dimensões ou as medidas para começar.

- Os campos calculados são listados com seu campo de origem, se todos os campos de entrada vierem da mesma tabela.
- Os conjuntos estão listados na tabela com o campo de origem deles.
- Os parâmetros são globais para a pasta de trabalho e aparecem na área Parâmetros.
- Os campos que não pertencem a uma tabela específica aparecem na área geral abaixo das tabelas. Esses campos incluem: cálculos agregados, cálculos que usam campos de várias tabelas, Nomes de medida e Valores de medida.
- Na versão 2024.2 e posterior: os nomes dos campos aparecem como texto cinza claro no painel Dados quando não estão relacionados a nenhum campo em uso na exibição. Você ainda pode usar esses campos para análise na visualização, mas os campos não relacionados são avaliados de maneira diferente na análise dos campos relacionados. Você poderá ver esse comportamento se estiver [usando uma fonte de dados com relações multifatoriais](https://help.tableau.com/current/pro/desktop/pt-br/datasource_mfr_multiple_base_tables.htm "Link para o tópico de ajuda Sobre modelos de dados de relação de vários fatores").

Sob as conexões de fontes de dados no painel Dados estão os campos disponíveis na fonte de dados selecionada no momento. Se desejar, alterne entre o painel Dados e o painel Análise em uma planilha. Para obter detalhes sobre o painel Análise, consulte [Aplicar a análise avançada em uma exibição (painel Análise)](https://help.tableau.com/current/pro/desktop/pt-br/environ_workspace_analytics_pane.htm).

![Painel Dados que mostra conexões de fonte de dados e campos de dados para a pasta de trabalho.](/tableau/current/pt-br/pro/desktop/pt-br/Img/environ_data_pane_allfields.png)

Campos de uma fonte de dados de tabela única no painel Dados

O painel Dados inclui:

- **Campos de dimensões** — Campos que contêm valores qualitativos (como nomes, datas ou dados geográficos). Você pode usar as dimensões para categorizar, segmentar e revelar os detalhes nos seus dados. As dimensões afetam o nível de detalhe na exibição. Exemplos de dimensões incluem: datas, nomes de clientes e segmentos de cliente.
- **Campos de medidas** — Campos que contêm valores numéricos e quantitativos podem ser medidos. Você pode aplicar os cálculos a eles e agregá-los. Quando uma medida é arrastada para a exibição, o Tableau aplica uma agregação a ela (por padrão). Exemplos de medidas: vendas, lucro, número de funcionários, temperatura, frequência.
    
    Para obter mais informações sobre o que são dimensões e medidas, consulte [Dimensões e medidas, azul e verde](https://help.tableau.com/current/pro/desktop/pt-br/datafields_typesandroles.htm).
- **Campos calculados** — Se os dados subjacentes não incluírem todos os campos necessários para responder às perguntas, você poderá criar novos campos no Tableau usando cálculos. Esses campos são chamados de campos calculados e são salvos como parte da fonte de dados.
    
    Para obter mais informações sobre campos calculados, consulte [Criar campos personalizados com cálculos](https://help.tableau.com/current/pro/desktop/pt-br/calculations_calculatedfields.htm).
- **Conjuntos** — Subconjuntos de dados que você define. Conjuntos são campos personalizados com base em dimensões existentes e critérios especificados por você. Para obter mais informações, consulte [Criar conjuntos](https://help.tableau.com/current/pro/desktop/pt-br/sortgroup_sets_create.htm).
    
    Conjuntos nomeados de um servidor MS Analysis Services ou de um conector Teradata OLAP também são exibidos no Tableau, nessa área do painel Dados. Você pode interagir com esses conjuntos nomeados da mesma forma que interage com outros conjuntos personalizados no Tableau.
- **Parâmetros** — Valores que podem ser usados como placeholders em fórmulas, ou substituir os valores constantes em campos calculados e filtros. Para obter mais informações, consulte [Criar parâmetros](https://help.tableau.com/current/pro/desktop/pt-br/parameters_create.htm).

**Observação:** Para fontes de dados de cubo, os campos são definidos explicitamente como dimensões ou medidas quando o banco de dados é criado. Para fontes de dados relacionais, o Tableau organiza automaticamente os campos. Por padrão, os campos contendo texto, data ou valores boolianos são dimensões, enquanto os campos contendo valores numéricos são medidas.

Por padrão, os nomes de campo definidos na fonte de dados aparecem no painel Dados. É possível renomear campos e nomes de membros, criar hierarquias e organizar os campos em grupos e pastas. Para obter detalhes, consulte [Editar configurações padrão para campos](https://help.tableau.com/current/pro/desktop/pt-br/datafields_fieldproperties.htm), [Organizar e personalizar campos do painel Dados](https://help.tableau.com/current/pro/desktop/pt-br/datafields_dwfeatures.htm) e [Criar hierarquias](https://help.tableau.com/current/pro/desktop/pt-br/qs_hierarchies.htm)

## Colunas se tornam campos de medida e de dimensão na exibição

As fontes de dados contêm campos. Para fontes de dados relacionais com as quais você se conecta, os campos são determinados pelas colunas de uma tabela ou exibição. Cada campo contém um único atributo de dados, como um nome de cliente, total de vendas, tipo de produto etc.

Para fontes de dados de cubo (multidimensionais), os campos são determinados pelas dimensões e medidas de um cubo. No Tableau, as fontes de dados de cubo são compatíveis apenas com o Windows.

Este é um exemplo de campos de uma planilha do Excel.

![Dados de exemplo.](/tableau/current/pt-br/pro/desktop/pt-br/Img/sample_data1.png)

Ao começar a criar uma visualização em uma planilha, essas colunas estarão disponíveis como campos do painel Dados. Para obter detalhes, consulte [Áreas do painel Dados](#Areas).

Cada campo tem um tipo de dados (que pode ser alterado se necessário) e uma função: dimensão discreta, dimensão contínua, medida discreta ou medida contínua. Para obter detalhes, consulte [Tipos de dados](https://help.tableau.com/current/pro/desktop/pt-br/datafields_typesandroles_datatypes.htm) e [Dimensões e medidas, azul e verde](https://help.tableau.com/current/pro/desktop/pt-br/datafields_typesandroles.htm).

Cada campo também inclui algumas configurações padrão, como uma agregação padrão. Para obter detalhes, consulte [Editar configurações padrão para campos](https://help.tableau.com/current/pro/desktop/pt-br/datafields_fieldproperties.htm) e [Agregação de dados no Tableau](https://help.tableau.com/current/pro/desktop/pt-br/calculations_aggregation.htm).

## Campos que o Tableau cria automaticamente

O painel Dados também pode conter vários campos não encontrados nos dados originais: Nomes de medida e Valores de medida, Número de registros, Latitude e Longitude.

### Nomes de medida e Valores de medida

- O campo Valores de medida contém todas as medidas nos dados, coletadas em um único campo com valores contínuos. Arraste os campos de medida individuais para fora do cartão Valores de medida para removê-los da exibição.
- O campo Nomes de medidas contém os nomes de todas as medidas nos dados, coletadas em um único campo com valores discretos.

Para obter mais detalhes sobre como usar Valores de medida e Nomes de medida em visualizações, consulte [Valores de medida e nomes de medida](https://help.tableau.com/current/pro/desktop/pt-br/datafields_understanddatawindow_meavalues.htm).

### Contagem de tabela

A partir do Tableau 2020.2, cada tabela em uma fonte de dados tem um campo Contagem, na forma de _NameofTable_(Count). O campo Contagem de tabelas é um campo calculado e gerado automaticamente.

COUNT da tabela = SUM do número de registros por tabela

Para ver a contagem de uma tabela, arraste o campo Contagem para a exibição. Para ver a contagem de todas as tabelas, selecione o campo Contagem de cada tabela e clique na Tabela de texto em Mostre-me.  

Você não pode criar cálculos em cima do campo de Contagem de uma tabela, e é apenas agregado.

### Número de registros (antes da versão 2020.2)

Você pode ver um campo Número de registros se ele estiver sendo usado em uma exibição de uma versão anterior do Tableau.

Nas versões do Tableau anteriores a 2020.2, o campo Número de registros é um campo gerado e calculado automaticamente que é simplesmente definido como 1. Esse número é associado a cada linha da fonte de dados. Adicionar o campo Número de registros à exibição resulta na exibição da soma de todas as linhas de uma fonte de dados (o número de registros). É possível usar o campo Número de registros para obter contagens rápidas dos valores de várias dimensões. Visualizar o Número de registros pode ajudar a determinar se as uniões de dados estão funcionando como esperado.

### Latitude e Longitude (gerada)

Quando o Tableau interpreta campos como dados geográficos, ele faz a codificação geográfica automática dos dados e inclui os campos Latitude (gerada) e Longitude (gerada). É possível usar esses campos para sobrepor dados em mapas dinâmicos. Para obter mais informações sobre como usar esses campos e as práticas recomendadas para a criação de mapas no Tableau, consulte [Mapas e Análise de dados geográficos no Tableau](https://help.tableau.com/current/pro/desktop/pt-br/maps.htm) [Atribuir funções geográficas](https://help.tableau.com/current/pro/desktop/pt-br/maps_geographicroles.htm), [Dados de localização que o Tableau suporta para a criação de exibições de mapa](https://help.tableau.com/current/pro/desktop/pt-br/maps_data.htm),

## Executar tarefas comuns no painel Dados

**Para selecionar uma conexão de fonte de dados para análises**, clique no nome da conexão da fonte de dados no painel Dados. Para obter mais detalhes, consulte [Navegar em fontes de dados no painel Dados](https://help.tableau.com/current/pro/desktop/pt-br/multipleconnections_navigateconnections.htm).

![Um painel Dados que mostra a fonte de dados conectada.](/tableau/current/pt-br/pro/desktop/pt-br/Img/environment_datapane_selectds.png)

Para exibir um menu de contexto para a fonte de dados, selecione Dados no menu superior e clique na fonte de dados na lista. Para obter mais informações, consulte [Editar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/howto_connect.htm).

Para pesquisar campos no painel Dados, clique no ícone de lente de aumento e, depois, digite na caixa de texto. Para obter mais detalhes, consulte [Localizar campos](https://help.tableau.com/current/pro/desktop/pt-br/datafields_dwfeatures.htm#Find).

Para visualizar dados subjacentes, clique no ícone Exibir dados na parte superior do painel Dados.

![O ícone Exibir dados.](/tableau/current/pt-br/pro/desktop/pt-br/Img/View_Data_Icon.png)

Para obter mais informações, consulte [Visualizar dados subjacentes](https://help.tableau.com/current/pro/desktop/pt-br/inspectdata_viewdata.htm).

![Uma janela Exibir dados que mostra os dados subjacentes na visualização.](/tableau/current/pt-br/pro/desktop/pt-br/Img/environ_workspace_datawindow2.png)

Quando o Tableau classificar incorretamente um campo como uma dimensão ou medida, é possível convertê-lo e alterar a sua função.

**Para converter uma medida em dimensão**, arraste-a acima da linha cinza até onde houver outras dimensões no painel **Dados**. Para obter mais detalhes, consulte [Converter uma medida em uma dimensão](https://help.tableau.com/current/pro/desktop/pt-br/datafields_typesandroles_convertdimtomeas.htm).

## Mudar campos de dados para atender às suas necessidades

Quando um campo é arrastado para dentro da exibição, ele exibe determinadas configurações e características padrão. É possível personalizar um campo que já está na exibição, somente para aquela instância do campo. Ou é possível alterar suas configurações no painel Dados para fazer com que o campo use essas configurações.

Controle definição de um campo na exibição de acordo com a forma que deseja trabalhar com os dados do campo.

Observação: para alterar as configurações padrão de um campo, antes de arrastá-lo para a exibição, clique com o botão direito do mouse (clique pressionando a tecla Control no Mac). Em seguida, é possível editar suas configurações e propriedades padrão no menu de contexto.

Para obter detalhes sobre as várias maneiras de personalizar os campos no painel Dados, consulte [Organizar e personalizar campos do painel Dados](https://help.tableau.com/current/pro/desktop/pt-br/datafields_dwfeatures.htm) e [Editar configurações padrão para campos](https://help.tableau.com/current/pro/desktop/pt-br/datafields_fieldproperties.htm).

## Dados relacionais versus dados de cubo

O painel Dados de uma fonte de dados relacional e de cubo é mostrado a seguir. Observe que os painéis têm essencialmente a mesma aparência para as duas fontes de dados porque os campos são organizados em dimensões e medidas. Entretanto, a fonte de dados de cubo contém hierarquias para dimensões. Por exemplo, note que a dimensão Funcionário no painel Dados de cubo contém membros hierárquicos, como Nome do gerente Departamento de funcionários.

As fontes de dados relacionais não têm hierarquias internas. No entanto, as fontes de dados relacionais frequentemente têm dimensões relacionadas que apresentam uma hierarquia inerente. Por exemplo, uma fonte de dados pode ter campos para País, Estado e Cidade. Esses campos podem ser agrupados em uma hierarquia chamada Local. Para reunir hierarquias relacionais, basta arrastar e soltar no painel Dados. Para obter mais detalhes, consulte [Criar hierarquias](https://help.tableau.com/current/pro/desktop/pt-br/qs_hierarchies.htm).

**Observação:** No Tableau, as fontes de dados de cubo (multidimensionais) são compatíveis apenas com o Windows.

![Dois painéis de dados lado a lado. Um lista todas as dimensões, e o outro mostra as dimensões agrupadas.](/tableau/current/pt-br/pro/desktop/pt-br/Img/schema4.png)

O painel Dados com dados relacionais (imagem da esquerda) versus dados de cubo (imagem da direita)

É possível expandir ou recolher hierarquias nos painéis Dados de cubo e relacionais ao clicar na seta. Você também pode ocultar todos os painéis Dados clicando no botão de minimização ![Entenda o ícone da janela Dados, representado por duas pontas de seta, uma apontando para cima e a outra apontando para baixo.](/tableau/current/pt-br/pro/desktop/pt-br/Img/datafields_understanddatawindow_relational1.png) no canto superior direito do painel Dados.

Para mais informações sobre fontes de dados de cubo, consulte [Fontes de dados de cubo](https://help.tableau.com/current/pro/desktop/pt-br/cubes.htm).