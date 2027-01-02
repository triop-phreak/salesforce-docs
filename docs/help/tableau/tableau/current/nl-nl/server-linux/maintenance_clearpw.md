---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d69ba4f747933d35a113c4fb7637d2c1b839ed542b0ca9af0ec9a4dc525159db
title: Opgeslagen wachtwoorden voor dataverbindingen wissen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/maintenance_clearpw.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/maintenance_clearpw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8afa81c13f7cbf6eb8166d5ddd92e29f128d62a92d192949bdd3ea9ecc9c7f1a
description: Clear saved data connection passwords for all Tableau Server users.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Opgeslagen wachtwoorden voor dataverbindingen wissen

Als u serverbeheerder bent en gebruikers in staat stelt wachtwoorden voor databronnen op te slaan, kunnen servergebruikers wachtwoorden voor databronnen opslaan voor meerdere bezoeken en browsers. Zo hoeven ze niet elke keer dat ze verbinding maken met een databron hun referenties in te voeren.

U kunt de wachtwoorden van de databronnen voor alle Tableau Server-gebruikers opnieuw instellen. Hierdoor worden ze gedwongen de volgende keer dat ze een weergave bezoeken waarvoor databaseverificatie vereist is zich aan te melden bij de databronnen. Servergebruikers kunnen ook hun opgeslagen wachtwoorden voor dataverbindingen op individuele basis wissen met behulp van [hun Gebruikersvoorkeuren](https://help.tableau.com/current/pro/desktop/nl-nl/useracct.htm).

### De opgeslagen wachtwoorden voor de dataverbinding voor alle servergebruikers wissen:

1. Klik in een server met enkele site op Instellingen > Algemeen. Selecteer in een server met meerdere sites Alle sites beheren en klik vervolgens op Instellingen > Algemeen.
    
    ![Tabblad Algemeen van de pagina met site-instellingen van Tableau.](/tableau/current/nl-nl/server-linux/nl-nl/Img/maintenance1a.png)
2. Klik onder Opgeslagen referenties op Alle opgeslagen referenties wissen.
    
    ![Instellingen voor opgeslagen referenties, waarbij de knop om alle opgeslagen referenties te wissen is gehighlight.](/tableau/current/nl-nl/server-linux/nl-nl/Img/maintenance5.png)