---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a9ba072bfcbb3342849cc242de2457e43f76463314986dfe8c8f4f4fe00675de
title: Rensa sparade lösenord för dataanslutningar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/maintenance_clearpw.md
canonical_url: https://help.tableau.com/current/server/sv-se/maintenance_clearpw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a1dc335bcd3bc337a9168478f437f467ea183aadff675302296ef01c47d8c0b5
description: Clear saved data connection passwords for all Tableau Server users.
---
[Hoppa till huvudinnehåll](#main-content)

# Rensa sparade lösenord för dataanslutningar

Som serveradministratör kan du låta användarna spara lösenord för datakällor. Om du gör det kan serveranvändare spara lösenorden för datakällor över flera besök och webbläsare, så att de slipper ange sina inloggningsuppgifter varje gång de ansluter till en datakälla.

Du kan återställa lösenorden för datakällor för alla Tableau Server-användare. Genom att göra det tvingar du dem att logga in till datakällorna nästa gång de besöker en vy som kräver databasautentisering. Serveranvändare kan också själva rensa sina sparade lösenord för dataanslutningar via sidan [Användarinställningar](https://help.tableau.com/current/pro/desktop/sv-se/useracct.htm).

### Så här rensar du sparade lösenord för dataanslutningar för alla serveranvändare:

1. Om det gäller en server för en enda plats klickar du på Inställningar \> Allmänt. Om det gäller en server för flera platser väljer du Hantera alla platser och klickar på Inställningar > Allmänt.
    
    ![Fliken Allmänt på sidan för Tableau-platsinställningar.](/tableau/current/sv-se/server/sv-se/Img/maintenance1a.png)
2. Klicka på Rensa alla sparade inloggningsuppgifter under Sparade inloggningsuppgifter.
    
    ![Inställningarna Sparade inloggningsuppgifter med en knapp för att rensa alla sparade inloggningsuppgifter markerad.](/tableau/current/sv-se/server/sv-se/Img/maintenance5.png)