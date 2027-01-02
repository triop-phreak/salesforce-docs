---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 321d8de10ff27e7c472649f97d4c27a91006c2e932dfa8f65052c64865d6b0aa
title: Använda anpassade teckensnitt i Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/customize_fonts.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/customize_fonts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3c44fd004ef2ea5743301e05086c6e2d10cfe9c42939b587b2d0f7ced8e3d934
description: Use custom fonts by installing them on the machine that is running Tableau Server and on any clients that connect to Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Använda anpassade teckensnitt i Tableau Server

Du kan använda anpassade teckensnitt med Tableau Server. När du gör det är det säkraste sättet att garantera att användare får den upplevelse som du vill att de ska få att tänka på följande:

\-- Teckensnitten måste vara installerade på datorn som Tableau Server körs på. När du har installerat teckensnitten startar du om Tableau Server för att använda de nya teckensnitten.
- Teckensnitten måste vara installerade på alla klientdatorer som ansluter till Tableau Server. Du måste har teckensnitten installerade lokalt för att webbläsaren ska kunna visa dem korrekt.
- Bästa praxis är att använda ”webbsäkra” teckensnitt som är installerade som standard på alla de största webbläsarna. Detta ökar sannolikheten att teckensnitten visas korrekt på klientdatorer.
- Olika webbläsare återger samma teckensnitt på olika sätt, så även om en klientwebbläsare har det anpassade teckensnittet installerat kan det hända att det ser annorlunda ut när det visas på en annan webbläsare. Detta kan vara särskilt märkbart med kommentarer eller titlar där specifika avstånd används för att ge en viss effekt.

**Obs!** Mer information om installation av teckensnitt i Linux finns i Linux-distributionens dokumentation och support.