---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed95e62d928d8ffe172f06fb35d9f0b477378fe059fad72f8469745eb6636049
title: Säkerställa åtkomst till prenumerationer och datadrivna aviseringar
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/subscribe_alert_access.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/subscribe_alert_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2d20c245d49b17f5d15acf26d8188dafe7c8aeff003fac19921565c33450a49c
description: Ensure users can access subscriptions and data-driven alerts.
---
[Hoppa till huvudinnehåll](#main-content)

# Säkerställa åtkomst till prenumerationer och datadrivna aviseringar

För att se till att användare ser knapparna Prenumerera och Avisera i verktygsfältet Tableau Server och kan ta emot relaterade e-postmeddelanden så gör du följande:

- **Konfigurera SMTP och händelseaviseringar på Tableau Server**: Se [Skapa en plats för prenumerationer](https://help.tableau.com/v0.0/server/sv-se/subscribe.htm).
- **Se till att användare har en e-postadress i Tableau Server**: Användare kan uppdatera sin e-postadress i [sin kontoinställningssida](http://onlinehelp.tableau.com/current/pro/desktop/sv-se/useracct.htm).
- **Inbädda inloggningsuppgifter för databasen eller kräv dem inte**: För att e-posta data i en vy behöver Tableau Server komma åt data utan användarinblandning. Det här kan åstadkommas genom att använda en arbetsbok med inbäddade inloggningsuppgifter för databasen, en Tableau Server\-datakälla eller data som inte kräver inloggningsuppgifter (som en fil som ingår med arbetsboken vid publiceringstid).
- **Se till att användare har åtkomst till de arbetsböcker och vyer de behöver**: Åtkomst till arbetsböcker och vyer på servern styrs av behörigheten Vy. För att kunna få bilder av innehåll i e-postmeddelanden så behöver användare även behörigheten Ladda ner bild/PDF. Mer information finns i [Behörigheter](https://help.tableau.com/v0.0/server/sv-se/permissions.htm#permissioncapabilities).
- **Undvik betrodd autentisering för inbäddade vyer**: Om du använder begränsade biljetter (standardinställningen) för att återge en inbäddad vy så visas inte knapparna Prenumerera och Avisera.
    
    (Endast aviseringar) Se till att användare har åtkomst till publicerade datakällor med Visa och anslut-funktioner.