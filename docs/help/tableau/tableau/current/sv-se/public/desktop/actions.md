---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b9f3d57b94a97d4dfd1dbef5945a28496f5b8c7ae3eaeede59a3fdfe7045e37
title: Åtgärder
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/actions.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/actions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f61ef79b889faf1df8af8a728748c72e9d0bdef830f3399e63b01aafbe878731
description: Add interactivity with filter, highlight, URL, parameter, and set actions that respond to user selections.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Åtgärder

Lägg till sammanhang och interaktivitet till data med hjälp av åtgärder. Användare interagerar med visualiseringarna genom att välja eller hovra över markeringar eller genom att välja en länk på en verktygstipsmeny. De åtgärder du konfigurerar kan reagera med navigering och ändringar i vyn.

På en instrumentpanel där bostadsförsäljning per stadsdel visas kan du till exempel använda åtgärder för att visa relevant information om en viss stadsdel. Åtgärden att välja en stadsdel i en vy kan markera en karta, filtrera en lista över hus och öppna en webbsida med relevanta folkräkningsdata. Mer relevant information och exempel finns i [A Rough Guide to Dashboard Actions](https://public.tableau.com/en-us/s/blog/2015/06/rough-guide-dashboard-actions) i Tableau Public-bloggen.

## Typer av åtgärder

Det finns flera sorters åtgärder, alla med olika syfte:

- **Filter**. Använd data från en vy för att filtrera data i en annan.
- **Framhäv**. Framhäv intressanta markeringar genom att tona ned alla andra.
- **Gå till URL**. Skapa hyperlänkar till externa resurser, till exempel en webbsida eller en fil.
- **Gå till blad**. Gör det enklare att gå till andra arbetsblad, instrumentpaneler eller berättelser i samma arbetsbok.
- **Ändra parameter**. Låt användare ändra parametervärden genom direkt interaktion med markeringar i en visualisering.
- **Ändra uppsättningsvärden**. Låt användare ändra värden i en uppsättning genom direkt interaktion med markeringar i en visualisering.

## Åtgärdsordning

Åtgärder utförs av Tableau i en specifik ordning:

1. Parameter
2. Uppsättning
3. Filter
4. Gå till blad
5. Framhäv
6. Gå till URL

Inom varje typ utförs åtgärderna i bokstavsordning. Det innebär att om det finns två filteråtgärder så utförs _”En filteråtgärd”_ före ”_Filteråtgärd”._

## Andra artiklar i det här avsnittet