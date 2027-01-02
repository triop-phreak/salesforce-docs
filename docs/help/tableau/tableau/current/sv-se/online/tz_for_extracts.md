---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 342509c2eae6e8bde51e43ad4ac0c7ebb2fce5eb1a1dc8d56becec5e5aee5805
title: Ange platsens tidszon för extrakt
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/tz_for_extracts.md
canonical_url: https://help.tableau.com/current/online/sv-se/tz_for_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3f1d8dba341a6136acd23cfceabe7cff28381e744545f2fb0d80ebf8622ddcb9
description: Set the site time zone for extract-based data sources on Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Ändra tidsinställningar

Det finns två tidsrelaterade konfigurationer som du kan ställa in när du arbetar med Tableau Cloud.

## Ange webbplatsens tidszon för extrakt

Standardtidszon för extraktbaserade datakällor i en plats är koordinerad universell tid (UTC). Serverns kan ställa in en annan tidszon.

Så här anger du webbplatsens tidszon för extrakt:

1. Logga in på Tableau som administratör.
2. Gå till webbplatsen som du vill konfigurera och klicka på `Settings`.
3. Gå till området `Site Time Zone for Extracts`, välj en tidszon och klicka på `Save`.

I beräknade fält används funktioner som NOW () eller TODAY () för tidszon. Mer information om extrakt finns i [Extrahera data](https://help.tableau.com/current/pro/desktop/sv-se/extracting_data.htm) i Tableau Desktop\-hjälpen.

Förutom att den används för extraktbaserade datakällor påverkar tidszonsinställningen även interna extrakt. När till exempel Tableau ansluter till filbaserade datakällor som textfiler skapas automatiskt ett extrakt internt. På samma sätt händer detta när Tableau använder ett internt extrakt för att integrera data från olika källor.

Tidszonsinställningen påverkar även hur bildtexter för filtret Relativt datum återges.

**Obs!** När du visar en arbetsbok i en webbläsare visas bildtexter filtret Relativt datum (t.ex. ”Senaste 7 dagarna”) med din lokala tidszon. Exporterade filer (Ladda ner > Bild eller Ladda ner > PDF) återges i Tableau Cloud-datacentret, som använder datacentrets tidszon. Det kan orsaka att den exporterade bildtexten för filtret skiljer sig från webbläsarvyn med upp till en dag. Det här påverkar endast bildtexten, och underliggande data förblir korrekta. För att upprätthålla konsekvensen hos bildtexter i webbläsaren och exporterade vyer använder du ett filter av typen **Datumintervall** med fasta start- och slutdatum istället.

## Synkronisera datorklockan med UTC

Tidsstämplar på Tableau Cloud-webbplatsen visas i UTC (Coordinated Universal Time) för det datacenter som webbplatsen har driftsatts till. Du kan synkronisera datorns systemklocka med UTC på något av följande sätt:

- Om datorn är distribuerad på Amazon Web Services (AWS) kan du synkronisera datorns systemklocka med NTP-källor (Network Time Protocol) enligt beskrivningen i blogginlägget [Keeping Time With Amazon Time Sync Service](https://aws.amazon.com/blogs/aws/keeping-time-with-amazon-time-sync-service/) (engelska) på AWS-webbplatsen.
- Om datorn distribueras utanför AWS kan du synkronisera datorns systemklocka med hjälp av en av NIST-tidsservrarna (National Institute of Standards and Technology) enligt beskrivningen på sidan [Set your computer clock via the Internet using tools built into the operating system](https://www.nist.gov/pml/time-and-frequency-division/time-distribution/internet-time-service-its) (engelska) på NIST:s webbplats.