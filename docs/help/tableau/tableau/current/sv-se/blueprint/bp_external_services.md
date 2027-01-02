---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 32c080d8dc8e68c57fddc462a8ee066b0dee7457da6f719978bc2c7aa01906dc
title: Integrering av datavetenskap
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/blueprint/bp_external_services.md
canonical_url: https://help.tableau.com/current/blueprint/sv-se/bp_external_services.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e2f31753bde84048b03a9988d5ef9fd85db693e68fc48a6245ea16c9e31ae0cb
description: Blueprint overview of integrating data science tools and external services with Tableau.
---
[Hoppa till huvudinnehåll](#main-content)

# Integrering av datavetenskap

> [!TIP]
> 
> Det här innehållet är en del av Tableau Blueprint – ett ramverk med vilket ni kan zooma in och förbättra hur organisationen använder data för att få större genomslag. Sätt igång genom att göra vår [utvärdering](https://www.tableau.com/sv-se/learn/webinars/tableaus-blueprint-self-assessment).

Dataforskningsteam använder en snabbt föränderlig och heterogen uppsättning verktyg för att få fram insikter från data. När teamen knyter dessa verktyg direkt till interaktiva visualiseringar i Tableau blir de senaste analyserna synliga och förståeliga i organisationer. Från Tableau 2020.1 flyttar [Analytics Extensions API](https://tableau.github.io/analytics-extensions-api/) fram gränserna för att utöka Tableau genom att ge utvecklare möjlighet att integrera nya programspråk och ny programvara med Tableaus dynamiska beräkningsspråk och föra samman alla intressenter i dataforskningsprocessen.

I och med att API:n släpps kallas även Tableaus befintliga externa tjänster, Python, R och MATLAB, för ”Analytics Extensions”. Analytics Extensions API baseras på ursprungliga [TabPy External Services API](https://github.com/tableau/TabPy) och TabPy kan anses vara Tableaus referensimplementering av API. Användare kan ansluta till sina egna tjänster via anslutningstypen TabPy/External API i Tableau som har stöd för inloggningsuppgifter via grundläggande autentisering och SSL.

Ett av kärnscenarierna för Analytics Extensions är integrering av prediktiva modeller i Tableau-visualiseringar. Dynamiska integrationer ger möjlighet till prediktioner utifrån senaste data i realtid, flexibla test av scenarier och prediktioner på filtrerade datauppsättningar som är för stora att förbearbeta. Genom att kombinera avancerad statistisk analys med Tableau ges användare på alla nivåer möjlighet att dra nytta av fördelarna utan djupare kunskap om underliggande statistikpaket och -funktioner. Det behövs ytterligare konfiguration i Tableau Server för att möjliggöra extern avancerad analysfunktionalitet.

Mer information om Analytics Extensions API finns om du går med i [Tableaus utvecklarprogram](https://www.tableau.com/sv-se/developer).