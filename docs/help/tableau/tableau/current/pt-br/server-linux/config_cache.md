---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1eb1f3716e7b47b0044c34a092f673d695770b1f677a6d8b96cdff91a6775e3a
title: Configurar cache de dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/config_cache.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/config_cache.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cffe6080b4559a9f715f00487f04220482921b6ec53e3371ef44a9fad20a5193
description: Configure the Tableau Server data cache to balance data freshness against performance.
---
[Pular para o conteúdo principal](#main-content)

# Configurar cache de dados

As exibições publicadas no Tableau Server são interativas e, às vezes, têm uma conexão ativa com um banco de dados. Como os usuários interagem com as exibições em um navegador da Web, os dados que são consultados são armazenados em um cache. As visitas subsequentes extrairão os dados desse cachê, se ele estiver disponível. Por padrão, o Tableau Server colocará em cache e reusará os dados pelo maior de tempo possível. Se desejar, altere esse comportamento configurando as opções de cache usando o comando `[tsm data-access caching set](https://help.tableau.com/current/server-linux/pt-br/cli_data-access.htm#caching-set)`.

1. Execute este comando:
    
    `tsm data-access caching set -r <value>`
    
    Em que <value> é uma destas opções:
    
    - **cadeia de caracteres pequena ou vazia (“ )**. Esse é o valor padrão e indica que o Tableau Server deve configurar o cache e sempre usar dados armazenados em cache, quando disponíveis.
    - <value>. "<value>" especifica o número máximo de minutos que os dados devem ser colocados em cache.
    - **sempre** ou **0** (zero). Esses valores indicam que o Tableau Server deve sempre obter os dados mais recentes e que o cache deve ser atualizado sempre que uma página for recarregada.
2. Aplique as alterações com o comando `tsm pending-changes apply`. Isto reiniciará o Tableau Server.