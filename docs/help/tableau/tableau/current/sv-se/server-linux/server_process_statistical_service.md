---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 492d8ac06a4ae626428e86afb094311df308aa957a7f7957224d231abd697672
title: Tableaus statistiska tjänst
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_process_statistical_service.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_process_statistical_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9f285d8252754be089d49136c1939eb7b5ae42f0a8c5d3b9a8c7d5cb375ac9ef
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[Hoppa till huvudinnehåll](#main-content)

# Tableaus statistiska tjänst

Tableaus statistiska tjänst hanterar den statistiska motorn bakom Förklara data och prediktiva modelleringsfunktioner på Tableau Server. Den här tjänsten finns i Tableau Server 2022.1 till och med 2023.1.x.

**Obs!** Statistiktjänsten fasades ut i version 2023.3.0 och visas inte längre på statussidan eller i utdata från kommandot tsm status.

## Serverkonfiguration

Tableaus statistiska tjänst installeras automatiskt på alla noder där VizQL installeras.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Process</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Tableau Statistical Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status för  Tableau Statistical Service-processen syns på statussidan och kan visas med hjälp av TSM CLI. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som genereras av processen  Tableau Statistical Service finns i <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>statsservice</code>. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</td></tr></tbody></table>

## Konsekvens om Tableaus statistiska tjänst slutar fungera

Om Tableaus statistiska tjänst slutar fungera kommer Förklara data att vara otillgängligt och vyer som innehåller beräkningar med de prediktiva funktionerna MODEL\_PERCENTILE och MODEL\_QUANTILE kommer inte återges.

## Prestanda

Vid ökad användning av Förklara data eller prediktiva modelleringsfunktioner i Tableau Server kan det vara till hjälp att installera ytterligare instanser av Tableaus statistiska tjänst på noder som kör VizQL. Mer information om att konfigurera topologin för en Tableau Server\-nod finns i [Konfigurera noder](https://help.tableau.com/current/server-linux/sv-se/config_nodes.htm).

## Loggfiler

Statistical Service skapar två uppsättningar loggfiler:

- `control_statsservice*.log`: Dessa loggar innehåller information om hur tjänsten startas och aktiveras.
- `stdout_statsservice_*.log`: Dessa loggar innehåller information om status och fel.

Mer information finns i [Tableau-serverloggar och lagringsplatser för loggfiler](https://help.tableau.com/current/server-linux/sv-se/logs_loc.htm).