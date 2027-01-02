---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3454e2b70cc9c9e9864ff7ee47719fd0711d5b9a32482795156196150bd0c8eb
title: Armazenamento de mapas
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/public/desktop/maps_offline.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/pt-br/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 448cb8ba8ad5e06cddfbb282ca947e14162be719ff53aef5f2de9bc56011281a
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Armazenamento de mapas

Ao criar visualizações de mapa usando o provedor de mapas on-line, o Tableau armazena as imagens que compõem o mapa em um cache. Dessa forma, enquanto você dá continuidade à sua análise, não é necessário aguardar a recuperação dos mapas. Além disso, com o armazenamento de mapas, você pode executar uma determinada quantidade de trabalhos enquanto está offline. Para obter mais informações, consulte [Selecionar mapas em segundo plano](https://help.tableau.com/v0.0/public/desktop/pt-br/maps_mapsources.htm).

O cache para os mapas é armazenado com os arquivos temporários da Internet e pode ser apagado a qualquer momento, excluindo os arquivos temporários do seu navegador.

As imagens e legendas de mapas armazenadas permanecerão válidas por 30 dias. Após esse período, o Tableau não usará a imagem armazenada e exigirá que você se reconecte e busque um mapa atualizado. Isso evita que as imagens de mapas fiquem desatualizadas.