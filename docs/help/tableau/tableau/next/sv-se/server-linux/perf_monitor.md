---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 77de5f43591ea4c924f5e29f572ffa65cb0b1a562be8527c25939e607051cf71
title: Översikt över prestandaövervakning
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/perf_monitor.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/perf_monitor.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5d0a1a2705459ba98865a963698ea6dc2ad7e1471b221771ad1dd83634bc6453
description: Overview of monitoring Tableau Server performance and resource usage.
---
[Hoppa till huvudinnehåll](#main-content)

# Översikt över prestandaövervakning

När du övervakar en server samlar du in och analyserar data som varnar om servern fungerar dåligt eller om problem uppstår. Om du till exempel märker att servern använder 100 % av sin processorkapacitet under en längre tid vet du att det finns ett problem.

De data som du behöver samla in och analysera kan delas upp i följande breda kategorier:

- Resursanvändningsdata – hur Tableau Server använder maskinvaruresurser som diskutrymme, minne och processorer.
- Sessions- och inläsningstidsdata – hur användare interagerar med Tableau Server, inklusive hur lång tid det tar att läsa in vyer och hur många samtidiga användare det finns.
- Data för bakgrundsaktivitet – hur Tableau Server kör uppgifter som inte är direkt kopplade till en användaråtgärd. Bakgrundsaktiviteter är till exempel extraktuppdaterar, prenumerationsuppgifter med mera.

Vissa av dessa data, inklusive inläsningstidsdata och extraktuppdateringsdata, är redan tillgängliga från de inbyggda administrativa vyerna i Tableau Server. Men för att samla in resursanvändningsdata måste du använda ett externt prestandaövervakningsverktyg. Om du vill samla in ytterligare data om inläsningstid och bakgrundsaktivitet kan du ansluta till Tableau Server-lagringsplatsen.

Mer information om inbyggda administrativa vyer finns i [Administrativa vyer](https://help.tableau.com/v0.0/server-linux/sv-se/adminview.htm) .

**Obs!** Om du vill använda exempelarbetsboken och publicera vyer på Tableau Server måste du ha Tableau Desktop.

## Andra artiklar i det här avsnittet