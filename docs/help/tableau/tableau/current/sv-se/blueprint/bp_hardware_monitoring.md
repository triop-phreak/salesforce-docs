---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f688105207170157a62689e0eefdfefb53ab2271c1758200fe3e4a681fce5a66
title: Övervakning av maskinvara
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/blueprint/bp_hardware_monitoring.md
canonical_url: https://help.tableau.com/current/blueprint/sv-se/bp_hardware_monitoring.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac1928a66021d443ec28d8d21c780a40dda6579c02ee8cafd4f4c3ab0c1f3ca5
description: Blueprint guidance on routinely monitoring the hardware underlying Tableau Server for capacity and reliability.
---
[Hoppa till huvudinnehåll](#main-content)

# Övervakning av maskinvara

> [!TIP]
> 
> Det här innehållet är en del av Tableau Blueprint – ett ramverk med vilket ni kan zooma in och förbättra hur organisationen använder data för att få större genomslag. Sätt igång genom att göra vår [utvärdering](https://www.tableau.com/sv-se/learn/webinars/tableaus-blueprint-self-assessment).

Inget program är mer pålitligt eller effektivt än den maskinvara det körs på. Det är viktigt att den underliggande infrastrukturen i din Tableau Server-driftsättning övervakas regelbundet för att se om det finns kapacitetsbegränsningar så att systemet inte överbelastas, oavsett om det rör sig om lokala eller molnbaserade fysiska servrar eller virtuella datorer. Systemadministratörer bör övervaka CPU-användning, minnesanvändning, lagrings-I/O, lagringsutrymme och användningen av nätverksbandbredd.

## Tableau Server

Från och med version 2019.3 ger [Resource Monitoring Tool](https://help.tableau.com/current/server/sv-se/rmt-intro.htm), som licensieras som en del av [Tableau Advanced Management](https://help.tableau.com/current/server/sv-se/itm_intro.htm), en omfattande bild av Tableau Servers hälsotillstånd med hjälp av ett webbgränssnitt för alla dess funktioner. [Resource Monitoring Tool Agent](https://help.tableau.com/current/server/sv-se/rmt-concepts.htm#agent-service) körs på var och en av noderna i Tableau-klustret och övervakar deras hårdvaruutnyttjande, prestanda och aktivitet, som sammanställs av [Resource Monitoring Tool Master Server](https://help.tableau.com/current/server/sv-se/rmt-concepts.htm#master-service). Processor, minne, diskkö och nätverk provtas med hjälp av WMI flera gånger i sekunden för att ta fram medelvärden. En Environment Down-händelse som loggas som kritisk övervakas som standard med 15 sekunders pollningsintervall och följer "three strikes"-regeln. Om statusen är offline eller inte svarar inom 30 sekunder under tre på varandra följande pollningsintervall skapas en kritisk incident. Mer information finns i avsnitten om [Prestanda](https://help.tableau.com/current/server/sv-se/rmt-charts.htm#performance) och [Environment Down](https://help.tableau.com/current/server/sv-se/rmt-incidents-environment-down.htm).

![En översikt över Tableau Resource Monitoring Tool-miljöer.](/tableau/current/sv-se/blueprint/sv-se/Img/rmt-charts-environment-overview-performance.png)

REKOMMENDATIONER FÖR BÄSTA PRAXIS:

För att bibehålla tillräckligt utrymme och minska sannolikheten för resursbegränsningar kan du beräkna följande värden baserat på maskinvaruspecifikationerna och ställa in [tröskelvärdena för maskinvaruincidenter](https://help.tableau.com/current/server/sv-se/rmt-incidents-hardware.htm) i Resource Monitoring Tool till följande:

- CPU över 80 % i 5 minuter
- Minne mindre än 25 % tillgängligt
- Hårddisk mindre än 20 % tillgängligt

Beroende på hur du övervakar företaget kan hårdvaruövervakningen göras med en agentbaserad övervakningstjänst för företag eller med [PerfMon](https://help.tableau.com/current/server/sv-se/perf_collect_perfmon.htm) på Windows ([exempelarbetsbok](https://help.tableau.com/current/server/sv-se/perf_analyze_sample_workbook.htm)). Linuxadministratörer använder sysstat-verktygen eller vmstat för att samla in data som ska analyseras i en arbetsbok som liknar Windows-versionen. När du driftsätter på virtuella plattformar som VMware, HyperV eller Citrix, eller i det offentliga molnet, till exempel [AWS](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring_ec2.html) (CloudWatch), [Microsoft Azure](https://docs.microsoft.com/en-us/azure/virtual-machines/windows/monitor) (Azure Portal) och [Google Cloud Platform](https://cloud.google.com/products/management/) (Google Stackdriver), har dessa plattformar sina egna verktyg för att övervaka de virtuella datorernas tillstånd. Dessa verktyg har vanligtvis stöd för automatisk övervakning av infrastrukturen och varnar dig när de förinställda tröskelvärdena på 75-85 % utnyttjande överskrids.

Alternativt finns [TabMon](https://github.com/tableau/TabMon), ett fritt tillgängligt verktyg med öppen källkod för Tableau Server-klusterövervakning. TabMon tillhandahåller strukturerad utdata som analyseras med Tableau Desktop. För mer information kan du se [exempelarbetsboken A Tour of the TabMon](https://www.youtube.com/watch?v=62fZ3py0ZDA) som visar hur man övervakar CPU, minnesanvändning, lagrings-I/O, lagringsutrymme och nätverksbandbredd på processnivå i Tableau Server. Den här informationen hjälper dig att förstå när du ska skala Tableau Server. I filen TabMon.config bör du övervaka var 300:e sekund och spara data i 30-dagarsintervall för att hantera databasens storlek.

## Tableau Cloud

En av fördelarna med Tableau Cloud är att den hanteras och optimeras av Tableau eftersom det är en SaaS-analysplattform. Om du ansluter till lokal data bör du övervaka tillgängligheten och aktiviteten i Tableau Bridge. Som platsadministratör kan du övervaka Tableau Bridge-klienten på ett par olika sätt:

- [Övervaka trafiken till datakällor](https://help.tableau.com/current/online/sv-se/adminview_bridge_datasources.htm) med liveanslutningar med hjälp av den inbyggda administratörsvyn
- [Övervaka klientstatus på platsens inställningssida](https://help.tableau.com/current/online/sv-se/to_enable_bridge_live_connections.htm#understand-client-status)
- [Övervaka prestanda i Bridge-extrakt](https://help.tableau.com/current/online/sv-se/adminview_bridge_extract.htm) med hjälp av den inbyggda administratörsvyn
- Konfigurera ägare av datakällor för meddelanden om extraktuppdatering

Det är viktigt att notera att datakällans ägare är de användare som får e-postmeddelanden när datakällor inte fungerar. Detta är särskilt relevant i den centralt hanterade modellen, eftersom ägarna till Bridge-klienterna är platsadministratörer och det är ofta nödvändigt att involvera dem när problem uppstår och behöver felsökas. Eftersom de inte kommer att meddelas automatiskt, ställer ägare av datakällor som inte är ägare till Bridge-klienten vanligtvis in automatisk vidarebefordran av e-post till platsadministratörer för att hålla dem uppdaterade om problem.

Om du som utgivare av en datakälla ser att ett extrakt tar ovanligt lång tid finns det en rad saker du kan göra för att felsöka. En extraktuppdatering via Bridge består av två komponenter: att ta extraktet lokalt med Bridge och sedan skicka det till Online så att det blir tillgängligt. För att isolera den potentiella orsaken till problemet kan det vara klokt att ta samma dataextrakt i Tableau Desktop och jämföra dess varaktighet med den tid det tar för Bridge att ta ett extrakt. Eventuella avvikelser där bör rapporteras till din Tableau-kontakt för granskning och support.