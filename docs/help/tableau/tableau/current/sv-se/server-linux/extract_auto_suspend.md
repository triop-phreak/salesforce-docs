---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e6248a7250d99d2411cadb9dd8603edecca84ccac90aa07fb5bea6b65dc7a758
title: Inaktivera extraktuppdateringar för inaktiva arbetsböcker och datakällor automatiskt
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/extract_auto_suspend.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/extract_auto_suspend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f3744fd7038fe20c963a97d8e4b5bab6b0877fdc7dbcaaa8bd2964d206b06917
description: Automatically suspend extract refreshes for inactive workbooks and data sources to save resources.
---
[Hoppa till huvudinnehåll](#main-content)

# Inaktivera extraktuppdateringar för inaktiva arbetsböcker och datakällor automatiskt

För att spara resurser kan Tableau automatiskt inaktivera extraktuppdateringsuppgifter för inaktiva arbetsböcker och publicerade datakällor.Den här funktionen gäller bara fullständiga extraktuppdateringar och endast för uppdateringsuppgifter som körs oftare än en gång i veckan.

Den gäller inte:

- inkrementella extraktuppdateringar
- uppdateringsuppgifter som körs veckovis eller mer sällan än veckovis
- publicerade datakällor som uppdateras av Bridge.

Serveradministratörer kan konfigurera hur lång tid en arbetsbok är inaktiv innan extraktuppdateringsuppgifter avbryts.Mer information finns i [Konfigurera avbrytandefunktionen för extraktuppdatering](#Config_auto-suspend) nedan.

**Obs!** Stöd för automatisk avstängning av extraktuppdateringar för datakällor ingår från och med Tableau Server version 2023.3.

Om någon av följande händelser inträffar för en arbetsbok återställs dess timer för nedräkning av inaktivitet:

- Visa bladen i arbetsboken
- Ställa in en datadriven avisering eller prenumeration i arbetsboken
- Ladda ner arbetsboken
- Flytta arbetsbokens plats eller byta ägare

Alla händelser som hämtar data från en publicerad datakälla återställer denna datakällas timer för nedräkning av inaktivitet.Dessa omfattar:

- Inläsning av en arbetsboksvy som är ansluten till datakällan
- Besök på datakällans Fråga data-sida
- Tableau Desktop\-anslutning till datakällan
- I webbredigering öppnar du en arbetsbok som använder en publicerad datakälla, även utan att publicera arbetsboken
- Tableau Prep-flödeskörningar (inklusive schemalagda Prep Conductor-körningar) som använder en datakälla som flödesindata
- En Tableau Pulse-mätvärdessammanfattning eller användarvy som använder en publicerad datakälla
- Användarutlösta ”Kör nu”-uppdateringar av en datakälla

## Konfigurera avbrytandefunktionen för extraktuppdatering

1. Logga in på Tableau Server som serveradministratör.
2. Gå till fliken Allmänt på sidan Inställningar på webbplatsen:
    
    - Om du endast har en plats går du till toppen av webbläsarfönstret och klickar på Inställningar och Allmänt.
    - Om du har flera platser väljer du den plats du vill konfigurera och klickar på Inställningar och Allmänt.
3. På sidan Allmänt gör du följande:
    
    - Markera kryssrutan Inaktivera extraktuppdateringsuppgifter för inaktiva arbetsböcker och datakällor automatiskt under Inaktivera extraktuppdateringsuppgifter automatiskt.
    - Ange antalet dagar, från 7 till 100, som en arbetsbok ska vara inaktiv innan extraktuppdateringsuppgifter pausas.Standardvärdet är 32 dagar.
    - Klicka på **Spara**.

## Meddelanden

E-postaviseringar skickas till arbetsbokens eller datakällans ägare vid följande tidpunkter:

- tre dagar innan extraktuppdateringsschemat pausas
- när extraktuppdateringsschemat pausas

## Återuppta uppskjutna extraktuppdateringar

Uppskjutna extraktuppdateringar återupptas inte automatiskt när någon använder arbetsboken.Detta måste göras manuellt av en server- eller platsadministratör.

Så här visar och återupptar du extraktuppdateringar som har skjutits upp:

1. Logga in på platsen som administratör och klicka på **Uppgifter**.
2. Klicka på fliken **Extraktuppdateringar**.
3. Välj ett eller flera objekt.
4. På menyn **Åtgärder** väljer du **Återuppta**.