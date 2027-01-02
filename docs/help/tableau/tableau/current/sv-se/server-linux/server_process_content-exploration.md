---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: de0118da91aaddfd9bafca3799fda2b2ce97d4e4c56138d2aedd3bbccbc04884
title: Tableau Server – tjänsten Innehållsutforskning
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_process_content-exploration.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_process_content-exploration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e7a959a1378ee7cddda9f9b281889f52cd2300d306646fd05b75b9ca12f1eb39
description: Understand the Tableau Server Content Exploration Service for indexing content.
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Server – tjänsten Innehållsutforskning

Med Tableau Server – tjänsten Innehållsutforskning utökas funktionerna i Sök och bläddra-processen och den används för att arkiveras allt innehåll i Tableau Server. Tjänsten är tillgänglig från Tableau Server-version 2021.1 och senare, och krävs för att söka och bläddra i externa resurser som databaser och tabeller. Databaserna och tabellerna är endast tillgängliga om [Tableau Catalog](https://help.tableau.com/current/server-linux/sv-se/dm_catalog_enable.htm) är aktiverat.

Tjänsten Innehållsutforskningkan användas både vid snabba och filtrerade sökningar. Tjänsten är inte SOLR-baserad men är beroende av elastisk sökning för att fungera som den ska.

## Serverkonfiguration

Tjänsten Innehållsutforskning installeras automatiskt på den ursprungliga noden.

### Konfiguration med flera noder

Vi rekommenderar att du installera minst en tjänsten Innehållsutforskning-instans på varje nod där programservern körs för att uppnå bästa tillgänglighet och prestanda.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Process</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Content Exploration Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status på  Content Exploration Service visas på statussidan och är tillgänglig via TSM-kommandoradsgränssnittet. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som skapats av  Content Exploration Service finns i <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>contentexploration</code>. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</td></tr></tbody></table>

**Vad händer om det inte går att genomföra tjänsten Innehållsutforskning?**

Om tjänsten Innehållsutforskning slutar att fungera visas inga sökbegäranden för innehållstypen i sökresultaten. Om flera instanser av tjänsten har installerats omdirigeras följande begäranden till felfria instanser.

Avbrutna Content Exploration Services startar om automatiskt såvida datorn inte upplever några problem.

## Prestandajustering

tjänsten Innehållsutforskning går att skala upp vid behov men detta beror på tillgängligt nodminne. Det finns däremot en standardmässig minnestilldelning där maximalt minnesutrymme för tjänsten bedöms. Vi rekommenderar inte vanligtvis att du ändrar den här inställningen, men det går att köra följande kommandon för att ändra det maximala minnesutrymmet om du upplever prestandaproblem på grund av otillräcklig minnestilldelning:

Hämta först det aktuella maximala minnesutrymmet med hjälp av följande kommando:

`tsm configuration get -k contentexploration.vmopts`

Kör följande set-kommando för att ändra gränsen för maximal minnestilldelning genom att uppdatera -Xmx-värdet och använd sedan de väntande ändringarna. Ändra inga andra alternativ:

tsm configuration set -k contentexploration.vmopts -v "-Xmx**<new value>**m -XX:+ExitOnOutOfMemoryError -Dspring.profiles.active=monolith"

Exempel:

tsm configuration set -k contentexploration.vmopts -v "-Xmx**1024**m -XX:+ExitOnOutOfMemoryError -Dspring.profiles.active=monolith"

`tsm pending-changes apply`

## Loggfiler

I tjänsten Innehållsutforskning skapas två uppsättningar av loggfiler:

- `control_contentexploration*.log`: Dessa loggar innehåller information om hur tjänsten startas och aktiveras.
- `contentexploration_*.log`: Eventuella fel eller problem loggas här.

Mer information finns i [Tableau-serverloggar och lagringsplatser för loggfiler](https://help.tableau.com/current/server-linux/sv-se/logs_loc.htm).

## Noggrannhet vid sökning

Det går att använda tjänsten Innehållsutforskning på flera sätt för att säkerställa att det sökbara innehållet hålls uppdaterat:

- De relevanta dokumenten läggs i nya index via tjänsten Innehållsutforskning för att säkerställa att sökindexen är uppdaterade. Detta sker oavsett om det ändrade innehållet hanteras via Tableau Server eller Tableau Cloud.
- En bakgrundsprocessor skapas i systemet som regelbundet validerar att allt innehåll synkroniseras och läggs till i nya index om skillnader identifieras.

## Indexera om

Under återställningen initieras en komplett omindexering av innehållet och de externa resurser som hanteras av Tableau Server. Vid tillägg av nya index används CPU-resurserna, vilket kan påverka säkerhetskopiering och återställning.