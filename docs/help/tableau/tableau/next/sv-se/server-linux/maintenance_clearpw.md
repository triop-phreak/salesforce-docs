---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 942acf5a643328f3646b68dd119f11286d052be26958a4f40c95c9b7337f631c
title: Rensa sparade lösenord för dataanslutningar
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/maintenance_clearpw.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/maintenance_clearpw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee00d0cc2cbf74daa2ed271dbff8d439e615f021b1a79a21cc33b34f850e0b44
description: Clear saved data connection passwords for all Tableau Server users.
---
[Hoppa till huvudinnehåll](#main-content)

# Rensa sparade lösenord för dataanslutningar

Som serveradministratör kan du låta användarna spara lösenord för datakällor. Om du gör det kan serveranvändare spara lösenorden för datakällor över flera besök och webbläsare, så att de slipper ange sina inloggningsuppgifter varje gång de ansluter till en datakälla.

Du kan återställa lösenorden för datakällor för alla Tableau Server-användare. Genom att göra det tvingar du dem att logga in till datakällorna nästa gång de besöker en vy som kräver databasautentisering. Serveranvändare kan också själva rensa sina sparade lösenord för dataanslutningar via sidan [Användarinställningar](https://help.tableau.com/current/pro/desktop/sv-se/useracct.htm).

### Så här rensar du sparade lösenord för dataanslutningar för alla serveranvändare:

1. Om det gäller en server för en enda plats klickar du på Inställningar \> Allmänt. Om det gäller en server för flera platser väljer du Hantera alla platser och klickar på Inställningar > Allmänt.
    
    ![Fliken Allmänt på sidan för Tableau-platsinställningar.](/tableau/next/sv-se/server-linux/sv-se/Img/maintenance1a.png)
2. Klicka på Rensa alla sparade inloggningsuppgifter under Sparade inloggningsuppgifter.
    
    ![Inställningarna Sparade inloggningsuppgifter med en knapp för att rensa alla sparade inloggningsuppgifter markerad.](/tableau/next/sv-se/server-linux/sv-se/Img/maintenance5.png)