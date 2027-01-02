---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 67c9e6585364c2d4c2219738db93dd7ef4cced05ea148b7c9a57ad51f6ac6c19
title: Tableau Server - Service voor databroneigenschappen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server_process_data-source_service.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server_process_data-source_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9f7b03de1c2bb93ed95df56f9ad516d6ce5085f38c3dbf0a4b82cf54f7742e95
description: Understand the Tableau Server Data Source Properties service.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server - Service voor databroneigenschappen

De service voor databroneigenschappen van Tableau Server, geïntroduceerd in versie 2020.1.0, biedt metadata voor gepubliceerde databronnen van de toepassingsserver (VizPortal) aan clientservices zoals Data opvragen.

> [!WARNING]
> 
> **Opmerking**: De functie Data opvragen van Tableau is in februari 2024 buiten gebruik gesteld in Tableau Cloud en in Tableau Server versie 2024.2.

Er is één instantie van de service voor databroneigenschappen geconfigureerd op het eerste knooppunt van Tableau Server. U kunt extra instanties toevoegen op het eerste knooppunt of op andere knooppunten in een installatie met meerdere knooppunten. U moet minimaal één instantie van de service voor databroneigenschappen configureren op elk knooppunt met een instantie van toepassingsserver.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Service voor databroneigenschappen</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De status van de service voor databroneigenschappen is zichtbaar op de statuspagina en vanaf de opdrachtregel met behulp van de opdracht<code> tsm status -v</code>. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggen</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Logboeken gegenereerd door de service voor databroneigenschappen bevinden zich in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>tdsservice</code>. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</td></tr></tbody></table>

## Logboekbestanden voor de service voor databroneigenschappen

De service voor databroneigenschappen maakt twee sets logboekbestanden:

- `control-tdsservice*.log`. Deze logboeken bevatten informatie over het opstarten en inschakelen van de service.
- `tdsservice_*.log`. Eventuele fouten of problemen worden hier gelogd.

Zie [Momentopnamen van logboekbestanden (archieflogboeken)](https://help.tableau.com/current/server-linux/nl-nl/logs_archive.htm) voor meer informatie.

## De service voor databroneigenschappen in een cluster met meerdere knooppunten

Hoe u de service voor databroneigenschappen in een cluster met meerdere knooppunten configureert, is afhankelijk van de manier waarop u uw knooppunten configureert. In iedere installatie van Tableau Server moet ten minste één instantie van de opslagplaats aanwezig zijn. Daarnaast moet u minimaal één exemplaar van Eigenschappen databron configureren op elk knooppunt dat is geconfigureerd met de toepassingsserver (VizPortal).