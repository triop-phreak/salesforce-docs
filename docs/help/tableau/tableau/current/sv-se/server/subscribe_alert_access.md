---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 107e317d0f6c0cb929d8d2b91445af60865a078386bd6071f923da42c7a9dc32
title: Säkerställa åtkomst till prenumerationer och datadrivna aviseringar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/subscribe_alert_access.md
canonical_url: https://help.tableau.com/current/server/sv-se/subscribe_alert_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 075c56085e3f08912f8bfaa1b93ff662227a215ffee0fb679951e5b48a18ee55
description: Ensure users can access subscriptions and data-driven alerts.
---
[Hoppa till huvudinnehåll](#main-content)

# Säkerställa åtkomst till prenumerationer och datadrivna aviseringar

För att se till att användare ser knapparna Prenumerera och Avisera i verktygsfältet Tableau Server och kan ta emot relaterade e-postmeddelanden så gör du följande:

- **Konfigurera SMTP och händelseaviseringar på Tableau Server**: Se [Skapa en plats för prenumerationer](https://help.tableau.com/current/server/sv-se/subscribe.htm).
- **Se till att användare har en e-postadress i Tableau Server**: Användare kan uppdatera sin e-postadress i [sin kontoinställningssida](http://onlinehelp.tableau.com/current/pro/desktop/sv-se/useracct.htm).
- **Inbädda inloggningsuppgifter för databasen eller kräv dem inte**: För att e-posta data i en vy behöver Tableau Server komma åt data utan användarinblandning. Det här kan åstadkommas genom att använda en arbetsbok med inbäddade inloggningsuppgifter för databasen, en Tableau Server\-datakälla eller data som inte kräver inloggningsuppgifter (som en fil som ingår med arbetsboken vid publiceringstid).
- **Se till att användare har åtkomst till de arbetsböcker och vyer de behöver**: Åtkomst till arbetsböcker och vyer på servern styrs av behörigheten Vy. För att kunna få bilder av innehåll i e-postmeddelanden så behöver användare även behörigheten Ladda ner bild/PDF. Mer information finns i [Behörigheter](https://help.tableau.com/current/server/sv-se/permissions.htm#permissioncapabilities).
- **Undvik betrodd autentisering för inbäddade vyer**: Om du använder begränsade biljetter (standardinställningen) för att återge en inbäddad vy så visas inte knapparna Prenumerera och Avisera.
    
    (Endast aviseringar) Se till att användare har åtkomst till publicerade datakällor med Visa och anslut-funktioner.