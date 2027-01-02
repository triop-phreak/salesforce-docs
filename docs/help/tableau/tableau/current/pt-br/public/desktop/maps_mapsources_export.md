---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5455428728f9908d141423f91cd0e364c04fe9dc77fdc1e3e43c271e9e43c028
title: Salvar uma fonte de mapa
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/maps_mapsources_export.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/maps_mapsources_export.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 83c0b953670942ab8b7876f2078be211645e22f0df9b0ae68102fe76ac662b80
description: Save a Mapbox map or WMS server as a Tableau map source (.tms) to share.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Salvar uma fonte de mapa

Após adicionar um mapa Mapbox ou servidor WMS à sua pasta de trabalho, você pode salvá-lo como uma fonte de mapa do Tableau (.tms).

Salvar um mapa Mapbox ou servidor WMS como uma fonte de mapa do Tableau, permite que você compartilhe o seu mapa com outros usuários, para que eles possam importá-lo rapidamente para suas próprias pastas de trabalho e usá-lo para criar novas visualizações de mapa. Para obter mais informações sobre a importação de Fontes de mapa do Tableau a uma pasta de trabalho, consulte [Importar uma fonte de mapa](https://help.tableau.com/current/public/desktop/pt-br/maps_mapsources_import.htm).

1. Selecione Mapa > Mapas em segundo plano > Serviços de mapa. Isso abre a caixa de diálogo Serviços de mapa.
2. Selecione o mapa que deseja salvar como uma fonte de mapa do Tableau e clique em Exportar. Isso abre a caixa de diálogo Conexão de exportação.
3. Digite um nome para o arquivo, escolha um local e clique em Salvar.

A fonte de mapa do Tableau inclui quaisquer configurações padrão de camada do mapa especificadas na pasta de trabalho. Por exemplo, a fonte de mapa conterá as camadas personalizadas de conjuntos de mapas que você especificou para serem exibidas por padrão. Para obter mais informações, consulte [Personalizar a aparência do seu mapa](https://help.tableau.com/current/public/desktop/pt-br/maps_options.htm#SetDefaultMapLayers) no tópico Definir camadas de mapa.

**Observação:** se você alterar as configurações padrão das opções de camada do mapa, será necessário exportar o mapa novamente para incluir as novas configurações no arquivo da fonte de mapa do Tableau.

## Consulte também:

[Selecionar mapas em segundo plano](https://help.tableau.com/current/public/desktop/pt-br/maps_mapsources.htm)