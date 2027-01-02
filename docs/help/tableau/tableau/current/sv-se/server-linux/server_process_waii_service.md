---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3b0a7d1b1afe25e3c1b163127511656b7cec11ba5e6a16e6e84997315639bc5e
title: WAII-tjänst för Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_process_waii_service.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_process_waii_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9f61dd40300c54e69e43391d25b29a179add925bbedf4ba9242194b31edd1fa3
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[Hoppa till huvudinnehåll](#main-content)

# WAII-tjänst för Tableau Server

WAII-tjänsten installeras från och med Tableau Server 2026.3.0 och har stöd för funktionen för konversationsanalys för företagsanvändare.

WAII-tjänsten är tillgänglig om du har en Server+-licens.

**Viktigt:** Den här tjänsten kräver en specifik konfiguration av PostgreSQL (lagringsplatsen) och kan inte installeras eller aktiveras om detta saknas.Mer information finns i [Om Tableau Server och tillägget pgvector i PostgreSQL](https://help.tableau.com/current/server-linux/sv-se/server_repository_pgvector.htm).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Process</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Tableau Server WAII Service (<code>waiiservice</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Statusen för processen  Tableau Server WAII Service visas på statussidan och på TSM-kommandoraden med kommandot <code>tsm status -v</code>.Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som genereras av processen  Tableau Statistical Service finns i <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>waiiservice</code>.Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</td></tr></tbody></table>

## Konsekvens om WAII-tjänsten slutar fungera

Om WAII-tjänsten slutar fungera visar Tableau Agent på instrumentpaneler felmeddelanden och blir otillgänglig.

## Topologi och konfiguration

Som standard installeras WAII-tjänsten på den initiala noden, tillsammans med [Hyper HBI-tjänsten](https://help.tableau.com/current/server-linux/sv-se/server_process_hyper-hbi.htm).Vi rekommenderar att du flyttar de här tjänsterna till en annan nod (en som inte är värd för Tableaus administrationstjänst) och att de två samlokaliseras på samma nod.

Du är begränsad till en enda instans av WAII-tjänsten.Mer information om hur du konfigurerar topologin för en Tableau Server\-nod finns i [Konfigurera noder](https://help.tableau.com/current/server-linux/sv-se/config_nodes.htm).

## Rekommendationer för prestanda och skala

WAII-tjänsten kan vara processor- och minnesintensiv.Vi rekommenderar att du övervakar Tableau Server och justerar driftsättningen efter behov genom att isolera WAII- och Hyper HBI-tjänsterna på en separat nod eller genom att lägga till serverresurser.En nod med 64 GB RAM rekommenderas för ett stort kluster.