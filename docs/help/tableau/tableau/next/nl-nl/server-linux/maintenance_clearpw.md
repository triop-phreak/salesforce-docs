---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a0d0502d69d0f58656c93203a130ca2b6efe07e92540f23075614ff5cdd50f0b
title: Opgeslagen wachtwoorden voor dataverbindingen wissen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/maintenance_clearpw.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/maintenance_clearpw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f9f12cdf8a0d4c682490b460a42a2681adcd88039a130e437588134ccc55658b
description: Clear saved data connection passwords for all Tableau Server users.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Opgeslagen wachtwoorden voor dataverbindingen wissen

Als u serverbeheerder bent en gebruikers in staat stelt wachtwoorden voor databronnen op te slaan, kunnen servergebruikers wachtwoorden voor databronnen opslaan voor meerdere bezoeken en browsers. Zo hoeven ze niet elke keer dat ze verbinding maken met een databron hun referenties in te voeren.

U kunt de wachtwoorden van de databronnen voor alle Tableau Server-gebruikers opnieuw instellen. Hierdoor worden ze gedwongen de volgende keer dat ze een weergave bezoeken waarvoor databaseverificatie vereist is zich aan te melden bij de databronnen. Servergebruikers kunnen ook hun opgeslagen wachtwoorden voor dataverbindingen op individuele basis wissen met behulp van [hun Gebruikersvoorkeuren](https://help.tableau.com/current/pro/desktop/nl-nl/useracct.htm).

### De opgeslagen wachtwoorden voor de dataverbinding voor alle servergebruikers wissen:

1. Klik in een server met enkele site op Instellingen > Algemeen. Selecteer in een server met meerdere sites Alle sites beheren en klik vervolgens op Instellingen > Algemeen.
    
    ![Tabblad Algemeen van de pagina met site-instellingen van Tableau.](/tableau/next/nl-nl/server-linux/nl-nl/Img/maintenance1a.png)
2. Klik onder Opgeslagen referenties op Alle opgeslagen referenties wissen.
    
    ![Instellingen voor opgeslagen referenties, waarbij de knop om alle opgeslagen referenties te wissen is gehighlight.](/tableau/next/nl-nl/server-linux/nl-nl/Img/maintenance5.png)