---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 59713028fc1cb27460d4b206dc4c2dab7f44234b9e0b93978b0a55cd32a96315
title: Problemen met Tableau Server-installatie en -upgrade oplossen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/trouble_install_upgrade.md
canonical_url: https://help.tableau.com/current/server/nl-nl/trouble_install_upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2b78555f0f82c38e4067cf6fcb756fd9fbb2883b1ebeaf2af34d6ef56567c6a3
description: Troubleshoot Tableau Server install and upgrade issues.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Problemen met Tableau Server-installatie en -upgrade oplossen

Volg de suggesties in dit onderwerp om veelvoorkomende problemen met Tableau Server op te lossen. Zie [Problemen met Server-processen oplossen](https://help.tableau.com/current/server/nl-nl/service_status_troubleshoot.htm) voor aanvullende stappen voor probleemoplossing op basis van de processtatus die u op de statuspagina ziet.

**Belangrijk:** vanaf versie 2026.3 installeert Tableau Server services waarvoor de pgvector-uitbreiding in de PostgreSQL-database (opslagplaats) vereist is. Deze is vanaf Tableau Server versie 2026.2 al geïnstalleerd, maar als u een externe opslagplaats gebruikt, moet u de pgvector-uitbreiding mogelijk afzonderlijk installeren en configureren. Zie [Over Tableau Server en de pgvector-uitbreiding in PostgreSQL](https://help.tableau.com/current/server/nl-nl/server_repository_pgvector.htm) voor meer informatie.

## Algemene stappen voor probleemoplossing

Veel problemen met Tableau Server kunnen worden opgelost met een aantal basisstappen:

1. Zorg ervoor dat er voldoende schijfruimte is op elke computer waarop Tableau Server draait. Beperkte schijfruimte kan leiden tot een mislukte installatie, een mislukte upgrade of problemen bij het uitvoeren van Tableau Server.
2. Start Tableau Server opnieuw. Problemen met processen die niet volledig zijn gestart, kunnen worden opgelost door Tableau Server op een gecontroleerde manier opnieuw op te starten. Gebruik de opdracht [`tsm restart`](https://help.tableau.com/current/server/nl-nl/cli_restart_tsm.htm#restart) om Tableau Server opnieuw op te starten. Hiermee worden alle processen die aan Tableau Server zijn gekoppeld, gestopt en vervolgens opnieuw opgestart.
3. Indexeer Tableau Server opnieuw. Problemen met indexering kunnen worden opgelost door Tableau Server opnieuw te indexeren. Gebruik de opdracht [`tsm maintenance reindex-search`](https://help.tableau.com/current/server/nl-nl/cli_maintenance_tsm.htm#tsmmaintenancereindex) om Tableau Server opnieuw te indexeren. Zie [De Tableau-indexerings- en zoekserver opnieuw indexeren (2023.3 en later)](#Reindexing) hieronder voor meer informatie.
4. Start de computer waarop Tableau Server wordt uitgevoerd opnieuw op. Sommige problemen, zoals problemen met databronconnectiviteit, kunnen worden opgelost door de servercomputer opnieuw op te starten.

## Veelvoorkomende problemen bij de installatie van Tableau Server

### Locatie van installatielogboeken

De installatielogboeken worden naar de `\Temp`\-directory geschreven van het gebruikersaccount waarop de installatie wordt uitgevoerd. Deze bevindt zich in de meeste gevallen op `C:\Users\<user>\AppData\Local\Temp`.

Om te bepalen waar de `\Temp`\-directory voor de aangemelde gebruiker zich bevindt, voert u de volgende opdracht uit in de Windows-opdrachtprompt: `ECHO %Temp%`.

### Het installatieprogramma vraagt niet om de locatie waarnaar geïnstalleerd moet worden

Wanneer u Tableau Server voor de eerste keer installeert, wordt u gevraagd de locatie op te geven waar u wilt installeren. _Als u deze prompt niet ziet, zijn er mogelijk nog bestanden of directory's van een eerdere installatie aanwezig, zelfs als u Tableau hebt verwijderd._ Als u alle sporen van Tableau Server volledig wilt verwijderen, voert u het script `tableau-server-obliterate.cmd` uit, start u de computer opnieuw op en voert u de installatie opnieuw uit.

**Belangrijk:** als u een back-up van Tableau hebt gemaakt (`<file>.tsbak`) die u wilt behouden (bijvoorbeeld om te herstellen naar uw nieuwe installatie), kopieert u dat bestand naar een veilige locatie op een andere computer. Zo weet u zeker dat het bestand niet wordt verwijderd wanneer u uw Tableau-computer opschoont.

### Het installatieprogramma start Windows niet opnieuw op

Wanneer u Tableau Server installeert, kan het installatieprogramma u aan het einde van de installatie vragen Windows opnieuw op te starten. In bepaalde gevallen wordt de computer niet opnieuw opgestart wanneer u op Opnieuw starten klikt. Dit kan gebeuren wanneer een installatieprogramma van een component van een derde partij vraagt om Windows opnieuw te starten.

Als Windows niet opnieuw wordt opgestart wanneer u op Opnieuw starten klikt, voltooit u de installatie door Windows handmatig opnieuw op te starten.

### TSM-installatie mislukt met de foutmelding "initialisatie mislukt"

Als u Tableau Server probeert te installeren en de installatie mislukt met deze foutmelding:

Tableau server initialization failed  
See install log at C:\\ProgramData\\Tableau\\Tableau Server\\logs

Dit kan te maken hebben met een probleem met de machtigingen op uw computer. De gebruiker is aangemeld bij Windows en moet voor de installatie van Tableau beheerdersmachtigingen hebben voor het C-station, de mappen C:\\Windows en C:\\Windows\\System32 en het bestand cmd.exe. Dit geldt ook als u Tableau niet op het C-station installeert.

Zie de [Tableau-knowledgebase](https://kb.tableau.com/articles/issue/errors-tableau-server-initialization-failed-and-initdb-could-not-execute-command?lang=nl-nl) (in het Engels) voor meer informatie.

### TSM-initialisatiescherm wordt niet weergegeven

Als bij het installeren of upgraden van Tableau Server de browser wordt geopend maar er niets wordt weergegeven, moet u de hostnaam mogelijk toevoegen aan de lijst met vertrouwde sites. U kunt ook de cache van uw browser legen of een andere browser gebruiken. Zie de [Tableau-knowledgebase](https://kb.tableau.com/articles/issue/tsm-initialization-window-does-not-render-in-server-side-web-browser-window?lang=nl-nl) (in het Engels) voor meer informatie.

### Meerdere installatiepogingen mislukken

Als u Tableau Server probeert te installeren en de installatie mislukt, is de kans groot dat alle volgende installatiepogingen mislukken, tenzij u het script `tableau-server-obliterate``.cmd` uitvoert om Tableau van de computer te verwijderen.

> [!IMPORTANT]
> 
> **Belangrijk:** u moet het script `tableau-server-obliterate.cmd` vanaf een 64-bits opdrachtprompt uitvoeren. Voer bijvoorbeeld `cmd.exe` uit in de map `C:\Windows\System32`. Als u het script uitvoert vanaf een 32-bits opdrachtprompt, wordt Tableau niet volledig verwijderd en kunnen daaropvolgende installaties mislukken. Om te bepalen of u een 64-bits opdrachtprompt gebruikt, typt u `echo %processor_architecture%` in uw opdrachtvenster. Als het resultaat '64' bevat (bijvoorbeeld `AMD64`), is de opdrachtprompt een 64-bits prompt. Als het resultaat 'x86' bevat, gebruikt u een 32-bits prompt. Raadpleeg voor meer informatie de Microsoft-documentatie voor uw Windows-versies.

Een mislukte installatiepoging kan ertoe leiden dat de computer in een staat terechtkomt waarin volgende pogingen ook mislukken, met fouten die niet direct verband lijken te houden met een eerdere installatiepoging.

Om dit probleem op te lossen, voert u het script `tableau-server-obliterate``.cmd` uit om eventuele restanten van de vorige installatiepoging op te ruimen en vervolgens start u de computer opnieuw op. Zie [Het script tableau-server-obliterate uitvoeren](https://help.tableau.com/current/server/nl-nl/remove_tableau.htm#RunObliterate) voor meer informatie.

**Belangrijk:** als u een back-up van Tableau hebt gemaakt (`<file>.tsbak`) die u wilt behouden (bijvoorbeeld om te herstellen naar uw nieuwe installatie), kopieert u dat bestand naar een veilige locatie op een andere computer. Zo weet u zeker dat het bestand niet wordt verwijderd wanneer u uw Tableau-computer opschoont.

### Vernietigingsscript genereert fout: 'refresh-environment-variables.cmd' wordt niet herkend als een interne of externe opdracht

Als u het Configuratiescherm gebruikt om Tableau Server te verwijderen en vervolgens het script `tableau-server-obliterate.cmd` uitvoert om Tableau volledig van uw computer te verwijderen, kan het script een fout genereren over de refresh-environment-variables. Dit komt doordat een tweede script dat door het vernietigingsscript werd aangeroepen, niet naar de temp-directory is verplaatst. U kunt deze fout negeren.

### Installatie mislukt vanwege hardwarevereisten

Tableau Server kan niet worden geïnstalleerd als de computer waarop u installeert niet voldoet aan de minimale hardwarevereisten. De vereisten gelden voor alle computers waarop u Tableau Server installeert. Zie [Minimale hardwarevereisten en aanbevelingen voor Tableau Server](https://help.tableau.com/current/server/nl-nl/server_hardware_min.htm) voor details over minimale hardwarevereisten.

### Installatie of upgrade mislukt vanwege CPU-vereisten

Tableau Server vereist CPU's die de SSE4.2- en POPCNT-instructiesets ondersteunen. U kunt Tableau Server niet installeren of upgraden op computers met CPU's die deze instructiesets niet ondersteunen.

U kunt deze foutmelding zien wanneer u een nieuwe installatie installeert of ter voorbereiding op het upgraden van een bestaande installatie: 

Your computer’s processor doesn’t meet the minimum requirements that Tableau requires to install the software. If you are using a VM, make sure Processor compatibility mode is off.

De SSE4.2- en POPCNT-instructiesets worden al meer dan 10 jaar gebruikt en de meeste nieuwere CPU's ondersteunen ze. Als u echter een foutmelding krijgt over de minimale processorvereisten wanneer u Tableau Server op een virtuele machine (VM) probeert te installeren of upgraden, is de processorcompatibiliteitsmodus mogelijk ingeschakeld op de VM. Om Tableau succesvol op een VM te installeren of te upgraden, moet u ervoor zorgen dat de processorcompatibiliteitsmodus is uitgeschakeld.

## Veelvoorkomende problemen met Tableau Server-upgrades

### Locatie van upgradelogboeken

Standaard wordt het upgradelogboek, `app-upgrade.log`, geschreven naar `C:\ProgramData\Tableau\Tableau Server\logs`.

### Fout: Er kan geen verbinding worden gemaakt met Active Directory

Tableau Server vereist een beveiligde verbinding met Active Directory. Als uw huidige instantie van Tableau Server via een niet-versleuteld kanaal met Active Directory communiceert, mislukt de upgrade.

Om dit probleem op te lossen, volgt u een van de onderstaande stappen:

- Onderzoek de mislukte beveiligde verbinding en los het probleem op. Zie het Microsoft-onderwerp [Problemen met LDAP via SSL-verbinding oplossen](https://docs.microsoft.com/nl-nl/troubleshoot/windows-server/identity/ldap-over-ssl-connection-issues).
- Voer de volgende opdrachten uit om een onveilige verbinding met uw huidige versie van Tableau Server mogelijk te maken voordat u een upgrade uitvoert:
    
    `tsm configuration set -k wgserver.domain.allow_insecure_connection -v true --force-keys`
    
    `tsm pending-changes apply`
    
    Nadat de upgrade is voltooid, raden we aan het kanaal te beveiligen en deze optie vervolgens in te stellen op `false`.
    
    **Opmerking**: Standaard (wanneer `wgserver.domain.allow_insecure_connection` is ingesteld op `false`) mislukt de synchronisatie van Active Directory-groepen als het communicatiekanaal met Active Directory niet is versleuteld.

### Kaarten worden niet of onvolledig weergegeven na de upgrade

Controleer of uw omgeving is geconfigureerd om toegang via poort 443 toe te staan voor `mapsconfig.tableau.com` en `api.mapbox.com`.

Zie [Communiceren met internet](https://help.tableau.com/current/server/nl-nl/plan_network.htm) voor meer informatie over de vereisten voor internettoegang.

### Fout in upgradescript: "Validatie van wijziging in Tableau Server-versie mislukt."

Als u bij het upgraden het script `upgrade-tsm` uitvoert vanaf de `scripts.<version_code>`\-directory voor de eerdere versie, zal de upgrade mislukken met een foutmelding:

Tableau Server Version change validation failed.
Tableau Server <version> is already installed.

Als u deze fout krijgt, ga dan naar de `scripts.<version_code>`\-directory voor de versie die u zojuist hebt geïnstalleerd en voer het script van daar uit.

### Upgrade van meerdere knooppunten, initialiseren van extra knooppunt mislukt met de foutmelding "Voer uw referenties opnieuw in"

Als u probeert een extra knooppunt te initialiseren tijdens het upgraden van Tableau Server en deze foutmelding krijgt:

Enter your credentials again. The credentials you enter must provide administrative access to the computer where you generated the configuration file.

Dit is een indicatie dat het knooppunt geen verbinding kan maken met het oorspronkelijke knooppunt of ermee kan communiceren. Dit kan om verschillende redenen gebeuren:

- De door u ingevoerde referenties zijn ongeldig of u heeft een typefout gemaakt. De referenties moeten afkomstig zijn van een gebruiker met beheerdersmachtigingen op de computer waarop Tableau Server voor het eerst is geïnstalleerd. U hoeft niet de referenties te gebruiken van de gebruiker die het bootstrapbestand heeft gemaakt, maar als u dit wel doet, weet u zeker dat u geldige referenties gebruikt.
- De lokale firewall van de computer die u probeert toe te voegen, staat geen communicatie met het oorspronkelijke knooppunt toe. Zie [Lokale firewall configureren](https://help.tableau.com/current/server/nl-nl/requ.htm#firewall) (in het Engels) voor meer informatie.

### Upgraden mislukt vanwege gebrek aan schijfruimte

Als er niet genoeg schijfruimte is om het Tableau Server-installatieprogramma uit te voeren en de upgrade uit te voeren, mislukt de installatie. De benodigde schijfruimte is afhankelijk van de grootte van uw opslagplaatsdatabase en het aantal en de grootte van uw extracten.

Schijfruimte vrijmaken:

1. Maak een momentopname van een logboekarchief met behulp van de opdracht [`tsm maintenance ziplogs`](https://help.tableau.com/current/server/nl-nl/cli_maintenance_tsm.htm#tsm4ziplogs).
    
    Nadat u het ziplogbestand hebt gemaakt, slaat u het op een veilige locatie op die geen deel uitmaakt van uw Tableau Server-installatie.
2. Ruim onnodige bestanden op met behulp van de opdracht [`tsm maintenance cleanup`](https://help.tableau.com/current/server/nl-nl/cli_maintenance_tsm.htm#cleanup). Zie [Overbodige bestanden verwijderen](https://help.tableau.com/current/server/nl-nl/maintenance_cleanup.htm) voor meer informatie.

### Upgrade mislukt op RebuildSearchIndex-job

De laatste stap in een upgrade bestaat uit het opnieuw opbouwen van de zoekindex. Op dit punt zijn alle services geüpgraded, dus als deze job mislukt, kunt u de zoekserver handmatig opnieuw instellen. U hoeft niet alles te wissen en opnieuw te beginnen.

De fout zal de volgende zijn:

An error occurred while rebuilding search index.

De zoekserver resetten:

1. Open op het eerste knooppunt een opdrachtprompt als beheerder.
    
    Dit moet een nieuwe opdrachtprompt zijn omdat het upgradescript de systeemomgeving bijwerkt voor de nieuwe versie.
2. Bouw de zoekindex opnieuw op met behulp van de opdracht [tsm maintenance reindex-search](https://help.tableau.com/current/server/nl-nl/cli_maintenance_tsm.htm#tsmmaintenancereindex) (2023.3 en later) of [tsm maintenance reset-searchserver](https://help.tableau.com/current/server/nl-nl/cli_maintenance_tsm.htm#tsm_maint_reset_searchsvr) opdracht (2023.1 en eerder).

### Upgrade mislukt

Na het upgraden van Tableau Server kan het herstellen van een Tableau Server-back-up als onderdeel van het upgradeproces de volgende fout veroorzaken:

_'De back-up kan niet worden hersteld omdat Tableau Server standaard de nieuwe tabellen voor de identiteitsservice gebruikt.'_

Dit probleem treedt op omdat Tableau Server 2022.1 (en hoger) een identiteitsschema gebruikt dat verschilt van het identiteitsschema dat door de back-up wordt gebruikt. Zie [Problemen met de identiteitsmigratie oplossen](https://help.tableau.com/current/server/nl-nl/identity_migration_troubleshoot.htm) om dit probleem op te lossen.

### Upgrade mislukt

Met de functie Controlepuntupgrade kunt u een mislukte upgrade opnieuw proberen. Over het algemeen is dit vooral handig voor ervaren serverbeheerders en IT-professionals die bekend zijn met de logboekbestanden van Tableau Server en deze willen doorzoeken. Maar de functie kan helpen bij alle mislukte upgrades, omdat u hiermee het upgrade-tsm-script opnieuw kunt uitvoeren. Het script wordt uitgevoerd vanaf de laatste succesvolle stap, wat tijd bespaart. Als u ervaring hebt, is het mogelijk om problemen zoals schijfruimteproblemen of machtigingsproblemen te identificeren en op te lossen en de upgrade opnieuw uit te voeren.

Als u een upgrade uitvoert en deze mislukt, kunt u de upgrade voltooien met behulp van de volgende stappen:

- Voer het `upgrade-tsm`\-script opnieuw uit. Upgradefouten worden soms veroorzaakt door time-outs tijdens het upgradeproces. Door het script opnieuw uit te voeren, kunt u de upgrade over de periodieke of incidentele timingproblemen heen helpen. Ook dit is een veilige en gemakkelijke stap. Het opnieuw uitvoeren van het script kan geen kwaad en in het ergste geval mislukt de upgrade opnieuw op hetzelfde punt, maar dan zonder dat u de voorgaande stappen opnieuw hoeft te doorlopen.
    
    Het script bevindt zich in de `\scripts`\-directory:
    
    Standaard:
    
    `C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\upgrade-tsm.cmd`
    
    Als de upgrade van Tableau Server niet succesvol is wanneer u het upgrade-tsm-script opnieuw uitvoert en u bekend bent met Tableau Server-logboeken, kunt u de volgende aanvullende stappen voor probleemoplossing uitvoeren:
- Bekijk de uitvoer van het script in het opdrachtvenster (voer het script opnieuw uit als u het opdrachtvenster niet meer geopend hebt). U moet het script uitvoeren in een opdrachtvenster met beheerderstoegang. Nuttige foutmeldingen kunnen u helpen de oorzaak van de mislukte upgrade te achterhalen en u ideeën geven over hoe u het probleem kunt oplossen.
- Kijk in het `app-upgrade.log`\-bestand. Eventuele fouten die op de opdrachtregel worden weergegeven, verschijnen ook in het `app-upgrade.log`\-bestand, vaak met meer details.
- Kijk in het `tabadmincontroller.log`\-bestand. Upgradeproblemen die in de twee bovenstaande gevallen niet eenvoudig te identificeren zijn, worden waarschijnlijk veroorzaakt door een probleem in een job. Het `tabadmincontroller.log`\-bestand kan meer informatie bevatten die u kan helpen bij het diagnosticeren van het probleem.
    
    **Opmerking:** Zie [Tableau Server-logboeken en locaties van logboekbestanden](https://help.tableau.com/current/server/nl-nl/logs_loc.htm) voor informatie over de locaties van logboekbestanden.

### Upgrade mislukt vanwege machtigingsproblemen met de locatie van het back-up-/herstelbestand

Het upgradescript bevestigt de machtigingen van de bestandslocatie voor het back-up-/herstelbestand voordat de upgrade wordt gestart. Zo kan het bestand tijdens de upgrade naar de nieuwe versie van Tableau Server naar en van de locatie worden geschreven en gelezen.

Vereiste machtigingen voor de back-up-/herstelbestandslocatie:

- NetworkService: lees-/schrijf-/uitvoeringsmachtiging
- 'Uitvoeren als service'-account: lees-/schrijf-/uitvoeringsmachtiging

De fouten zullen vergelijkbaar zijn met deze:

The runas user does not have permission to read the backup file: <backup/restore basefilepath>.

Repository restore failed.
An error occurred during installation.
An error occurred while restoring repository.

De locatie die TSM gebruikt voor back-up en herstel wordt gedefinieerd door de `basefilepath.backuprestore`\-configuratiesleutel en heeft een standaardinstelling dat het installatieprogramma de juiste machtigingen instelt, maar deze kunnen worden beïnvloed door IT-regels van de organisatie of als u de locatie wijzigt in een locatie die u zelf hebt gemaakt. Vanaf 2022.1 is er een nieuwe opdracht beschikbaar waarmee u direct na het maken van de back-up-/herstelbestandslocatie de machtigingen kunt controleren. Zo voorkomt u problemen met machtigingen. Zie [tsm maintenance validate-backup-basefilepath](https://help.tableau.com/current/server/nl-nl/cli_maintenance_tsm.htm#tsmValidateBackupBasefilepath) voor meer informatie over deze opdracht.

Zie [tsm-bestandspaden](https://help.tableau.com/current/server/nl-nl/cli_default_filepaths_tsm.htm) voor meer informatie over het pad van het back-up-/herstelbestand.

### Upgrade is geslaagd, maar gepubliceerde databronnen zijn niet toegankelijk

In een beperkt aantal specifieke scenario's mislukken pogingen om verbinding te maken met gepubliceerde databronnen of om bestaande gepubliceerde databronnen te vernieuwen na het upgraden van Tableau Server van versie 2021.3 naar eerdere versies van 2023.1 of 2023.3, waarbij de volgende foutmelding wordt weergegeven:

java.io.FileNotFoundException: Unable to fetch data from any other host. This may indicate a lost or invalid folder.

Dit kan gebeuren als:

1. u op enig moment een upgrade uitvoert van een Tableau Server-installatie met versie 2021.3.x (u kunt 2021.3 gebruiken of een upgrade hebben uitgevoerd van 2021.3 naar versie 2022.x)  
      
    _en_
2. U die installatie upgradet _naar_ vroege versies van 2023.1 of 2023.3

#### Geen gevolgen

Er zijn geen problemen in de volgende situaties:

- In alle andere upgradepaden _van_ 2021.3
- In alle andere upgradepaden _naar_ 2023.1 of 2023.3
- In alle nieuwe installaties van 2023.1 en 2023.3

#### Meer informatie

Vanaf 16 september 2024 zijn alle problematische versies van de downloadsite verwijderd. Als u moet upgraden naar versie 2023.1.x of 2023.3.x, upgrade dan naar onderhoudsreleaseversie 2023.1.16 of hoger, of 2023.3.9 of hoger.

Zie [Bekend probleem](https://issues.salesforce.com/issue/a028c00000zJkyhAAC/tableau-server--following-upgrade-from-2022311-to-202334-published-data-sources-not-embedded-cannot-be-accessed) voor meer informatie over dit probleem.

## Veelvoorkomende problemen met het importeren van instellingen

### Importeren van instellingenbestand veroorzaakt validatiefout 'niet aanwezig op enig knooppunt' vanwege ontbrekende services

Als u een upgrade uitvoert door een nieuwe versie van Tableau Server te installeren en een instellingenbestand uit een eerdere versie te importeren, kunnen er topologievalidatiefouten optreden bij het uitvoeren van de opdracht `tsm settings import`.

Dit kan gebeuren wanneer u een instellingenbestand exporteert uit een oudere versie van Tableau Server en dit importeert in een nieuwe versie, en er tussen de twee versies nieuwe services aan Tableau zijn toegevoegd.

Fouten kunnen er ongeveer zo uitzien (de specifieke service kan verschillen):

c:\\Users\\mytableau\\Desktop>tsm settings import -f 20183-export.json  
  
Pending topology set.  
There are 1 topology validation errors/warnings.  
  
Service 'elasticserver' is not present on any node in the cluster.  
Service: Elastic Server

U kunt dit probleem oplossen door ontbrekende services toe te voegen aan Tableau Server:

1. Voeg voor elke service die een validatiefout genereerde, de service toe met een instantieaantal van 1.
    
    Als de Elastic Server bijvoorbeeld niet aanwezig is in het cluster, stelt u het aantal procesinstanties in op 1 met behulp van de servicenaam die in de eerste regel van het validatiefoutbericht wordt weergegeven:
    
    tsm topology set-process -n node1 -pr elasticserver -c 1
    
    Herhaal deze stap voor elke service die een fout veroorzaakt.
2. Wanneer er geen waarschuwingen of fouten meer zijn, past u de in behandeling zijnde wijzigingen toe:
    
    tsm pending-changes apply

Uw instellingen zouden succesvol geïmporteerd moeten zijn.

### Importeren van instellingenbestand veroorzaakt foutmelding "de door u opgegeven configuratiewaarde komt niet overeen"

Als u een nieuwe versie van Tableau Server installeert en een instellingenbestand uit een eerdere versie importeert, kunnen er configuratievalidatiefouten optreden bij het uitvoeren van de opdracht `tsm settings import`. Deze fouten kunnen optreden wanneer een instellingenbestand een configuratiewaarde bevat die inmiddels uit Tableau is verwijderd.

De fout ziet er ongeveer zo uit (de configuratiesleutel kan verschillen):

c:\\Users\\mytableau\\Desktop>tsm settings import -f 20183-export.json
Configuration error: At least one configuration value you specified does not match a known configuration key. This applies to the following keys: '\[features.TsmConfigFileService\]'
Use this parameter to override unknown key error: --force-keys

U kunt dit probleem oplossen door het instellingenbestand dat u importeert te bewerken en de verwijzing naar de configuratiesleutel(s) in de fout te verwijderen:

1. Kopieer het JSON-instellingenbestand en sla de kopie op als back-up.
2. Open het JSON-instellingenbestand in een platteteksteditor.
3. Zoek en verwijder de volledige regel die de sleutel bevat. In dit voorbeeld, `features.TsmConfigFileService`:
    
    "configKeys" : {
      "config.version" : 19,
      "tabadmincontroller.port" : "8850",
      "endpoints.enabled" : false,
      "endpoints.health.enabled" : true,
      "features.TsmConfigFileService" : true,
      "tableau\_projects.language" : "en",
    
    Het bovenstaande is een voorbeeld van een klein gedeelte van een geëxporteerd instellingenbestand en is niet bedoeld om de volledige inhoud van het bestand weer te geven.
4. Sla het instellingenbestand op en importeer het opnieuw.

Er kunnen aanvullende fouten optreden die verband houden met de topologievalidatie. Zie [Importeren van instellingenbestand veroorzaakt validatiefout 'niet aanwezig op enig knooppunt' vanwege ontbrekende services](#ImportValidationError) hierboven voor informatie over het oplossen van deze fouten.

### Foutmelding 'U kunt instanties van de Coördinatieservice niet rechtstreeks aanpassen'

Deze fout kan in twee situaties optreden:

- Wanneer u een Tableau Server-instellingenbestand importeert in een installatie die een andere Coördinatieservice-topologie heeft dan het instellingenbestand
- Wanneer u probeert de Coördinatieservice te configureren met behulp van de opdracht `tsm topology set-process`

#### Als u deze fout ziet na het importeren van een instellingenbestand:

Het instellingenbestand van Tableau Server heeft een andere Coördinatieservice-topologie dan de doelserver. Dit kan gebeuren als u Tableau Server bijwerkt door een nieuwe versie te installeren en een instellingenbestand uit een eerdere versie te importeren. Als u geen Coördinatieservice-ensemble expliciet op de doelserver hebt geïmplementeerd, heeft deze één instantie van Coördinatieservice op het oorspronkelijke knooppunt.

U kunt deze fout corrigeren door de discrepantie via de opdrachtregel te corrigeren of door het importbestand met instellingen te bewerken. U kunt ook alle in behandeling zijnde wijzigingen negeren, de Coördinatieservice op de doelcomputer implementeren zodat deze overeenkomt met de instellingen in het importbestand en het instellingenbestand opnieuw importeren.

Om de discrepantie via de opdrachtregel te corrigeren, gebruikt u voor elk knooppunt dat een fout genereert de opdracht tsm topology set-process om het aantal instanties van Coördinatieservice terug te draaien.

1. Voer de opdracht `tsm pending-changes list` uit. De uitvoer laat zien welke knooppunten wijzigingen hebben.
2. Zoek het knooppunt of de knooppunten waar het aantal Coördinatieservices is gewijzigd.
    
    Als het instellingenbestand bijvoorbeeld een Coördinatieservice-instantie op knooppunt 2 heeft, maar het doelsysteem geen Coördinatieservice-instantie op dat knooppunt heeft, wordt het aantal voor knooppunt 2 weergegeven als gewijzigd van 0 naar 1 door het importeren van het instellingenbestand:
    
    C:\\Windows\\system32>tsm pending-changes list
    Configuration
    There are no pending configuration changes.
    Topology
    node2:
                Coordination Service
                                    New Instance Count:1 
                                    Old Instance Count:0
3. Gebruik de opdracht `tsm topology set-process` om het aantal terug te zetten naar de waarde van "Oude instantie".
    
    Voor het bovenstaande voorbeeld:
    
    tsm topology set-process -n node2 -c 0 -pr "Coordination Service"
4. Nadat u het aantal Coördinatieservice-instanties dat is gewijzigd, opnieuw hebt ingesteld, past u de in behandeling zijnde wijzigingen toe:
    
    tsm pending-changes apply

#### Als u de foutmelding ziet wanneer u het procesaantal voor de Coördinatieservice handmatig instelt:

Deze fout kan ook optreden als u de Coördinatieservice rechtstreeks probeert bij te werken met behulp van de opdracht `tsm topology set-process` in plaats van de `tsm topology`\-opdrachten voor het beheer van de Coördinatieservice. Als u dit hebt geprobeerd:

1. Gebruik de opdracht `tsm pending-changes discard` om de in behandeling zijnde wijzigingen te negeren.
2. Gebruik de juiste opdrachten om de Coördinatieservice te configureren. Zie [Een coördinatieservice-ensemble implementeren](https://help.tableau.com/current/server/nl-nl/distrib_ha_zk.htm) voor meer informatie.

## Problemen met verbindingen met TSM oplossen

### Kan geen verbinding maken met TSM

Als u verbinding kunt maken met TSM vanaf de computer waarop u Tableau hebt geïnstalleerd (met behulp van `https://localhost:8850` bijvoorbeeld), maar geen verbinding kunt maken vanaf een andere computer (met behulp van `https://<server-name>:8850`), moet u mogelijk de lokale firewall op de Tableau Server-computer configureren.

U dient de firewall handmatig te configureren. Zie [Lokale firewall configureren](https://help.tableau.com/current/server/nl-nl/requ.htm#firewall) (in het Engels) voor meer informatie.

## Tableau Server starten

### Tableau Server kan niet bepalen of het volledig is gestart

In sommige gevallen kan Tableau Server melden dat niet kon worden vastgesteld of alle componenten correct zijn opgestart bij het opstarten. Er verschijnt een bericht: 'Kan niet bepalen of alle componenten van de service correct zijn gestart.'

Als u dit bericht ziet na het starten, controleert u of Tableau Server zoals verwacht wordt uitgevoerd met behulp van een [`tsm status -v`](https://help.tableau.com/current/server/nl-nl/cli_status_tsm.htm#status)\-opdracht.

Als de status wordt weergegeven als actief ("Status: RUNNING"), dan is de server succesvol gestart en kunt u het bericht negeren. Als de status DEGRADED of STOPPED is, raadpleegt u "Tableau Server start niet" in de volgende sectie.

### Tableau Server start niet

Als Tableau Server niet start of in een gedegradeerde staat draait, voert u de [`tsm restart`](https://help.tableau.com/current/server/nl-nl/cli_restart_tsm.htm#restart)\-opdracht uit vanaf een opdrachtprompt. Hiermee worden alle actieve processen afgesloten en wordt Tableau Server opnieuw opgestart.

## De Tableau-indexerings- en zoekserver opnieuw indexeren (2023.3 en later)

### Problemen die kunnen worden opgelost door de index voor de indexerings- en zoekserver opnieuw op te bouwen

Symptomen dat een index opnieuw moet worden opgebouwd, zijn onder meer:

- Een lege lijst met sites wanneer een gebruiker probeert in te loggen
- Een lege lijst met projecten wanneer een gebruiker een project probeert te selecteren
- Ontbrekende inhoud (werkmappen, weergaven, dashboards)
- Onverwachte of onjuiste waarschuwingen (bijvoorbeeld een waarschuwing 'vernieuwen mislukt' voor een werkmap die geen extract bevat)

Als u een van deze gedragingen ziet, moet u de index voor de indexerings- en zoekserver opnieuw instellen en opnieuw opbouwen met behulp van de opdracht [`tsm maintenance reindex-search`](https://help.tableau.com/current/server/nl-nl/cli_maintenance_tsm.htm#tsmmaintenancereindex).

## Zoeken en bladeren opnieuw indexeren in Tableau Server (2023.1 en lager)

### Problemen die kunnen worden opgelost door de index voor zoeken en bladeren opnieuw op te bouwen

Symptomen dat een index opnieuw moet worden opgebouwd, zijn onder meer:

- Een lege lijst met sites wanneer een gebruiker probeert in te loggen
- Een lege lijst met projecten wanneer een gebruiker een project probeert te selecteren
- Ontbrekende inhoud (werkmappen, weergaven, dashboards)
- Onverwachte of onjuiste waarschuwingen (bijvoorbeeld een waarschuwing 'vernieuwen mislukt' voor een werkmap die geen extract bevat)

Als u een van deze gedragingen ziet, moet u de index voor zoeken en bladeren opnieuw instellen en opnieuw opbouwen met behulp van de [`tsm maintenance reset-searchserver`](https://help.tableau.com/current/server/nl-nl/cli_maintenance_tsm.htm#tsm_maint_reset_searchsvr)\-opdracht.

## Tableau Server activeren

### Activering van Tableau Server-licentie mislukt

In sommige gevallen kan de activering van een Tableau Server\-licentie mislukken. Foutmeldingen kunnen heel algemeen zijn:

- An error has occurred

Of meer specifieke berichten bevatten:

- Function flxActCommonLicSpcPopulateFromTS returned error 50030, 71521,
- No license found for 'Tableau Server'

Om dit probleem op te lossen, kunt u de volgende oplossingen in de aangegeven volgorde proberen:

#### Bevestig dat u toegang hebt tot de licentieserver

Om de toegang te testen, typt u de URL en de poort van de licentieserver in een browser:

https://licensing.tableau.com:443

en:

https://atr.licensing.tableau.com/\_status/healthz

Als u toegang hebt tot de server, wordt voor de eerste server het bericht 'Test geslaagd' weergegeven en voor de tweede server het bericht 'OK'.

Tableau Server moet verbinding maken met de volgende internetlocaties voor licentiedoeleinden:

- atr.licensing.tableau.com:443
- licensing.tableau.com:443
- register.tableau.com:443
- o.ss2.us
- s.ss2.us
- crt.rootca1.amazontrust.com
- crt.sca1b.amazontrust.com
- crt.sca0a.amazontrust.com
- crt.sca1a.amazontrust.com
- crt.sca2a.amazontrust.com
- crt.sca3a.amazontrust.com
- crt.sca4a.amazontrust.com
- \*.digicert.com
- ocsp.\*.amazontrust.com
- crl.\*.amazontrust.com
- crt.rootg2.amazontrust.com

Verzoeken naar de bovenstaande domeinen kunnen via poort 80 of 443 worden verzonden. Poort 80 wordt gebruikt voor certificaatvalidatie (intrekking, certificaatketen, enz.). Poort 443 wordt gebruikt voor SSL-verbindingen.

Verzoeken aan de domeinen `ocsp.*.amazontrust.com` En `crl.*.amazontrust.com` worden beheerd door Amazon voor informatie over het intrekken van certificaten. Zie [Eigenschappen van ACM-certificaten](https://docs.aws.amazon.com/acm/latest/userguide/acm-certificate.html) voor meer informatie. Wij raden aan de Amazon-rootcertificaten te installeren in de certificaatvertrouwensopslag op de computer waarop Tableau wordt uitgevoerd. Zie [Certificeringsinstanties](https://www.amazontrust.com/repository/#cas) op de website van Amazon Trust Services voor het downloaden en installeren van de Amazon-rootcertificaten.

#### Controleer de datum en tijd

Controleer of de datum en tijd op de eerste Tableau Server-computer correct zijn. Als de klok is ingesteld op een tijd en datum die eerder zijn dan de huidige datum, kan Tableau Server niet worden geactiveerd.

#### Controleer of de FlexNet-licentieservice is gestart

Als de datum en tijd op de Tableau Server\-computer correct zijn, controleert u of de FlexNet-licentieservice op de eerste Tableau Server\-computer wordt uitgevoerd.

1. Open op de eerste computer via het Windows-startmenu services.msc.
2. Controleer in het dialoogvenster Services of de status van _FlexNet-licentieservice 64_ (64-bits) of _FlexNet-licentieservice_ (32-bits) is Gestart.
    
    Als FlexNet niet als Gestart wordt weergegeven, klikt u met de rechtermuisknop op FlexNet-licentieservice en selecteert u Starten.
    
    Als de optie Starten grijs wordt weergegeven, is de service mogelijk ingesteld op Uitgeschakeld. De service inschakelen:
    
    1. Klik met de rechtermuisknop op FlexNet-licentieservice en selecteer Eigenschappen.
    2. Selecteer in de vervolgkeuzelijst Opstarttype de optie Automatisch.
    3. Klik op de knop Start en klik vervolgens op OK.

#### Dwing af dat de productcode opnieuw wordt gelezen

1. Meld u op de eerste Tableau Server\-computer aan als beheerder en open een opdrachtprompt.
2. Ga naar de bin-directory van Tableau Server. Standaard is dit:
    
    `C:\Program Files\Tableau\Tableau Server\packages\bin.<version_code>`
3. Typ de volgende opdrachten:
    
    tsm stop  
    lmreread
      
    tsm start

#### Stuur de inhoud van vertrouwde opslag naar Tableau-ondersteuning

Als u een fout blijft zien hoewel de FlexNet-licentieservice geïnstalleerd en actief is, is er mogelijk een probleem met de Tableau-productcodegegevens. Om dit probleem op te lossen, voert u de volgende stappen uit om een bestand van de belangrijkste informatie in de vertrouwde opslag te maken.

1. Meld u op de eerste Tableau Server\-computer aan als beheerder en open een opdrachtprompt.
2. Typ de volgende opdracht:
    
    serveractutil -view > <machine\_name>-LicResults.txt
    
    Hiermee wordt het bestand `<machine_name>-LicResults.txt` in uw huidige directory gemaakt. Als u geen schrijfmachtigingen hebt voor die locatie en een foutmelding krijgt, ga dan naar een locatie waar u wel machtigingen hebt om een bestand te maken en voer de opdracht opnieuw uit.
3. Neem contact op met de ondersteuning van Tableau ([http://www.tableau.com/support/request](http://www.tableau.com/nl-nl/support/request)) en verstrek het bestand `<machine_name>-LicResults.txt` dat u hebt gemaakt.

## Problemen met de installatie van tabcmd

### tabcmd afzonderlijk installeren

tabcmd wordt automatisch geïnstalleerd op Tableau Server-knooppunten wanneer u Tableau Server installeert. Als u het echter op een andere computer wilt uitvoeren, moet u tabcmd afzonderlijk downloaden en installeren. Zie [tabcmd installeren](https://help.tableau.com/current/server/nl-nl/tabcmd.htm#tabcmd-install) voor meer informatie.

### Problemen met het installeren van tabcmd op Linux

tabcmd vereist Java 11 om correct te kunnen werken. Op RHEL-achtige systemen wordt dit als afhankelijkheid geïnstalleerd bij de installatie van tabcmd. Op Debian-achtige systemen moet u Java 11 apart installeren als dit nog niet het geval is.

Vanaf juli 2022 worden Debian-distributies niet meer ondersteund. Zie [dit Tableau Community-bericht](https://community.tableau.com/s/news/a0A4T0000011xDOUAY/debian-end-of-life) (in het Engels) voor meer informatie.

#### Java is niet geïnstalleerd

Als u bij de installatie van tabcmd vergelijkbare fouten ziet, controleer dan of Java 11 op uw Linux-computer is geïnstalleerd:

Cannot find 'java' in your PATH. Install 'java' and make sure it is in your PATH to continue.

#### Er is een verkeerde versie van Java geïnstalleerd

Als u vergelijkbare fouten ziet, controleer dan of Java 11 is geïnstalleerd:

Exception in thread "main" java.lang.UnsupportedClassVersionError: com/tableausoftware/tabcmd/Tabcmd : Unsupported major.minor version 52.0

of:

\*\*\* Uncaught exception NoClassDefFoundError: javax/xml/bind/JAXBException
\*\*\* See the logs for the stacktrace.