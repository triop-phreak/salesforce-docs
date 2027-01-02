---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f44e0d25f98a20dec970c98ad7bf159d22fe84184012b2084264e11010951da8
title: Översikt över prestandaövervakning
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/perf_monitor.md
canonical_url: https://help.tableau.com/current/server/sv-se/perf_monitor.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1fbe0518c1f85ee98a4c9e518b9581ddcfd7dab13df187f5273a02adf3afc78f
description: Overview of monitoring Tableau Server performance and resource usage.
---
[Hoppa till huvudinnehåll](#main-content)

# Översikt över prestandaövervakning

När du övervakar en server samlar du in och analyserar data som varnar om servern fungerar dåligt eller om problem uppstår. Om du till exempel märker att servern använder 100 % av sin processorkapacitet under en längre tid vet du att det finns ett problem.

De data som du behöver samla in och analysera kan delas upp i följande breda kategorier:

- Resursanvändningsdata – hur Tableau Server använder maskinvaruresurser som diskutrymme, minne och processorer.
- Sessions- och inläsningstidsdata – hur användare interagerar med Tableau Server, inklusive hur lång tid det tar att läsa in vyer och hur många samtidiga användare det finns.
- Data för bakgrundsaktivitet – hur Tableau Server kör uppgifter som inte är direkt kopplade till en användaråtgärd. Bakgrundsaktiviteter är till exempel extraktuppdaterar, prenumerationsuppgifter med mera.

Vissa av dessa data, inklusive inläsningstidsdata och extraktuppdateringsdata, är redan tillgängliga från de inbyggda administrativa vyerna i Tableau Server. Men för att samla in resursanvändningsdata måste du använda ett externt prestandaövervakningsverktyg. (I det här avsnittet använder vi Windows Performance Monitor som exempel, eftersom det ingår i Windows Server.) Om du vill samla in ytterligare data om inläsningstid och bakgrundsaktivitet kan du ansluta till Tableau Server-lagringsplatsen.

När du har samlat in de prestandadata som du vill analysera kan du använda exempelarbetsboken i det här avsnittet som utgångspunkt för att analysera dina prestandadata. Om du vill göra det enklare att analysera dina prestandadata på ett och samma ställe kan du sedan publicera de vyer som du skapar till Tableau Server som anpassade administrativa vyer.

Mer information om inbyggda administrativa vyer finns i [Administrativa vyer](https://help.tableau.com/current/server/sv-se/adminview.htm) .

Mer information om anpassade administrativa vyer finns i [Skapa anpassade administratörsvyer](https://help.tableau.com/current/server/sv-se/adminview_postgres.htm).

Mer information om avancerade övervakningsverktyg finns i [Om Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/sv-se/rmt-intro.htm).

**Obs!** Om du vill använda exempelarbetsboken och publicera vyer på Tableau Server måste du ha Tableau Desktop.

## Andra artiklar i det här avsnittet