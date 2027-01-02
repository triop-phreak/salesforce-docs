---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6fe132c02f2b10fdbfcc18ba66d043cfbe12373f783824fe83d1a3a56feb00c8
title: De VizData Native-service van Tableau Server
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/server_process_vizdata-native-service.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/server_process_vizdata-native-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1db630c8e7f536705b37577708199c0c982e46b0b1cdfb0b3a1f5915483657f6
description: Understand the Tableau Server VizData Native Service.
---
[Doorgaan naar hoofdinhoud](#main-content)

# De VizData Native-service van Tableau Server

VizData Native Service is de kernservice die communiceert met VizData Service en de verbinding en sessie van de gepubliceerde databron op Tableau Server beheert. De service wordt intern beheerd door Tableau Server en kan niet door een beheerder worden geconfigureerd. De instanties van VizData Native Service worden automatisch geconfigureerd op elk knooppunt met instanties van VizData Service, via een één-op-één-toewijzing.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> VizData Native Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status van het proces  VizData Native Service is zichtbaar op de statuspagina. Zie <a href="https://help.tableau.com/v0.0/server/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggen</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Logboeken gegenereerd door het proces  VizData Native Service bevinden zich in <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>vizdatanativeservice</code>. Zie <a href="https://help.tableau.com/v0.0/server/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</td></tr></tbody></table>

Als de VizData Native Service uitvalt, wordt het proces binnen enkele seconden automatisch opnieuw gestart door Tableau Server. Eventuele fouten of problemen worden gelogd in `nativeapi_vizdatanativeservice_*.txt`.

`control_vizdatanativeservice_node*.log` bevat informatie over het opstarten en inschakelen van de service.

Instanties van VizData Native Service worden intern beheerd door Tableau en worden op elk knooppunt automatisch op- of afgeschaald in afstemming op het aantal instanties van VizData Service. Een beheerder kan niets configureren met betrekking tot de service.

Teneinde een goede verbinding met de verbinding Databron publiceren te garanderen, moeten zowel de VizData Service als de VizData Native Service goed functioneren om de verzoeken te kunnen verwerken. Standaard worden beide services toegevoegd aan de knooppunten waarop de Data Server is geïnstalleerd na een update of schone installatie.