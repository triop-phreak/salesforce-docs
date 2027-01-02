---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 89e844b88279c69d1bc63240d3035deb7b38ed96e7edb794e952cb7c1faf26b0
title: Konfigurera cachelagring av data
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/config_cache.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/config_cache.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3be94c8517d9889390f4d8399ef54e41af50871410e00fd1d59c01c0e5a7b384
description: Configure the Tableau Server data cache to balance data freshness against performance.
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera cachelagring av data

Vyer som publiceras till Tableau Server är interaktiva och har ibland en liveanslutning till en databas. Allt eftersom användare interagerar med vyerna i en webbläsare lagras den data som efterfrågas i en cachelagring. Efterföljande besök hämta sedan data från den här cachelagringen, om den är tillgänglig. Som standard cachelagrar och återanvänder Tableau Server data så länge som möjligt. Du kan ändra det här beteendet genom att konfigurera alternativet för cachelagring med kommandot `[Cachelagringsuppsättning för tsm data-access](https://help.tableau.com/v0.0/server/sv-se/cli_data-access.htm#caching-set)`.

1. Kör det här kommandot:
    
    `tsm data-access caching set -r <value>`
    
    Där <value> är ett av dessa alternativ:
    
    - **low eller tom sträng (" )**. Det här är standardvärdet och indikerar att Tableau Server ska konfigurera cachelagringen och alltid använda cachelagrad data när den är tillgänglig.
    - <value>. ”<Value>” anger det maximala antalet minuter som data ska cachelagras.
    - **always** (alltid) eller **0** (noll). Dessa värden indikerar att Tableau Server alltid bör få den senaste informationen och att cachelagringen ska uppdateras varje gång en sida laddas om.
2. Tillämpa ändringar med kommandot `tsm pending-changes apply`. Detta startar om Tableau Server.