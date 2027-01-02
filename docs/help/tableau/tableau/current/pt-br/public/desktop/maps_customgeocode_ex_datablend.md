---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: df01fc2609f1c6a4a2fa14a3e28fdf54b6e0981e67ab70eee4ea6d02861499b2
title: Combinação dos dados geográficos
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/maps_customgeocode_ex_datablend.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/maps_customgeocode_ex_datablend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 866028444348ed2f032b2d2d45971279a5b3094cc62828573e2f43b1dc268cc9
description: Example of blending geographic data to plot custom locations on a map.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Combinação dos dados geográficos

Este exemplo demonstra como combinar os dados geográficos no Tableau usando duas pequenas fontes de dados de exemplo. Siga as etapas neste tópico para saber como criar um arquivo que define os seus dados geográficos, combinar duas fontes de dados e criar uma visualização de mapa usando as duas fontes de dados.

A exibição inserida a seguir mostra os famosos teatros ao redor do mundo, e foi criada ao misturar dados geográficos com outra fonte de dados. Focalize nas marcas na exibição para ver as informações sobre cada teatro. Se você deseja seguir as etapas neste tópico, clique em Download na exibição abaixo e, depois, selecione Pasta de trabalho do Tableau. Isso abrirá a exibição no Tableau Desktop.

## Etapa 1: criar um arquivo que define os seus dados geográficos

Quando você tiver uma fonte de dados que contém informações geográficas sem a codificação geográfica automática no Tableau, o primeiro passo é criar uma segunda fonte de dados que define os valores de latitude e longitude para essa informação. Em seguida, você vai se conectar a este arquivo no Tableau Desktop e combiná-lo à sua fonte de dados original.

Crie uma segunda fonte de dados com as informações a seguir:

- **Coluna de nome geográfico**: esta coluna inclui qualquer informação geográfica que você queira plotar em uma visualização de mapa e que normalmente corresponda a um nome da coluna geográfica nos seus dados originais. Por exemplo, se sua fonte de dados original tiver uma coluna chamada Endereço, a sua segunda fonte de dados também deverá ter uma coluna chamada Endereço. Os dados nessa coluna seriam, então, todos os endereços que você deseja plotar em uma visualização de mapa.
    
    Se a coluna não corresponder ao nome da coluna geográfica na sua fonte de dados original, será preciso editar as relações entre suas duas fontes de dados no Tableau Desktop. Para obter mais informações, consulte a [Etapa 3](#Step3).
    
    Finalmente, esta coluna não deve corresponder aos nomes de qualquer função geográfica já presente no Tableau, como **Condado/Município**, **Código de área** ou **CBSA/MSA**.
    
    **Observação:** os dados nessa coluna podem ser cadeias de caracteres ou números. Entretanto, se os seus locais forem números, especialmente números com zeros à esquerda (por exemplo, 00501), certifique-se de que o tipo de dados do campo esteja definido para Cadeia de caracteres no Tableau. Para obter mais informações, consulte [Tipos de dados](https://help.tableau.com/current/public/desktop/pt-br/datafields_typesandroles_datatypes.htm).
- **Colunas de latitude e longitude**: os valores nestas colunas precisam estar em graus decimais (por exemplo, 47.651808, -122.356881).

Abaixo encontra-se um exemplo de fonte de dados original com localizações geográficas e uma segunda fonte de dados que define essas localizações geográficas.

<table><colgroup><col><col></colgroup><tbody><tr><td><b>Fonte de dados original</b></td><td><b>Segunda fonte de dados</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/blend_geodata2.png" alt="Parte de uma tabela sobre cinemas com os seguintes cabeçalhos de coluna: nome, assentos estimados e endereço."></td><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/blend_geodata1.png" alt="Uma parte de uma tabela com os seguintes cabeçalhos de coluna: endereço, latitude e longitude."></td></tr></tbody></table>

## Etapa 2: conectar-se às fontes de dados

1. Conecte-se à fonte de dados original.
2. Conecte-se à fonte de dados que define os seus dados geográficos.
    
    ![Painel de dados mostrando as dimensões de nome, endereço da rua e nomes de medidas.](/tableau/current/pt-br/public/desktop/pt-br/Img/blend_geodata3.png)

## Etapa 3: editar relacionamentos

(Opcional) Se as duas fontes de dados compartilharem os mesmos nomes de coluna, seus dados se combinarão automaticamente quando você adicionar campos à exibição. No entanto, se o arquivo criado para definir os seus dados geográficos não compartilhar o mesmo nome de coluna, como os dados geográficos em sua fonte de dados original, você terá de criar um relacionamento entre esses dois campos, usando a opção de Editar relacionamentos. Para obter mais informações sobre como editar os relacionamentos, consulte [Combinar os dados](https://help.tableau.com/current/public/desktop/pt-br/multiple_connections.htm#step4relationships).

### Etapa 4: traçar os dados em uma visualização de mapa

1. No painel Dados, selecione uma segunda fonte de dados que defina os seus dados geográficos. Em Medidas, atribua a função geográfica Latitude para o campo Latitude e a função geográfica Longitude para o campo Longitude. Para obter mais informações, consulte [Atribuir funções geográficas](https://help.tableau.com/current/public/desktop/pt-br/maps_geographicroles.htm).
    
    ![Atribua funções geográficas a campos.](/tableau/current/pt-br/public/desktop/pt-br/Img/blend_geodata4.gif)
2. No painel Dados, selecione a fonte de dados original e arraste o campo que deseja plotar no mapa para **Detalhe** no cartão **Marcas**.
    
    ![Arraste um campo de dimensão para detalhes.](/tableau/current/pt-br/public/desktop/pt-br/Img/blend_geodata5.gif)
    
    **Observação:** este campo deve ter um tipo de dados de cadeia de caracteres e deve ser uma dimensão. Para obter mais informações sobre como alterar o tipo de dados de um campo, consulte [Tipos de dados](https://help.tableau.com/current/public/desktop/pt-br/datafields_typesandroles_datatypes.htm).
3. No painel Dados, selecione a segunda fonte de dados e, em seguida, clique duas vezes em Latitude e Longitude para adicioná-las às divisórias Colunas e Linhas.
    
    O ícone de link ![Um ícone de elo de corrente laranja avermelhado.](/tableau/current/pt-br/public/desktop/pt-br/Img/blend_geodata8.png) indica que o campo de Endereço está junto ao campo de Endereço na fonte de dados original. O ícone de link ![Um ícone de elo de corrente azul quebrado.](/tableau/current/pt-br/public/desktop/pt-br/Img/blend_geodata9.png) indica que o campo de Endereço não está junto do campo de Endereço na fonte de dados original.
    
    ![Um painel de dados exibe dois conjuntos de dados, dimensões e opções para filtragem e classificação.](/tableau/current/pt-br/public/desktop/pt-br/Img/blend_geodata6.png)

A exibição está agora completa. Cada marca representa um endereço da fonte de dados original.

![Um mapa-múndi com marcadores azuis indicando latitude e longitude médias.](/tableau/current/pt-br/public/desktop/pt-br/Img/blend_geodata7.png)

## Consulte também

[Combinação de dados x Codificação geográfica personalizada](https://help.tableau.com/current/public/desktop/pt-br/maps_customgeocode_datablend.htm)