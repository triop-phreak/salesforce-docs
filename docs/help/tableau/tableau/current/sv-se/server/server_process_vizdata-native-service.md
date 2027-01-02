---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 24b9f4b9759515ad37c4551fa268b8f9f67a2461d45895b3b6517bfaac52899d
title: Tableau Servers inbyggda VizData-tjänst
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/server_process_vizdata-native-service.md
canonical_url: https://help.tableau.com/current/server/sv-se/server_process_vizdata-native-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 49672e803f6e15c1318347d82272bef02308aedbea61807897385862db00310b
description: Understand the Tableau Server VizData Native Service.
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Servers inbyggda VizData-tjänst

Den inbyggda VizData-tjänsten är huvudtjänsten som kommunicerar med VizData-tjänsten och hanterar anslutningen till och sessionen för den publicerade datakällan på Tableau Server. Tjänsten hanteras internt av Tableau Server och kan inte konfigureras av en administratör. Instanser av den inbyggda VizData-tjänsten konfigureras automatiskt på alla noder som har instanser av VizData-tjänsten, med en-till-en-mappning.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Process</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> VizData Native Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Statusen för processen  VizData Native Service visas på statussidan. Mer information finns i <a href="https://help.tableau.com/current/server/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som genereras av processen  VizData Native Service finns i <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>vizdatanativeservice</code>. Mer information finns i <a href="https://help.tableau.com/current/server/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</td></tr></tbody></table>

Om den inbyggda VizData-tjänsten slutar fungera startas processen om automatiskt av Tableau Server inom några sekunder. Eventuella fel eller problem loggas i `nativeapi_vizdatanativeservice_*.txt`.

Loggen `control_vizdatanativeservice_node*.log` innehåller information om hur tjänsten startas och aktiveras.

Instanser av den inbyggda VizData-tjänsten skalas automatiskt upp eller ned på varje nod för att matcha antalet instanser av VizData-tjänsten och hanteras internt av Tableau. Det finns inget i den här tjänsten som en administratör kan konfigurera.

För att anslutningen till den publicerade datakällan ska fungera felfritt bör både VizData-tjänsten och den inbyggda VizData-tjänsten köras utan fel när förfrågningar hanteras. Som standard läggs båda tjänsterna till i de noder som har dataservern installerad efter en uppdatering eller ren installation.