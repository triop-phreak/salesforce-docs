---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 93ea6abe703326fba964f3b67d020a64b43eeaa798e57f22c1e32b649b810688
title: Dataserver för Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_process_data-server.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_process_data-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a3e5147df6ca1f7e9f0cc16e11c5993843b22f1523a48172050fb445983ad8bd
description: Understand the Tableau Server Data Server process for published data sources.
---
[Hoppa till huvudinnehåll](#main-content)

# Dataserver för Tableau Server

Dataservern hanterar anslutningar till publicerade datakällor på Tableau Server. Genom att konfigurera en eller flera dataserver-processer så att de körs på flera noder i klustret kan dataservern göras så tillgänglig som möjligt.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Process</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Data Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Statusen för processen  Data Server visas på statussidan. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som genereras av processen  Data Server finns i <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>dataserver</code>. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</td></tr></tbody></table>

Vad händer när en dataserver misslyckas med en process? Förfrågningar som körs genom dataserver-processen kommer att misslyckas, vilket resulterar i misslyckad visningsrendering, extraktuppdatering eller varning. Efterföljande förfrågningar, inklusive nytt försök av den misslyckade aktiviteten, bör lyckas under förutsättning att en fungerande dataserver finns tillgänglig för att ta emot förfrågningar som dirigerats om.

Tableau Server är inte beroende av dataserver för att fungera, men utan en aktiv dataserver saknar arbetsböcker på servern möjligheten att fråga eller ansluta till publicerade datakällor. Alla vyer som inte använder dataserver för någon av sina datakällor kommer fortfarande att fungera som de ska.