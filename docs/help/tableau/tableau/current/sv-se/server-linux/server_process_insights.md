---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 851ad5bb5c97c679cad127a8c672380e34b30748990ea2a2668859924e3a8ca1
title: Tjänsten Insikter
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_process_insights.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_process_insights.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb50d7cdbe8ec6d7433bef08b91f6372cceedc64ef6f78f3a8f44bd9dc5aff6e
description: Understand the Tableau Server Index and Search Server process based on OpenSearch.
---
[Hoppa till huvudinnehåll](#main-content)

# Tjänsten Insikter

**Version:** tillagd i version 2026.3.0.

Tjänsten Insikter har stöd för Tableau-insikter i Tableau Server.Tjänsten genererar insikter genom att skicka frågor till data via VizQL Data Service (Headless BI).I Tableau Server används den av funktionen Insikter i Tableau Agent på instrumentpaneler.Den samverkar med Time Series Service, som måste köras på samma nod.

Tjänsten Insikter är tillgänglig om du har en Server+-licens.VizQL Data Service måste också driftsättas.

## Serverkonfiguration

Tjänsten Insikter installeras automatiskt på den initiala noden.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Process</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Insights Service (<code>insightsservice</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status på   Insights Service visas på statussidan och är tillgänglig via TSM-kommandoradsgränssnittet.Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som skapats av  Insights Service finns i <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>insightsservice</code>.Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.Loggfilen heter insightsservice_&lt;nodeid&gt;.log och har en maxstorlek på 100&nbsp;MB. De fem&nbsp;senaste sparas som säkerhetskopior.</td></tr></tbody></table>

## Konsekvens om tjänsten Insikter slutar fungera

Om tjänsten stoppas oväntat startar Tableau Server om den automatiskt.Om det misslyckas fler än tre gånger inom 60 sekunder inaktiveras den och startas inte om automatiskt igen.En process som fortfarande körs men som har slutat svara startas inte om automatiskt.När tjänsten ligger nere är det bara insikter som inte är tillgängliga; resten av Tableau Server fungerar ändå, även om `tsm status` visar att tjänsten Insikter inte körs.Begäranden som höll på att bearbetas när tjänsten slutade fungera returnerar ett fel och inga försök att köra dem igen görs.

## Topologi och konfiguration

Tjänsten Insikter har följande topologikrav:

- Krävs på samma nod: alla noder som kör tjänsten Insikter måste också köra Time Series Service (`timeseriesservice`) och VizQL Data Service (`vizqldataservice`).VizQL Data Service kräver i sin tur VizData-tjänsten (`vizdataservice`) på den noden.TSM framtvingar detta när du ändrar topologi och lägger automatiskt till en obligatorisk tjänst om den saknas.

- Rekommenderad samlokalisering: inga ytterligare tjänster utöver de som krävs ovan.
- Bör inte dela en nod med: inga begränsningar.
- Antal instanser: som standard körs en instans på den initiala noden (vid uppgradering läggs den till på den första noden som kör VizQL Data Service).Tjänsten är valfri och har stöd för flera instanser; standardgränsen på åtta instanser av en process per nod gäller.

## Hög tillgänglighet

Som standard är tjänsten Insikter en enskild instans, som körs på den initiala noden.För att tjänsten Insikter ska ha hög tillgänglighet konfigurerar du en instans på var och en av minst två noder.Var och en av dessa noder måste även köra Time Series Service, VizQL Data Service och VizData-tjänsten.

Vi rekommenderar att du lägger till instanser på ytterligare noder i stället för att köra flera instanser på en nod.

Om flera processer för tjänsten Insikter körs påverkar ett fel på en enskild process inte de andra instanserna, och nya begäranden kan dirigeras till de återstående felfria instanserna.Begäranden som höll på att bearbetas när instansen slutade fungera returnerar ett fel och inga försök att köra dem igen görs.

## Rekommendationer för prestanda och skala

Tjänsten Insikter är en enkel tjänst och har inga administratörsinställningar som kan ändras. Den begränsande faktorn är VizQL-serverns processor, inte tjänsten Insikter.Om insikterna fungerar långsamt övervakar du och skalar kapaciteten för VizQL-servern och VizQL Data Service innan du lägger till instanser av tjänsten Insikter.