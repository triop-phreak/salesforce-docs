---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f54621a3efc3d31ddd4d59816e7e3b036a8598e2e80f7ffe7ceb5360ccc828ee
title: Få insikter snabbare med Förklara data
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/explain_data.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/explain_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c75597145601a5b423b104ec3875bd882bf1d3944a863f4f1152652b4eb82b3c
description: Use Explain Data to inspect marks and uncover outliers and correlations in a viz.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Få insikter snabbare med Förklara data

Förklara data i dataguiden hjälper dig att inspektera, avslöja och gräva djupare i markeringarna i en visualisering när du analyserar dina data. Du kan använda Förklara data för att analysera instrumentpaneler, blad eller valda markeringar för möjliga utstickare och korrelationer i underliggande data. Förklara data skapar statistiska modeller och föreslår möjliga förklaringar till enskilda markeringar i en visualisering, inklusive potentiellt relaterade data från datakällan som inte används i den aktuella vyn.

Mer information om hur du kör Förklara data och utforskar förklaringar finns i [Kom igång med Förklara data](https://help.tableau.com/current/public/desktop/sv-se/explain_data_basics.htm).

**Obs!** Det här ämnet innehåller en beskrivning av hur Förklara data fungerar i Tableau-version 2021.2 och senare. Läs det här ämnet i [hjälp med version 2021.1 av Förklara data](https://help.tableau.com/v2021.1/pro/desktop/sv-se/explain_data.htm "Länk till föregående version av hjälpämnet i Tableau-version 2021.1") om du har en tidigare Tableau-version.

Använd Förklara data som startpunkt när du skapar olika vyer för att utforska dina data grundligare och kunna ställa bättre frågor. Mer information finns i [Hur du använder Förklara data för att utöka analysen](#How). Mer information om vilka egenskaper som gör en datakälla mer intressant att använda med Förklara data finns i [Krav och överväganden vid användning av Förklara data](https://help.tableau.com/current/public/desktop/sv-se/explain_data_requirements.htm).

## Åtkomst till Förklara data

Som standard är Förklara data aktiverat på platsnivå. Serveradministratörer (Tableau Server) och platsadministratörer (Tableau Cloud) kan kontrollera om Förklara data är tillgängligt för en plats. Mer information finns i [Inaktivera eller aktivera Förklara data för en plats](https://help.tableau.com/current/public/desktop/sv-se/explain_data_enable.htm).

Författare som kan redigera arbetsböcker och har behörighet att köra Förklara data för arbetsböcker kan köra Förklara data i redigeringsläge. Alla användare med behörigheten Kör Förklara data kan köra Förklara data i visningsläge i Tableau Cloud och Tableau Server.

Om platsadministratören tillåter det kan förklaringar delas i visningsläge via e-post eller Slack med andra Tableau Cloud- och Tableau Server-användare. Mer information finns i [Konfigurera Tableau för att låta användare dela förklaringar via e-post och Slack](https://help.tableau.com/current/public/desktop/sv-se/explain_data_control_access.htm#ConfigureSlackEmail).

Författare kan använda inställningar för Förklara data för att styra vilka förklaringstyper som visas i rutan Dataguide.

Mer information om åtkomstkontroll angående Förklara data, förklaringstyper och fält finns i [Kontrollera åtkomst till Förklara data](https://help.tableau.com/current/public/desktop/sv-se/explain_data_control_access.htm).

## Hur du använder Förklara data för att utöka analysen

Förklara data är ett verktyg som avslöjar och beskriver relationer i data. Det kan inte förklara var det är som orsakar relationerna eller hur du ska tolka data. **Det är du som är experten på dina data.** Din kunskap om och intuition gällande domänen är väsentlig för att få överblick över vilka egenskaper som kan vara intressanta att använda för olika vyer. Mer information i relation till detta finns i [Så fungerar Förklara data](https://help.tableau.com/current/public/desktop/sv-se/explain_data_explained.htm) och [Krav och överväganden vid användning av Förklara data](https://help.tableau.com/current/public/desktop/sv-se/explain_data_requirements.htm).

Mer information om hur Förklara data fungerar och du använder det för att utöka analysen finns i följande Tableau-konferenspresentationer:

- [Från analytiker till statistiker: Förklara data i praktiken (1 timme)](https://www.tableau.com/sv-se/events/tc/2019/analyst-statistician-explain-data-practice)
- [Utnyttja Förklara data (45 minuter)](https://www.tableau.com/sv-se/events/tc/2019/leveraging-explain-data)

## Andra artiklar i det här avsnittet