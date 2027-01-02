---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9399605698459f1b502abe3161b331cb28607ac2ba6fda55015148a3411d865d
title: Använda anpassade teckensnitt i Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/customize_fonts.md
canonical_url: https://help.tableau.com/current/server/sv-se/customize_fonts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7e58b90e6f8ade20a0ecde9e2dced286839268ec29b7903ec1440a55bb12b765
description: Use custom fonts by installing them on the machine that is running Tableau Server and on any clients that connect to Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Använda anpassade teckensnitt i Tableau Server

Du kan använda anpassade teckensnitt med Tableau Server. När du gör det är det säkraste sättet att garantera att användare får den upplevelse som du vill att de ska få att tänka på följande:

\-- Teckensnitten måste vara installerade på datorn som Tableau Server körs på. På Windows-servrar installerar du teckensnitten för alla användare (välj Installera för alla användare). När du har installerat teckensnitten startar du om Tableau Server för att använda de nya teckensnitten.
- Teckensnitten måste vara installerade på alla klientdatorer som ansluter till Tableau Server. Du måste har teckensnitten installerade lokalt för att webbläsaren ska kunna visa dem korrekt.
- Bästa praxis är att använda ”webbsäkra” teckensnitt som är installerade som standard på alla de största webbläsarna. Detta ökar sannolikheten att teckensnitten visas korrekt på klientdatorer.
- Olika webbläsare återger samma teckensnitt på olika sätt, så även om en klientwebbläsare har det anpassade teckensnittet installerat kan det hända att det ser annorlunda ut när det visas på en annan webbläsare. Detta kan vara särskilt märkbart med kommentarer eller titlar där specifika avstånd används för att ge en viss effekt.

**Obs!** Mer information om installation av teckensnitt i Windows finns på [Microsoft Knowledgebase](https://support.microsoft.com/en-us/kb/314960).