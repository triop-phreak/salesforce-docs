---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ca71b2e72398e08f41d2a97ae0fb5d689209a1018c482a0c139c7df73ac8bcf0
title: Opgeslagen wachtwoorden voor dataverbindingen wissen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/maintenance_clearpw.md
canonical_url: https://help.tableau.com/current/server/nl-nl/maintenance_clearpw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c834365184e2316550b5166fb9c127876e6d455b29726dfaf9eb95660bc6302c
description: Clear saved data connection passwords for all Tableau Server users.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Opgeslagen wachtwoorden voor dataverbindingen wissen

Als u serverbeheerder bent en gebruikers in staat stelt wachtwoorden voor databronnen op te slaan, kunnen servergebruikers wachtwoorden voor databronnen opslaan voor meerdere bezoeken en browsers. Zo hoeven ze niet elke keer dat ze verbinding maken met een databron hun referenties in te voeren.

U kunt de wachtwoorden van de databronnen voor alle Tableau Server-gebruikers opnieuw instellen. Hierdoor worden ze gedwongen de volgende keer dat ze een weergave bezoeken waarvoor databaseverificatie vereist is zich aan te melden bij de databronnen. Servergebruikers kunnen ook hun opgeslagen wachtwoorden voor dataverbindingen op individuele basis wissen met behulp van [hun Gebruikersvoorkeuren](https://help.tableau.com/current/pro/desktop/nl-nl/useracct.htm).

### De opgeslagen wachtwoorden voor de dataverbinding voor alle servergebruikers wissen:

1. Klik in een server met enkele site op Instellingen > Algemeen. Selecteer in een server met meerdere sites Alle sites beheren en klik vervolgens op Instellingen > Algemeen.
    
    ![Tabblad Algemeen van de pagina met site-instellingen van Tableau.](/tableau/current/nl-nl/server/nl-nl/Img/maintenance1a.png)
2. Klik onder Opgeslagen referenties op Alle opgeslagen referenties wissen.
    
    ![Instellingen voor opgeslagen referenties, waarbij de knop om alle opgeslagen referenties te wissen is gehighlight.](/tableau/current/nl-nl/server/nl-nl/Img/maintenance5.png)