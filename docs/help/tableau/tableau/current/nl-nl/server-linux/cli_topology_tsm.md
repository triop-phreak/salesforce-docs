---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 352804463f1e7b78e31682acc6fb1190e4a348f101068cff17071376970ab916
title: tsm-topologie
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/cli_topology_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/cli_topology_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5e41c85e96f9df5386857ff9744780e5db816a552ce8c299dc7c8284e8d33419
description: Reference for tsm topology commands to manage nodes, repository failover, and external services.
---
[Doorgaan naar hoofdinhoud](#main-content)

# tsm-topologie

Gebruik de opdrachten `tsm topology` om Bestandsarchief-knooppunten voor te bereiden voor veilige verwijdering of om ze weer in de lees-schrijfmodus te zetten. U kunt ook een failover van de opslagplaats starten, een lijst met knooppunten of poorten opvragen, het bootstrap-configuratiebestand ophalen dat nodig is om extra knooppunten aan uw cluster toe te voegen, knooppunten verwijderen, een externe opslagplaats en een extern Bestandsarchief configureren.

**Belangrijk:** wanneer u wijzigingen aanbrengt in de topologie, moet u de in behandeling zijnde wijzigingen toepassen voordat de wijzigingen van kracht worden. Zie [tsm pending-changes](https://help.tableau.com/current/server-linux/nl-nl/cli_pending-changes.htm) voor meer informatie.

- [cleanup-coordination-service](#TSMCleanupCoordination)
- [deploy-coordination-service](#TSMDeployCoordination)
- external-services
    - gateway
        - [gateway disable](#TSMIndependentGatewayDisable)
        - [gateway enable](#TSMIndependentGatewayEnable)
        - [gateway update](#TSMIndependentGatewayUpdate)
    - [list](#tsmExteranalServicesList)
    - repository
        - [disable](#TSMExternalRepoDisable)
        - [enable](#TSMExternalRepoEnable)
        - [replace-host](#tsmExternalRepoReplaceHost)
    - storage (filestore)
        - [storage disable](#TSMExternalStorageDisable)
        - [storage enable](#TSMExternalStorageEnable)
        - [storage switch-share](#TSMExternalStorageSwitchShare)
- [failover-repository](#TSMFailoverRepository)
- filestore
    - [decommission](#TSMDecommission)
    - [recommission](#topology-recommission)
- [list-nodes](#TSMListNodes)
- [list-ports](#TSMListPorts)
- node-nickname
    - [list](#TSMNodeNicknameList)
    - [remove](#TSMNodeNicknameRemove)
    - [set](#TSMNodeNicknameSet)
- nodes
    - [get-bootstrap-file](#TSMGetBootstrap)
- [remove-nodes](#TSMRemoveNodes)
- [set-node-role](#TSMSetNodeRole)
- [set-ports](#TSMSetPorts)
- [set-process](#TSMSetProcess)
- [toggle-coordination-service](#TSMToggleCoordination)

## tsm topology cleanup-coordination-service

**Opmerking:** vanaf versie 2020.1.0 vereisen alle coördinatieservice-ensemble-opdrachten invoer voor een 'y/n'-prompt die bevestigt dat er een herstart van de server zal plaatsvinden. Als u deze opdrachten zonder invoer wilt uitvoeren, voegt u de optie `--ignore-prompt` toe.

Gebruik de opdracht `tsm topology cleanup-coordination-service` om het niet-productie coördinatieservice-ensemble van Tableau Server te verwijderen nadat u een nieuw ensemble hebt geïmplementeerd. Met deze opdracht worden de oude coördinatieservice-instanties verwijderd op alle knooppunten in het niet-productie coördinatieservice-ensemble. De opdracht is vereist nadat u een nieuw coördinatieservice-ensemble hebt geïmplementeerd. Zie [Een coördinatieservice-ensemble implementeren](https://help.tableau.com/current/server-linux/nl-nl/distrib_ha_zk.htm) voor meer informatie over coördinatieservice-ensembles.

In versie 2020.1.0 en hoger verwijdert de opdracht `tsm topology deploy-coordination-service` ook het oude ensemble. Het is niet nodig om deze opdracht afzonderlijk uit te voeren, tenzij de implementatie mislukt.

### Overzicht

`tsm topology cleanup-coordination-service [option] [global options]`

### Optie

\--request-timeout <timeout in seconds>

Optioneel.

Wacht de opgegeven tijd totdat de opdracht is voltooid. De standaardwaarde is 2700 (45 minuten).

## tsm topology deploy-coordination-service

**Opmerking:** vanaf versie 2020.1.0 vereisen alle coördinatieservice-ensemble-opdrachten invoer voor een 'y/n'-prompt die bevestigt dat er een herstart van de server zal plaatsvinden. Als u deze opdrachten zonder invoer wilt uitvoeren, voegt u de optie `--ignore-prompt` toe.

U kunt gebruikmaken van de opdracht `tsm topology deploy-coordination-service` om de coördinatieservice van Tableau Server uit te voeren. Met deze opdracht wordt een coördinatieservice-ensemble geïmplementeerd. Dit is een set coördinatieservice-instanties die op bepaalde knooppunten in uw servercluster worden uitgevoerd. Zie [Een coördinatieservice-ensemble implementeren](https://help.tableau.com/current/server-linux/nl-nl/distrib_ha_zk.htm) voor meer informatie over coördinatieservice-ensembles, inclusief hoeveel knooppunten in uw cluster een coördinatieservice-instantie moeten hebben.

In versie 2020.1.0 en hoger verwijdert de opdracht `tsm topology deploy-coordination-service` ook het oude ensemble. Het is niet nodig om de opdracht `cleanup-coordination-service` afzonderlijk uit te voeren.

### Overzicht

`tsm topology deploy-coordination-service --nodes <nodeID,nodeID,...> [option] [global-options]`

### Opties

\-n, --nodes <nodeID,nodeID,...>

Vereist.

Knooppunt-ID's van knooppunten die moeten worden opgenomen in het nieuwe coördinatieservice-ensemble, gescheiden door een komma. U kunt 1, 3 of 5 coördinatieservice-knooppunten opgeven, afhankelijk van het totale aantal knooppunten in uw cluster. Zie [Het Coördinatieservice-quorum](https://help.tableau.com/current/server-linux/nl-nl/distrib_ha_zk.htm#ZKquorum) voor meer informatie.

\--request-timeout <timeout in seconds>

Optioneel.

Wacht de opgegeven tijd totdat de opdracht is voltooid. De standaardwaarde is 2700 (45 minuten).

## tsm topology external-services gateway disable

Schakel alle instanties van de onafhankelijke gateway op Tableau Server uit.

### Overzicht

tsm topology external-services gateway disable \[options\] \[global options\]

### Opties

\--request-timeout <timeout in seconds>

Optioneel.

Wacht de opgegeven tijd totdat de opdracht is voltooid. De standaardwaarde is 2700 (45 minuten).

## tsm topology external-services gateway enable

Schakel alle instanties van de onafhankelijke gateway op Tableau Server in.

### Overzicht

tsm topology external-services gateway enable \[options\] \[global options\]

### Opties

\-c, --config <configuration-file>

Vereist

Geeft de naam van het JSON-bestand op met configuratiegegevens voor alle instanties van de onafhankelijke gateway.

## tsm topology external-services gateway update

Gebruik deze opdracht om de configuratie van de onafhankelijke gateway in Tableau Server bij te werken. U moet dit doen als u extra instanties van de onafhankelijke gateway toevoegt of verwijdert, of als u de onafhankelijke gateway bijwerkt. Verzamel eventuele wijzigingen aan de computers met de onafhankelijke gateway en werk het configuratiebestand bij voordat u deze opdracht uitvoert.

### Overzicht

tsm topology external-services gateway update \[option\] \[global options\]

### Optie

\-c, --config <configuration-file>

Vereist

Geeft de naam van het JSON-bestand op met configuratiegegevens voor alle instanties van de onafhankelijke gateway.

## tsm topology external-services list

Gebruik de opdracht tsm topology external-services-list om de service op te halen die wordt gebruikt voor Externe opslagplaats Tableau Server. Als u Tableau Server bijvoorbeeld hebt geconfigureerd om Amazon RDS te gebruiken, ziet u het volgende bericht:

Deze extern geconfigureerde services worden gebruikt door Tableau Server:

\- pgsql

### Overzicht

tsm topology external-service list \[global options\]

### Optie

Er zijn geen opties voor deze opdracht.

## tsm topology external-services repository disable -n nodeN

Gebruik de opdracht tsm topology external-services repository disable om het gebruik van de externe opslagplaats te stoppen en de installatie opnieuw te configureren om een lokale opslagplaats te gebruiken. Hierdoor worden de gegevens naar een lokale opslagplaats gemigreerd en wordt Tableau Server geconfigureerd om de lokale opslagplaats te gebruiken.

### Overzicht

tsm topology external-services repository disable -n nodeN

### Optie

\-n, --node-name <nodeID>

Vereist.

Geeft de knooppunt-ID van het knooppunt op waarnaar de opslagplaats moet worden verplaatst.

> [!IMPORTANT]
> 
> **Belangrijk:** hierdoor wordt de RDS-instantie niet gestopt of verwijderd. Zie [Een DB-instantie verwijderen](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_DeleteInstance.html#USER_DeleteInstance.NoSnapshot) op de AWS-website voor meer informatie over het verwijderen van een RDS-instantie.

## tsm topology external-services repository enable

Gebruik de opdracht tsm topology external-services repository enable om Tableau Server te configureren voor het gebruik van een externe opslagplaats. Deze opdracht kan tijdens de installatie van een nieuwe Tableau Server worden gebruikt om de externe opslagplaats te configureren. Als deze opdracht wordt uitgevoerd op een reeds bestaande en actieve Tableau Server, wordt de data van het lokale knooppunt naar de externe opslagplaats gemigreerd en wordt Tableau Server geconfigureerd om de externe opslagplaats te gebruiken nadat de migratie is voltooid.

### Overzicht

tsm topology external-services repository enable -f <filename>.json -c <ssl certificate file>.pem

### Opties

\--f <file name>

Vereist.

Volledig pad en volledige bestandsnaam waar het configuratiebestand is opgeslagen. Zie [Tableau Server-opslagplaats opnieuw configureren](https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_reconfigure.htm) voor meer informatie.

\--c <ssl certificate file>

Vereist voor versies 2021.2 en 2021.2.1. Optioneel voor versies 2021.2.2 en hoger.

Voor SSL-configuraties downloadt u het certificaatbestand en geeft u het bestand op dat u met deze optie wilt gebruiken.

1. **Amazon RDS:** zie [SSL gebruiken om de verbinding met een DB-instantie te versleutelen](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html#PostgreSQL.Concepts.General.SSL) (in het Engels).
2. **Azure Database:** zie [TLS-connectiviteit configureren in Azure Database for PostgreSQL](https://docs.microsoft.com/nl-nl/azure/postgresql/concepts-ssl-connection-security).
3. **Stand-alone PostgreSQL-instantie:** Zie [SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_configure_standalone.htm#configure-ssl).

\--no-ssl

Optioneel. Deze optie is beschikbaar in versie 2021.2.2 en hoger.

Dit betekent dat SSL niet vereist is bij verbinding met de externe opslagplaats. Als u geen gecodeerde verbindingen hoeft te gebruiken, moet u de externe opslagplaats ook configureren om niet-gecodeerde verbindingen toe te staan. Wanneer u deze optie gebruikt, worden verbindingen gecodeerd als de externe opslagplaats is geconfigureerd om TLS-/SSL-verbindingen te ondersteunen. Anders gebruikt Tableau Server niet-gecodeerde verbindingen.

Slaat de controle over om te zien of de externe opslagplaats al is geconfigureerd voor gebruik met Tableau Server. Deze optie wordt doorgaans niet aanbevolen, omdat deze ertoe kan leiden dat dezelfde opslagplaats door meerdere Tableau Server-installaties wordt gebruikt, wat fouten kan veroorzaken. Deze optie kan handig zijn voor test- of noodhersteldoeleinden.

\--skip-state-check

Optioneel. Deze optie is beschikbaar in versie 2022.3.0 en hoger.

Slaat de controle over om te zien of de externe opslagplaats al is geconfigureerd voor gebruik met Tableau Server. Deze optie kan handig zijn voor test- of noodhersteldoeleinden, maar wordt niet aanbevolen voor normaal gebruik, omdat deze ertoe kan leiden dat dezelfde opslagplaats door meerdere Tableau Server-installaties wordt gebruikt.

## tsm topology external-services repository replace-host

Met deze opdracht worden de configuratie-instellingen van Tableau Server bijgewerkt, zodat de opgegeven externe opslagplaats wordt gebruikt. Gebruik de opdracht tsm topology external-services repository replace-host om Tableau Server opnieuw te configureren, zodat de nieuwe externe opslagplaats onmiddellijk wordt gebruikt zonder dat er gegevens vanuit uw huidige externe opslagplaats naartoe worden verplaatst. U dient mogelijk handmatig de data te migreren. U moet dit alleen doen nadat u de impact van het potentiële dataverlies volledig hebt geëvalueerd en begrepen.

Deze opdracht kan in de volgende scenario's worden gebruikt:

- Geplande vervaldatum van de SSL-certificaten die worden gebruikt door RDS-instanties: RDS-instanties moeten worden bijgewerkt met de nieuwe certificaten en Tableau Server moet worden geconfigureerd om het nieuwe certificaatbestand te gebruiken om verbinding te maken met de RDS-instantie.
- Noodherstel: gebruik dit om verbinding te maken met een nieuwe RDS-instantie in scenario's voor herstel na noodgevallen. Zie [Een PostgreSQL DB-instantie maken in AWS Relational Database Service (RDS)](https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_configure_RDS.htm#disaster-recovery-postgreSQL_DB) voor meer informatie.

### Overzicht

tsm topology external-services repository replace-host -f <filename>.json -c <ssl certificate file>.pem

### Opties

\-f <file name>

Vereist.

Volledig pad en volledige bestandsnaam waar het configuratiebestand is opgeslagen. Zie [Tableau Server-opslagplaats opnieuw configureren](https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_reconfigure.htm) voor meer informatie.

\-c <ssl certificate file>

Optioneel.

Het certificaatbestand is het certificaat dat moet worden geïmporteerd om verbindingen met de instantie mogelijk te maken. Voor RDS is dit het CA-certificaat dat wordt gebruikt om het certificaat van de instantie te ondertekenen. Dit is meestal het nieuwste rootcertificaatbestand **rds-ca-XXXX-root.pem**. Gebruik deze parameter om de Tableau Server bij te werken als het certificaat op de RDS-instantie is gewijzigd.

Zie [SSL/TLS gebruiken om een verbinding met een DB-instantie te coderen](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL.html "SSL/TLS gebruiken om een verbinding met een DB-instantie te coderen") voor meer informatie.

Zie [SSL gebruiken om een verbinding met een DB-instantie te coderen](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html#PostgreSQL.Concepts.General.SSL) voor meer informatie over hoe u een .pem-bestand ophaalt.

\--ignore-prompt

Optioneel.

Voer deze opdracht uit zonder prompts.

## tsm topology external-services storage disable

Configureer Tableau Server om Bestandsarchief lokaal uit te voeren. Gebruik deze opdracht om het externe bestandsarchief uit te schakelen en de Bestandsarchief-data naar uw Tableau Server te verplaatsen.

### Overzicht

tsm topology external-services storage disable \[options\] \[global options\]

### Opties

\-fsn <nodeID, nodeID,...>

Vereist

Geef de knooppunten op waarvoor u Bestandsarchief wilt configureren. U kunt meer dan één knooppunt opgeven. De data wordt gemigreerd naar het eerste knooppunt in de lijst en vervolgens gekopieerd naar andere knooppunten.

Zie [Bestandsarchief opnieuw configureren](https://help.tableau.com/current/server-linux/nl-nl/server_external_filestore_storage_reconfigure.htm) voor meer informatie.

## tsm topology external-services storage enable

Configureer Tableau Server met extern bestandsarchief. Extern bestandsarchief gebruikt SAN of NAS om Bestandsarchief-data op te slaan.

### Overzicht

tsm topology external-services storage enable \[options\] \[global options\]

### Opties

\--network-share <network share mount point>

Vereist

Geef het koppelpunt op van de netwerkshare die u wilt gebruiken voor uw externe bestandsarchief. Bijvoorbeeld: `/mnt/<network share name>/tableau`

Zie [Bestandsarchief opnieuw configureren](https://help.tableau.com/current/server-linux/nl-nl/server_external_filestore_storage_reconfigure.htm) voor meer informatie.

## tsm topology external-services storage switch-share

Gebruik deze opdracht om uw externe services naar een andere netwerkshare te verplaatsen. U kunt dit bijvoorbeeld doen wanneer uw huidige netwerkopslag het einde van zijn levensduur heeft bereikt en u een nieuwe netwerkopslag met nieuwe hardware moet gebruiken. Zie [Bestandsarchief opnieuw configureren](https://help.tableau.com/current/server-linux/nl-nl/server_external_filestore_storage_reconfigure.htm) voor meer informatie.

### Overzicht

tsm topology external-services storage switch-share \[option\] \[global options\]

### Optie

\--network-share <network share mount point>

Vereist

Geef het koppelpunt op van de netwerkshare waarnaar u wilt overschakelen. Bijvoorbeeld: `/mnt/<network share name>/tableau`

## tsm topology failover-repository

U kunt gebruikmaken van de `tsm topology failover-repository` om handmatig een failover van de opslagplaats te starten van de huidige actieve opslagplaats naar de tweede passieve opslagplaats.

De opdracht `tsm topology failover-repository` is permanent. De failover-opslagplaats blijft de actieve opslagplaats totdat u de opdracht opnieuw uitvoert of, als Tableau Server hiervoor is geconfigureerd, totdat automatische failover plaatsvindt. Als u een gewenste actieve opslagplaats hebt geconfigureerd, gebruikt u de optie `--preferred` om terug te schakelen naar die opslagplaats. Zie [Tableau Server-opslagplaats](https://help.tableau.com/current/server-linux/nl-nl/server_process_repository.htm) voor meer informatie over het configureren van een gewenste actieve opslagplaats.Als Tableau Server is geconfigureerd voor hoge beschikbaarheid, vindt failover van de opslagplaats automatisch plaats wanneer dat nodig is. Gebruik de opdracht failover-repository om handmatig een failover voor de opslagplaats uit te voeren.

### Overzicht

`tsm topology failover-repository --preferred | --target <node_id> [global options]`

### Opties

\-r, --preferred

Vereist als -t of --target niet wordt gebruikt.

Gebruik het geconfigureerde voorkeursknooppunt als doel voor failover van de opslagplaats.

\--request-timeout <timeout in seconds>

Optioneel.

Wacht de opgegeven tijd totdat de opdracht is voltooid. De standaardwaarde is 1800 (30 minuten).

\-t, --target <node\_id>

Vereist als -r of --preferred niet wordt gebruikt.

De knooppunt-ID van het doelknooppunt waarop failover zal plaatsvinden. Zoek de knooppunt-ID met behulp van de opdracht `tsm topology list-nodes`.

## tsm topology filestore decommission

U moet gebruik maken van de opdracht `tsm topology filestore decommission` om een bestandsarchiefknooppunt of -knooppunten voor te bereiden voor veilige verwijdering. Met deze opdracht worden de opgegeven knooppunten in de alleen-lezenmodus gezet en wordt ervoor gezorgd dat er geen unieke inhoud op de opgegeven knooppunten staat.

Als de buitengebruikstelling resulteert in één bestandsarchiefknooppunt, moet u de optie `--override` gebruiken, anders zal de buitengebruikstelling mislukken.

### Overzicht

`tsm topology filestore decommission --nodes <nodeID,nodeID,...> [options] [global options]`

### Opties

\-n, --nodes <nodeID,nodeID,...>

Vereist.

Lijst met één of meerdere knooppunten die buiten gebruik moeten worden gesteld, gespecificeerd op knooppunt-ID en gescheiden door een komma.

\--delete-filestore

Optioneel.

Forceert de verwijdering van het bestandsarchief, zelfs als het nog niet buiten gebruik is gesteld. U moet deze optie alleen gebruiken als het knooppunt waarop het bestandsarchief zich bevindt zich in een foutstatus bevindt en buitengebruikstelling niet kan worden uitgevoerd. Alle unieke bestanden op het knooppunt worden permanent verwijderd.

\-o, --override

Optioneel.

Negeert waarschuwingen of fouten die normaal gesproken zouden optreden als het verwijderen van het doelbestandsarchiefknooppunt het aantal resterende bestandsarchiefknooppunten zou terugbrengen tot één. Deze optie kan niet worden gebruikt met de optie `--delete-filestore`.

\--request-timeout <timeout in seconds>

Optioneel.

Wacht de opgegeven tijd totdat de opdracht is voltooid. De standaardwaarde is 1800 (30 minuten).

## tsm topology filestore recommission

Gebruik de opdracht `tsm topology filestore recommission` om alle buiten gebruik gestelde knooppunten terug te zetten naar de lees-schrijfmodus.

### Overzicht

`tsm topology filestore recommission --nodes <nodeID,nodeID,...> [global options]`

### Opties

\-n, --nodes <nodeID,nodeID,...>

Vereist.

Lijst met één of meerdere knooppunten die weer in gebruik moeten worden gesteld, gespecificeerd op knooppunt-ID en gescheiden door een komma.

## tsm topology list-nodes

Geef de knooppunten in de cluster en (optioneel) de services op elk knooppunt weer.

### Overzicht

tsm topology list-nodes \[options\] \[global options\]

### Opties

\-v, --verbose

Optioneel.

Toont elke knooppunt-ID, de knooppuntrol (zie `set-node-role` hieronder voor meer informatie), het knooppuntadres en de processen op elk knooppunt.

## tsm topology list-ports

Geef de poorten in de cluster weer.

### Overzicht

tsm topology list-ports \[options\] \[global options\]

### Opties

\--node-name <nodeID>

Optioneel.

Geef het knooppunt op waarvan u de poorten wilt weergeven.

\--service-name

Optioneel.

Geef de service op waarvan u de poorten wilt weergeven.

## tsm topology node-nickname list

Geef de bijnamen weer voor knooppunten in de cluster.

### Overzicht

tsm topology node-nickname list \[options\] \[global options\]

### Opties

\--nodes <nodeID,nodeID,...>

Optioneel.

Geef de knooppunt-ID's op van de knooppunten die u met bijnamen wilt weergeven.

## tsm topology node-nickname remove

Verwijder de bijnaam van het opgegeven knooppunt of de opgegeven knooppunten.

### Overzicht

tsm topology node-nickname remove \[options\] \[global options\]

### Opties

\--all

Vereist als --nodes niet is opgegeven.

Verwijder de bijnamen van alle knooppunten in de cluster.

\--nodes <nodeID,nodeID,...>

Vereist als --all niet is opgegeven.

Geef de knooppunt-ID van het knooppunt of de knooppunten op waarvan de bijnamen moeten worden verwijderd.

## tsm topology node-nickname set

Stel de bijnaam in voor het opgegeven knooppunt.

### Overzicht

tsm topology node-nickname set \[options\] \[global options\]

### Opties

\-id, --node <nodeID>

Vereist.

Geef het knooppunt op waarvoor u de bijnaam wilt instellen.

\-nn, --nickname <name>

Vereist.

De bijnaam voor het opgegeven knooppunt.

## tsm topology nodes get-bootstrap-file

U kunt gebruikmaken van de opdracht `tsm topology nodes get-bootstrap-file` om het bootstrap-bestand op te halen dat nodig is om een nieuw knooppunt aan de cluster toe te voegen.

**Belangrijk**: het bootstrap-bestand bevat een kopie van het primaire sleutelopslagbestand dat wordt gebruikt voor het coderen van configuratiegeheimen. Het bestand kan ook ingesloten referenties bevatten die geldig zijn voor een vooraf bepaalde tijdsduur (zie [tabadmincontroller.auth.expiration.minutes](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#tabadminctrlrauthexpire)) en die als sessiecookies dienen. Wij raden u ten zeerste aan aanvullende maatregelen te nemen om het bootstrap-bestand te beveiligen.

De volgende opdrachtenset biedt een voorbeeldmethode om de uitvoer van het bootstrap-bestand te versleutelen. Deze methode is vergelijkbaar met het versleutelingsproces dat nader wordt beschreven in [Geheimen voor import- en exporttransacties beveiligen](https://help.tableau.com/current/server-linux/nl-nl/security_secret_storage.htm#Securing) (in het Engels).

Houd er echter rekening mee dat de methode hier moet worden doorgegeven als afzonderlijke argumenten met de afsluitende operator `&& \`, als volgt:

`mkfifo -m 600 /tmp/secure1 && \`

`tsm topology nodes get-bootstrap-file --file /tmp/secure1 && \`

`gpg --symmetric --batch --yes --passphrase-file ~/.secrets/pgppassphrase.txt --cipher-algo AES256 --output encrypted.enc < /tmp/secure1 && \`

`rm /tmp/secure1`

### Overzicht

tsm topology nodes get-bootstrap-file --file <path\\file>.json \[global options\]

### Opties

\-f,--file <file>

Vereist.

Volledig pad en volledige bestandsnaam waar het configuratiebestand wordt opgeslagen. Als er een duplicaatbestand bestaat, wordt dit overschreven.

\-nec,--no-embedded-credential

Optioneel.

Toegevoegd in versie 2019.3.

Standaard worden ingesloten referenties opgenomen in het bootstrap-bestand. Gebruik deze optie als er geen referenties in het bootstrap-bestand moeten worden opgenomen. Ingesloten referenties zijn tijdelijk en verlopen op basis van de waarde van de configuratiesleutel `[tabadmincontroller.auth.expiration.minutes](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#tabadminctrlrauthexpire)`, standaard 120 minuten.

**Opmerking:** u kunt de mogelijkheid uitschakelen om ingesloten referenties op serverniveau op te nemen met behulp van een configuratieoptie. Zie [features.PasswordlessBootstrapInit](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#pwdlessbootstrap) voor meer informatie.

## tsm topology remove-nodes

Verwijder knooppunten uit de cluster.

Om de verwijdering van een knooppunt te voltooien, moet u ook de opdracht `tsm pending-changes apply` uitvoeren. In sommige scenario's moet u processen verplaatsen of opnieuw implementeren voordat u knooppunten verwijdert. Zie [Een knooppunt verwijderen](https://help.tableau.com/current/server-linux/nl-nl/distrib_worker_remove.htm#top).

Als u een knooppunt verwijdert en dit opnieuw aan de cluster wilt toevoegen, moet u eerst het vernietigingsscript uitvoeren om Tableau op te schonen en vervolgens het knooppunt opnieuw installeren met behulp van het normale proces voor het toevoegen van een nieuw knooppunt. Zie [Tableau Server van de computer verwijderen](https://help.tableau.com/current/server-linux/nl-nl/remove_tableau.htm) en [Extra knooppunten installeren en configureren](https://help.tableau.com/current/server-linux/nl-nl/install_additional_nodes.htm) voor meer informatie.

**Opmerking**: om een knooppunt uit een cluster te verwijderen, moet het op een bepaald moment in het verleden met een proces zijn geconfigureerd. Als u een knooppunt verwijdert waarop u geen processen hebt geconfigureerd, moet u er een proces aan toevoegen, `[tsm pending-changes apply](https://help.tableau.com/current/server-linux/nl-nl/cli_pending-changes.htm#pending-changes-apply)` uitvoeren en vervolgens het knooppunt verwijderen.

### Overzicht

tsm topology remove-nodes --nodes <nodeID,nodeID,...> \[global options\]

### Opties

\-n, --nodes <nodeID,nodeID,...>

Vereist.

Geef het knooppunt of de knooppunten op die u wilt verwijderen. Als u meerdere knooppunten opgeeft, scheidt u de knooppunt-ID's met een komma.

## tsm topology set-node-role

Stel de knooppuntrollen Backgrounder en Extractquery's in. Dit bepaalt het type taken dat op de knooppunten wordt uitgevoerd. De volgende knooppuntrollen kunnen handig zijn als u een cluster met meerdere knooppunten hebt. Voor verschillende knooppuntrollen zijn mogelijk voor Advanced Management of Databeheer, of voor beide, licenties vereist. Zie [Workloadbeheer via knooppuntrollen](https://help.tableau.com/current/server-linux/nl-nl/server_node_roles.htm) voor meer informatie over de licentievereisten.

**Opmerking:** het maken van configuraties voor knooppuntrollen vereist een herstart van de server en enige downtime. Zie [tsm pending-changes](https://help.tableau.com/current/server-linux/nl-nl/cli_pending-changes.htm) voor meer informatie.

### Overzicht

tsm topology set-node-role \[options\] \[global options\]

### Opties

\-n, --nodes <nodeID,nodeID,...>

Vereist.

Lijst met één of meerdere knooppunten waarvoor knooppuntrollen moeten worden ingesteld, gespecificeerd op knooppunt-ID en gescheiden door een komma, zonder spaties tussen knooppunten.

\-r --role <all-jobs,flows,no-flows,extract-refreshes,subscriptions,extract-refreshes-and-subscriptions,no-extract-refreshes,no-subscriptions,no-extract-refreshes-and-subscriptions,extract-queries,extract-queries-interactive>

Vereist

Stelt de rol in voor de opgegeven knooppunten. De geldige waarden voor deze optie zijn:

- all-jobs: Backgrounder voert alle typen jobs uit.
- flows: Backgrounder voert alleen flowuitvoeringjobs uit.
- no-flows: Backgrounder voert geen flowuitvoeringjobs uit.
- extract-refreshes: Backgrounder voert alleen extractvernieuwingjobs uit. Dit omvat incrementele vernieuwingen, volledige vernieuwingen, versleuteling en ontsleuteling van alle extracten, inclusief extracten die door flowuitvoer worden gegenereerd.
- subscriptions: Backgrounder voert alleen abonnementjobs uit.
- extract-refreshes-and-subscriptions: Backgrounder voert extractvernieuwingen, versleuteling en ontsleuteling uit van alle extracten, inclusief extracten die door flowuitvoer worden gemaakt, en abonnementjobs.
- no-extract-refreshes: Backgrounder voert alle jobs uit, behalve extractvernieuwingen, versleuteling en ontsleuteling van extracten, inclusief extracten gemaakt van flowuitvoer.
- no-subscriptions: Backgrounder voert alle jobs uit, behalve abonnementen.
- no-extract-refreshes-and-subscriptions: Backgrounder voert alle jobs uit, behalve extractvernieuwingen, versleuteling en ontsleuteling van alle extracten, inclusief extracten gemaakt op basis van flowuitvoer, en abonnementen.
- extract-queries: de geselecteerde knooppunten worden uitgevoerd als all-jobs en geven prioriteit aan de verwerking van extract-query's.
- extract-queries-interactive: de geselecteerde knooppunten worden uitgevoerd als all-jobs en geven prioriteit aan de verwerking van interactieve extract-query's, zoals de query's die worden uitgevoerd wanneer een gebruiker naar zijn scherm kijkt en wacht tot een op extracten gebaseerd dashboard is geladen. Dit is een geavanceerde instelling en mag alleen worden gebruikt als de cluster een workload met veel abonnements- en meldingsjobs heeft, waardoor gebruikers verminderde prestaties ervaren bij het laden van visualisaties die rond dezelfde tijd worden uitgevoerd als geplande loads.
- system: Backgrounder voert alleen systeemonderhoudjobs uit die met andere Tableau Server\-processen communiceren, zoals het opschonen van vastgelopen jobs, het verzamelen van databasegebeurtenissen en het synchroniseren van Active Directory.
- no-system: Backgrounder voert alle jobs uit, behalve systeemonderhoudjobs.

## tsm topology set-ports

Stel de poorten voor een service-instantie in.

### Overzicht

tsm topology set-ports --node-name <nodeID> --port-name <port\_name> --port-value <port\_value> \[options\] \[global options\]

### Opties

\-i, --instance <instance\_id>

Optioneel.

Geeft de instantie-ID van de service op. Standaard ingesteld op 0 (nul) als deze niet is opgegeven.

\-n, --node-name <nodeID>

Vereist.

Geeft de knooppunt-ID van het knooppunt op.

\-pn, --port-name <port\_name>

Vereist.

De naam van de in te stellen poort, in deze notatie: `service_name:port_type`. Als er geen poorttype is opgegeven, wordt uitgegaan van de primaire poort. Zie [Dynamisch toegewezen poorten](https://help.tableau.com/current/server-linux/nl-nl/ports.htm#Dynamica) voor de syntaxis van de poortnaam.

\-pv, --port-value <port\_value>

Vereist.

De poort die moet worden ingesteld.

\-r, --restart

Optioneel.

Onderdruk de vraag om opnieuw op te starten en start Tableau Server opnieuw op wanneer nodig.

## tsm topology set-process

Stel het aantal instanties van een proces op een knooppunt in. Als een knooppunt het opgegeven proces al heeft, wordt het aantal bijgewerkt zodat het overeenkomt met het opgegeven aantal.

- U kunt slechts één proces tegelijk instellen. Als u meer dan één proces opgeeft, wordt elk proces na het eerste stilzwijgend genegeerd.
- U moet een proces per knooppunt instellen. Als u meer dan één knooppunt opgeeft, geeft de opdracht de fout 'ongeldige knooppuntnaam' weer.

Wanneer u het aantal processen op knooppunten bijwerkt, moet u ook in behandeling zijnde wijzigingen toepassen. In de meeste gevallen vereist dit ook een herstart van de server (u wordt hierom gevraagd), maar er zijn speciale gevallen waarin u wijzigingen in de dynamische topologie kunt aanbrengen zonder dat u de server opnieuw hoeft op te starten. Zie [Tableau Server - Dynamische topologiewijzigingen](https://help.tableau.com/current/server-linux/nl-nl/server_process_hot_topo.htm) voor meer informatie.

**Opmerking:** zie [Tableau Server-processen](https://help.tableau.com/current/server-linux/nl-nl/processes.htm) voor een volledige lijst met procesnamen.

### Overzicht

tsm topology set-process --count <process\_count> --node <nodeID> --process <process\_name> \[global options\]

### Opties

\-c, --count <process\_count>

Vereist.

Het aantal processen (aantal instanties) dat moet worden ingesteld.

\-n, --node <nodeID>

Vereist.

Geeft de knooppunt-ID van het knooppunt op waarop het proces moet worden ingesteld. De optie `<nodeID>` is hoofdlettergevoelig. Het gebruik van de verkeerde hoofdletters en kleine letters kan ertoe leiden dat de opdracht mislukt of dat er systeemfouten optreden.

\-pr, --process <process\_name>

Vereist.

De naam van het proces dat moet worden ingesteld.

## tsm topology toggle-coordination-service

**Opmerking:** vanaf versie 2020.1.0 vereisen alle coördinatieservice-ensemble-opdrachten invoer voor een 'y/n'-prompt die bevestigt dat er een herstart van de server zal plaatsvinden. Als u deze opdrachten zonder invoer wilt uitvoeren, voegt u de optie `--ignore-prompt` toe.

U kunt gebruikmaken van de opdracht `tsm topology toggle-coordination-service` om te schakelen tussen coördinatieservice-ensembles. Zie [Een coördinatieservice-ensemble implementeren](https://help.tableau.com/current/server-linux/nl-nl/distrib_ha_zk.htm) voor meer informatie over coördinatieservice-ensembles.

In versie 2020.1.0 en hoger schakelt de opdracht `tsm topology deploy-coordination-service` ook over naar het nieuwe ensemble. Het is niet nodig om deze opdracht afzonderlijk uit te voeren.

### Overzicht

tsm topology toggle-coordination-service \[option\] \[global options\]

### Optie

\--request-timeout <timeout in seconds>

Optioneel.

Wacht de opgegeven tijd totdat de opdracht is voltooid. De standaardwaarde is 1800 (30 minuten).

## Algemene opties

\-h, --help

Optioneel.

Toon de opdracht help.

\-p, --password <password>

Vereist, samen met `-u` of `--username` als er geen sessie wordt uitgevoerd.

Geef het wachtwoord op voor de gebruiker die wordt opgegeven in `-u` of `--username`.

Als het wachtwoord spaties of speciale tekens bevat, plaatst u deze tussen aanhalingstekens:

`--password 'my password'`

\-s, --server https://<hostname>:8850

Optioneel.

Gebruik het opgegeven adres voor Tableau Services Manager. De URL moet beginnen met `https`. Voeg poort 8850 toe en gebruik de servernaam en niet het IP-adres. Bijvoorbeeld `https://<tsm_hostname>:8850`. Als er geen server is opgegeven, wordt uitgegaan van `https://<localhost | dnsname>:8850`.

\--trust-admin-controller-cert

Optioneel.

Gebruik deze vlag om het zelfondertekende certificaat op de TSM-controller te vertrouwen. Zie [TSM-clients verbinden](https://help.tableau.com/current/server-linux/nl-nl/tsm_overview.htm#Connecti) voor meer informatie over certificaatvertrouwen en CLI-verbindingen.

\-u, --username <user>

Vereist als er geen sessie wordt uitgevoerd, samen met `-p` of `--password`.

Geef een gebruikersaccount op. Als u deze optie niet opneemt, wordt de opdracht uitgevoerd met de referenties waarmee u zich hebt aangemeld.