---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dc96c4bbdb5d4f9f29a9e51c24c3e1f772226c4712a0ae25dcc08032784686ad
title: Rensa sparade lösenord för dataanslutningar
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/maintenance_clearpw.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/maintenance_clearpw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a6c05a7c60cdc0d68798a66b32af7effd05cc1128ee0246c17f352f733c0d713
description: Clear saved data connection passwords for all Tableau Server users.
---
[Hoppa till huvudinnehåll](#main-content)

# Rensa sparade lösenord för dataanslutningar

Som serveradministratör kan du låta användarna spara lösenord för datakällor. Om du gör det kan serveranvändare spara lösenorden för datakällor över flera besök och webbläsare, så att de slipper ange sina inloggningsuppgifter varje gång de ansluter till en datakälla.

Du kan återställa lösenorden för datakällor för alla Tableau Server-användare. Genom att göra det tvingar du dem att logga in till datakällorna nästa gång de besöker en vy som kräver databasautentisering. Serveranvändare kan också själva rensa sina sparade lösenord för dataanslutningar via sidan [Användarinställningar](https://help.tableau.com/current/pro/desktop/sv-se/useracct.htm).

### Så här rensar du sparade lösenord för dataanslutningar för alla serveranvändare:

1. Om det gäller en server för en enda plats klickar du på Inställningar \> Allmänt. Om det gäller en server för flera platser väljer du Hantera alla platser och klickar på Inställningar > Allmänt.
    
    ![Fliken Allmänt på sidan för Tableau-platsinställningar.](/tableau/next/sv-se/server/sv-se/Img/maintenance1a.png)
2. Klicka på Rensa alla sparade inloggningsuppgifter under Sparade inloggningsuppgifter.
    
    ![Inställningarna Sparade inloggningsuppgifter med en knapp för att rensa alla sparade inloggningsuppgifter markerad.](/tableau/next/sv-se/server/sv-se/Img/maintenance5.png)