---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f49f1f049f2c538b86b8882d27403b579c6f0fd506245b6b63bebe5551c92d3e
title: Tableau Server - Gatewayproces
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server_process_gateway.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server_process_gateway.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 557db9f9c975f9f360de462541ade49050ba7dab72819daaba817cd0f6c5f36e
description: Understand the Tableau Server Gateway process based on Apache web server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server - Gatewayproces

Het gatewayproces van Tableau Server is een Apache-webservercomponent (`httpd.exe`).De rol van het proces is het verwerken van verzoeken aan de server van alle clients: Tableau Desktop, mobiele apparaten, een proxy, een loadbalancer, etc.

De server voert één instantie van het gatewayproces uit. U kunt er niet meer dan één per machine uitvoeren.U hebt een gatewayproces nodig op elk knooppunt met een instantie van VizQL Server of VizPortal.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Gateway</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status van de Gateway is zichtbaar op de statuspagina.Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggen</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Logboeken gegenereerd door de opslagplaats bevinden zich in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>httpd</code>.Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</td></tr></tbody></table>

## Poorttoewijzing

Standaard luistert het gatewayproces naar verzoeken op poort 80 (voor HTTP-verzoeken) en 443 (voor SSL-verzoeken).Wanneer u Tableau Server op een computer installeert, zorgt een deel van de serverconfiguratie ervoor dat deze poort in de firewall van de computer open is.Als op de computer een ander proces wordt uitgevoerd waarvoor poort 80 voor HTTP nodig is, kunt u de poorttoewijzing voor het gatewayproces tijdens de installatie wijzigen.(U kunt de SSL-/HTTPS-poort niet wijzigen.)

![De nummer van de standaardgatewaypoort is 80.](/tableau/current/nl-nl/server-linux/nl-nl/Img/config_setup_gw.png)

Als u de HTTP-poort na de installatie moet instellen, voert u de volgende TSM-opdracht uit, waarbij _knooppunt_ het knooppuntnummer (bijvoorbeeld `node1`) en _nn_ het nieuwe poortnummer voorstelt:

tsm topology set-ports --node-name _node_ --port-name gateway:primary --port-value _nn_

Als u Tableau Server uitvoert met een omgekeerde proxyserver, moet u andere poort- en hostgerelateerde instellingen op Tableau Server configureren.Zie [Proxy's en loadbalancers configureren voor Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/proxy.htm).

## Logboekbestanden voor het gatewayproces

Het gatewayproces maakt twee sets logboekbestanden:

- Activiteitenlogboeken.De naam voor deze logboekbestanden heeft de notatie `access._yy_mm_dd_hh_mm_ss_.log.`
- Foutlogboeken.Alle fouten worden vastgelegd in één bestand met de naam `error.log`.

Zie [Momentopnamen van logboekbestanden (archieflogboeken)](https://help.tableau.com/current/server-linux/nl-nl/logs_archive.htm) voor meer informatie.

## Gatewayprocessen in een cluster

Als uw serveromgeving over meerdere machines is verdeeld, kunt u op elk knooppunt van het cluster één gatewayproces uitvoeren.Het meest voorkomende scenario voor het uitvoeren van een gatewayproces op meerdere computers in het cluster is dat u een loadbalancer vóór het cluster plaatst.In dit scenario verdeelt de loadbalancer verzoeken naar gateways in het cluster.Als u een knooppunt offline moet halen (bijvoorbeeld om onderhoud aan dat knooppunt uit te voeren), kunt u de routering van de loadbalancer naar die machine uitschakelen.Zodra het onderhoud is voltooid, kunt u het knooppunt op de loadbalancer opnieuw inschakelen.

Er moet een gatewayproces op minimaal één computer in het cluster actief zijn.Als u het gatewayproces van de primaire server verwijdert, moet u ervoor zorgen dat een andere computer in het cluster het gatewayproces uitvoert.Zorg er ook voor dat de computer bereikbaar is voor clients.

Een instantie van het gatewayproces is vereist op elk knooppunt dat is geconfigureerd voor een van de volgende processen of services: VizQL Server, VizPortal of Tableau Prep Flow-authoring.

Als Tableau Server is geconfigureerd voor het gebruik van SSL, moet u ervoor zorgen dat het certificaat voor SSL-ondersteuning zich op dezelfde locatie bevindt op elke computer in het cluster waarop het gatewayproces wordt uitgevoerd.Zie [SSL configureren voor extern HTTP-verkeer naar en vanaf Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/ssl_config.htm) voor meer informatie over het gebruik van SSL.

Als de serverinstallatie een aangepast logo gebruikt, moet het logo op dezelfde locatie staan op elke computer waarop het gatewayproces wordt uitgevoerd.

Als u het poortnummer moet wijzigen waarop het gatewayproces is aangesloten, zoals eerder toegelicht, kunt u het dialoogvenster Configuratie gebruiken of de volgende opdracht uitvoeren voor elke werkcomputer waarop het gatewayproces wordt uitgevoerd:

tsm topology set-ports --node-name _node_ --port-name gateway:primary --port-value _nn_

## Aanvullende informatie

[Proxy's en loadbalancers configureren voor Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/proxy.htm)

[Een loadbalancer toevoegen](https://help.tableau.com/current/server-linux/nl-nl/distrib_lb.htm)