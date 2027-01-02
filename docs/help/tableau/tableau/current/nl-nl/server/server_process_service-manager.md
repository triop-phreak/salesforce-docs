---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c52a74bec96a82644a0712db931bfc27f622eb5511562e44dbe221d2a29622ec
title: Tableau Server - Servicebeheer
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/server_process_service-manager.md
canonical_url: https://help.tableau.com/current/server/nl-nl/server_process_service-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0b3f0c9ff171b917b81117ac80c883b8a7597f3675c4467d190a62074bdd893e
description: Understand the Tableau Server Service Manager process.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server - Servicebeheer

Servicebeheer beheert de levenscyclus van de Tableau Server-bedrijfsprocessen:

- Gateway
- Opslagplaats en clustercontroller
- Bestandsarchief
- Toepassingsservice
- SAML-service
- Backgrounder
- Data Server
- VizQL Server
- Data-engine
- Cacheserver
- Zoeken en bladeren

Dit proces wordt tijdens de installatie automatisch geconfigureerd op elk knooppunt van het cluster.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Service Manager</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De status van het proces  Service Manager is niet zichtbaar op de statuspagina. Gebruik de TSM&nbsp;CLI om de status te bekijken. Zie <a href="https://help.tableau.com/current/server/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggen</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Logboeken gegenereerd door het proces  Service Manager bevinden zich in <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>tabsvc</code>. Zie <a href="https://help.tableau.com/current/server/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</td></tr></tbody></table>

Wat gebeurt er als een Servicebeheer-proces mislukt? Alle bedrijfsservices op dat knooppunt zullen dan ook mislukken. Afhankelijk van de services die op het knooppunt worden uitgevoerd, kan Tableau Server in een gedegradeerde staat worden uitgevoerd.

Servicebeheer start zichzelf automatisch opnieuw op als de machine zelf in goede staat is. Als Servicebeheer niet opstart op het knooppunt, kunt u proberen de services handmatig te starten door de volgende opdracht uit te voeren:

`sc start tabsvc_0`