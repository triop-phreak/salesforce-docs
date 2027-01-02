---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 61d06aabe50551992f8d6c35be473f2bba8ab95818e5fa1e415497be4362d0bc
title: Tableau Server cacheserver
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_process_cache-server.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_process_cache-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1650ea284df134f39ed833dc2f27484e28136dfb36b5fdc1572a7352681fcb9d
description: Understand the Tableau Server Cache Server process for query caching.
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Server cacheserver

Cacheservern tillhandahåller en delad extern frågecache. Det är en cache med nyckel/värde-par som innehåller information från tidigare frågor för att snabba på framtida begäranden. Konfigurera en eller flera cacheserverprocesser på flera noder i klustret för att göra cacheservern högt tillgänglig.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Process</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Cache Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Statusen för processen  Cache Server  visas på statussidan. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som genereras av processen  Cache Server  finns i <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>cacheserver</code>. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</td></tr></tbody></table>

Vad händer när cacheserverprocessen är nere? Konsekvenserna är relativt begränsade. Tableau Server kommer fortfarande att fungera men åtgärderna kan ta något längre eftersom de inte har cachelagrade resultat tillgängliga. Allteftersom frågorna körs om fylls den omstartade cacheservern på vilket till slut snabbar på prestandan för slutanvändare. Cacheservern har i princip ingen inverkan på tillgänglighet, men den har en inverkan på olika prestandascenarion för slutanvändare.

Kör flera processer av den här typen över klustret för att minska påverkan på användarprestanda. Du bör inte installera fler än sex cacheserverinstanser och du bör begränsa varje nod till högst två. Våra tester visar att fler än totalt sex cacheserverinstanser i en Tableau Server-installation inte medför någon förbättring, utan det kan snarare ha en negativ inverkan på prestanda.

En misslyckad cacheserverprocess startas automatiskt om så länge datorn i övrigt är felfri.