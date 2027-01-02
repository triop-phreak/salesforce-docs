---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 75ab610be016bee2bf29d299784a91c0bc8ae6b8c75c3abd587a23dffc67d462
title: Gebruikers aan een site toevoegen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/online/sites_addusers.md
canonical_url: https://help.tableau.com/v0.0/online/nl-nl/sites_addusers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 893f6d356c0b0c47968a3c2725e43c16c3bcabb24e6c7d0c92b12331f41d829a
description: Add users to a Tableau Cloud site individually or via CSV import.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Gebruikers aan een site toevoegen

Iedereen die toegang moet hebben tot Tableau Cloud, of het nu is om te bladeren, te publiceren, inhoud te bewerken of de site te beheren, moet als gebruiker worden toegevoegd. Beheerders hebben de volgende opties om gebruikers toe te voegen:

- Voer de gebruikersnamen (e-mailadressen) van gebruikers afzonderlijk in.
- [Gebruikers importeren](https://help.tableau.com/v0.0/online/nl-nl/users_import.htm) via een CSV-bestand dat u maakt met behulp van de [Richtlijnen voor CSV-importbestand](https://help.tableau.com/v0.0/online/nl-nl/csvguidelines.htm).

Dit onderwerp is bedoeld voor sitebeheerders. In dit onderwerp wordt besproken hoe u gebruikers op siteniveau kunt toevoegen. Cloudbeheerders die gebruikers toevoegen aan Tableau Cloud Manager verwijzen wij naar [Gebruikers beheren met Tableau Cloud Manager](https://help.tableau.com/v0.0/online/nl-nl/cloud_manager_users.htm).

### Gebruikers toevoegen

1. Wanneer u bent aangemeld bij de site van Tableau Cloud, selecteert u **Gebruikers**.
2. Klik op de pagina Gebruikers op Gebruikers toevoegen en vervolgens op Gebruikers toevoegen op gebruikersnaam.
    
    ![](/tableau/next/nl-nl/online/nl-nl/Img/users_add_online.png)
3. Selecteer de verificatiemethode waarmee geïmporteerde gebruikers zich bij Tableau Cloud moeten aanmelden. Als er geen verificatie voor de site is geconfigureerd, wordt de verificatiemethode Tableau met MFA toegewezen aan geïmporteerde gebruikers.
    
    **Opmerking:** U kunt naar de pagina Gebruikers gaan om het verificatietype van gebruikers te wijzigen nadat u ze hebt toegevoegd
4. Voer in het tekstvak **Gebruikersnamen invoeren** de namen van de gebruikers in (met de indeling voor het e-mailadres). Als u meer dan één gebruiker toevoegt, scheidt u elke gebruikersnaam met een puntkomma.
    
    Bijvoorbeeld: _tdavis@example.com; jjohnson@example.com; hwilson@example.com_
5. Selecteer een siterol in de vervolgkeuzelijst om die siterol toe te wijzen aan alle gebruikers die u toevoegt.
    
    Zie [Siterollen voor gebruikers instellen](https://help.tableau.com/current/online/nl-nl/users_site_roles.htm) voor definities van siterollen.
6. Klik op Gebruikers toevoegen.

Als de gebruikersnaam van een nieuwe gebruiker al aan een account op tableau.com is gekoppeld, wordt de gebruiker gevraagd zich aan te melden met het bestaande e-mailadres en wachtwoord voor dat account.

Als de gebruikersnaam van een nieuwe gebruiker nog niet aan een account op tableau.com is gekoppeld, wordt de gebruiker gevraagd een voornaam, achternaam en wachtwoord op te geven.

Totdat de gebruiker deze waarden opgeeft, wordt zijn vermelding in de gebruikerslijst van Tableau Cloud weergegeven als het e-mailadres voorafgegaan door een punt. Bijvoorbeeld:

`.snguyen@example.com`

Nadat de gebruiker zich heeft aangemeld, wordt de vermelding bijgewerkt en wordt de volledige naam weergegeven. Bijvoorbeeld:

`Susan Nguyen`