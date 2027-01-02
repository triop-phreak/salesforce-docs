---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 06d6c39702922bc9052066bec5342cc4743c010994fba97f0fc6ed1d39996772
title: Een volledige back-up maken van Tableau Server en Tableau Server herstellen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/backup_restore.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/backup_restore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 72ce5c7e6a10289323eabe6d712b4edffd804e02dad117175dfafb4215f91fa2
description: Perform a full backup and restore of Tableau Server topology, configuration, and repository data.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een volledige back-up maken van Tableau Server en Tableau Server herstellen

U kunt de volgende stappen gebruiken om een back-up te maken van uw Tableau Server\-implementatie. In het bijzonder beschrijven deze stappen hoe u een kloon van een server kunt herstellen uit een verzameling back-updata en -assets.

**Opmerking:** Het back-upproces kan lang duren. Omdat er geen andere taken kunnen worden uitgevoerd terwijl de back-up wordt uitgevoerd, raden we u aan de back-up buiten kantooruren uit te voeren.

## Datatypen back-up

Er zijn twee soorten back-updata die Tableau Server kan genereren. We raden u aan regelmatig back-ups van elk type uit te voeren voor het geval u een server moet herstellen in een herstelscenario:

- **Data beheerd door** Tableau Server**:** bestaat uit de Tableau PostgreSQL-database of -opslagplaats en het Bestandsarchief, dat metadata van werkboeken en gebruikers, dataextractbestanden en siteconfiguratiedata bevat. Wanneer u TSM gebruikt om een back-up te maken, worden al deze data opgeslagen in één bestand met de extensie .tsbak. Van deze data wordt een back-up gemaakt met de opdracht `[tsm maintenance backup](https://help.tableau.com/current/server-linux/nl-nl/cli_maintenance_tsm.htm#tsm)`.
    
    > [!IMPORTANT]
    > 
    > **Opmerking:** Wanneer een extern bestandsarchief is geconfigureerd, kunt u de opdracht `tsm maintenance backup` niet gebruiken om een back-up te maken van Tableau Server-data. Voor informatie over het maken van een back-up van deze data, zie [Back-up maken en terugzetten met extern bestandsarchief](https://help.tableau.com/current/server-linux/nl-nl/server_external_filestore_storage_backup_restore.htm).
    
    - U kunt alleen herstellen vanaf een back-up die hetzelfde type identiteitenarchief heeft als de actieve server. Een back-up van een server die lokale verificatie gebruikt, kan bijvoorbeeld worden hersteld naar een Tableau Server die is geïnitialiseerd met lokale verificatie, maar een back-up van een server die Active Directory-verificatie gebruikt, kan niet worden hersteld naar een server die is geïnitialiseerd met lokale verificatie.
    - U kunt een back-upbestand alleen terugzetten naar een versie van Tableau Server die gelijk aan of nieuwer is dan de versie waarop de back-up is gemaakt. U kunt back-ups niet terugzetten naar een oudere versie van Tableau.
    - **Belangrijk:** Als u Blauwe/groene upgrades uitvoert of Tableau Server 2021.4 (of eerder) handmatig upgradet met behulp van de [tsm maintenance (backup and restore)](https://help.tableau.com/current/server-linux/nl-nl/cli_maintenance_tsm.htm)\-methode, moet u `legacy-identity-mode` inschakelen voordat u terug kunt keren naar Tableau Server 2022.1 (of later). Zie [Problemen met de identiteitsmigratie oplossen](https://help.tableau.com/current/server-linux/nl-nl/identity_migration_troubleshoot.htm) voor meer informatie.
    - Vanaf versie 2022.3 worden back-ups gemaakt met tabadmin ('pre-TSM-back-ups') niet ondersteund. U kunt een back-up van vóór TSM niet herstellen naar Tableau Server versie 2022.3 of hoger.
- **Configuratie- en topologiedata:** Bevat de meeste serverconfiguratie-informatie die nodig is om een server volledig te herstellen. SMTP, waarschuwingen en sommige verificatieassets zijn allemaal voorbeelden van configuratiedata die kunnen worden geëxporteerd voor een back-up. Topologiedata definiëren hoe uw Tableau Server-processen worden geconfigureerd in zowel implementaties met één server als met meerdere knooppunten. Er wordt een back-up gemaakt van configuratie- en topologiedata met de opdracht `[tsm settings export](https://help.tableau.com/current/server-linux/nl-nl/cli_settings_tsm.htm#TSMExport)`.

**Opmerking:** U kunt het bestandspad wijzigen dat door de opdracht `[tsm maintenance backup](https://help.tableau.com/current/server-linux/nl-nl/cli_maintenance_tsm.htm#tsm)` wordt gebruikt, in plaats van de standaardwaarde. Zie [tsm-bestandspaden](https://help.tableau.com/current/server-linux/nl-nl/cli_default_filepaths_tsm.htm) voor meer informatie.

## Een back-up maken van assets waarvoor een handmatig proces nodig is

Sommige configuratiedata zijn niet opgenomen in de opdracht `tsm settings export` en moeten daarom handmatig worden gedocumenteerd en hersteld. De volgende configuratiedata zijn uitgesloten van de bewerking `tsm settings export`. Uw back-uponderhoudsproces moet het documenteren van de volgende Tableau Server-configuratiedata omvatten:

- Systeemgebruikersaccounts. De configuratie van Tableau Server maakt een gebruikersaccount zonder privileges, `tableau`. Dit account wordt gebruikt om toegang te krijgen tot Tableau Server-bronnen. Dit account kan tijdens de configuratie worden gewijzigd. Als u dit account niet hebt gewijzigd, hoeft u dit niet te documenteren.
- TSM-groepslidmaatschap. Er zijn twee groepen gemaakt door Tableau Server: `tableau` en `tsmadmin`. Als u alternatieve groepen hebt geconfigureerd toen u Tableau Server installeerde, moet u de groepsnamen documenteren.
    
    In alle gevallen moet u de gebruikersaccounts die zich in deze groepen bevinden, documenteren. Voer de volgende opdracht uit om het lidmaatschap van een groep te bekijken: `grep <group_name> /etc/group`.
- Implementatieconfiguratie van de coördinatieservice. Als u een multinode-cluster uitvoert, documenteer dan op welke knooppunten het coördinatieserviceproces wordt uitgevoerd. Om de procesconfiguratie op uw knooppunten te bekijken, voert u `tsm topology list-nodes -v` uit.
- Aanpassingsinstellingen. Als uw organisatie aangepaste kopteksten of aanmeldingslogo's gebruikt voor webpagina's van Tableau Server, moet u een kopie van deze assets bij uw back-upportfolio voegen. Zie [tsm customize](https://help.tableau.com/current/server-linux/nl-nl/cli_customize.htm).
- De meeste verificatieassets. Hoewel de locaties voor bestanden mogelijk zijn opgenomen in een geëxporteerd `settings.json`\-bestand, wordt van de meeste certificaatbestanden, sleutelbestanden, keytab-bestanden of andere authenticatiegerelateerde assets geen back-up gemaakt door TSM. Controleer of de assets die u probeert te verplaatsen niet opnieuw hoeven te worden gemaakt.
    
    Er zijn drie uitzonderingen:
    
    - Er wordt een back-up gemaakt van het openbare certificaat en de privésleutel voor de interne PostgreSQL-database (indien ingeschakeld).
    - Er wordt een back-up gemaakt van het certificaat en de sleutel voor externe SSL en deze zijn opgenomen in de configuratiedata.
    - Van het aangepaste certificaat geïnstalleerd door [tsm security custom-cert add](https://help.tableau.com/current/server-linux/nl-nl/cli_security_tsm.htm#custom-cert-add) (indien toegevoegd) wordt een back-up gemaakt.
    
    Van alle andere verificatiegerelateerde assets wordt echter geen back-up gemaakt. Als u bijvoorbeeld toegang tot de PostgreSQL-database hebt ingeschakeld met de opdracht [tsm data-access repository-access enable](https://help.tableau.com/current/server-linux/nl-nl/cli_data-access.htm#repository-access-enable), zorg er dan voor dat u de naam/wachtwoord-combinaties documenteert voor elk account dat u hebt geconfigureerd. Van deze inloggegevens wordt geen back-up gemaakt. Het certificaat en de sleutel voor wederzijds SSL worden niet meegenomen in de back-up.
- LDAP-assets. Van Keytab-bestanden, configuratiebestanden en/of andere LDAP-gerelateerde assets wordt geen back-up gemaakt door TSM.

Interne servergeheimen en opslagplaatswachtwoorden zijn crypto-gerelateerde configuraties die niet worden geëxporteerd. U hoeft de configuratiewaarden echter niet te documenteren. Er worden nieuwe geheimen gemaakt als onderdeel van het herstelproces wanneer u de nieuwe instantie initialiseert.

## Een back-up maken van Tableau Server voor herstel

Tableau Server bevat opdrachten die u uitvoert om back-updata voor Tableau Server te genereren.

**Opmerking:** Bij het maken van een back-up Tableau Server op Linux moet de gebruiker zonder rechten schrijftoegang hebben tot de netwerkshare waar de back-upbestanden worden geschreven. Anders mislukt de back-up.

Om een back-up te maken van servertopologie- en configuratiedata, gebruikt u de opdracht [tsm settings](https://help.tableau.com/current/server-linux/nl-nl/cli_settings_tsm.htm).

1. Topologie- en configuratiedata worden opgenomen wanneer u de opdracht`[tsm settings export](https://help.tableau.com/current/server-linux/nl-nl/cli_settings_tsm.htm#TSMExport)` uitvoert. De data worden geëxporteerd als een json-bestand. Geef de naam en locatie van het json-bestand op door de volgende opdracht uit te voeren:
    
    `tsm settings export -f <filename>.json`
    
    **Opmerking:** Omdat de back-up geheimen bevat, raden wij u aan de back-up te versleutelen en op een veilige plaats te bewaren. Zie [Servergeheimen beheren](https://help.tableau.com/current/server-linux/nl-nl/security_secret_storage.htm) voor meer informatie over Tableau Server-geheimen.
2. Maak een back-up van opslagplaats- en bestandsarchiefdata. Van opslagplaatsdata wordt een back-up gemaakt met de opdracht `[tsm maintenance backup](https://help.tableau.com/current/server-linux/nl-nl/cli_maintenance_tsm.htm#tsm)`. Geef de naam en locatie van het back-upbestand op door de volgende opdracht uit te voeren:
    
    `tsm maintenance backup -f <filename>.tsbak -d`
    
    Het back-upbestand wordt op een tijdelijke locatie in de datadirectory samengesteld en vervolgens naar de directory geschreven die in de TSM-variabele `basefilepath.backuprestore` is gedefinieerd:
    
    `` `/var/opt/tableau/tableau_server/data/tabsvc/files/backups/` ```<filename>.tsbak`
    
    Zie [tsm-bestandspaden](https://help.tableau.com/current/server-linux/nl-nl/cli_default_filepaths_tsm.htm) voor meer informatie over de locatie waar back-upbestanden worden opgeslagen en hoe u deze locatie kunt wijzigen. **Opmerking:** zelfs wanneer u de back-uplocatie wijzigt, gebruikt het back-upproces een tijdelijke locatie in de datadirectory om het back-upbestand samen te stellen.
    
    > [!IMPORTANT]
    > 
    > **Opmerking:** Als bestandsarchief buiten Tableau Server is geconfigureerd, kunt u de opdracht tsm maintenance backup niet gebruiken om een back-up te maken van Tableau Server-data. Voor meer informatie over het maken van een back-up van deze data, zie [Back-up maken en terugzetten met extern bestandsarchief](https://help.tableau.com/current/server-linux/nl-nl/server_external_filestore_storage_backup_restore.htm).

## De kernfunctionaliteit van Tableau Server herstellen

De onderstaande procedure gebruikt de assets uit de vorige twee gedeelten om een Tableau Server opnieuw op te bouwen in een herstelscenario.

**Opmerking**: Als u alleen de opslagplaats op een anderszins functionele Tableau Server wilt herstellen, raadpleegt u [Herstellen van een back-up](https://help.tableau.com/current/server-linux/nl-nl/db_restore.htm#db). Als u een gedistribueerde implementatie uitvoert en uw initiële knooppunt is mislukt, raadpleegt u [Herstel na het uitvallen van een eerste knooppunt](https://help.tableau.com/current/server-linux/nl-nl/distrib_ha_init_node_fail.htm).

Topologie- en configuratieback-updata moeten afkomstig zijn van Tableau Server op Linux. U kunt configuratiedata niet herstellen vanuit een back-upbestand dat is gegenereerd op Tableau Server op Windows. Zie [Tableau Server migreren van Windows naar Linux](https://help.tableau.com/current/server-linux/nl-nl/restore_from_backup_linux.htm) om van een back-up gemaakt op Tableau Server op Windows te herstellen naar Tableau Server op Linux.

U moet de volgende assets gereed hebben:

- Topologie- en configuratiedata: dit is het json-bestand dat wordt gegenereerd door de opdracht `tsm settings export`.
- Opslagplaatsback-upbestand: dit is het bestand met de extensie .tsbak dat wordt gegenereerd door de opdracht `tsm maintenance backup`.
    
    U kunt alleen herstellen vanaf een back-up die hetzelfde type identiteitenarchief heeft als de actieve server. Een back-up van een server die lokale verificatie gebruikt, kan bijvoorbeeld worden hersteld naar een Tableau Server die is geïnitialiseerd met lokale verificatie, maar een back-up van een server die Active Directory-verificatie gebruikt, kan niet worden hersteld naar een server die is geïnitialiseerd met lokale verificatie.
    
    Wanneer u `tsm maintenance restore` gebruikt om uw Tableau-data te herstellen, worden de data-extractbestanden en de inhoud van de PostgreSQL-database overschreven met de inhoud in het back-upbestand (`.tsbak`). Als u een gedistribueerde installatie van Tableau Server heeft, voert u het herstel uit op het knooppunt waarop de TSM-controller wordt uitgevoerd (dit is meestal het eerste knooppunt).
- Back-upassets: deze assets omvatten de lijst met gedocumenteerde configuraties zoals vermeld in het vorige gedeelte.

Een standalone Tableau Server herstellen

1. Op de computer waarop u Tableau Server wilt herstellen, [TSM installeren en initialiseren](https://help.tableau.com/current/server-linux/nl-nl/setup.htm). Als uw organisatie niet-standaardsysteemgebruikersaccounts gebruikte, zoals beschreven in het begin van dit onderwerp, moet u tijdens deze stap de gebruikers opgeven.
2. [Tableau Server activeren en registreren](https://help.tableau.com/current/server-linux/nl-nl/activate.htm).
3. (Optioneel). [Lokale firewall configureren](https://help.tableau.com/current/server-linux/nl-nl/config_firewall_linux.htm).
4. (Optioneel). Controleer LDAP.
5. Initialiseer Tableau Server. Zie [Initiële knooppuntinstellingen configureren](https://help.tableau.com/current/server-linux/nl-nl/config_general.htm).
6. Importeer topologie- en configuratiedata. Kopieer het json-back-upbestand van de topologie en configuratie naar de computer. Importeer het json-bestand door de volgende opdracht uit te voeren:
    
    `tsm settings import -f <filename>.json`
7. (Optioneel). Pas lopende wijzigingen toe. Voer bij een opdrachtprompt het volgende uit:
    
    `tsm pending-changes apply`
8. Start Tableau Server opnieuw. Voer bij een opdrachtprompt het volgende uit:
    
    `tsm restart`
9. Herstel opslagplaatsdata. Zie [Herstellen van een back-up](https://help.tableau.com/current/server-linux/nl-nl/db_restore.htm#db).
10. (Optioneel). Vul het TSM-groepslidmaatschap opnieuw in. Voeg gebruikers toe aan groepen met deze opdracht:
    
    `sudo usermod -G <group_name> -a <username>`

Een Tableau Server-cluster herstellen

1. Op het initiële knooppunt [TSM installeren en initialiseren](https://help.tableau.com/current/server-linux/nl-nl/setup.htm). Als uw organisatie niet-standaardsysteemgebruikersaccounts gebruikte, zoals beschreven in het begin van dit onderwerp, moet u tijdens deze stap de gebruikers opgeven.
2. Op het initiële knooppunt [Tableau Server activeren en registreren](https://help.tableau.com/current/server-linux/nl-nl/activate.htm).
3. (Optioneel). [Lokale firewall configureren](https://help.tableau.com/current/server-linux/nl-nl/config_firewall_linux.htm) op het initiële knooppunt.
4. Controleer LDAP (optioneel) op het initiële knooppunt en initialiseer Tableau Server. Zie [Initiële knooppuntinstellingen configureren](https://help.tableau.com/current/server-linux/nl-nl/config_general.htm).
5. Voer op het initiële knooppunt `tsm topology nodes get-bootstrap-file --file <path\file>.json` uit.
6. Kopieer het bootstrap.json-bestand naar alle extra knooppunten in het cluster.
7. Op elk extra knooppunt in het cluster:

1. Installeer het Tableau Server-pakket.
2. Navigeer naar de scriptdirectory.
3. Start de communicatie tussen het initiële knooppunt en het extra knooppunt:
    
    `sudo ./initialize-tsm -b <path-to-bootstrap>.json -u <admin-user-on-first-node> --accepteula`

9. Voer op het initiële knooppunt `tsm topology list-nodes -v` uit en zorg ervoor dat de knooppuntnamen niet zijn gewijzigd ten opzichte van de geëxporteerde topologie-instellingen. _Als de knooppuntnamen zijn gewijzigd, moeten de topologie-instellingen handmatig worden bijgewerkt met nieuwe namen, of moeten de processen handmatig worden geconfigureerd_.
10. Het clustercontroller-proces is op elk knooppunt vereist en moet expliciet worden toegevoegd. Voeg vanaf het initiële knooppunt een instantie van de clustercontroller toe aan elk extra knooppunt, waarbij `<nodeID>` de ID is van een van de extra knooppunten. Voeg het proces afzonderlijk aan elk knooppunt toe. In dit voorbeeld voegen we de clustercontroller toe aan knooppunten 2 en 3:
    
    tsm topology set-process -n node2 -pr clustercontroller -c 1
    tsm topology set-process -n node3 -pr clustercontroller -c 1
    tsm pending-changes apply
11. Vanaf het initiële knooppunt [Een coördinatieservice-ensemble implementeren](https://help.tableau.com/current/server-linux/nl-nl/distrib_ha_zk.htm). De ensembleconfiguratie moet overeenkomen met uw vorige configuratie.
12. Importeer topologie- en configuratiedata op het initiële knooppunt. Kopieer het json-back-upbestand van de topologie en configuratie naar de computer. Importeer het json-bestand door de volgende opdracht uit te voeren:
    
    `tsm settings import -f <filename>.json`
13. Pas op het initiële knooppunt de lopende wijzigingen toe. Voer bij een opdrachtprompt het volgende uit:
    
    `tsm pending-changes apply`
14. Start Tableau Server opnieuw op het initiële knooppunt. Voer bij een opdrachtprompt het volgende uit:
    
    `tsm restart`
15. Herstel opslagplaatsdata op het initiële knooppunt. Zie [Herstellen van een back-up](https://help.tableau.com/current/server-linux/nl-nl/db_restore.htm#db).
16. Vul op het initiële knooppunt het TSM-groepslidmaatschap opnieuw in. Voeg gebruikers toe aan groepen met deze opdracht:
    
    `sudo usermod -G <group_name> -a <username>`

## Andere functionaliteit herstellen

Als de vorige server met de volgende functies was geconfigureerd, moet u deze opnieuw inschakelen en opnieuw configureren op de herstelde server:

- **Verificatieoplossingen:** externe SSL, OpenID, SAML (serverbreed en op siteniveau) en vertrouwde verificatie. Zie [Verificatie](https://help.tableau.com/current/server-linux/nl-nl/security_auth.htm). De certificaatbestanden, sleutelbestanden en andere assets voor deze oplossingen worden niet opgenomen in de back-up en moeten opnieuw worden geconfigureerd op de herstelde server.
    
    - **Meer over externe SSL:** het certificaat en de sleutel voor externe SSL zijn opgenomen in de back-upconfiguratiedata en worden automatisch hersteld. U moet externe SSL echter opnieuw inschakelen en opnieuw configureren op de herstelde server. Zie [SSL configureren voor extern HTTP-verkeer naar en vanaf Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/ssl_config.htm).
    - **Meer over SAML:** zie het Knowledgebase-artikel over het opnieuw configureren van SAML na een herstel: ['Kan Tableau Server niet starten vanwege de fout "Kan de privésleutel van SP niet laden vanuit onze SAML-configuratie" na herstel van volledige back-up'](https://help.salesforce.com/s/articleView?id=001475210&type=1).
- **Aanpassingen van de site:** zie [tsm customize](https://help.tableau.com/current/server-linux/nl-nl/cli_customize.htm).
- **Toegang tot de PostgreSQL-opslagplaats inschakelen:** zie [tsm data-access repository-access enable](https://help.tableau.com/current/server-linux/nl-nl/cli_data-access.htm#repository-access-enable).

## Extracten opnieuw coderen na herstel

Als u de functie versleuteling van opgeslagen extracten gebruikt, kunt u, nadat de back-up is hersteld, de extracten eventueel opnieuw versleutelen met behulp van verschillende coderingssleutels. Zie [Versleuteling van opgeslagen extracten](https://help.tableau.com/current/server-linux/nl-nl/security_ear.htm).

Voer `tabcmd reencryptextracts <site-name>` uit om extracten op een bepaalde site opnieuw te versleutelen. Zie [reencryptextracts](https://help.tableau.com/current/server-linux/nl-nl/tabcmd_cmd.htm#reencryptextracts_tabcmd) voor meer informatie. Voer deze opdracht uit op elke site waar u versleutelde extracten opslaat. Afhankelijk van het aantal versleutelde extracten op de site kan deze bewerking een aanzienlijke serververwerkingsbelasting in beslag nemen. Overweeg deze bewerking buiten kantooruren uit te voeren.