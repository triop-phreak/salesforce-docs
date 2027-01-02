---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8f642a9067177dd7af708bffc736ef5de4f835da13422f1ac826f4df501cfc89
title: Combinação de dados x Codificação geográfica personalizada
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/maps_customgeocode_datablend.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/maps_customgeocode_datablend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 17747101e4cbff9023235129f279e6fd39432cbeb4ca8bc88c1ab22584077bf2
description: Compare data blending and custom geocoding for plotting your own locations on a map.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Combinação de dados x Codificação geográfica personalizada

Se você tiver localizações geográficas em seus dados que não são codificadas geograficamente no Tableau, há duas maneiras de traçá-las em uma visualização de mapa: com combinação de dados e codificação geográfica personalizada. A combinação de dados e a codificação geográfica personalizada permitem que você trace suas próprias localizações em um mapa. A combinação de dados é mais fácil de ser configurada e você pode trabalhar com os dados de qualquer fonte de dados. A codificação geográfica personalizada permite que você adicione a funções existentes e crie hierarquias. A codificação geográfica personalizada pode ser mais fácil de usar quando estiver configurada e for importada.

Este tópico explica a diferença entre a união de informações geográficas a outras fontes de dados e a importação de codificação geográfica personalizada ao Tableau.

A seguir, está uma rápida comparação entre combinação de dados e codificação geográfica personalizada.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"><col class="Column-Column1"><col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>Recurso</b></td><td class="BodyE-Column1-Body1"><b>Combinação de dados</b></td><td class="BodyD-Column1-Body1"><b>Codificação geográfica personalizada</b></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Plotar seus próprios locais em uma visualização de mapa</td><td class="BodyE-Column1-Body2">Sim</td><td class="BodyD-Column1-Body2">Sim</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Usar qualquer dado</td><td class="BodyE-Column1-Body1">Sim</td><td class="BodyD-Column1-Body1">Não, somente arquivos de texto</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Adicionar novas funções geográficas</td><td class="BodyE-Column1-Body2">Não</td><td class="BodyD-Column1-Body2">Sim</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Adicionar a uma função geográfica existente</td><td class="BodyE-Column1-Body1">Não</td><td class="BodyD-Column1-Body1">Sim</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Criar novas hierarquias geográficas</td><td class="BodyE-Column1-Body2">Não</td><td class="BodyD-Column1-Body2">Sim</td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1">Pode ser reutilizado para outras pastas de trabalho</td><td class="BodyB-Column1-Body1">Não</td><td class="BodyA-Column1-Body1">Sim</td></tr></tbody></table>

## Combinação de dados

A combinação de dados é a maneira mais fácil de traçar seus dados em uma visualização de mapa. A combinação de dados funciona muito bem se você estiver adicionando um único nível de informação geográfica com uma latitude e longitude. É possível usar qualquer fonte de dados, diferentemente da Codificação geográfica personalizada, na qual você pode usar somente os arquivos de texto. É possível compartilhar a fonte de dados geográfica com outras pastas de trabalho no Tableau Server. Também é possível aumentar o desempenho do seu mapa ao criar uma extração que contenha somente seus dados de geocodificação.

A seguir, encontra-se um procedimento de alto nível para mistura de dados geográficos. Para obter um exemplo mais detalhado, consulte [Combinação dos dados geográficos](https://help.tableau.com/current/public/desktop/pt-br/maps_customgeocode_ex_datablend.htm).

### Para combinar dados geográficos

1. Crie uma fonte de dados que define os seus dados geográficos.
2. No Tableau Desktop, conecte-se aos dados originais que você deseja mapear e, em seguida, conecte-se à fonte de dados que define os seus dados geográficos.
3. Junte as duas fontes de dados. Para obter mais informações, consulte [Combinar os dados](https://help.tableau.com/current/public/desktop/pt-br/multiple_connections.htm).
4. Trace os dados em uma visualização de mapa.

## Codificação geográfica personalizada

A codificação geográfica personalizada é a maneira mais flexível para traçar seus dados em um mapa. A codificação geográfica personalizada é disponibilizada para todas as pastas de trabalho em um computador, após os dados dela serem importados. Os dados de codificação geográfica personalizada serão copiados para qualquer pasta de trabalho em pacote (.twbx) ou pasta de trabalho publicada que use uma função geográfica personalizada. Isto tornará as pastas de trabalho cerca de 40 MB maiores.

Se você atualizar o Tableau Desktop, é possível que precise atualizar sua codificação geográfica personalizada para aproveitar todas as correções de geocodificação no Tableau.

Na codificação geográfica personalizada, é possível usar colunas adicionais para definir maiores localizações geográficas. Por exemplo, se você estiver criando um conjunto da área de recenseamento nos EUA, pode ser necessário definir em quais condados dos EUA isto é aplicável. Você pode incluir colunas adicionais para definir maiores localizações geográficas no arquivo de importação.

Também é possível usar múltiplos arquivos para várias funções geográficas que têm uma relação de correspondência, ou seja, eles compartilham dados geográficos maiores, como país ou Estado/Província. Depois que os dados de codificação geográfica personalizada forem importados, você verá funções geográficas adicionais que podem ser atribuídas aos seus dados geográficos.

Por fim, a codificação geográfica personalizada permite que você adicione lugares adicionais à uma função geográfica existente, como a adição de novas cidades à função da cidade. Isso também permite que você defina uma hierarquia de funções geográficas que estendem as hierarquias internas (por exemplo, área de recenseamento em municípios), ou definem uma nova hierarquia (por exemplo, subterritórios nos territórios).

Para obter mais informações sobre a codificação geográfica personalizada, consulte [Codificar geograficamente as localizações que o Tableau não reconhece e plotá-las em um mapa](https://help.tableau.com/current/public/desktop/pt-br/custom_geocoding.htm).

## Consulte também

[Atribuir funções geográficas](https://help.tableau.com/current/public/desktop/pt-br/maps_geographicroles.htm)