---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f1d6a9d5df3280f11daf7b6d1f039cfd279f89355f43b9cee924d62a5e27fda9
title: Tableau Server - Service voor interne databroneigenschappen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/server_process_internal-data-source_service.md
canonical_url: https://help.tableau.com/current/server/nl-nl/server_process_internal-data-source_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0e536ca6f828d6091cb21c9b099b418044872d6bd62bacd3690bde5932177536
description: Understand the Tableau Server Internal Data Source Properties service.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server - Service voor interne databroneigenschappen

De service voor interne databroneigenschappen van Tableau Server werd geïntroduceerd in versie 2020.1.0 en communiceert met de service voor databroneigenschappen. De service wordt intern beheerd door Tableau Server en kan niet door een externe beheerder worden geconfigureerd.

Er wordt automatisch een instantie van de service voor interne databroneigenschappen geconfigureerd op elk knooppunt dat een instantie van de service Eigenschappen databron bevat.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Service voor interne databroneigenschappen</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De status van de service voor interne databroneigenschappen is zichtbaar op de statuspagina en vanaf de opdrachtregel met behulp van de opdracht<code> tsm status -v</code>. Zie <a href="https://help.tableau.com/current/server/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggen</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Logboeken die door de service voor interne databroneigenschappen zijn gegenereerd, bevinden zich in <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>tdsnativeservice</code>. Zie <a href="https://help.tableau.com/current/server/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</td></tr></tbody></table>

## Logboekbestanden voor de service voor interne databroneigenschappen

De service voor interne databroneigenschappen maakt twee sets logboekbestanden:

- `control-tdsnativeservice_*.log`. Deze logboeken bevatten informatie over het opstarten en inschakelen van de service.
- `nativeapi_tdsnativeservice_*.log`. Eventuele fouten of problemen worden hier gelogd.

Zie [Momentopnamen van logboekbestanden (archieflogboeken)](https://help.tableau.com/current/server/nl-nl/logs_archive.htm) voor meer informatie.

## De service voor interne databroneigenschappen in een cluster met meerdere knooppunten

Er wordt één instantie van de service voor interne databroneigenschappen aan elk knooppunt toegevoegd dat een instantie van de service voor databroneigenschappen bevat. Omdat de service voor interne databroneigenschappen door Tableau zelf wordt beheerd, kan een beheerder de service niet aanpassen.