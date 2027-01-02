---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: acbc6343f3795debf181a5a4bf12b60319eae9f26422d0bdf96dc9b6c501d1ba
title: Säkerställa åtkomst till prenumerationer och datadrivna aviseringar
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/subscribe_alert_access.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/subscribe_alert_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d7cda04dd6f94bc05d533a663ced61293dcb2bbb6c971e3dbd5b4a969fa7c5bb
description: Ensure users can access subscriptions and data-driven alerts.
---
[Hoppa till huvudinnehåll](#main-content)

# Säkerställa åtkomst till prenumerationer och datadrivna aviseringar

För att se till att användare ser knapparna Prenumerera och Avisera i verktygsfältet Tableau Server och kan ta emot relaterade e-postmeddelanden så gör du följande:

- **Konfigurera SMTP och händelseaviseringar på Tableau Server**: Se [Skapa en plats för prenumerationer](https://help.tableau.com/v0.0/server-linux/sv-se/subscribe.htm).
- **Se till att användare har en e-postadress i Tableau Server**: Användare kan uppdatera sin e-postadress i [sin kontoinställningssida](http://onlinehelp.tableau.com/current/pro/desktop/sv-se/useracct.htm).
- **Inbädda inloggningsuppgifter för databasen eller kräv dem inte**: För att e-posta data i en vy behöver Tableau Server komma åt data utan användarinblandning. Det här kan åstadkommas genom att använda en arbetsbok med inbäddade inloggningsuppgifter för databasen, en Tableau Server\-datakälla eller data som inte kräver inloggningsuppgifter (som en fil som ingår med arbetsboken vid publiceringstid).
- **Se till att användare har åtkomst till de arbetsböcker och vyer de behöver**: Åtkomst till arbetsböcker och vyer på servern styrs av behörigheten Vy. För att kunna få bilder av innehåll i e-postmeddelanden så behöver användare även behörigheten Ladda ner bild/PDF. Mer information finns i [Behörigheter](https://help.tableau.com/v0.0/server-linux/sv-se/permissions.htm#permissioncapabilities).
- **Undvik betrodd autentisering för inbäddade vyer**: Om du använder begränsade biljetter (standardinställningen) för att återge en inbäddad vy så visas inte knapparna Prenumerera och Avisera.
    
    (Endast aviseringar) Se till att användare har åtkomst till publicerade datakällor med Visa och anslut-funktioner.