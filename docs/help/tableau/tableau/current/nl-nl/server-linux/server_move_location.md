---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 77657afc703483a80c9c8cd89275eb59959d545fc85530a13e6af9c91d3dbb41
title: Tableau Server verplaatsen naar een ander station
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server_move_location.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server_move_location.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b9f677d5a700519ecc05dd36e8c9c5e22e88a6499a07fe6d592b93584b5dcb7f
description: Move Tableau Server to another drive on Windows.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server verplaatsen naar een ander station

Als u Tableau Server moet verplaatsen naar een ander station (als een nieuw beleid bijvoorbeeld vereist dat er geen toepassingsdata op uw systeemstation staan of als u onvoldoende ruimte hebt op het oorspronkelijke station), kunt u dit doen door de onderstaande procedure te volgen. De stappen zijn bedoeld als voorbeeld voor het verplaatsen van Tableau Server van het ene station naar het andere station op dezelfde computer en komt mogelijk niet exact overeen met uw installatie en configuratie. Zie [Migreren naar nieuwe hardware](https://help.tableau.com/current/server-linux/nl-nl/upgrade_migrate.htm) voor instructies over het verplaatsen van Tableau Server naar een nieuwe computer.

## Voordat u start

Voordat u begint, moet u het volgende doen:

- Zorg dat u een recente back-up hebt van uw data en assets van uw bestaande installatie en exporteer uw instellingen. U hebt deze nodig om de installatie van Tableau Server op het nieuwe station te herstellen. Zie [Een volledige back-up maken van Tableau Server en Tableau Server herstellen](https://help.tableau.com/current/server-linux/nl-nl/backup_restore.htm) voor meer informatie over het maken van een back-up.
    
    U kunt alleen herstellen vanaf een back-up die hetzelfde type identiteitenarchief heeft als de actieve server. Een back-up van een server die lokale verificatie gebruikt, kan bijvoorbeeld worden hersteld naar een Tableau Server die is geïnitialiseerd met lokale verificatie, maar een back-up van een server die Active Directory-verificatie gebruikt, kan niet worden hersteld naar een server die is geïnitialiseerd met lokale verificatie.
- Zorg dat u toegang tot de Tableau Server\-computer hebt met een account dat lid is van de groep `tsmadmin` . Dit is waar u zult werken en u moet aangemeld zijn op de computer met een account dat lid is van de groep `tsmadmin` .
- Zorg dat u over een kopie beschikt van het installatieprogramma voor de versie van Tableau Server die u verplaatst. U hebt dit nodig om te Tableau Server op het nieuwe station te installeren.
- Zorg dat u weet welke verificatiemethoden uw huidige installatie gebruikt. Als Tableau Server bijvoorbeeld is geconfigureerd voor SSL, SAML of Kerberos, moet u afzonderlijke back-ups maken van de bijbehorende certificaat- of keytab-bestanden en deze vervolgens naar het nieuwe station kopiëren nadat u Tableau Server opnieuw hebt geïnstalleerd.
- Zorg dat u de initiële knooppuntinstellingen en -configuratie in uw huidige installatie kent en begrijpt.

Wanneer u klaar bent om Tableau Server te verplaatsen naar een ander station en een volledige back-up van uw data en alle assets hebt gemaakt en deze bestanden op een veilige locatie op een andere computer hebt opgeslagen:

1. Open een terminalsessie op het initiële knooppunt met een account dat lid is van de `tsmadmin`\-groep.
2. Voer het script `tableau-server-obliterate` uit:
    
    sudo /opt/tableau/tableau\_server/packages/scripts.<version\_code>/tableau-server-obliterate -a -y -y -y 
    
    Als u een installatie van Tableau Server met meerdere knooppunten (gedistribueerd) hebt, voert u het script tableau-server-obliterate uit op elk knooppunt in het cluster.
3. Start de computer opnieuw op waarop u het script `tableau-server-obliterate` hebt uitgevoerd.
4. Installeer en initialiseer Tableau Server in de nieuwe directory. Zie [TSM installeren en initialiseren](https://help.tableau.com/current/server-linux/nl-nl/setup.htm) voor meer informatie.
5. [Tableau Server activeren en registreren](https://help.tableau.com/current/server-linux/nl-nl/activate.htm).
6. (Optioneel). [Lokale firewall configureren](https://help.tableau.com/current/server-linux/nl-nl/config_firewall_linux.htm).
7. (Optioneel). Controleer LDAP.
8. Initialiseer Tableau Server. Zie [Initiële knooppuntinstellingen configureren](https://help.tableau.com/current/server-linux/nl-nl/config_general.htm).
9. Kopieer uw back-upbestand _.tsbak_ naar de maplocatie die wordt opgegeven door de variabele `basefilepath.backuprestore`. Standaard is dit: `/var/opt/tableau/tableau_server/data/tabsvc/files/backups/`
    
    **Opmerking:** u kunt de locatie voor het back-upbestand wijzigen. Zie [tsm-bestandspaden](https://help.tableau.com/current/server-linux/nl-nl/cli_default_filepaths_tsm.htm) voor meer informatie.
10. Tableau Server stoppen:
    
    `tsm stop`
11. Herstel uw Tableau Server\-back-up van data en assets die u eerder hebt opgeslagen. Dit omvat het herstellen van uw database en alle assets die handmatig moeten worden hersteld.
    
    Zie [De kernfunctionaliteit van Tableau Server herstellen](https://help.tableau.com/current/server-linux/nl-nl/backup_restore.htm#Restorin) voor meer informatie.
12. Tableau Server starten:
    
    tsm start

## Activering van Tableau Server-productcode

U kunt dezelfde Tableau Server-productcode maximaal drie keer activeren. Hiermee kunt u Tableau Server testen (bijvoorbeeld in een sandbox of QA-omgeving) en Tableau in productie gebruiken. Om de activeringen te maximaliseren, moet u uw productcode deactiveren wanneer u Tableau Server van een computer verwijdert, tenzij u Tableau opnieuw op dezelfde computer gaat installeren. Hierdoor krijgt u de mogelijkheid om de activering op een andere computer te gebruiken. Als u bijvoorbeeld Tableau Server van de ene naar de andere computer of VM verplaatst, deactiveert u de productcode en verwijdert u Tableau vervolgens van de oorspronkelijke computer. Wanneer u Tableau op de nieuwe computer installeert, kunt u de code daar zonder conflicten activeren. Als u rolgebaseerde licenties gebruikt, moet u een Creator- of Explorer-code activeren. Anders verliest u mogelijk uw beheerderstoegang tot Tableau. Als u Tableau Server verwijdert om het opnieuw op dezelfde computer te installeren, hoeft u de code niet te deactiveren. Tableau gebruikt de code bij herinstallatie. Bijvoorbeeld als u Tableau van de ene schijf op een computer naar een andere schijf op dezelfde computer verplaatst. Zie [tsm licenses deactivate](https://help.tableau.com/current/server-linux/nl-nl/cli_licenses_tsm.htm#TSMDeactivate) als u een productcode wilt deactiveren.

Wanneer u Tableau Server verwijdert met behulp van het vernietigingsscript, hebt u de mogelijkheid om het script te deactiveren en de Tableau-productcode-informatie te verwijderen met behulp van een "`-l`"-schakelaar. Hiermee deactiveert en verwijdert u alle licentiegegevens van Tableau, inclusief Tableau Desktop, als u dat hebt geïnstalleerd. Als u weet dat u de code wilt deactiveren, raden wij u aan de code te deactiveren _voordat_ u het script uitvoert. Zie [Tableau Server van de computer verwijderen](https://help.tableau.com/current/server-linux/nl-nl/remove_tableau.htm) voor meer informatie.