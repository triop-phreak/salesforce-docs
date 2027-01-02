---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 98faf19baf8a4393892c6f1535882c34ac95023469275bd66b0f783b52c41d94
title: "Snabbstart: Använd inloggningsbaserad licenshantering med Tableau Server"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/license_lblm_quick_start.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/license_lblm_quick_start.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d79f0ef7743982a52c22976e00c12c404ac677a1ac2a50a6aa7585d28084b452
description: Quick start for using login-based license management with Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Snabbstart: Använd inloggningsbaserad licenshantering med Tableau Server

Du kan använda följande steg för att snabbt komma igång med inloggningsbaserad licenshantering.

### Steg 1: Installera Tableau Server

Om du vill använda inloggningsbaserad licenshantering för att aktivera Tableau måste du installera Tableau Server version 2021.1 eller senare och aktivera den med en produktnyckel som är aktiverad för inloggningsbaserad licenshantering.Med Inloggningsbaserad licenshantering kan Tableau Creator-användare logga in och aktivera Tableau Desktop eller Tableau Prep Builder.

**Obs** Om Tableau Server\-produktnyckeln inte har aktiverats för inloggningsbaserad licenshantering i Tableau-kundportalen ska du kontakta din Tableau-kontorepresentant.

Följande avsnitt innehåller mer information om att installera Tableau Server och använda inloggningsbaserad licenshantering för att aktivera Tableau Desktop och Tableau Prep Builder:

- [Installera och konfigurera Tableau Server](https://help.tableau.com/current/server-linux/sv-se/install_config_top.htm)
- [Kom igång med Tableau Server på Linux](https://help.tableau.com/current/server-linux/sv-se/get_started_server.htm)

Information om hur du ändrar inloggningsbaserad licenshantering\-konfigurationsinställningarna eller inaktiverar inloggningsbaserad licenshantering på Tableau Server finns i [Ändra inställningar för inloggningsbaserad licenshantering](https://help.tableau.com/current/server-linux/sv-se/license_lblm.htm#Step_2).

### Steg 2: Lägg till auktoriserade användare till Tableau Server

När du har aktiverat Tableau Server kan du [lägga till behöriga användare](https://help.tableau.com/current/server-linux/sv-se/users_add.htm).När du lägger till användare måste du välja platsroll för den användaren, till exempel Creator, Explorer eller platsadministratör.Användare som aktiverar Tableau Desktop eller Tableau Prep Builder måste tilldelas en roller Creator (Creator eller platsadministratör – Creator).Mer information om webbplatsroller finns i [Ställa in användarnas platsroller](https://help.tableau.com/current/server-linux/sv-se/users_site_roles.htm).

### Steg 3: Aktivera Tableau Desktop eller Tableau Prep Builder

En Creator-användare måste ladda ned och installera Tableau Desktop och/eller Tableau Prep Builder på sin dator innan den kan aktiveras med inloggningsbaserad licenshantering.Mer information finns i [Installera Tableau Desktop eller Tableau Prep Builder från användargränssnittet](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_download_and_install.htm).

1. Starta Tableau Desktop eller Tableau Prep Builder.
    
    Om det här är första gången du startar Tableau Desktop eller Tableau Prep Builder kan du välja mellan att starta en 14 dagars kostnadsfri provversion av Tableau Prep Builder, ladda ned Tableau Desktop Free Edition eller aktivera Tableau.
2. Klicka på Aktivera Tableau.
3. På skärmen Aktivera Tableau klickar du på Aktivera genom att logga in på en server för att logga in och aktivera Tableau med inloggningsbaserad licenshantering.
4. När du ser en uppmaning anger du URL:en för Tableau Server för att logga in med dina inloggningsuppgifter.
5. När du har autentiserats av Tableau Server är Tableau Desktop och/eller Tableau Prep Builder aktiverad och klar för användning.