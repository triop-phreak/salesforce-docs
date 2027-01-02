---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 86cd495582accce1c7904904f90d105c58e94f02873647493760b0b193e50c5f
title: Problemen met Tableau Server op Linux oplossen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/troubleshoot_linux.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/troubleshoot_linux.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4dd74590fac17467acf5515ca1c12c867c9026bb199aa5c487ddfc7f3e3e2522
description: Troubleshoot Tableau Server on Linux.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Problemen met Tableau Server op Linux oplossen

Volg de suggesties in dit onderwerp om veelvoorkomende problemen met Tableau Server op te lossen. Zie [Problemen met Server-processen oplossen](https://help.tableau.com/current/server-linux/nl-nl/service_status_troubleshoot.htm) voor aanvullende stappen voor probleemoplossing op basis van de processtatus die u op de statuspagina ziet.

In de volgende tabel worden de standaardlocaties van de installatie-, data-, logboek- en scriptmappen weergegeven:

| Directory | Standaardlocatie |
| --- | --- |
| Installatie: | `/opt/tableau/tableau_server` |
| Data: | `/var/opt/tableau/tableau_server/data` |
| Logboeken: | `/var/opt/tableau/tableau_server/data/tabsvc/logs/` |
| Scripts: | `/opt/tableau/tableau_server/packages/scripts.<version_code>/` |

## Algemene stappen voor probleemoplossing

Veel problemen met Tableau Server kunnen worden opgelost of getest met een of meer van deze basisstappen:

### Schone installatie

Installeer Tableau Server op Linux op een computer waar nog nooit Tableau op is geïnstalleerd. Als u een computer of VM hergebruikt waarop een eerdere versie van Tableau Server is geïnstalleerd, volg dan de stappen in [Tableau Server van de computer verwijderen](https://help.tableau.com/current/server-linux/nl-nl/remove_tableau.htm) om Tableau van uw computer te verwijderen voordat u de nieuwe versie installeert.

Als u problemen ondervindt bij het installeren van Tableau Server, moet u Tableau mogelijk volledig van uw computer verwijderen en een schone installatie uitvoeren. Zie [Tableau Server van de computer verwijderen](https://help.tableau.com/current/server-linux/nl-nl/remove_tableau.htm) voor meer informatie.

### Schijfruimte

Zorg ervoor dat er voldoende schijfruimte is op elke computer waarop Tableau Server draait. Beperkte schijfruimte kan leiden tot een mislukte installatie, een mislukte upgrade of problemen bij het uitvoeren van Tableau Server.

### Oude logboekbestanden verwijderen

Als u te weinig schijfruimte hebt, kunt u oude Tableau Server\-logboekbestanden opschonen. Deze kunnen ruimte innemen en het is verstandig om ze regelmatig te verwijderen.

**Versie 10.5.x**

Als u versie 10.5.1 of hoger hebt, voert u deze opdracht uit bij een terminalprompt om logboekbestanden op te schonen die u niet nodig hebt:

`[tsm maintenance cleanup](https://help.tableau.com/current/server-linux/nl-nl/cli_maintenance_tsm.htm#cleanup)`

**Versie 10.5.0**

Als u versie 10.5.0 van Tableau Server op Linux gebruikt, is de opdracht voor opschonen niet beschikbaar en moet u deze opdrachten uitvoeren via een terminalprompt:

sudo find /var/opt/tableau/tableau\_server/data/tabsvc/temp/\* -mtime +2 -type f -delete

sudo find /var/opt/tableau/tableau\_server/data/tabsvc/logs/\* -mtime +2 -type f -delete

**Belangrijk:** Met het Linux-bestandssysteem kunt u geopende bestanden verwijderen. Als u dit doet, kunnen de Tableau-processen de bestanden mogelijk niet opnieuw aanmaken. Dit resulteert in lege logboekbestanden. Om dit te verhelpen, kunt u Tableau Server stoppen, de TSM-controller opnieuw starten en Tableau opnieuw starten:

1. Tableau Server stoppen:
    
    `tsm stop`
2. Start de TSM-controller opnieuw:
    
    `sudo systemctl restart tabadmincontroller_0.service`
3. Wacht enkele minuten totdat de controller opnieuw is opgestart. Met deze opdracht kunt u bevestigen dat de controller opnieuw is opgestart:
    
    `tsm status -v`
    
    Wanneer u die opdracht kunt uitvoeren en de Tableau Server - Beheercontroller in de lijst staat als 'wordt uitgevoerd', is de controller opnieuw opgestart.
4. Tableau Server starten:
    
    `tsm start`

### Handmatig logboeken verzamelen

Als u `tsm maintenance ziplogs` om welke reden dan ook niet kunt uitvoeren (bijvoorbeeld als er een kritieke fout optreedt voordat u `tsm initialize` uitvoert), kunt u de logboeken handmatig verzamelen en zippen door deze opdrachten uit te voeren in een terminalvenster op elk knooppunt in de Tableau Server\-implementatie:

`cd /var/opt/tableau/tableau_server/data/tabsvc/`

`cp /var/opt/tableau/tableau_server/logs/app-install.log logs`

`cp ~/.tableau/tsm/tsm.log logs`

`tar -czvf ~/logs.tar.gz logs`

Hiermee wordt een bestand met de naam logs.tar.gz in uw homedirectory gemaakt. U kunt dit bestand uploaden of verzenden naar Tableau.

### Server opnieuw opstarten

Start Tableau Server opnieuw. Problemen met indexering en processen die niet volledig zijn gestart, kunnen worden opgelost door Tableau Server op een gecontroleerde manier opnieuw op te starten. Gebruik de opdracht [`tsm restart`](https://help.tableau.com/current/server-linux/nl-nl/cli_restart_tsm.htm#restart) om Tableau Server opnieuw op te starten. Hiermee worden alle processen die aan Tableau Server zijn gekoppeld, gestopt en vervolgens opnieuw opgestart.

### Installatie- en configuratiebestanden bewerken met Linux

U moet alle bestanden die u gebruikt om Tableau Server op Linux te installeren of configureren, bewerken of maken met behulp van een Linux-besturingssysteem. Bestanden die zijn gemaakt met Microsoft Windows veroorzaken fouten bij de installatie en configuratie van Tableau Server op Linux, omdat Linux-besturingssystemen bestanden afsluiten met een regelinvoerteken (LF), terwijl Windows bestanden afsluit met een regelterugloopteken en een regelinvoerteken (CR LF). Niet-Linux-bestandsextensies (CR LF) kunnen ook fouten veroorzaken tijdens de registratie of bij het configureren van identiteitenarchiefinstellingen of gatewayinstellingen.

### systemd-logboeken controleren

Als Tableau Server niet start en u niets bruikbaars in de Tableau-logboeken vindt (zie [Werken met logboekbestanden](https://help.tableau.com/current/server-linux/nl-nl/logs_working_with.htm) voor meer informatie), kunt u de systemd-logboeken controleren op berichten met betrekking tot het starten en stoppen van de TSM-service. De logboeken zijn opgeslagen op `/var/log/messages` (RHEL-achtige distributies) of `/var/log/syslog` (Ubuntu). Wij raden aan om de `journalctl`\-opdracht te gebruiken om de systemd-logboeken te doorzoeken en te parseren.

## Tableau Server installeren

### Installatie mislukt vanwege hardwarevereisten

Tableau Server kan niet worden geïnstalleerd als de computer waarop u installeert niet voldoet aan de minimale hardwarevereisten. Zie [Voor de installatie...](https://help.tableau.com/current/server-linux/nl-nl/requ.htm) voor meer informatie over vereisten.

### Installatie mislukt vanwege time-outs

Als u Tableau Server installeert op een computer met beperkte resources, bijvoorbeeld een computer die net voldoet aan de minimale hardwarevereisten, kunt u problemen ondervinden waarbij tsm-opdrachten een time-out krijgen vanwege een trage respons. U kunt een langere time-out opgeven door de globale `--request-timeout`\-optie op alle tsm-opdrachten te gebruiken. Voor meer informatie over de `--request-timeout`\-optie raadpleegt u bijvoorbeeld [tsm initialize](https://help.tableau.com/current/server-linux/nl-nl/cli_initialize_tsm.htm).

### Installatie mislukt met de foutmelding "De instantie van de tijdelijke database kan niet worden geïnitialiseerd"

Tableau Server op Linux ondersteunt alleen UTF-8-tekencodering. Als de UTF-8-codering in uw Linux-landinstelling ontbreekt, kan uw installatie mislukken met een foutmelding die er als volgt kan uitzien:

`Failed to initialize the instance of the temporary database`

Om te controleren of uw landinstelling UTF-8-codering gebruikt, voert u de opdracht `localectl` uit bij een opdrachtprompt. De resulterende uitvoer zou er ongeveer zo moeten uitzien (uw landinstelling kan anders zijn):

\[tableauserver-centos1a ~\]$ localectl
System Locale: LANG=en\_US.UTF-8
\[tableauserver-centos1a ~\]$

Als de waarde `LANG` niet `.UTF-8` bevat, dan moet u `localectl` uitvoeren om het toe te voegen:

`sudo localectl set-locale LANG=<your_locale>.UTF-8`

**Opmerking:** In sommige gevallen wordt `localectl` mogelijk niet voltooid (time-out) als uw versie van `systemd` oud is. Het bijwerken van systemd kan dit probleem verhelpen en u de mogelijkheid bieden om de UTF-8-codering in te stellen. Gebruik deze opdracht op RHEL-achtige systemen om `systemd` bij te werken: `sudo yum update systemd`

### Installatie mislukt op een virtuele machine in Parallels

Parallels wordt momenteel niet ondersteund. Als u Tableau Server op een virtuele Linux-machine in Parallels installeert, kan de installatie mislukken.

### Tableau Server start niet

Als Tableau Server niet start of in een gedegradeerde staat draait, voer dan de `[tsm restart](https://help.tableau.com/current/server-linux/nl-nl/cli_restart_tsm.htm)`\-opdracht uit. Hiermee worden alle actieve processen afgesloten en wordt Tableau Server opnieuw opgestart.

### Kan Tableau Server niet starten na installatie

Tableau Server start mogelijk niet als de hostnaam van uw computer na de installatie verandert. Een van de belangrijkste redenen waarom de hostnaam kan veranderen, is als u het [cloud-init](https://launchpad.net/cloud-init)\-pakket op CentOS gebruikt. Als u het cloud-init-pakket gebruikt, _start u de computer opnieuw op_ waar u Tableau Server wilt installeren voordat u met het installatieproces begint. U kunt de hostnaam ook herstellen zonder opnieuw op te starten door de volgende opdracht uit te voeren:

`` sudo hostnamectl set-hostname `hostnamectl --static` ``

Het cloud-init-pakket wordt vaak gebruikt om nieuwe virtuele machines te initialiseren, SSH-verificatie met een openbare sleutel te configureren en meer. Sommige CentOS-installatiekopieën gebruiken bijvoorbeeld cloud-init, terwijl cloud-init veel wordt gebruikt in OpenStack-implementaties. De versie van cloud-init die standaard is opgenomen in de CentOS 7.x-opslagplaatsen (cloud-init 0.7.5-10.el7.centos.1) heeft echter een [bekend probleem](https://bugs.launchpad.net/cloud-init/+bug/1246485) waardoor uw computer de volledig gekwalificeerde domeinnaam (FQDN) en de hostnaam pas weergeeft nadat deze opnieuw is opgestart.

Omdat het installatieproces van Tableau Server de hostnaam van uw computer gebruikt om serverprocessen te configureren en TLS-certificaten te genereren, start Tableau Server mogelijk niet als het is geconfigureerd om een hostnaam zonder de FQDN te gebruiken.

Om te bepalen of uw computer de juiste hostnaam weergeeft, voert u de `hostnamectl`\-opdracht uit. In het volgende voorbeeld geeft de opdracht een tijdelijke hostnaam weer, wat aangeeft dat de FQDN niet wordt geretourneerd en dat de opdracht opnieuw moet worden gestart.

$ hostnamectl
   Static hostname: server01.example.com
Transient hostname: server01
\[...\]

In het volgende voorbeeld geeft de opdracht de juiste hostnaam en FQDN weer:

$ hostnamectl
   Static hostname: server01.example.com
\[...\]

### Kan geen initieel beheerdersaccount aanmaken met meerdere Active Directory (AD)-domeinen

Wanneer u het initiële beheerdersaccount op Tableau Server maakt, ziet u mogelijk de volgende foutmelding als u AD als verificatietype hebt geselecteerd:

`Failed to authenticate username and password`

Dit gebeurt wanneer Tableau Server verbinding probeert te maken met meerdere AD-domeinen. Deze fout kan bijvoorbeeld optreden als u Tableau Server installeert op een computer die deel uitmaakt van een bepaald domein en u probeert AD-gebruikers te verifiëren die deel uitmaken van een ander domein.

### Lettertypen

Tableau Server gebruikt de lettertypen die op het systeem zijn geïnstalleerd om werkmappen te renderen op basis van de lettertypen die zijn gebruikt toen de werkmap werd gemaakt. Wanneer een lettertype niet beschikbaar is, gebruikt Tableau Server het dichtstbijzijnde equivalent op basis van lettertypefamilies. Dit geldt voor zowel Windows- als Linux-servers. Op Linux-servers kunnen ontbrekende lettertypen duidelijker zijn, omdat Linux met minder meegeleverde lettertypen wordt geleverd dan Windows- en OS/X-systemen. Dit is belangrijk omdat veel werkmappen zijn gemaakt in Tableau Desktop op Windows of op Mac.

Tableau Server op Linux wordt geleverd met de volgende lettertypen:

- Arial
- Courier
- Georgia
- Times New Roman
- Verdana
- Trebuchet MS
- Tableau Font

Werkmappen die andere lettertypen gebruiken, kunnen er anders uitzien dan verwacht wanneer ze worden bekeken op Tableau Server op Linux, vanwege ontbrekende lettertypen. U kunt dit probleem oplossen door de juiste lettertypen op alle knooppunten in uw Tableau Server-installatie te installeren.

### Ondersteuning voor Aziatische tekensets

Als u lege vakken ziet waar u Aziatische tekens verwacht in werkmappen die worden weergegeven op Tableau Server, dan moet u de taalspecifieke lettertypepakketten in uw Linux-omgeving installeren.

## Tableau Server initialiseren

### TSM-initialisatie mislukt omdat het gebruikersaccount `tableau` bestaat maar geen lid is van de groep `tableau`

Wanneer u Tableau Services Manager (TSM) en Tableau Server installeert en initialiseert, maakt het initialisatiescript (`initialize-tsm`) de gebruikers en groepen aan die nodig zijn om het programma uit te voeren, of controleert het of de bestaande gebruikers en groepen zijn geconfigureerd met de vereiste kenmerken. Standaard maakt het script een gebruiker aan met de naam `tableau` en voegt het deze toe aan een groep genaamd `tableau`. Als een gebruiker `tableau` al bestaat maar geen deel uitmaakt van de groep `tableau` mislukt het script met een waarschuwing.

Als dit gebeurt, kunt u het conflict oplossen door een markering `--unprivileged-user` te gebruiken om een andere gebruiker op te geven, en de gebruiker zal worden aangemaakt en toegevoegd aan de groep `tableau` .

Om bijvoorbeeld een gebruiker met de naam `tableauserver` op te geven, zou u het script uitvoeren vanaf de `/opt/tableau/tableau_server/packages/scripts.<version_code>`\-directory met behulp van deze opdracht:

`sudo ./initialize-tsm --unprivileged-user="tableauserver" --accepteula`

Voor een volledige lijst met opties die kunnen worden gebruikt met het `initialize-tsm`\-script, gebruikt u de -h-optie:

`sudo ./initialize-tsm -h`

### Fout bij het initialiseren van Tableau Server op niet-ondersteunde systeemlandinstellingen

Als u probeert Tableau Server te installeren op een computer met een landinstelling die niet tot de ondersteunde landinstellingen behoort, krijgt u een foutmelding tijdens de installatie.

Tableau Server wordt uitgevoerd op een systeem met een van de volgende landinstellingen:

de\_DE, en\_GB, en\_US, es\_ES, fr\_FR, it\_IT, ja\_JP, ko\_KR, nl\_NL pt\_BR, zh\_CN, zh\_TW

fr\_CA (vanaf versie 2022.3)

th\_TH, sv\_SE (versie 2023.1)

nl\_NL (vanaf versie 2025.1)

Elke andere landinstelling genereert de fout.

### Fout bij het initialiseren van Tableau Server wanneer en\_US.utf8 niet is opgenomen in de lijst met landinstellingen

Als u Tableau Server probeert te installeren op een computer die geen `en_US.utf8` in de lijst met landinstellingen heeft, zal de initialisatie mislukken met een foutmelding. Om te zien of `en_US.utf8` is inbegrepen, typt u `locale -a` bij een shellprompt.

Als `en_US.utf8` niet in de lijst staat, kunt u naar de lijst met landinstellingen gaan door `sudo locale-gen en_US.UTF-8` te typen bij een shellprompt op Ubuntu of `sudo localedef -i en_US -f UTF-8` bij een shellprompt op RHEL-achtige distributies.

### Fout: status 10 - Initialiseren van Tableau Server wanneer het pad van de datadirectory een punt bevat

Als u Tableau Server probeert te installeren en een datadirectory opgeeft met een pad dat een punt (".") bevat, mislukt de initialisatie met fouten als:

`Connection timed out`

en

`ERROR: TSM services returned status 10`

Om dit probleem te voorkomen, kiest u een datadirectory die geen punt in het pad heeft.

### Fout bij het initialiseren van Tableau Server na herinstallatie

Als u Tableau Server verwijdert en opnieuw installeert, kan er een fout optreden bij het initialiseren van Tableau Server. U kunt de volgende fout te zien krijgen:

ERROR com.tableau.tabadmin.webapp.asyncjobs.JobStepRunner - Running step WaitForConfigure failed
com.tableau.tabadmin.webapp.exceptions.ServiceFailedStateException

Deze fout treedt op wanneer er restanten van een eerdere installatie achterblijven, waardoor services niet kunnen worden gestart. Om deze fout te voorkomen, gebruikt u het script `tableau-server-obliterate` in de map `/opt/tableau/tableau_server/packages/scripts.<version_code>`. Zie [Tableau Server van de computer verwijderen](https://help.tableau.com/current/server-linux/nl-nl/remove_tableau.htm) om te weten hoe u Tableau Server volledig verwijdert.

## Tableau Server activeren

### Activering van Tableau Server-licentie mislukt

In bepaalde gevallen mislukt activering van de Tableau-productcode met behulp van de `tsm licenses activate -k <product_key>`\-opdracht met een fout:

License Server not available

Dit kan gebeuren als uw computer geen verbinding kan maken via TCP-poort 443 met de Tableau-licentieserver op `licensing.tableau.com`.

Om dit op te lossen, moet u uw netwerk en/of hostgebaseerde firewalls configureren om toegang tot dat adres en die poort toe te staan, of Tableau offline activeren. Zie [Tableau Server offline activeren](https://help.tableau.com/current/server-linux/nl-nl/activate_off.htm) voor meer informatie.

## Zoeken en bladeren van Tableau Server opnieuw indexeren

### Problemen die kunnen worden opgelost door zoeken en bladeren opnieuw te indexeren

Symptomen dat een index opnieuw moet worden opgebouwd, zijn onder meer:

- Een lege lijst met sites wanneer een gebruiker probeert in te loggen
- Een lege lijst met projecten wanneer een gebruiker een project probeert te selecteren
- Ontbrekende inhoud (werkmappen, weergaven, dashboards)
- Onverwachte of onjuiste waarschuwingen (bijvoorbeeld een waarschuwing 'vernieuwen mislukt' voor een werkmap die geen extract bevat)

Als u een van deze gedragingen ziet, bouwt u de zoek- en bladerindex opnieuw op met behulp van de `[tsm maintenance](https://help.tableau.com/current/server-linux/nl-nl/cli_maintenance_tsm.htm) reindex-search`\-opdracht.

## Tableau Server Opnieuw starten

### Het opstarten van Tableau Server of het toepassen van wijzigingen mislukt

Als een van de Tableau Server-services uitvalt, ziet u mogelijk een foutmelding wanneer u de server opnieuw probeert op te starten of configuratiewijzigingen probeert toe te passen.

Om te controleren of een defecte service de fout veroorzaakt, typt u de volgende opdracht:

`tsm status -v`

Als u wilt weten waarom een service is mislukt, bekijkt u de logboekbestanden tabadminagent en tabadmincontroller in de datadirectory. Een service kan bijvoorbeeld mislukken vanwege problemen met gelijktijdigheid of poortconfiguratie. Vermeld eventuele problemen die u ondervindt in uw feedback.

U kunt het probleem proberen omzeilen door de service in TSM te verwijderen en opnieuw toe te voegen. Zodra de service is gestart, kunt u uw vorige configuratiewijziging opnieuw proberen of opnieuw proberen de server opnieuw op te starten met de `[tsm restart](https://help.tableau.com/current/server-linux/nl-nl/cli_restart_tsm.htm)`\-opdracht.

### Fout bij het opnieuw opstarten van Tableau Server na het toevoegen of configureren van een knooppunt

Als u een knooppunt toevoegt of configureert zonder Gatewayproces, is het mogelijk dat Tableau Server niet opnieuw wordt opgestart en dat u fouten ziet zoals deze:

`ERROR : com.tableau.tabadmin.configuration.PortConfigurationExtractor - Unable to find port config key worker1.gateway.port`

en

`Message: Missing port configuration value for key 'worker1.gateway.port'`

Deze fouten worden weergegeven in het bestand gateway.log en treden op wanneer een Tableau Server-knooppunt is geconfigureerd met een Toepassingsserver of VizQL Server, maar zonder een Gateway. Een Gatewayproces is vereist als Toepassingsserver of VizQL Server op een knooppunt wordt uitgevoerd.

## Back-up maken en herstellen

Problemen met betrekking tot het herstellen van een back-up die is gemaakt door Tableau Server, kunnen het gevolg zijn van machtigingsproblemen. De juiste machtigingen zijn nodig voor zowel het bestand dat TSM herstelt als de locatie van het bestand. Wanneer TSM de back-up verwerkt, wordt het bestand op een standaardlocatie geplaatst en worden de juiste machtigingen ingesteld. U kunt machtigingsproblemen krijgen als u een back-up herstelt die naar uw Linux-server is gekopieerd, of als u een back-up herstelt vanaf een locatie die niet de standaardlocatie op uw server is. Zie [tsm-bestandspaden](https://help.tableau.com/current/server-linux/nl-nl/cli_default_filepaths_tsm.htm) voor meer informatie over het gebruik van een niet-standaardlocatie, inclusief hoe u de locatie kunt wijzigen.

Fouten kunnen zijn:

`Server Was Denied Access to File`

of

`Restoring the backup '<backup>.tsbak' was unsuccessful`

of

`Comparing authentication methods failed`

De back-up- en herstelprocessen van Tableau Server moeten het volgende bevatten:

- Leesmachtiging: de processen moeten rechtstreeks toegang hebben tot het back-upbestand `.tsbak`.
- Uitvoeringsmachtiging: de processen hebben ook uitvoeringsmachtigingen nodig voor de directorystructuur waarin het `.tsbak`\-bestand is geplaatst.

Wanneer TSM een back-up maakt op de standaardlocatie, worden de benodigde machtigingen ingesteld. Als u een bestand naar de Linux-server kopieert of naar een andere directory dan de standaarddirectory verplaatst, is het mogelijk dat de machtigingen de TSM-processen geen juiste toegang verlenen. U moet verifiëren dat zowel het bestand als de directorystructuur waarin het bestand zich bevindt, toegang door de TSM-gebruiker _tableau_ toestaat. De bestandsmachtigingen moeten de gebruiker _tableau_ leestoegang voor het `.tsbak`\-bestand verlenen. U kunt dit doen door de groep op het bestand in te stellen op de groep _tableau_ en die groep leestoegang verlenen. De directorymachtigingen moeten de gebruiker _tableau_ leestoegang verlenen. U kunt dit doen door de groep in de directory in te stellen op de groep _tableau_ en die groep lees- en uitvoeringsmachtigingen geven op de directory's.

Zie [Bestanden en machtigingen in TSM](https://help.tableau.com/current/server-linux/nl-nl/file_permissions_tsm.htm) voor meer informatie over TSM- en bestandsmachtigingen.

## Bestandslocaties

### Het wijzigen van basefilepath verandert niet de locatie van een bestaand bestand

Verschillende tsm-opdrachten schrijven bestanden naar standaardlocaties. U kunt deze standaardlocaties voor elke opdracht wijzigen met een tsm set-opdracht. Hiermee worden echter geen bestaande bestanden van de oorspronkelijke locatie naar de nieuwe locatie verplaatst en wordt de nieuwe locatie ook niet aangemaakt. U bent verantwoordelijk voor het maken van de nieuwe locatie en voor het instellen van de juiste machtigingen om tsm-toegang te verlenen tot alle bestanden die in de locatie worden geplaatst, en tot de directorystructuur waarin deze bestanden staan.

Zie [tsm-bestandspaden](https://help.tableau.com/current/server-linux/nl-nl/cli_default_filepaths_tsm.htm) voor meer informatie over het wijzigen van standaardlocaties voor back-up, herstel, site-import en -export en ziplog-bestanden.

Zie [Bestanden en machtigingen in TSM](https://help.tableau.com/current/server-linux/nl-nl/file_permissions_tsm.htm) voor meer informatie over tsm-machtigingen.

## TSM-opdrachten

### TSM-opdrachtregel toont geen voortgang voor langlopende taken

Als u een tsm-opdracht uitvoert die langer dan 2 uur duurt, zoals restore of ziplogs, wordt de opdracht doorlopend uitgevoerd totdat deze op de server is voltooid. Om de voortgang van de job weer te geven, gebruikt u de `[tsm jobs reconnect](https://help.tableau.com/current/server-linux/nl-nl/cli_jobs_tsm.htm#tsm3)`\-opdracht.

## Firewallpoorten openen

### Handmatig firewallpoorten openen op Ubuntu

De huidige versie van Tableau Server ondersteunt de `ufw`\-firewall niet die wordt gebruikt op Ubuntu. Voor klanten die `firewalld` niet willen installeren op Ubuntu, is een andere optie om deze poorten handmatig te openen. Met de volgende stappen bevestigt u dat `ufw` wordt uitgevoerd en opent u TCP-poorten 8850 en 80 voor verbindingen vanaf elk bronadres:

1. Voer de volgende opdracht uit om te bevestigen dat `ufw` wordt uitgevoerd:
    
    `sudo ufw status`
    
    Als het resultaat `Status: inactive` is, moet u `ufw` inschakelen en ervoor zorgen dat u verbinding kunt blijven maken via `ssh`, wat buiten het bereik van deze releaseopmerkingen valt.
2. Voer de volgende opdracht uit om toegang tot poort 8850 toe te staan:
    
    `sudo ufw allow 8850`
3. Voer de volgende opdracht uit om toegang tot poort 80 toe te staan:
    
    `sudo ufw allow 80`

## OpenID mislukt bij eerste aanmeldpoging

Als u Open ID Connect-verificatie voor Tableau Server hebt geconfigureerd, mislukt de eerste aanmeldpoging. Om succesvol te kunnen inloggen, moeten gebruikers na de eerste mislukking de verificatie opnieuw proberen uit te voeren.

## Beheerweergaven worden niet weergegeven

Het tabblad Status van Tableau Server bevat koppelingen naar visualisaties die serverstatistieken weergeven. Voor deze visualisaties is het nodig dat het PostgreSQL-stuurprogramma toegang heeft tot de juiste data van de Tableau Server\-opslagplaats. Het PostgreSQL-stuurprogramma wordt niet automatisch geïnstalleerd. Als u het stuurprogramma niet hebt geïnstalleerd, worden de weergaven dus niet weergegeven. Zie [Databasestuurprogramma's](https://help.tableau.com/current/server-linux/nl-nl/dbdriver.htm) voor meer informatie.

**Opmerking:** Om beheerweergaven te kunnen gebruiken, moet het PostgreSQL-stuurprogramma geïnstalleerd zijn op elk knooppunt waarop het VizQL Server-proces wordt uitgevoerd.

## De landinstelling wijzigen bij een weergave

Wanneer u uw gebruikerslandinstellingen wijzigt nadat u een weergave hebt geopend, mislukt elke volgende poging om de weergave te openen met een 'onverwachte fout'. U kunt nog steeds weergaven openen die u nog niet eerder hebt geopend.

U kunt dit probleem omzeilen door u af te melden bij Tableau Server nadat u uw landinstellingen hebt gewijzigd en u vervolgens opnieuw aan te melden. Alle weergaven worden dan correct weergegeven.