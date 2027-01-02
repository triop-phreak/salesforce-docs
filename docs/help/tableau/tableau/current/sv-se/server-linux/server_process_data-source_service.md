---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4451ca0163417df0edc092e60f2050d085396b6ec398930b6d16e3b1400b0d8b
title: Tableau Servers tjänst för datakällsegenskaper
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_process_data-source_service.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_process_data-source_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 300fd5d831b4fa8f0d03ba60a1fa6a5d768f96676c8258ff7784a6228d0ba9b4
description: Understand the Tableau Server Data Source Properties service.
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Servers tjänst för datakällsegenskaper

Tableau Servers tjänst för datakällsegenskaper introducerades med version 2020.1.0 och tillhandahåller metadata för publicerade datakällor från https://help.tableau.com/current/pro/desktop/sv-se/creator\_data\_prep.html till klienttjänster som Fråga data.

> [!WARNING]
> 
> **Obs!** Tableaus funktion Fråga data fasade ut i Tableau Cloud i februari 2024 och i Tableau Server version 2024.2.

En instans av tjänsten för datakällsegenskaper är konfigurerad på den ursprungliga noden av Tableau Server. Du kan lägga till ytterligare instanser på den ursprungliga noden eller på andra noder i en installation med flera noder. Du måste konfigurera minst en instans av tjänsten för datakällsegenskaper på alla noder som har en instans av programservern.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Process</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Tjänst för datakällsegenskaper</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status för tjänsten för datakällsegenskaper syns på statussidan och från kommandoraden med kommandot<code> tsm status -v</code>. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som skapats av tjänsten för datakällsegenskaper finns i <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>tdsservice</code>. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</td></tr></tbody></table>

## Loggfiler för tjänsten för datakällsegenskaper

Tjänsten för datakällsegenskaper skapar två uppsättningar loggfiler:

- `control-tdsservice*.log`. Dessa loggar innehåller information om hur tjänsten startas och aktiveras.
- `tdsservice_*.log`. Eventuella fel eller problem loggas här.

Mer information finns i [Ögonblicksbilder av loggfiler (arkivloggar)](https://help.tableau.com/current/server-linux/sv-se/logs_archive.htm).

## Tjänst för datakällsegenskaper i ett kluster med flera noder

Hur du konfigurerar tjänsten för datakällsegenskaper i ett kluster med flera noder beror på hur du konfigurerar noderna. Du måste ha minst en instans av tjänsten i varje installation av Tableau Server. Dessutom måste du konfigurera minst en instans av datakällsegenskaperna på valfri nod som är konfigurerad med programservern (VizPortal).