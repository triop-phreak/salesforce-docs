---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3ac7217f1dfde1265ccda4db10bb531c9b1f9570a645d2b8d5d20f69adc6954c
title: Tipos de dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/datafields_typesandroles_datatypes.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/datafields_typesandroles_datatypes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ba35c59b0db4214a2487a7a7598972e70621d5f433bbaa7fd8db09fd9c8a6795
description: Understand and change field data types like integer, date, and string in Tableau.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Tipos de dados

Todos os campos em uma fonte de dados têm um tipo de dados. O tipo de dados reflete o tipo de informações armazenadas nesse campo; por exemplo, inteiros (410), datas (23/1/2025) e cadeias de caracteres (“Belgium”). O tipo de dados de um campo é identificado no painel **Dados** por um dos ícones mostrados a seguir.

## Ícones de tipos de dados no Tableau

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');border-left-style: solid;border-left-width: 1px;border-left-color: #000000;border-right-style: solid;border-right-width: 1px;border-right-color: #000000;border-top-style: solid;border-top-width: 1px;border-top-color: #000000;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: auto;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: auto;"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Ícone</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Tipo de dados</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/symbol_text.png" style="text-align: center;" alt="Valores de texto ou cadeia de caracteres."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valores de texto (cadeia de caracteres)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/symbol_date.png" style="text-align: center;" alt="Ícone Valores da data."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valores da data</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/symbol_datetime.png" alt="Valores de data e hora."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valores de data e hora</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/symbol_number.png" style="text-align: center;" alt="Valores numéricos."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valores numéricos (inteiro ou decimal)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/symbol_bool.png" style="text-align: center;" alt="Ícone booleano true."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valores booleanos (apenas relacionais)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/geoicon.png" style="text-align: center;" alt="Ícone de globo indicando que a função Geográfica foi aplicada ao campo."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valores geográficos (usados com mapas)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/symbol_imagerole.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Função de imagem (usada com URLs de link de imagem)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/Schema_Viewer_Group_Cluster_Discrete_25x20.png" style="width: 25;height: 20;" alt="Ícone de cluster do grupo de visualizador de esquema."></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Grupo de cluster (usado com <a href="https://help.tableau.com/current/public/desktop/pt-br/clustering.htm" target="_blank" class="xref">Encontrar clusters em dados</a>)</td></tr></tbody></table>

Você pode alterar o tipo de dados para um campo na página **Fonte de dados** ou no painel **Dados**.

## Alterar o tipo de dados para um campo na página Fonte de dados

Às vezes, o Tableau interpreta incorretamente o tipo de dados de um campo. Por exemplo, o Tableau pode interpretar um campo que contém datas como um tipo de dados inteiro, e não como um tipo de dados de data.

Você pode alterar o tipo de dados de um campo que era parte da fonte de dados original (ao contrário de um campo calculado criado no Tableau) na página **Fonte de dados**.

1. Clique no ícone de tipo de dados do campo (conforme mostrado na tabela acima).
2. Escolha um novo tipo de dados na lista suspensa:
    
    ![Menu suspenso de tipo de dados com opções de cadeia de caracteres e padrão selecionadas.](/tableau/current/pt-br/public/desktop/pt-br/Img/datatype0.png)

**Dica**: certifique-se de alterar os tipos de dados antes de criar um extrato. Caso contrário, seus dados podem não ser precisos. Por exemplo, se um campo de ponto flutuante na fonte de dados original é interpretado como um inteiro pelo Tableau, e você criar sua extração antes de alterar o tipo de dados do campo, o campo de ponto flutuante resultante no Tableau terá parte de sua precisão truncada.

Para mais informações sobre como alterar tipos de dados na página Fonte de dados, consulte [Página Fonte de dados](https://help.tableau.com/current/public/desktop/pt-br/environment_datasource_page.htm).

## Alterar o tipo de dados para um campo no painel Dados

Para alterar o tipo de dados de um campo no painel Dados, clique no ícone à esquerda do nome de campo e escolha o novo tipo de dados na lista suspensa.

![Um menu suspenso exibe os tipos de dados para um campo, com a cadeia de caracteres selecionada.](/tableau/current/pt-br/public/desktop/pt-br/Img/datatype2.png)

## Alterar o tipo de dados para um campo na exibição

Para alterar o tipo de dados em uma exibição, clique com o botão direito do mouse (clique pressionando a tecla Control, no Mac) no campo do painel Dados, selecione Alterar tipo de dados e escolha o tipo de dados apropriado na lista suspensa.

![menu suspenso com alterar tipo de dados selecionado e as subopções cadeia de caracteres e padrão selecionadas.](/tableau/current/pt-br/public/desktop/pt-br/Img/datatype1.png)

**Observação:** Às vezes, os dados em seu banco de dados são mais precisos do que os representados pelo Tableau. Quando você adicionar esses valores à exibição, um aviso de precisão aparecerá no canto direito da barra de status. Consulte [Informações da barra de status](https://help.tableau.com/current/public/desktop/pt-br/environment_workspace.htm#StatusBar).

## Tipos de dados mistos nos dados dos arquivos

A maioria das colunas em um arquivo do Microsoft Excel, do Microsoft Access ou CSV (valor separado por vírgulas) contém valores do mesmo tipo de dados (booleanos, datas, números ou texto). Quando você se conecta ao arquivo, o Tableau cria um arquivo na área apropriada do painel Dados para cada coluna. Valores de datas e texto são dimensões, e números são medidas.

Contudo, os arquivos aos quais você se conecta podem incluir colunas com uma mistura de tipos de dados, tais como números e texto, ou números e datas. Quando você se conecta ao arquivo, a coluna de valores mistos é mapeada para um campo com um único tipo de dados no Tableau. Portanto, uma coluna contendo números e datas pode ser mapeada como um tipo de dados de número (tornando-a uma medida) ou como um tipo de dados de data (neste caso, o Tableau a trata como uma dimensão).

O Tableau determina como mapear colunas de valor misto aos tipos de dados pelos tipos de dados das primeiras 10.000 linhas em uma fonte de dados do Excel e das primeiras 1.024 linhas em uma fonte de dados CSV. Por exemplo, se a maioria das primeiras 10.000 linhas forem valores de texto, a coluna inteira será mapeada para usar o tipo de dados de texto.

**Observação:** Células vazias também criam colunas de valores mistos porque sua formatação é diferente de texto, datas ou números.

Quando o Tableau determina um tipo de dados para cada campo, se os valores em um campo não corresponderem ao tipo de dados em questão, o Tableau trata o campo de uma dentre várias maneiras, dependendo do tipo de dados. Por exemplo, às vezes, o Tableau preenche estes campos com valores Nulos, conforme mostrado na tabela a seguir:

| Tipo de dados mapeado | Tratamento de outros tipos de dados no campo. |
| --- | --- |
| Texto | Datas e números são tratados como texto. Não são criados nulos. |
| Datas | O texto é tratado como nulo. Um número é tratado como o dia na ordem numérica a partir de 1/1/1900. |
| Números | O texto é tratado como nulo. Uma data é tratada como o número de dias desde 1/1/1900. |
| Booleano | Texto, datas e números são tratados como Nulos. |

Se o uso de campos baseados em colunas de valores mistos apresentar dificuldades durante a análise dos dados, você poderá executar uma das seguintes ações:

- Formatar células vazias na fonte de dados subjacente para que elas coincidam com o tipo de dados da coluna.
- Criar uma nova coluna que não contenha os valores mistos.