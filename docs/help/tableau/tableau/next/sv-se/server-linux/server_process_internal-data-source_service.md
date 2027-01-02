---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b64c1c5940f0f34d1558b52f03664995eb8f531c0a35c26b875e91b845512901
title: Tableau Server tjänst för interna datakällsegenskaper
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/server_process_internal-data-source_service.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/server_process_internal-data-source_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee16a4fa470b71809c6c1da5de376124058be3a1a44898dae108a4919dbbd734
description: Understand the Tableau Server Internal Data Source Properties service.
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Server tjänst för interna datakällsegenskaper

Tableau Server tjänst för interna datakällsegenskaper introducerades i version 2020.1.0 och kommunicerar med tjänst för datakällsegenskaper. Den hanteras internt av Tableau Server och kan inte konfigureras av en administratör.

En instans av tjänst för interna datakällsegenskaper konfigureras automatiskt på alla noder som har en instans av tjänst för datakällsegenskaper.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Process</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Tjänst för interna datakällsegenskaper</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status för tjänst för interna datakällsegenskaper visas på statussidan och från kommandoraden med hjälp av kommandot<code> tsm status -v</code>. Mer information finns i <a href="https://help.tableau.com/v0.0/server-linux/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som skapas av tjänsten för interna datakällsegenskaper finns i <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>tdsnativeservice</code>. Mer information finns i <a href="https://help.tableau.com/v0.0/server-linux/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</td></tr></tbody></table>

## Loggfiler för tjänst för interna datakällsegenskaper

Tjänst för interna datakällsegenskaper skapar två uppsättningar loggfiler:

- `control-tdsnativeservice_*.log`. Dessa loggar innehåller information om hur tjänsten startas och aktiveras.
- `nativeapi_tdsnativeservice_*.log`. Eventuella fel eller problem loggas här.

Mer information finns i [Ögonblicksbilder av loggfiler (arkivloggar)](https://help.tableau.com/v0.0/server-linux/sv-se/logs_archive.htm).

## Tjänst för interna datakällsegenskaper i ett kluster med flera noder

En instans av tjänst för interna datakällsegenskaper läggs till i alla noder som har en instans av tjänst för datakällsegenskaper konfigurerad. Eftersom tjänst för interna datakällsegenskaper hanteras internt av Tableau finns det inget som en administratör kan konfigurera relaterat till tjänsten.