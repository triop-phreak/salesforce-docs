---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0e7ce502d6ddd4fcf299a46fbafe932177d76a868136a99ea167bd6f208d5ac2
title: Belastningsutjämning för extraktfrågor
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/load_balancing_eq.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/load_balancing_eq.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4ce712629b802e5b7bf7431a853ce68ab1ff16d55fb77b4efe5107b5a7fb0573
description: Understand extract query load balancing improvements in Tableau Server.
products:
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Belastningsutjämning för extraktfrågor

I Tableau Server version 2020.2 och senare har belastningsutjämning för extraktbaserade frågor förbättrats och kan resultera i snabbare inläsningstider för extraktbaserade instrumentpaneler. Stora driftsättningar som är stora extraktvolymer och har en hög volym instrumentpanelsbelastningar kommer troligen gynnas mest, särskilt om Hyper körs på fristående noder. Mindre driftsättningar där Hyper körs på noder som delas med andra serverprocesser kan också få bättre prestanda.

Hyper loggar mängden resurser Hyper förbrukar på servern och tar även hänsyn till belastningen från andra Tableau-processer som körs på samma servernod. Baserat på den här informationen skickas extraktfrågor till en nod som har tillgängliga resurser för att bearbeta frågan. Förutom att utvärdera systemresurser ökar belastningsutjämnaren chansen för att noden som du dirigeras till redan har cachelagrat extraktet. Detta minskar antalet duplicerade extrakt över noder och förbättrar minnet och I/O-användningen.

Om du vill använda den här funktionen måste cacheserverprocessen vara aktiv. Du hittar mer information i [Tableau Server cacheserver](https://help.tableau.com/v0.0/server-linux/sv-se/server_process_cache-server.htm). Om cacheserverprocessen inte är aktiverad återgår belastningsutjämningen automatiskt till den tidigare funktionen.

Den här funktionen är aktiverad som standard. Om du vill inaktivera den använder du följande tsm-kommandon:

`tsm configuration set -k hyper_standalone.consistent_hashing.enabled -v false`

`tsm configuration set -k hyper_standalone.health.enabled -v false`

Tillämpa ändringarna med följande tsm-kommando: `tsm pending-changes apply`

Mer information finns i [Alternativ för tsm configuration set](https://help.tableau.com/v0.0/server-linux/sv-se/cli_configuration-set_tsm.htm).