---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4d4105ede028086dddcdd5b37be2b30ad714bbaac776187b3198c7fa4a055153
title: Tableau Server - Cacheserver
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/server_process_cache-server.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/server_process_cache-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 63057a331056f87a9c59dd87663ee5a6c0486992b048d2b6f6ea5e8dfe78c114
description: Understand the Tableau Server Cache Server process for query caching.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server - Cacheserver

De Cacheserver biedt een gedeelde externe querycache. Het is een cache van sleutel/waarde-paren die informatie van eerdere query's bevatten om toekomstige verzoeken te versnellen. Om Cacheserver maximaal beschikbaar te maken, configureert u een of meer Cacheserver-processen op meerdere knooppunten van het cluster.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Cache Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status van het proces  Cache Server  is zichtbaar op de statuspagina. Zie <a href="https://help.tableau.com/v0.0/server-linux/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggen</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Logboeken gegenereerd door het proces  Cache Server  bevinden zich in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>cacheserver</code>. Zie <a href="https://help.tableau.com/v0.0/server-linux/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</td></tr></tbody></table>

Wat gebeurt er als het Cacheserver-proces uitvalt? De gevolgen zijn relatief mild. Tableau Server werkt nog steeds, maar acties kunnen langer duren omdat er geen gecachete resultaten beschikbaar zijn. Naarmate de query's opnieuw worden uitgevoerd, wordt de opnieuw opgestarte Cacheserver opnieuw gevuld, wat uiteindelijk de processen voor eindgebruikers versnelt. Cacheserver heeft feitelijk geen invloed op de beschikbaarheid, maar wel op verschillende prestatiescenario's voor eindgebruikers.

Om de impact op de gebruikersprestaties te beperken, kunt u meerdere processen van dit type in het cluster uitvoeren. Wij raden u aan om maximaal zes cacheserverinstanties te installeren en elk knooppunt te beperken tot maximaal twee. Uit onze tests blijkt dat het installeren van meer dan zes cacheserverinstanties in een Tableau Server-installatie geen verbetering oplevert en zelfs een negatieve invloed op de prestaties kan hebben.

Een mislukt Cacheserver-proces wordt automatisch opnieuw opgestart. Zolang de computer zelf verder in goede staat is, wordt het Cacheserver-proces opnieuw opgestart.