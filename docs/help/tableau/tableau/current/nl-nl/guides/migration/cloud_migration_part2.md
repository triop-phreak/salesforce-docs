---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f3c9fc113279566eb5d6dc48bc6953936793500e43a528879aecbfe747513caa
title: Een Tableau Cloud-site maken en configureren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/guides/migration/cloud_migration_part2.md
canonical_url: https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2b592d51a6db161c7eaac44b9e74e542662c7ca1dca361fb3e14044b7199d382
description: U bekijkt de Gids voor handmatige migratie naar Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een Tableau Cloud-site maken en configureren

U bekijkt de [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm). In deze gids wordt beschreven hoe u Tableau Server-implementaties met minder dan 100 gebruikers handmatig naar Tableau Cloud kunt migreren.

Het migratieproces dat in deze gids wordt beschreven, begint door samen met uw accountmanager uw Tableau-licenties over te zetten van Server naar Cloud. Als u Tableau Cloud voorafgaand aan uw migratie wilt uitproberen, bent u ook te allen tijde van harte welkom om [Tableau Cloud uit te proberen](https://www.tableau.com/nl-nl/products/trial).

## Stap 1: werk samen met een accountmanager van Tableau om de licenties over te zetten

De eerste stap in uw migratie is om samen met uw accountmanager uw licenties over te zetten van Server naar Cloud. Nadat dit is gebeurd, hebt u 60 dagen toegang tot beide producten. De meeste klanten met 100 gebruikers of minder voltooien dit migratieproces binnen een week, dus er moet voldoende tijd zijn om toegang te krijgen tot beide producten tijdens de overstap. Indien er meer tijd nodig is, kunt u dit aangeven aan uw accountmanager.

## Stap 2: Extra Tableau Cloud-sites maken

Als u meerdere sites op Tableau Server hebt gemaakt, wilt u mogelijk equivalente sites op Tableau Cloud maken met behulp van [Tableau Cloud Manager](https://help.tableau.com/current/online/nl-nl/cloud_manager_intro.htm). Als cloudbeheerder kunt u: [sites toevoegen](https://help.tableau.com/current/online/nl-nl/cloud_manager_sites.htm) om inhoudsomgevingen te scheiden, gebruikers en licenties te beheren en machtigingen te controleren. Het aantal Tableau Cloud-sites dat u kunt maken, is afhankelijk van de Tableau-editie die u hebt aangeschaft.

Nadat u extra sites hebt gemaakt, gaat u verder met de overige stappen in dit onderwerp voor elke site.

## Stap 3: geef een verificatiemethode op

De standaardverificatiemethode is Gebruikersnaam en wachtwoord (TableauID). Om veilige toegang tot Tableau Cloud te garanderen, is meervoudige verificatie vereist voor TableauID-gebruikers. We ondersteunen ook vele industrienormen voor Eenmalige aanmelding. Zie [Authenticatie](https://help.tableau.com/current/online/nl-nl/security_auth.htm) voor meer informatie om te bepalen welke verificatiemethode het meest zinvol is voor uw organisatie.

## Stap 4: maak uzelf vertrouwd met de site

Loop door de [site-instellingen](https://help.tableau.com/current/online/nl-nl/sites_add.htm) en zorg ervoor dat ze op de juiste manier zijn geconfigureerd voor de behoeften van uw organisatie.

## Stap 5: configureer de dataconnectiviteit

De manier waarop Tableau Cloud verbinding maakt met data verschilt afhankelijk van waar de data is opgeslagen. Elke methode kan een andere voorbereiding vereisen en wordt hieronder uiteengezet. Als u niet zeker weet welke optie voor u geschikt is, neem dan contact op met uw accountmanager.

### Openbaar beschikbare clouddata

Openbaar beschikbare clouddata omvat bijvoorbeeld Google Drive, Dropbox, OneDrive en Snowflake.

Als de verbinding een database is, moet u mogelijk Tableau Cloud inschakelen om er query's op uit te voeren. Zie [Toegang autoriseren tot Cloud-data die worden gepubliceerd naar Tableau Cloud](https://help.tableau.com/current/pro/desktop/nl-nl/publish_tableau_online_ip_authorization.htm) om de verbinding in te schakelen.

Voor platte bestanden zoals Excel- en .csv-bestanden: we raden aan deze bestanden op te slaan in een cloudopslagplaats zoals Google Drive, Dropbox of OneDrive. Vervolgens kunt u directe connectiviteit met de data van Tableau Cloud inschakelen. Als dat geen optie is, moet u Tableau Bridge configureren om de connectiviteit met platte bestanden die lokaal zijn opgeslagen te behouden.

### Data op locatie, lokale bestanden of privéclouddata

Lokale bestanden, privéclouddata en data op locatie kunnen bijvoorbeeld SQL Server-, Oracle- of lokale Excel-bestanden zijn.

Als u vereisten voor privédata hebt, moet u [Tableau Bridge](https://help.tableau.com/current/online/nl-nl/to_bridge_install.htm) installeren en configureren. Tableau Bridge biedt veilige communicatie tussen Tableau Cloud en data achter firewalls. Installeer Bridge achter uw firewall op een aparte computer die toegang heeft tot uw data. Zie [Over de Bridge-client](https://help.tableau.com/current/online/nl-nl/to_bridge_client.htm).

Optioneel: u kunt lokale bestanden (Excel, CSV, enz.) opslaan in een cloudopslagplaats als Google Drive, Dropbox, Onebox in plaats van Tableau Bridge te gebruiken.

## Migratieworkflow

Deze gids is opgebouwd volgens een stapsgewijs proces voor het migreren naar Tableau Cloud:

1. [De migratie plannen](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part1.htm)
2. **U bent hier:** Een Tableau Cloud-site 00 maken en configureren
3. [Virtuele verbindingen migreren](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part2-5.htm)
4. [Databronnen, werkmappen en Prep-flows naar Tableau Cloud migreren](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part3.htm)
5. [Vernieuwingsschema's opnieuw maken voor Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part4.htm)
6. [Machtiging en toegang tot inhoud configureren voor gemigreerde gebruikers](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part5.htm)
7. [Resterende gebruikers toevoegen aan Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part6.htm)
8. [Checklist voor migratie van eindgebruikers](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part7.htm)