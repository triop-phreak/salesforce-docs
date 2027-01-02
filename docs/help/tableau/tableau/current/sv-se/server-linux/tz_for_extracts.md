---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b259207932cfc0849490cd5770e7aec4634980fbc6f53f8b2246efee61f1cd79
title: Ange platsens tidszon för extrakt
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/tz_for_extracts.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/tz_for_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b03859eef6830f030dfda3dc4efc1e9730c1b27b3b2447918df2370c5454d2c
description: Set the site time zone for extract-based data sources on Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Ange platsens tidszon för extrakt

Standardtidszon för extraktbaserade datakällor i en plats är koordinerad universell tid (UTC). webbplatsadministratörer kan ställa in en annan tidszon.

Så här anger du webbplatsens tidszon för extrakt:

1. Logga in på Tableau som administratör.
2. Gå till webbplatsen som du vill konfigurera och klicka på `Settings`.
3. Gå till området `Site Time Zone for Extracts`, välj en tidszon och klicka på `Save`.

I beräknade fält används funktioner som NOW () eller TODAY () för tidszon. Mer information om extrakt finns i [Extrahera data](https://help.tableau.com/current/pro/desktop/sv-se/extracting_data.htm) i Tableau Desktop\-hjälpen.

Förutom att den används för extraktbaserade datakällor påverkar tidszonsinställningen även interna extrakt. När till exempel Tableau ansluter till filbaserade datakällor som textfiler skapas automatiskt ett extrakt internt. På samma sätt händer detta när Tableau använder ett internt extrakt för att integrera data från olika källor.

Tidszonsinställningen påverkar även hur bildtexter för filtret Relativt datum återges.

**Obs!** När du visar en arbetsbok i en webbläsare visas bildtexter filtret Relativt datum (t.ex. ”Senaste 7 dagarna”) med din lokala tidszon. Exporterade filer (Ladda ner > Bild eller Ladda ner > PDF) återges i Tableau Cloud-datacentret, som använder datacentrets tidszon. Det kan orsaka att den exporterade bildtexten för filtret skiljer sig från webbläsarvyn med upp till en dag. Det här påverkar endast bildtexten, och underliggande data förblir korrekta. För att upprätthålla konsekvensen hos bildtexter i webbläsaren och exporterade vyer använder du ett filter av typen **Datumintervall** med fasta start- och slutdatum istället.