---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4f37924f30e3c3753feba38e901d8e76ea11154aaaf2ccea4637c81a7f5fa5dd
title: Tableau Server tjänst för interna datakällsegenskaper
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_process_internal-data-source_service.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_process_internal-data-source_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 489e9dc62f9f0a13f2c4786feacac554f64ded9c2bab9cfb0461f4fa6f743b9c
description: Understand the Tableau Server Internal Data Source Properties service.
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Server tjänst för interna datakällsegenskaper

Tableau Server tjänst för interna datakällsegenskaper introducerades i version 2020.1.0 och kommunicerar med tjänst för datakällsegenskaper. Den hanteras internt av Tableau Server och kan inte konfigureras av en administratör.

En instans av tjänst för interna datakällsegenskaper konfigureras automatiskt på alla noder som har en instans av tjänst för datakällsegenskaper.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Process</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Tjänst för interna datakällsegenskaper</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status för tjänst för interna datakällsegenskaper visas på statussidan och från kommandoraden med hjälp av kommandot<code> tsm status -v</code>. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som skapas av tjänsten för interna datakällsegenskaper finns i <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>tdsnativeservice</code>. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</td></tr></tbody></table>

## Loggfiler för tjänst för interna datakällsegenskaper

Tjänst för interna datakällsegenskaper skapar två uppsättningar loggfiler:

- `control-tdsnativeservice_*.log`. Dessa loggar innehåller information om hur tjänsten startas och aktiveras.
- `nativeapi_tdsnativeservice_*.log`. Eventuella fel eller problem loggas här.

Mer information finns i [Ögonblicksbilder av loggfiler (arkivloggar)](https://help.tableau.com/current/server-linux/sv-se/logs_archive.htm).

## Tjänst för interna datakällsegenskaper i ett kluster med flera noder

En instans av tjänst för interna datakällsegenskaper läggs till i alla noder som har en instans av tjänst för datakällsegenskaper konfigurerad. Eftersom tjänst för interna datakällsegenskaper hanteras internt av Tableau finns det inget som en administratör kan konfigurera relaterat till tjänsten.