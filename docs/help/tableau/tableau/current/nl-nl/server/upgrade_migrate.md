---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cd5a6b7c0690f6172eedc404760a36175fbe379ccff782690b4886c3a9eb6689
title: Migreren naar nieuwe hardware
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/upgrade_migrate.md
canonical_url: https://help.tableau.com/current/server/nl-nl/upgrade_migrate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8dcd0c5c42b29c51f6e18e3c5eaf9bb27aae0bc09a73a184eea147815ec7738a
description: Migrate Tableau Server to new hardware.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Migreren naar nieuwe hardware

Gebruik de volgende procedure om Tableau Server van de ene computer naar de andere te migreren. U kunt dit doen als u de computerhardware waarop Tableau draait, wilt upgraden.

Deze stappen beschrijven specifiek hoe u Tableau Server-data van uw computer in productie verplaatst naar een nieuwe computer waarop Tableau Server is geïnstalleerd. Voordat u begint, moet u ervoor zorgen dat u de stappen in [Voorbereiden op de upgrade](https://help.tableau.com/current/server/nl-nl/server-upgrade-prepare.htm) volgt, inclusief het maken van een back-up en het verzamelen van alle assets die handmatige handelingen vereisen. Zie [Een volledige back-up maken van Tableau Server en Tableau Server herstellen](https://help.tableau.com/current/server/nl-nl/backup_restore.htm) voor meer informatie. U hebt deze nodig om uw Tableau Server-data en -configuratie te herstellen.

U kunt alleen herstellen vanaf een back-up die hetzelfde type identiteitenarchief heeft als de actieve server. Een back-up van een server die lokale verificatie gebruikt, kan bijvoorbeeld worden hersteld naar een Tableau Server die is geïnitialiseerd met lokale verificatie, maar een back-up van een server die Active Directory-verificatie gebruikt, kan niet worden hersteld naar een server die is geïnitialiseerd met lokale verificatie.

**Opmerking:** deze bewerking omvat stappen die u mogelijk moet uitvoeren via de TSM-opdrachtregel. Om de TSM-CLI te kunnen gebruiken, hebt u beheerdersrechten nodig voor de opdrachtregel op een van de knooppunten in uw installatie en TSM-beheerdersreferenties om TSM-opdrachten uit te voeren.

1. Deactiveer uw productcode op uw oorspronkelijke installatie van Tableau Server. Dit moet u doen zodat u het op de nieuwe computer kunt activeren. Zie Activering Tableau Server-productcode hieronder voor meer informatie.
2. Installeer Tableau Server op de nieuwe computer, activeer uw licentie, configureer de basisinstellingen en maak uw beheerdersgebruiker aan. Zie [Tableau Server installeren en configureren](https://help.tableau.com/current/server/nl-nl/install_config_top.htm) voor nadere informatie.
3. Kopieer uw back-upbestand _.tsbak_ naar de maplocatie die wordt opgegeven door de variabele `basefilepath.backuprestore`. Standaard is dit: `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\backups\`.
    
    **Opmerking:** u kunt de locatie voor het back-upbestand wijzigen. Zie [tsm-bestandspaden](https://help.tableau.com/current/server/nl-nl/cli_default_filepaths_tsm.htm) voor meer informatie.
4. Vervolgens stopt u Tableau Server:
    
    `tsm stop`
5. Herstel uw data in de productie-omgeving naar uw nieuwe Tableau Server-installatie met behulp van de opdracht `[tsm maintenance restore](https://help.tableau.com/current/server/nl-nl/cli_maintenance_tsm.htm#tsm3)`:
    
    `tsm maintenance restore -f <filename>`
    
    waar `<filename>` de naam is van het _.tsbak_\-bestand dat u in stap 3 hebt gekopieerd.
    
    Zie [Herstellen van een back-up](https://help.tableau.com/current/server/nl-nl/db_restore.htm) voor meer informatie over het herstellen van Tableau Server-data.
6. Start de server op:
    
    `tsm start`
7. **Alleen gedistribueerde installaties**: installeer Tableau Server op de nieuwe computers die u wilt toevoegen aan uw nieuwe Tableau Server-cluster. Zie [Extra knooppunten installeren en configureren](https://help.tableau.com/current/server/nl-nl/install_additional_nodes.htm) voor te volgen stappen.
8. Als u uw productcode op de oude computer nog niet hebt gedeactiveerd, doe dat dan nadat u uw nieuwe Tableau Server-installatie hebt getest en hebt gecontroleerd of deze klaar is voor productie. Zie Activering Tableau Server-productcode hieronder voor meer informatie.
    
    **Opmerking:** als u geen internetverbinding hebt, wordt u gevraagd een bestand voor offline activering te maken om de deactivering te voltooien. Zie [Tableau Server offline activeren](https://help.tableau.com/current/server/nl-nl/activate_off.htm) voor stappen.

## Activering van Tableau Server-productcode

U kunt dezelfde Tableau Server-productcode maximaal drie keer activeren. Hiermee kunt u Tableau Server testen (bijvoorbeeld in een sandbox of QA-omgeving) en Tableau in productie gebruiken. Om de activeringen te maximaliseren, moet u uw productcode deactiveren wanneer u Tableau Server van een computer verwijdert, tenzij u Tableau opnieuw op dezelfde computer gaat installeren. Hierdoor krijgt u de mogelijkheid om de activering op een andere computer te gebruiken. Als u bijvoorbeeld Tableau Server van de ene naar de andere computer of VM verplaatst, deactiveert u de productcode en verwijdert u Tableau vervolgens van de oorspronkelijke computer. Wanneer u Tableau op de nieuwe computer installeert, kunt u de code daar zonder conflicten activeren. Als u rolgebaseerde licenties gebruikt, moet u een Creator- of Explorer-code activeren. Anders verliest u mogelijk uw beheerderstoegang tot Tableau. Als u Tableau Server verwijdert om het opnieuw op dezelfde computer te installeren, hoeft u de code niet te deactiveren. Tableau gebruikt de code bij herinstallatie. Bijvoorbeeld als u Tableau van de ene schijf op een computer naar een andere schijf op dezelfde computer verplaatst. Zie [tsm licenses deactivate](https://help.tableau.com/current/server/nl-nl/cli_licenses_tsm.htm#TSMDeactivate) als u een productcode wilt deactiveren.