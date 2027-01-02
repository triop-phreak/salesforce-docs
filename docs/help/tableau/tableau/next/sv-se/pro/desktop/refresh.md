---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 094b1742f0fe774de82c91994c390c9783a8225f459811cf413e1c70617d5390
title: Uppdatera data eller pausa automatiska uppdateringar
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/pro/desktop/refresh.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/sv-se/refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e7463c53b4fc9c33572e4ef0b8afea75c142d624b35066e8338e9b2e153ab5f3
description: Refresh data or pause automatic updates while interacting with a view on the web.
products:
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Uppdatera data eller pausa automatiska uppdateringar

Med hjälp av Tableau Server och Tableau Cloud kan du styra hur vyer interagerar med datakällor. Detta låter dig hålla data uppdaterade och förbättra prestandan.

## Uppdatera data

Om en datakälla förändras (såsom med nya fält, fältnamn eller datavärden) återspeglar vyn dessa förändringar nästa gång sidan laddas. Om du vill uppdatera data manuellt när du interagerar med en vy, till exempel utföra flera åtgärder samtidigt utan att uppdatera mellan var och en av dem, klickar du på uppdateringsikonen i verktygsfältet.

![Ikonen för att uppdatera extrakt.](/tableau/next/sv-se/pro/desktop/sv-se/Img/refreshdata1_92.png)

När data uppdateras rensar Tableau Server och Tableau Cloud all cache och hämtar den senaste informationen från datakällan. Om du arbetar med en komplex vy eller en stor datakälla kan det ta lång tid att uppdatera data.

## Pausa automatiska uppdateringar

Allt eftersom du interagerar med en vy måste servern då och då kontakta datakällan för att uppdatera vyn. Klicka på ikonen pausa i verktygsfältet för att tillfälligt upphöra med uppdateringar vilket låter dig snabbare interagera med en vy.

![Ikonen för att uppdatera en datakälla.](/tableau/next/sv-se/pro/desktop/sv-se/Img/pause1_92.png)

Klicka på ikonen fortsätt för att återigen automatiskt kontakta datakällan vid behov.

![Ikonen för att aktivera en datakälla.](/tableau/next/sv-se/pro/desktop/sv-se/Img/pause2_92.png)

## Stoppa långvariga åtgärder

När det tar lång tid att ladda en interaktion visas en dialogruta där du kan stoppa åtgärden. Om du stoppar den försätts visualiseringen i ett inaktivt tillstånd, ungefär som när du pausar automatiska uppdateringar.

När du har stoppat en åtgärd kan du välja att göra något av följande:

- Avbryt åtgärden och återgå till föregående tillstånd. Om du vill göra det använder du knappen **Ångra** i verktygsfältet.
- Låt åtgärden slutföras. Om du vill göra det använder du knappen **Återuppta automatiska uppdateringar** i verktygsfältet.
- Fortsätt arbeta men utan att uppdatera visualiseringen. Beteendet är detsamma som att pausa automatiska uppdateringar. När du är redo att uppdatera visualiseringen använder du knappen **Återuppta automatiska uppdateringar** i verktygsfältet.

Tänk på att det kan ta ett tag att slutföra åtgärden när du återupptar automatiska uppdateringar.