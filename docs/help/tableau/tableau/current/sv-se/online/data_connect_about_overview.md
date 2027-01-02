---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ad8e0210efa5b01c4cbbc013afeaac790f32b7206149695660a4ecc66e0bc760
title: Om Data Connect
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/data_connect_about_overview.md
canonical_url: https://help.tableau.com/current/online/sv-se/data_connect_about_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d17ae466f7a5b69c15c7a35142553d0efa8dad90e9998a1d1dc57b4678497f1c
description: Overview of Data Connect for accessing private network data, now closed to new deployments.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Om Data Connect

Från och med september 2025 är Tableau Data Connect inte längre tillgängligt för nya driftsättningar. Vi rekommenderar att befintliga kunder migrerar sina Data Connect-driftsättningar till [Privat anslutning](https://help.tableau.com/current/online/sv-se/private_connect_migrate_from_bridge.htm) eller [Tableau Bridge](https://help.tableau.com/current/online/sv-se/data_fresh_sync_section.htm). Data Connect kommer att fasas ut i framtiden.

Med Data Connect kan Tableau Cloud-användare komma åt datakällor i ett privat nätverk eller en privat molntjänst. Data Connect fungerar som en modell för delat ansvar. Med den här modellen tillhandahåller kunderna de fysiska eller virtuella beräkningsresurserna, och Tableau är värd för och hanterar Data Connect Kubernetes-klustret på dessa resurser.

Data Connect Kubernetes-klustret övervakar en uppsättning behållare i miljön. Behållarna stöder runtime-miljön som består av en eller flera Bridge-klienter. Bridge-klienten är programmet som kör uppgifter och möjliggör säker kommunikation över brandväggen inom din organisation.

Exempel på Data Connect-tjänster:

- Klusterövervakning och felsökning: Tableau övervakar Bridge-klientens tillstånd och användning. Telemetridata samlas in för att säkerställa att resurserna används på ett så effektivt sätt som möjligt.
- Klusterunderhåll: Uppgraderingar driftsätts automatiskt och klusterdriften och -underhållet ägs och utförs av Tableau. Data Connect optimerar automatiskt driftsättningen av arbetsbelastningen baserat på behov och tillgänglig beräkningspool.
- Aviseringsövervakning: Incidenthantering tillhandahålls kontinuerligt för att snabbt lösa problem och begränsa påverkan på verksamheten.

## Kopplingsstöd

Data Connect har stöd för samma kopplingar som Tableau Bridge för Linux har stöd för. Du hittar en fullständig översikt över anslutningsalternativ i [Anslutningar med Bridge](https://help.tableau.com/current/online/sv-se/to_sync_local_data.htm).

## Miljöstöd

Data Connect har för närvarande stöd för lokala miljöer och VCP-miljöer: Amazon Web Services (AWS), Microsoft Azure och Google Cloud Platform (GCP). Data Connect-noder är kompatibla med en enda Tableau Cloud-plats. Noder måste installeras i samma nätverk som data. Därför bör kunder planera för minst tre noder per privat nätverk för att upprätthålla tjänstens tillgänglighet. Data Connect-noder måste användas uteslutande för Data Connect. Du kan inte distribuera andra behållare till det Tableau-ägda klustret. Du kan inte heller använda ett befintligt kluster för Data Connect.

## Arkitektur

Data Connect-arkitekturen består av tre huvudkomponenter och ansvarsgränser. Även om det finns en viss överlappning har Tableau det primära ansvaret för program- och orkestreringslagren och kunderna ansvarar för infrastrukturen (dator, operativsystem, nätverk och lagring) och dess plats.

![](/tableau/current/sv-se/online/sv-se/Img/data_connect_setup_579x566.png)

1. Tableau Cloud kommunicerar med Kubernetes samordningstjänst för att driftsätta, övervaka och hantera Kubernetes-samordningen.
2. När du initierar Data Connect upprättas en säker anslutning till samordningstjänsten via port 443.
3. Efter att tjänsten har konfigurerats driftsätter ett Kubernetes-kluster en behållare med en Bridge-klient. Dessa Bridge-klienter ansvarar för att köra Tableau-arbetsbelastningar.
4. Tableau Cloud-användare loggar in på Tableau Cloud för att interagera med Data Connect-tjänsten.
5. Vid konfigurationen initierar Bridge-klienterna en anslutning till Tableau Cloud via HTTPS. När en anslutning har upprättats initierar Bridge-klienterna en säker, dubbelriktad kommunikation med Tableau Cloud-miljön via en WebSocket-anslutning (wss://).
6. Frågor som initieras från Tableau Cloud körs mot databasen som stöd för slutanvändaranalys.

## Säkerhet

Läs mer i [Säkerhet för Data Connect](https://help.tableau.com/current/online/sv-se/data_connect_security.htm).

## Data Connect-komponenter

![](/tableau/current/sv-se/online/sv-se/Img/data_connect_object_relationship.png)

Den primära komponenten i Data Connect-lösningen är ett kluster. Klustret är ett Kubernetes-kluster, som består av en eller flera noder. Varje Kubernetes-nod är värd för minst en behållare, som i sin tur är värd för Bridge-klienten. Bridge-klienten utför livefrågor och extraktfrågor.

En pool är en logisk grupp med nätverksregler som anger vilka kluster som ska utföra vilka begäranden. När det gäller driftsättningsplanering är en pool värd för en samling slutpunkter (domäner eller IP-adresser) i syfte att belastningsutjämna. Domäner inkluderar privat molndata, relationsdata, fildata med mera.

För att ett kluster ska kunna komma åt och uppdatera datakällor tilldelas varje pool till ett kluster. Du kan lägga till flera pooler i ett kluster för att belastningsutjämna.

## Driftsättningsöversikt

![](/tableau/current/sv-se/online/sv-se/Img/data_connect_admin-tasks.png)

Börja med att köra ett skript på var och en av Linux-servrarna. Det här skriptet konfigurerar ett Tableau-hanterat Kubernetes-kluster i miljön. Kubernetes-klustret hanteras av Tableau.

När Kubernetes har konfigurerats driftsätter du en Docker-behållare i klustret. Därefter driftsätter och fjärrhanterar Tableau Bridge-klienten i behållaren. När den här konfigurationen med Tableau har upprättats mappar du anslutningar till datakällorna i det privata nätverket.

Mer information om implementering av Data Connect finns i det nedladdningsbara faktabladet [Accessing Your Private Network Data with Tableau Cloud - Best Practices for Data Connect and Tableau Bridge](https://www.tableau.com/sv-se/learn/whitepapers/tableau-bridge-data-connect-best-practices-guide) (på engelska).

## Databasanslutning

Frågor hanteras från Bridge-klienten i klustret. Data överförs direkt från Bridge-klienten till Tableau Cloud. Data Connect kräver inte extern nätverksåtkomst, hål i brandväggen eller fjärrdatoråtkomst.

![](/tableau/current/sv-se/online/sv-se/Img/data_connect_query_data_flow.png)

1. Bridge-klienten upprättar en beständig koppling till Tableau Cloud Data Connect-tjänsten med säkra WebSockets (wss://). Klienten väntar sedan på en begäran från Tableau Cloud.
2. - För datakällor med liveanslutningar eller virtuella anslutningar initierar Tableau Cloud en fråga till Bridge-klienten.
    - För datakällor med extraktanslutningar som använder uppdateringsscheman får klienten begäran om uppdateringsschema och kontaktar Tableau Cloud med en säker anslutning (https://) för datakällans (.tds) filer.
3. Bridge-klienten ansluter till privata nätverksdata med hjälp av de inloggningsuppgifter som inkluderas i jobbegäran.
4. Databasen returnerar resultatet av frågan.
5. Bridge-klienten tar emot nyttolasten och returnerar den till Data Connect-tjänsten.