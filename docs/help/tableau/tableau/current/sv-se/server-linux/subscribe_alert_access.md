---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b037f76e03f610360b0ddc390fb876c03ccbeb8970863f071c8f031400ae6965
title: Säkerställa åtkomst till prenumerationer och datadrivna aviseringar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/subscribe_alert_access.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/subscribe_alert_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3ae92f7a941feaeb0f3e978ac332a7681fe4838d940c3fe88892e43da9076426
description: Ensure users can access subscriptions and data-driven alerts.
---
[Hoppa till huvudinnehåll](#main-content)

# Säkerställa åtkomst till prenumerationer och datadrivna aviseringar

För att se till att användare ser knapparna Prenumerera och Avisera i verktygsfältet Tableau Server och kan ta emot relaterade e-postmeddelanden så gör du följande:

- **Konfigurera SMTP och händelseaviseringar på Tableau Server**: Se [Skapa en plats för prenumerationer](https://help.tableau.com/current/server-linux/sv-se/subscribe.htm).
- **Se till att användare har en e-postadress i Tableau Server**: Användare kan uppdatera sin e-postadress i [sin kontoinställningssida](http://onlinehelp.tableau.com/current/pro/desktop/sv-se/useracct.htm).
- **Inbädda inloggningsuppgifter för databasen eller kräv dem inte**: För att e-posta data i en vy behöver Tableau Server komma åt data utan användarinblandning. Det här kan åstadkommas genom att använda en arbetsbok med inbäddade inloggningsuppgifter för databasen, en Tableau Server\-datakälla eller data som inte kräver inloggningsuppgifter (som en fil som ingår med arbetsboken vid publiceringstid).
- **Se till att användare har åtkomst till de arbetsböcker och vyer de behöver**: Åtkomst till arbetsböcker och vyer på servern styrs av behörigheten Vy. För att kunna få bilder av innehåll i e-postmeddelanden så behöver användare även behörigheten Ladda ner bild/PDF. Mer information finns i [Behörigheter](https://help.tableau.com/current/server-linux/sv-se/permissions.htm#permissioncapabilities).
- **Undvik betrodd autentisering för inbäddade vyer**: Om du använder begränsade biljetter (standardinställningen) för att återge en inbäddad vy så visas inte knapparna Prenumerera och Avisera.
    
    (Endast aviseringar) Se till att användare har åtkomst till publicerade datakällor med Visa och anslut-funktioner.