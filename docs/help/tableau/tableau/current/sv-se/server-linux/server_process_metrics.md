---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 78d2dc012412eb0a9352bc811cce1644d8d54294eab008b9ba757ae3e8507107
title: Mätvärdestjänst för Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_process_metrics.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_process_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2eafcb1fef281825ffb6c3dfdaf797bd21436d43c822fb42eee38e41e948f0c4
description: Understand the retired Tableau Server Metrics Service.
---
[Hoppa till huvudinnehåll](#main-content)

# Mätvärdestjänst för Tableau Server

**Utfasning av gammal mätvärdesfunktion**

Tableaus gamla funktion Mätvärden togs bort i Tableau Cloud i februari 2024 och i Tableau Server version 2024.2. I oktober 2023 fasade Tableau ut möjligheten att bädda in gamla mätvärden i Tableau Cloud och i Tableau Server version 2023.3. Med Tableau Pulse har vi utvecklat en förbättrad upplevelse i vilken du kan spåra mätvärden och ställa frågor om data. Mer information finns i [Skapa mätvärden med Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm). Där kan du lära dig mer om den nya upplevelsen och [Skapa och felsöka mätvärden (utfasad)](https://help.tableau.com/current/online/sv-se/metrics_create.htm) för den utfasade funktionen.

Mätvärdestjänsten ansvarar för att läsa och skriva mätvärdesdata i Tableau Server. Tjänsten krävs för att mätvärden ska fungera korrekt. Konfigurera en eller flera instanser av tjänsten till flera noder i klustret för att göra mätvärdestjänsten högt tillgänglig. Vi rekommenderar att du konfigurerar minst en instans på varje nod som kör Programservern (VizPortal).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Process</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Metrics Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status för Metrics Service visas på TSM-statussidan och från kommandoraden med hjälp av kommandot <code>tsm status -v</code>. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som genereras av processen  Metrics Service finns i <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>metrics</code>. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</td></tr></tbody></table>

## Konsekvens om mätvärdestjänsten slutar fungera

Mätvärdestjänsten krävs för att Mätvärden ska fungera korrekt på Tableau Server. För att minska problemen installerar du flera instanser av tjänsten i serverinstallationen. Om du har en enskild nod-instans av Tableau Server konfigurerar du minst två instanser av tjänsten på din nod. Om mätvärdestjänsten slutar fungera kommer alla mätvärdesbegäranden som pågår att misslyckas. Efterföljande begäranden routas till en felfri instans av tjänsten.

## Mätvärdestjänsten i ett kluster med flera noder

Mätvärdestjänsten krävs för att Mätvärden ska fungera korrekt på Tableau Server. För att minska problemen installerar du flera instanser av tjänsten i serverinstallationen. I installationer med flera noder rekommenderar vi att du konfigurerar minst en instans av mätvärdestjänsten på varje nod som kör Programservern (VizPortal). Det ger redundans och maximal prestanda.

## Loggfiler för mätvärdestjänsten

Mätvärdestjänsten skapar två uppsättningar loggfiler:

- `control-metrics*.log`. Dessa loggar innehåller information om hur tjänsten startas och aktiveras.
- `metrics_*.log`. Eventuella fel eller problem loggas här.

Mer information finns i [Ögonblicksbilder av loggfiler (arkivloggar)](https://help.tableau.com/current/server-linux/sv-se/logs_archive.htm).