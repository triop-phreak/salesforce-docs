---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8fa562740a658a741849b6513ee9517b9be667cee1752d3d4f401b9f87cfd187
title: Inaktivera extraktuppdateringar för inaktiva arbetsböcker och datakällor automatiskt
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/extract_auto_suspend.md
canonical_url: https://help.tableau.com/current/online/sv-se/extract_auto_suspend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bbbaec35cecb85a21a24bba95ee2b3ef42d566dc65545c37e8ec402d8c0e3573
description: Automatically suspend extract refreshes for inactive workbooks and data sources to save resources.
---
[Hoppa till huvudinnehåll](#main-content)

# Inaktivera extraktuppdateringar för inaktiva arbetsböcker och datakällor automatiskt

För att spara resurser kan Tableau automatiskt inaktivera extraktuppdateringsuppgifter för inaktiva arbetsböcker och publicerade datakällor.Den här funktionen gäller bara fullständiga extraktuppdateringar och endast för uppdateringsuppgifter som körs oftare än en gång i veckan.

Den gäller inte:

- inkrementella extraktuppdateringar
- uppdateringsuppgifter som körs veckovis eller mer sällan än veckovis
- publicerade datakällor som uppdateras av Bridge.

Extraktuppdateringsuppgifter för en inaktiv arbetsbok avbryts efter att arbetsboken har varit inaktiv i 32 dagar.

**Obs!** Stöd för automatisk avstängning av extraktuppdateringar för datakällor ingår från och med Tableau Cloud-versionen från juli 2023.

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

## Meddelanden

E-postaviseringar skickas till arbetsbokens eller datakällans ägare vid följande tidpunkter:

- tre dagar innan extraktuppdateringsschemat pausas
- när extraktuppdateringsschemat pausas

## Återuppta uppskjutna extraktuppdateringar

Uppskjutna extraktuppdateringar återupptas inte automatiskt när någon använder arbetsboken.Detta måste göras manuellt av en platsadministratör.

Så här visar och återupptar du extraktuppdateringar som har skjutits upp:

1. Logga in på platsen som administratör och klicka på **Uppgifter**.
2. Klicka på fliken **Extraktuppdateringar**.
3. Välj ett eller flera objekt.
4. På menyn **Åtgärder** väljer du **Återuppta**.