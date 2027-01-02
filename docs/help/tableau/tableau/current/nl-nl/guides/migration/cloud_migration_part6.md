---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f0fd5c9d9da896813c69b668974adf1974f6402347d7648284ef3c7a48fa920
title: Resterende gebruikers toevoegen aan Tableau Cloud
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/guides/migration/cloud_migration_part6.md
canonical_url: https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part6.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1dddd56731049526d08a678a6bf07f78c5cbde64701b9fa7708254a7f3aae6f1
description: U bekijkt de Gids voor handmatige migratie naar Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Resterende gebruikers toevoegen aan Tableau Cloud

U bekijkt de [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm). In deze gids wordt beschreven hoe u Tableau Server-implementaties met minder dan 100 gebruikers handmatig naar Tableau Cloud kunt migreren.

Nu u alle inhoud hebt gemigreerd en uw projecten, groepen en machtigingen hebt ingesteld, kunt u de rest van (of al) uw gebruikers toevoegen.

In dit onderwerp wordt beschreven hoe u gebruikers binnen een site toevoegt. Cloudbeheerders kunnen Tableau Cloud Manager gebruiken om gebruikers toe te voegen of te verwijderen en hun siterollen op meerdere sites te wijzigen. Zie [Gebruikers beheren met Tableau Cloud Manager](https://help.tableau.com/current/online/nl-nl/cloud_manager_users.htm) voor meer informatie.

## Gebruikers toevoegen

Zodra u gebruikers toevoegt, hebben zij toegang tot de inhoud. Zorg ervoor dat u de procedures in [Machtiging en toegang tot inhoud configureren voor gemigreerde gebruikers](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part5.htm) volgt voordat u gebruikers toevoegt.

We raden u ook aan om meer te weten te komen over de siterollen van gebruikers voordat u naar Tableau Cloud migreert. Zie [Siterollen voor gebruikers instellen](https://help.tableau.com/current/online/nl-nl/users_site_roles.htm).

U kunt gebruikers handmatig toevoegen, zoals hieronder weergegeven. Zie [Gebruikers importeren](https://help.tableau.com/current/online/nl-nl/users_import.htm) als u veel gebruikers hebt en deze in bulk wilt importeren met een CSV-bestand.

### Gebruikers handmatig toevoegen

1. Wanneer u bent aangemeld bij de site van Tableau Server, selecteert u **Gebruikers**.
2. Klik op de pagina Gebruikers op Gebruikers toevoegen en vervolgens op Gebruikers toevoegen op gebruikersnaam.
    
    ![](/tableau/current/nl-nl/guides/migration/nl-nl/Img/users_add_online.png)
3. Selecteer de verificatiemethode waarmee geïmporteerde gebruikers zich bij Tableau Cloud moeten aanmelden. Als er geen verificatie voor de site is geconfigureerd, wordt de verificatiemethode Tableau met MFA toegewezen aan geïmporteerde gebruikers.
    
    **Opmerking:** U kunt naar de pagina Gebruikers gaan om het verificatietype van gebruikers te wijzigen nadat u ze hebt toegevoegd
4. Voer in het tekstvak **Gebruikersnamen invoeren** de namen van de gebruikers in (met de indeling voor het e-mailadres). Als u meer dan één gebruiker toevoegt, scheidt u elke gebruikersnaam met een puntkomma.
    
    Bijvoorbeeld: _tdavis@example.com; jjohnson@example.com; hwilson@example.com_
5. Selecteer een siterol in de vervolgkeuzelijst om die siterol toe te wijzen aan alle gebruikers die u toevoegt.
    
    Zie [Siterollen voor gebruikers instellen](https://help.tableau.com/current/online/nl-nl/users_site_roles.htm) voor definities van siterollen.
6. Klik op Gebruikers toevoegen.

Als de gebruikersnaam van een nieuwe gebruiker al aan een account op tableau.com is gekoppeld, wordt de gebruiker gevraagd zich aan te melden met het bestaande e-mailadres en wachtwoord voor dat account.

Als de gebruikersnaam van een nieuwe gebruiker nog niet aan een account op tableau.com is gekoppeld, wordt de gebruiker gevraagd een voornaam, achternaam en wachtwoord op te geven.

Totdat de gebruiker deze waarden opgeeft, wordt zijn vermelding in de gebruikerslijst van Tableau Server weergegeven als het e-mailadres voorafgegaan door een punt. Bijvoorbeeld:

`.snguyen@example.com`

Nadat de gebruiker zich heeft aangemeld, wordt de vermelding bijgewerkt en wordt de volledige naam weergegeven. Bijvoorbeeld:

`Susan Nguyen`

## Migratieworkflow

Deze gids is opgebouwd volgens een stapsgewijs proces voor het migreren naar Tableau Cloud:

1. [De migratie plannen](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part1.htm)
2. [Een Tableau Cloud-site maken en configureren](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part2.htm)
3. [Virtuele verbindingen migreren](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part2-5.htm)
4. [Databronnen, werkmappen en Prep-flows naar Tableau Cloud migreren](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part3.htm)
5. [Vernieuwingsschema's opnieuw maken voor Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part4.htm)
6. [Machtiging en toegang tot inhoud configureren voor gemigreerde gebruikers](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part5.htm)
7. **U ben hier**: Gebruikers toevoegen aan Tableau Cloud
8. [Checklist voor migratie van eindgebruikers](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part7.htm)