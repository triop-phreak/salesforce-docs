---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0db8871e346ded1332a8f3b6e1d9cb4bb2de187620d21f968f67ed4e2a121f97
title: Armazenamento de mapas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/maps_offline.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 24dc7fb453e2a8f69fc6a80c3d7fe356cc304e05da9e14f1a68cf5fd13d33600
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Armazenamento de mapas

Ao criar visualizações de mapa usando o provedor de mapas on-line, o Tableau armazena as imagens que compõem o mapa em um cache. Dessa forma, enquanto você dá continuidade à sua análise, não é necessário aguardar a recuperação dos mapas. Além disso, com o armazenamento de mapas, você pode executar uma determinada quantidade de trabalhos enquanto está offline. Para obter mais informações, consulte [Selecionar mapas em segundo plano](https://help.tableau.com/current/public/desktop/pt-br/maps_mapsources.htm).

O cache para os mapas é armazenado com os arquivos temporários da Internet e pode ser apagado a qualquer momento, excluindo os arquivos temporários do seu navegador.

As imagens e legendas de mapas armazenadas permanecerão válidas por 30 dias. Após esse período, o Tableau não usará a imagem armazenada e exigirá que você se reconecte e busque um mapa atualizado. Isso evita que as imagens de mapas fiquem desatualizadas.