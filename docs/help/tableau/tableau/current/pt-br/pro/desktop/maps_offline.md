---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 40c58cc0421d14c4df03b9ee262edb219bc4c4c25d3b6fdbb8510bcb833ab005
title: Armazenamento de mapas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/maps_offline.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 649fd707741434f3ce5dc0b5f43398053adc81edba7f796e6d0c32e484a4a392
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Armazenamento de mapas

Ao criar visualizações de mapa usando o provedor de mapas on-line, o Tableau armazena as imagens que compõem o mapa em um cache. Dessa forma, enquanto você dá continuidade à sua análise, não é necessário aguardar a recuperação dos mapas. Além disso, com o armazenamento de mapas, você pode executar uma determinada quantidade de trabalhos enquanto está offline. Para obter mais informações, consulte [Selecionar mapas em segundo plano](https://help.tableau.com/current/pro/desktop/pt-br/maps_mapsources.htm).

O cache para os mapas é armazenado com os arquivos temporários da Internet e pode ser apagado a qualquer momento, excluindo os arquivos temporários do seu navegador.

As imagens e legendas de mapas armazenadas permanecerão válidas por 30 dias. Após esse período, o Tableau não usará a imagem armazenada e exigirá que você se reconecte e busque um mapa atualizado. Isso evita que as imagens de mapas fiquem desatualizadas.