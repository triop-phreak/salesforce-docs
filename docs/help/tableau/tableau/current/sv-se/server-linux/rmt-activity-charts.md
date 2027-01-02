---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eb73f8137af075a7cdc09623e48e8ba110467856f0f30b754ec7f53a285eee49
title: Tableau Resource Monitoring Tool-aktivitetssidor
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/rmt-activity-charts.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/rmt-activity-charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dfaced66c36bfa5de97df579a829cc2679f2285f93868b8c422040b9c01e9ace
description: Understand the Resource Monitoring Tool activity pages and performance metrics.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Resource Monitoring Tool-aktivitetssidor

Tableau Resource Monitoring Tool inkluderar instrumentpaneler som hjälper dig att övervaka och analysera olika prestandamätvärden som användning av maskinvaruresurser, användaraktivitet och status för Tableau Server-processer. Dessa kan vara användbara för att identifiera flaskhalsar som försämrar prestandan och Tableau Servers övergripande hälsa.

Det här ämnet beskriver informationen på sidan **Aktivitet**. Aktivitetssidan ger dig nästa nivå av detaljer om vad du kan se i diagrammen på sidan **Prestanda**. Filtervalen på endera av dessa rapportpaneler överförs till den andra så att du kan se motsvarande information när du försöker identifiera prestandaproblem.

Aktivitetssidan inkluderar detaljerad information om följande:

- VizQL-sessioner
- Bakgrundsuppgifter
- Datafrågor
- Visa belastningar
- Långsammaste vyer

![Fältet Aktivitet i Tableau Resource Monitoring Tool.](/tableau/current/sv-se/server-linux/sv-se/Img/rmt-activity-tabs.png)

## VizQL-sessioner

Visar dig en lista över alla VizQL-sessioner under det valda tidsintervallet. En VizQL-session är en uppsättning interaktioner som en användare har med en arbetsbok på Tableau Server.

Klicka på ett sessions-ID för att få ett sammanfattningsdiagram och mer detaljer såsom begäranden som gjorts under sessionen, varaktighet för begärandena och relaterade arbetsbokssessioner. Du kan även se relaterade datafrågor, incidenter som rapporterats och den miljöaktivitet som filtrerats till samma tidsperiod som VizQL-sessionens tidsperiod.

## Bakgrundsuppgifter

Visar dig en lista över alla bakgrundsuppgifter under det valda tidsintervallet.

Klicka på starttiden för uppgiften för att se mer detaljer om bakgrundsuppgiften inklusive en sammanfattning som visar dig en jämförelse av den tid det tog att slutföra uppgiften kontra genomsnittlig tid det tar att slutföra liknande uppgifter. Du kan även se relaterade incidenter som rapporterats och den övergripande miljöaktiviteten under tiden som uppgiften kördes.

Klicka på platsnamnet för att se mer information om platsen inklusive antal arbetsböcker, vyer och VizQL-sessioner för varje projekt på den platsen.

## Datafrågor

Visar dig en lista över alla datafrågor under det valda tidsintervallet.

Klicka på en fråga för att information om frågeprestanda, fullständig frågetext och anslutningsinformation.

## Visa belastningar

Visar dig en lista över återgivna vyer under det valda tidsintervallet.

Med filtret **Allvarlighetsgrad för inläsningstid** kan du filtrera vyer som tar mycket längre tid än förväntat att läsa in. Det här använder samma baslinjekoncept och jämförelser som för diagrammet över **långsamma inläsningar av efterfrågade vyer**. Baslinjen etableras genom att beräkna medianvärdet för de första 10 gångerna en specifik arbetsbok återges. När baslinjen har fastställts jämförs tiden det tar för en arbetsbok att laddas med sin egen baslinje varje gång samma arbetsbok återges i framtiden.

Kategorierna för allvarlighetsgrad för inläsningstid är följande:

- **Normal:** <=2x baslinje
- **Lång:** >=2x baslinje
- **Mycket lång:** >=4x baslinje
- **Misslyckades:** Gick inte att ladda eller ledde till ett fel
- **Bearbetning:** Baslinjeberäkningen pågår och har inte fastställts än.

## Långsamma vyer

Visar dig listan över alla vyer som tagit längst tid i fallande ordning. Listan baseras på genomsnittlig inläsningstid i stället för en jämförelse mot en baslinje. Du kan förfina listan efter varaktighet, publicerare, plats eller specifik vy.

- Klicka på vyn för att få upp mer detaljer om inläsningstider. Du kan även se relaterade incidenter som rapporterats och den övergripande miljöaktiviteten under tiden som uppgiften kördes.
- Klicka på en arbetsbok för att se mer detaljer om en specifik arbetsbok.

## Vem kan göra detta?

Alla användare av Resource Monitoring Tool kan visa diagrammen.

## Relaterade ämnen

- [Övervaka Tableau Servers prestanda med Tableau Resource Monitoring Tool](https://help.tableau.com/current/server-linux/sv-se/rmt-charts.htm)
- [Prestandatabeller i Tableau Resource Monitoring Tool](https://help.tableau.com/current/server-linux/sv-se/rmt-performance-charts.htm)
- [Innehållssidor i Tableau Resource Monitoring Tool](https://help.tableau.com/current/server-linux/sv-se/rmt-content-pages.htm)