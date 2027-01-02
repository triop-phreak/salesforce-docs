---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cad0d873c70b2693d9d12640c4a641828f4a719840810ba71e6b31100c8a52c9
title: Resource Monitoring Tool upgraden
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/rmt-admin-upgrade.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/rmt-admin-upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f7a66fa56342c54351aa9ddcb456a09aefcaa18a7249f19e220ba80f34604a76
description: Upgrade an existing installation of the Tableau Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Resource Monitoring Tool upgraden

Met deze instructies kunt u een bestaande installatie van Resource Monitoring Tool van Tableau upgraden.

In een poging om aan te sluiten bij onze bedrijfswaarden met betrekking tot gelijkwaardigheid, hebben we niet-inclusieve terminologie waar mogelijk aangepast. Omdat het wijzigen van termen op bepaalde plaatsen een ingrijpende verandering kan veroorzaken, handhaven we daar de bestaande terminologie. Het kan dus zijn dat de termen nog steeds voorkomen in CLI-opdrachten en -opties, installatiemappen, configuratiebestanden en andere items. Zie [Over Tableau Help](https://help.tableau.com/current/tableau/nl-nl/about-tableau-help.htm) voor meer informatie.

**Opmerking:** de Resource Monitoring Tool voert een in-place upgrade uit en upgradet uw huidige installatie naar de nieuwere versie. Verwijder de huidige installatie niet **vóór** het upgraden.

## Opmerkingen over de upgrade

**Houd rekening met het volgende voordat u met het upgraden begint:**

1. Vanaf release 2025.3.6 bevat het Tableau Resource Monitoring Tool (RMT)-installatieprogramma statuscontrolescripts die uw omgeving automatisch valideren voor en na upgrades. Voor het automatisch uitvoeren van deze scripts zijn geen extra instellingen of bevoegdheden vereist. U kunt er ook voor kiezen om de scripts handmatig uit te voeren. Zie [Scripts voor RMT-statuscontrole voor en na upgrades](https://help.tableau.com/current/server-linux/nl-nl/rmt-admin-upgrade-health-scripts.htm) voor meer informatie.
2. Als u van plan bent om over te stappen op een externe opslagplaats (PostgreSQL) of een externe berichtenwachtrijservice (RabbitMQ), zorg er dan voor dat u de sectie met best practices voor upgrades in de volgende onderwerpen doorneemt:
    - [Best practices bijwerken](https://help.tableau.com/current/server-linux/nl-nl/rmt-external-repo.htm#upgrade-external-repo) voor externe opslagplaats
    - [Best practices bijwerken](https://help.tableau.com/current/server-linux/nl-nl/rmt-external-messagequeue.htm#upgrade-messagequeue) voor externe berichtenwachtrijen
3. Vanaf versie 2022.3 heeft Resource Monitoring Tool van Tableau ingebouwde versleutelde communicatie tussen RMT Server en agents. U moet echter `rmtadmin rotate-mq-certificates` uitvoeren voor alle agents om TLS in te schakelen. Dit geldt voor RabbitMQ die lokaal op dezelfde machine als RMT Server is geconfigureerd. Zie **Upgradestappen met het inschakelen van TLS voor RabbitMQ** hieronder om te lezen hoe u dit kunt doen.
4. U moet de machine mogelijk opnieuw opstarten tijdens een upgrade. Dit gebeurt meestal als bestanden vergrendeld zijn en niet door het installatieprogramma kunnen worden bijgewerkt. Indien nodig, wordt u door het installatieprogramma gevraagd om dit te doen. Vanwege deze mogelijkheid kunt u overwegen om uw upgrades buiten werkuren uit te voeren.
5. Soms wordt de database gewijzigd door de Resource Monitoring Tool en in dergelijke gevallen zal bij het upgraden een databasemigratie worden uitgevoerd. Bij een databasemigratie wordt bovenaan de RMT Server-webpagina een berichtenbanner weergegeven met een geschatte tijdsduur voor het voltooien van het upgraden. Hieronder ziet u een schermafbeelding met een voorbeeld:
    
    ![De Tableau Resource Monitoring Tool-database laat zien dat de migratie voor 42% is voltooid.](/tableau/current/nl-nl/server-linux/nl-nl/Img/rmt-upgrade-db-migration-collapsed.png)
    
    Als u de banner uitvouwt, kunt u de details van de impact van de upgrade bekijken. Wijzigingen zijn uniek voor elke release en de getoonde details zijn specifiek voor die release.
    
    ![De Tableau Resource Monitoring Tool-database laat zien dat de migratie voor 42% is voltooid, met uitgevouwen details.](/tableau/current/nl-nl/server-linux/nl-nl/Img/rmt-upgrade-db-migration-details.png)
6. De Resource Monitoring Tool is compatibel met eerdere Tableau Server-versies, maar is niet compatibel met latere versies. Dit betekent dat de Resource Monitoring Tool\-versie gelijk moet zijn aan of groter moet zijn dan de Tableau Server-versie die u monitort.
    
    Uit compatibiliteitsoverwegingen raadt Tableau u aan om eerst de Resource Monitoring Tool te upgraden en daarna een upgrade uit te voeren voor Tableau Server. Zie [Productcompatibiliteit met Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/rmt-getting-started.htm#compat_table) voor meer informatie.

## De Resource Monitoring Tool upgraden

Wij raden u aan om een in-place upgrade van Resource Monitoring Tool uit te voeren. Als u Resource Monitoring Tool verwijdert en een nieuwe versie van de database installeert, kan dit leiden tot beschadiging van de data. U wordt daarom vervolgens gevraagd om de vorige versie opnieuw te installeren en het upgraden opnieuw uit te voeren.

1. Log in bij de Resource Monitoring Tool in een browser en controleer of het werkt voordat u begint met upgraden.
2. Kopieer de nieuwe versie van het RMT Server-pakket naar de RMT Server-machine.
3. Kopieer de nieuwe versie van het pakket voor RMT-agents naar de machines waarop u RMT-agents hebt geïnstalleerd. RMT-agents worden geïnstalleerd op de Tableau Server-knooppunten die u monitort.
4. Op elk Tableau Server\-knooppunt waarop de RMT Agent-service wordt uitgevoerd, schakelt u over naar de tabrmt-agent-gebruiker en stopt u de RMT-agentservice:
    
    sudo su --login tabrmt-agent
    rmtadmin stop
    exit
5. Schakel over naar de tabrmt-master-gebruiker op de RMT-server en stop de RMT-serverservice met de volgende opdracht:
    
    sudo su --login tabrmt-master
    rmtadmin stop
    exit
6. Wacht tot er geen actieve processen met tabrmt in de naam meer zijn, voordat u doorgaat naar de volgende stap.
    
    Zodra de services zijn stopgezet, is het een goede gewoonte om te controleren of er nog processen voor Resource Monitoring Tool worden uitgevoerd nadat de services zijn gestopt: processen met tabrmt-agent of tabrmt-master. PostgreSQL en RabbitMQ vallen hier niet onder. U kunt de status controleren met de volgende opdracht:
    
    `rmtadmin status`
7. Voer de upgrade-opdrachten uit op de RMT-server. Hiermee wordt de huidige versie geüpgraded naar de nieuwe versie:
    
    **Voor RHEL-achtige distributies, waaronder CentOS:**
    
    `sudo yum install <pathtomasterserverinstaller>/<tabrmt-master-setup-<version>-x86_64.rpm>`
    
    `sudo /opt/tableau/tabrmt/master/install-scripts/upgrade-rmt-master --accepteula`
    
    **Voor Ubuntu-distributies:**
    
    `sudo apt install <pathtomasterserverinstaller>/<tabrmt-master-setup-<version>-amd_64.deb>`
    
    `sudo /opt/tableau/tabrmt/master/install-scripts/upgrade-rmt-master --accepteula`
8. Nadat de RMT-server is geüpgraded, kunt u alle RMT-agents upgraden door de volgende opdracht uit te voeren:
    
    **Voor RHEL-achtige distributies, waaronder CentOS:**
    
    `sudo yum install <pathtoagentinstaller>/<tabrmt-agent-setup-<version>-x86_64.rpm>`
    
    `sudo /opt/tableau/tabrmt/agent/install-scripts/upgrade-rmt-agent --accepteula`
    
    **Voor Ubuntu-distributies:**
    
    `sudo apt install <pathtoagentinstaller>/<tabrmt-agent-setup-<version>-amd_64.deb>`
    
    `sudo /opt/tableau/tabrmt/agent/install-scripts/upgrade-rmt-agent --accepteula`
9. Controleer of de RMT-server en -agents actief zijn. Start de RMT-server en -agents als deze niet automatisch opnieuw worden gestart nadat de upgrade is voltooid.
10. Als u wilt verifiëren of de RMT-agents zijn geüpgraded, logt u in bij Resource Monitoring Tool in een browser en gaat u naar het menu **Admin**, selecteert u **Environments** en klikt u op het pictogram **Edit Environment** om de omgevingsdetails te bekijken. Op het tabblad **Servers** kunt u de versie van de RMT-agent zien. Dit kan handig zijn om te bepalen welke RMT-agents zijn geüpgraded wanneer u een Tableau Server-cluster met meerdere knooppunten hebt.

### Upgradestappen bij inschakelen van TLS voor RabbitMQ

Omdat de agents in versies ouder dan 2022.3 via een niet-versleutelde verbinding met de service voor de RabbitMQ-berichtenwachtrij communiceerden, moeten deze agents bij een upgrade naar versie 2022.3 of hoger worden bijgewerkt om de nieuwe beveiligde verbindingsdata te gebruiken. De stappen hiervoor zijn als volgt:

1. Nadat u de upgradestappen hebt voltooid die in de bovenstaande sectie zijn beschreven, stopt u alle agents door de volgende opdracht uit te voeren:
    
    `rmtadmin stop --agent`
2. Download het bootstrap-bestand voor de omgeving door de volgende opdracht uit te voeren:
    
    `rmtadmin bootstrap-file --env<myenvironment> --filename <The absolute or relative path including the file name>`
3. Voer de volgende opdracht uit op elke computer waarop de agent is geïnstalleerd:
    
    `rmtadmin rotate-mq-certificate <BOOTSTRAP_FILE> --username=<RMT Server Username> --password-file=<RMT Server Password file name>`
4. Start elke computer met de agent opnieuw op door uitvoeren van de opdracht `rmtadmin rotate-mq-certificate`.

### Wie kan dit doen?

Als u Resource Monitoring Tool wilt upgraden, moet u over de volgende machtigingen beschikken:

- Gebruikersaccount met volledige sudo-toegang.
- Tableau Server-beheerder.
- Resource Monitoring Tool\-beheerder.

## Andere artikelen in deze sectie