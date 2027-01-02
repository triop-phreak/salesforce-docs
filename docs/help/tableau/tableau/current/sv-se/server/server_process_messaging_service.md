---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: be450fd77f6ebce4eba96a6a404828b1ca813b87337fda849c9c5b9ba3c2a61b
title: Meddelandetjänst för Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/server_process_messaging_service.md
canonical_url: https://help.tableau.com/current/server/sv-se/server_process_messaging_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7061364bf646e497c7abf78e629cec86447e9aa03e7d10947e6ea0e3e7e122dd
description: Understand the Tableau Server Messaging Service based on Apache ActiveMQ.
---
[Hoppa till huvudinnehåll](#main-content)

# Meddelandetjänst för Tableau Server

Meddelandetjänsten för Tableau Server använder sig av Apache ActiveMQ från och med version 2019.4. Det är en publicera/prenumerera-plattform som tillåter säker, skalbar, effektiv och högt tillgänglig meddelandeorienterad kommunikation för mikrotjänster. Meddelandetjänsten används för att stödja kommunikation mellan mikrotjänster i Tableau Server.

Servern kör en enda instans av meddelandetjänsten som standard. Om du har en instans av Tableau Server med flera noder kan du konfigurera en andra instans av meddelandetjänsten i version 2020.1 och senare.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Process</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Meddelandetjänst</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status för meddelandetjänsten visas på statussidan och från kommandoraden med hjälp av kommandot<code> tsm status -v</code>. Mer information finns i <a href="https://help.tableau.com/current/server/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som skapats av gatewayprocessen finns i <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>activemqserver</code>. Mer information finns i <a href="https://help.tableau.com/current/server/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</td></tr></tbody></table>

## Konsekvenser om meddelandetjänsten inte körs som den ska

Om meddelandetjänsten stoppas eller sluta fungera beror konsekvenserna på om du har konfigurerat en eller två instanser av meddelandetjänsten.

### Flera instanser av meddelandetjänsten (flera noder, version 2020.1 och senare)

Du kan konfigurera två instanser av meddelandetjänsten som har konfigurerats om du har version 2020.1 eller senare _och_ du har en installation av Tableau Server med flera noder. Om en instans skulle misslyckas hanterar den andra instansen all trafik och du kan ta bort och installera om den misslyckade instansen.

### En instans av meddelandetjänsten

Om du har en installation av Tableau Server på en nod är du begränsad till en enda instans av meddelandetjänsten. Om den konfigurerade instansen misslyckas kommer Tableau Server att fortsätta att fungera, men statusen kommer att visas som ”Degraderad” och alla händelsemeddelanden som skickades till meddelandetjänsten medan den var nere kan gå förlorade, även om tjänsten startar om. Händelsemeddelanden inkluderar behörighetsändringar för projekt.

Om meddelandetjänsten stoppas startas den om automatiskt så länge det inte är något annat fel på datorn.

## Meddelandetjänsten i ett kluster med flera noder

Hur du konfigurerar meddelandetjänsten i ett kluster med flera noder beror på vilken version av Tableau Server som du kör. I alla fall behöver du köra en instans av meddelandetjänsten.

Från och med version 2020.1 kan du köra två instanser av tjänsten i en miljö med flera noder. Vi rekommenderar att du kör två instanser för att få redundans. Du kan lägga till en andra instans till en nod som inte redan har meddelandetjänsten konfigurerad. Du kan inte lägga till mer än totalt två instanser i ditt kluster med flera noder.