---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1dd56c842cf58e6443cc91934b288ee8a3aa6cf72637a3a08e55b29eeb8ab849
title: Tableau Server verplaatsen naar een ander station
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/server_move_location.md
canonical_url: https://help.tableau.com/current/server/nl-nl/server_move_location.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1bdf10c1dfc512956d1003e04b24e303d2ca4bc027108337c394a2f969724dd0
description: Move Tableau Server to another drive on Windows.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server verplaatsen naar een ander station

Standaard wordt Tableau Server op Windows geïnstalleerd op het systeemstation (meestal C:\\). Dit betekent dat alle programma- en databestanden op dat station worden geïnstalleerd. Als u Tableau Server moet verplaatsen naar een ander station (als een nieuw beleid bijvoorbeeld vereist dat er geen toepassingsdata op uw systeemstation staan of als u onvoldoende ruimte hebt op het oorspronkelijke station), kunt u dit doen door de onderstaande procedure te volgen. De stappen zijn bedoeld als voorbeeld voor het verplaatsen van Tableau Server van het ene station naar het andere station op dezelfde computer en komt mogelijk niet exact overeen met uw installatie en configuratie. Zie [Migreren naar nieuwe hardware](https://help.tableau.com/current/server/nl-nl/upgrade_migrate.htm) voor instructies over het verplaatsen van Tableau Server naar een nieuwe computer.

## Voordat u start

Voordat u begint, moet u het volgende doen:

- Zorg dat u een recente back-up hebt van uw data en assets van uw bestaande installatie en exporteer uw instellingen. U hebt deze nodig om de installatie van Tableau Server op het nieuwe station te herstellen. Zie [Een volledige back-up maken van Tableau Server en Tableau Server herstellen](https://help.tableau.com/current/server/nl-nl/backup_restore.htm) voor meer informatie over het maken van een back-up.
    
    U kunt alleen herstellen vanaf een back-up die hetzelfde type identiteitenarchief heeft als de actieve server. Een back-up van een server die lokale verificatie gebruikt, kan bijvoorbeeld worden hersteld naar een Tableau Server die is geïnitialiseerd met lokale verificatie, maar een back-up van een server die Active Directory-verificatie gebruikt, kan niet worden hersteld naar een server die is geïnitialiseerd met lokale verificatie.
- Zorg dat u over beheerdersreferenties voor de Tableau Server\-computer beschikt. Dit is waar u gaat werken en u moet als beheerder op de computer zijn aangemeld.
- Zorg dat u over een kopie beschikt van het installatieprogramma voor de versie van Tableau Server die u verplaatst. U hebt dit nodig om te Tableau Server op het nieuwe station te installeren.
- Zorg dat u weet welke verificatiemethoden uw huidige installatie gebruikt. Als Tableau Server bijvoorbeeld is geconfigureerd voor SSL, SAML of Kerberos, moet u afzonderlijke back-ups maken van de bijbehorende certificaat- of keytab-bestanden en deze vervolgens naar het nieuwe station kopiëren nadat u Tableau Server opnieuw hebt geïnstalleerd.
- Zorg dat u de initiële knooppuntinstellingen en -configuratie in uw huidige installatie kent en begrijpt.

Wanneer u klaar bent om Tableau Server te verplaatsen naar een ander station en een volledige back-up van uw data en alle assets hebt gemaakt en deze bestanden op een veilige locatie op een andere computer hebt opgeslagen:

1. Open een opdrachtprompt als beheerder op de initiële Tableau Server\-computer.
2. Navigeer naar de scriptdirectory (Standaard:`C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`) en voer het vernietigingsscript uit om Tableau Server volledig van de computer te verwijderen:
    
    tableau-server-obliterate.cmd -a -y -y -y
3. Start de computer opnieuw op.
4. Installeer Tableau Server op het nieuwe station. Doe dit door het installatieprogramma uit te voeren. Zie [TSM installeren](https://help.tableau.com/current/server/nl-nl/setup.htm) voor meer informatie.
5. Activeer en registreer Tableau Server. Zie [Tableau Server activeren en registreren](https://help.tableau.com/current/server/nl-nl/activate.htm).
    
    Aan het einde van het installatieproces wordt een browservenster geopend en wordt u gevraagd een initiële beheerdergebruiker aan te maken. Sluit dit zonder de gebruiker aan te maken.
6. Configureer initiële knooppuntinstellingen. Zie [Initiële knooppuntinstellingen configureren](https://help.tableau.com/current/server/nl-nl/config_general.htm).
7. Kopieer uw back-upbestand _.tsbak_ naar de maplocatie die wordt opgegeven door de variabele `basefilepath.backuprestore`. Standaard is dit: `` `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\backups\` ``
    
    **Opmerking:** u kunt de locatie voor het back-upbestand wijzigen. Zie [tsm-bestandspaden](https://help.tableau.com/current/server/nl-nl/cli_default_filepaths_tsm.htm) voor meer informatie.
8. Open een opdrachtprompt als beheerder.
9. Tableau Server stoppen:
    
    `tsm stop`
10. Herstel uw Tableau Server\-back-up van data en assets die u eerder hebt opgeslagen. Dit omvat het herstellen van uw database en alle assets die handmatig moeten worden hersteld, en het importeren van de instellingen die u uit de oorspronkelijke installatie hebt geëxporteerd.
    
    Zie [De kernfunctionaliteit van Tableau Server herstellen](https://help.tableau.com/current/server/nl-nl/backup_restore.htm#Restorin) voor meer informatie.
11. Tableau Server starten:
    
    tsm start

## Activering van Tableau Server-productcode

U kunt dezelfde Tableau Server-productcode maximaal drie keer activeren. Hiermee kunt u Tableau Server testen (bijvoorbeeld in een sandbox of QA-omgeving) en Tableau in productie gebruiken. Om de activeringen te maximaliseren, moet u uw productcode deactiveren wanneer u Tableau Server van een computer verwijdert, tenzij u Tableau opnieuw op dezelfde computer gaat installeren. Hierdoor krijgt u de mogelijkheid om de activering op een andere computer te gebruiken. Als u bijvoorbeeld Tableau Server van de ene naar de andere computer of VM verplaatst, deactiveert u de productcode en verwijdert u Tableau vervolgens van de oorspronkelijke computer. Wanneer u Tableau op de nieuwe computer installeert, kunt u de code daar zonder conflicten activeren. Als u rolgebaseerde licenties gebruikt, moet u een Creator- of Explorer-code activeren. Anders verliest u mogelijk uw beheerderstoegang tot Tableau. Als u Tableau Server verwijdert om het opnieuw op dezelfde computer te installeren, hoeft u de code niet te deactiveren. Tableau gebruikt de code bij herinstallatie. Bijvoorbeeld als u Tableau van de ene schijf op een computer naar een andere schijf op dezelfde computer verplaatst. Zie [tsm licenses deactivate](https://help.tableau.com/current/server/nl-nl/cli_licenses_tsm.htm#TSMDeactivate) als u een productcode wilt deactiveren.

Wanneer u Tableau Server verwijdert met behulp van het vernietigingsscript, hebt u de mogelijkheid om het script te deactiveren en de Tableau-productcode-informatie te verwijderen met behulp van een "`-l`"-schakelaar. Hiermee deactiveert en verwijdert u alle licentiegegevens van Tableau, inclusief Tableau Desktop, als u dat hebt geïnstalleerd. Als u weet dat u de code wilt deactiveren, raden wij u aan de code te deactiveren _voordat_ u het script uitvoert. Zie [Tableau Server van de computer verwijderen](https://help.tableau.com/current/server/nl-nl/remove_tableau.htm) voor meer informatie.