---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 981061acf495eecd10eef993b763a6244df7cc04318e6aaf30d1bb40008b205e
title: Resource Monitoring Tool installeren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/rmt-admin-installation.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/rmt-admin-installation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 69542544abf4689ed2e07417fdf03a4a4062d6504c93dff723fdf6e9417a36ff
description: Install the Tableau Resource Monitoring Tool RMT Server and Agent.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# De Resource Monitoring Tool van Tableau installeren

De Resource Monitoring Tool van Tableau bestaat uit twee componenten: RMT Server en de agent.

Resource Monitoring Tool\-vereisten en de RMT-server moeten op speciale daarvoor toegewezen hardware worden geïnstalleerd zodat ze over de benodigde resources beschikken en er geen conflicten optreden over machineresources met andere programma's of software. Deze mogen niet op uw Tableau Server-computer worden geïnstalleerd, behalve in uitzonderlijke gevallen (bijvoorbeeld voor beperkte demonstratiedoeleinden in niet-productieomgevingen).

Agents worden geïnstalleerd op alle knooppunten van Tableau Server die u wilt monitoren.

Het installatieprogramma voor het installeren van Resource Monitoring Tool kunt u vinden op de [downloadsite voor Advanced Management](https://www.tableau.com/nl-nl/support/releases/server-management). Download alle bestanden die beginnen met **Tabrmt**.

In een poging om aan te sluiten bij onze bedrijfswaarden met betrekking tot gelijkwaardigheid, hebben we niet-inclusieve terminologie waar mogelijk aangepast. Omdat het wijzigen van termen op bepaalde plaatsen een ingrijpende verandering kan veroorzaken, handhaven we daar de bestaande terminologie. Het kan dus zijn dat de termen dus nog steeds voorkomen in CLI-opdrachten en -opties, installatiemappen, configuratiebestanden en andere items. Zie [Over Tableau Help](https://help.tableau.com/current/tableau/nl-nl/about-tableau-help.htm) voor meer informatie.

## Installatieversiegeschiedenis

In dit gedeelte worden belangrijke wijzigingen in het installatieproces besproken. U kunt hier lezen welke wijzigingen zijn aangebracht in uw huidige versie en de versie waarnaar u een upgrade uitvoert.

- Vanaf versie **2022.3** hebt u de mogelijkheid om de RabbitMQ-berichtenservice en de PostgreSQL-database die door Resource Monitoring Tool worden gebruikt op een cloudplatform te configureren. Momenteel worden AWS AMQ voor RabbitMQ en Amazon RDS voor PostgreSQL-database ondersteund. Met deze toevoeging kunt u ervoor kiezen om de opslagplaats en berichtenwachtrijservice met RMT Server op dezelfde machine of afzonderlijk op het AWS-platform te installeren.
- Vanaf versie **2020.4** kan de Resource Monitoring Tool op Linux-machines worden geïnstalleerd. Eerder werd de Resource Monitoring Tool\-installatie alleen ondersteund op Windows-machines.

## Voordat u de Resource Monitoring Tool installeert

- Bekijk de volgende vereisten en instructies:
    - [Minimale hardwarevereisten en -aanbevelingen voor Resource Monitoring Tool van Tableau](https://help.tableau.com/current/server-linux/nl-nl/rmt-min-hardware-req.htm)
    - [Controlelijst vóór installatie: Resource Monitoring Tool van Tableau](https://help.tableau.com/current/server-linux/nl-nl/rmt-install-checklist.htm)
    - De volgende besturingssystemen worden ondersteund:
        
        - AlmaLinux:
            
            Versie 2023.3.1 en hoger: AlmaLinux 8.x, AlmaLinux 9.x
        - Amazon Linux:
            
            Versie 2023.3.1 en hoger: Amazon Linux 2, Amazon Linux 2023
            
            Versie 2023.3.0 en lager: Amazon Linux 2
        - CentOS:
            
            Versie 2023.3.1 en hoger: Stream 8.x, Stream 9.x
        - Oracle:
            
            Versie 2023.3.1 en hoger: Oracle 8.x, Oracle 9.x
        - Red Hat Enterprise Linux (RHEL):
            
            Versie 2023.3.1 en hoger: 9.x, 8.3+
            
            Versie 2023.3.0: 9.x, 8.3+
            
            Versie 2023.1.x en lager: 8.3+
        - Rocky Linux:
            
            Versie 2023.3.1 en hoger: Rocky Linux 8.x, Rocky Linux 9.x
        - Ubuntu:
            
            Versie 2023.1.1 en hoger: de nieuwste versies van Ubuntu 16.04 LTS, 18.04 LTS (niet 17.04), 20.04 LTS, 22.04
            
            Versie 2023.1.0: de nieuwste versies van Ubuntu 16.04 LTS, 18.04 LTS (niet 17.04) en 20.04 LTS
            
            Versie 2022.3 en lager: de nieuwste versies van Ubuntu 16.04 LTS en 18.04 LTS (niet 17.04)
        
        **Aanvullende opmerkingen over Linux-distributies:**
        
        - In deze documentatie worden de Red Hat Enterprise Linux- (RHEL), CentOS-, - en Amazon Linux-distributies gezamenlijk RHEL-achtig genoemd.
        - Eerdere versies van CentOS en Ubuntu worden niet ondersteund omdat voor Tableau Server 'systemd' is vereist voor procesbeheer.
        - De versie van het installatieprogramma met het bestandsachtervoegsel .deb wordt geïnstalleerd in Ubuntu-distributies.
            
            Vanaf juli 2022 worden Debian-distributies niet meer ondersteund. Zie [dit Tableau Community-bericht](https://community.tableau.com/s/news/a0A4T0000011xDOUAY/debian-end-of-life) (in het Engels) voor meer informatie.
        - Aangepaste kernels worden niet ondersteund.
- Zorg ervoor dat de Tableau Server-installatie die u gaat monitoren gelicentieerd is met de Advanced Management\-licentie. U moet een geldige Advanced Management\-licentie hebben om de Resource Monitoring Tool te gebruiken.
- Controleer de grootte van Tableau Server-logboeken. Nadat de agent is geïnstalleerd en geconfigureerd, verwerkt Resource Monitoring Tool relevante historische data uit Tableau Server-logboeken voordat de data worden weergegeven. Als er veel historische logboekdata zijn, kan het even duren om de informatie te verwerken. Dit kan weer leiden tot vertraging bij het verwerken van recentere gebeurtenissen op de server.
    
    Als u zich zorgen maakt over de vertraging en het ontbreken van historische informatie u niet deert, kunt u het volgende doen om de bestaande bestanden op te schonen:
    
    - [Overbodige bestanden verwijderen](https://help.tableau.com/current/server-linux/nl-nl/maintenance_cleanup.htm) en overweeg het gebruik van [Momentopnamen van logboekbestanden (archieflogboeken)](https://help.tableau.com/current/server-linux/nl-nl/logs_archive.htm) voordat u logboekbestanden verwijdert.
    
    **Opmerking:** prestatiedata zoals CPU-gebruik en geheugengebruik worden niet verzameld in de historische logboekdata. Ze worden verzameld nadat de agent is geïnstalleerd en geconfigureerd. Het opschonen van historische data heeft dus geen invloed op de prestatiedata.
- Schakel de ingebouwde alleen-lezengebruiker voor de Tableau Server-opslagplaats in. Deze gebruiker wordt gebruikt bij het installeren van de Resource Monitoring Tool\-agent. **Dit is vereist vanaf versie 2022.3.** Zie [Data verzamelen met de Tableau Server-opslagplaats](https://help.tableau.com/current/server-linux/nl-nl/perf_collect_server_repo.htm#enable-access-to-the-tableau-server-repository) voor meer informatie.
- Bepaal of u de opslagplaats en berichtenwachtrijservice extern van Resource Monitoring Tool wilt configureren.

### Installatiearchitectuur

Een algeheel overzicht van de Resource Monitoring Tool\-installatie. In dit diagram ziet u twee Tableau Server-clusters die worden gemonitord door de RMT-server.

![Diagram dat de relaties tussen een masterserver en Tableau-serverclusters aangeeft voor zowel productie- als ontwikkelings-/testdoeleinden.](/tableau/current/nl-nl/server-linux/nl-nl/Img/rmt-setup-architecture.png)

Een gedetailleerd overzicht van de Resource Monitoring Tool\-componenten die op de RMT-server en -agent zijn geïnstalleerd.

![Een diagram van servicenamen voor een masterserver en een agent.](/tableau/current/nl-nl/server-linux/nl-nl/Img/rmt-setup-architecture-details-linux.png)

## Installatieoverzicht

De RMT-server kan in elk besturingssysteem worden geïnstalleerd en is niet afhankelijk van het besturingssysteem waarin de agent is geïnstalleerd. Dit betekent dat u RMT Server en de agent in verschillende besturingssystemen kunt installeren.

De agent wordt echter geïnstalleerd op de Tableau Server-clusterknooppunten, dus de keuze van het besturingssysteem voor de agent is afhankelijk van de Tableau Server-installatie.

U kunt meerdere Tableau Server-clusters monitoren met dezelfde Resource Monitoring Tool. Elk Tableau-cluster moet worden ingesteld als een afzonderlijke omgeving.

### Externe configuratie

De opslagplaats en de berichtenwachtrijservice kunnen beide extern van RMT Server op het AWS-platform worden gehost. Gebruik de AWS RDS-instantie voor het hosten van de opslagplaats en AWS AMQ voor de berichtenwachtrij. Voor meer informatie over de configuratie, stapsgewijze instructies en andere details, raadpleegt u:

- [Externe opslagplaats voor Resource Monitoring Tool van Tableau](https://help.tableau.com/current/server-linux/nl-nl/rmt-external-repo.htm)
- [Externe berichtenwachtrijservice (RabbitMQ) voor Resource Monitoring Tool van Tableau](https://help.tableau.com/current/server-linux/nl-nl/rmt-external-messagequeue.htm)

### Installatie in Linux

U kunt RMT Server en de agent installeren via de opdrachtregel in Linux-besturingssystemen.

Hier volgen de stappen voor het installeren van Resource Monitoring Tool:

1. Installeer de RMT-server [met behulp van de opdrachtregel](https://help.tableau.com/current/server-linux/nl-nl/rmt-admin-master-install-cli.htm).
    
    Wanneer u het Resource Monitoring Tool\-installatieprogramma start, worden bepaalde programma's die nodig zijn voor het uitvoeren van Resource Monitoring Tool eerst geïnstalleerd. De geïnstalleerde programma's zijn RabbitMQ, Erlang en een speciale PostgreSQL-database. Vervolgens wordt de RMT-server geïnstalleerd.
2. Installeer de agent [met behulp van de opdrachtregel](https://help.tableau.com/current/server-linux/nl-nl/rmt-admin-agent-install-cli.htm).
    
    Installeer de agent op alle Tableau Server-knooppunten. De agent verzendt informatie over het gebruik en de prestaties van Tableau Server naar de RMT-server voor rapportage.

### HTTPS

U kunt het beste HTTPS gebruiken om gevoelige informatie en gebruikersreferenties te beschermen.

De instelling **HTTPS vereisen** in de serverconfiguratie wordt gebruikt voor communicatie tussen de gebruikers en de RMT-server. Het wordt ook gebruikt wanneer u een agent registreert. Regelmatige agentcommunicatie tussen de agent en RMT om data te verzamelen, vindt plaats via Rabbit MQ.

In eerste instantie wordt de RMT-server geïnstalleerd met een zelfondertekend certificaat en wordt dat certificaat gebruikt voor HTTPS-communicatie, zoals communicatie tijdens de registratie van de agent. U kunt uw eigen certificaat gebruiken ter vervanging van het zelfondertekende certificaat. U kunt dit doen tijdens de installatie van RMT Server op de pagina Serverconfiguratie of nadat de installatie is voltooid.

#### Modus voor SSL-certificaten en vereisten

De Resource Monitoring Tool ondersteunt de volgende modi voor het gebruik van SSL-certificaten:

- **Standaard:** in deze modus wordt het standaard zelfondertekende certificaat gebruikt dat door het installatieprogramma wordt geleverd.
- **Lokaal:** met deze modus kunt u een op bestanden gebaseerd certificaat opgeven in de map `/var/opt/tableau/tabrmt/master/config`.

Houd u aan de volgende richtlijnen en vereisten voor uw certificaat:

- U moet over een HTTPS-certificaat (zoals X.509) beschikken voor de juiste domeinen. Dit is afhankelijk van uw lokale beveiligingsbeleid en certificaatvereisten. Als de Resource Monitoring Tool bijvoorbeeld een CName of SSL-passthrough-proxy gebruikt, moet u mogelijk een SAN-certificaat gebruiken. Voor meerdere subdomeinen worden wildcardcertificaten ondersteund.
- De Resource Monitoring Tool ondersteunt alleen PKCS #12- en PEM-indelingen.
- Voor de Resource Monitoring Tool\-webserver is een certificaat en een privésleutel, en optioneel een vertrouwensketen, vereist.
    
    De privésleutel moet een RSA- of DSA-versleuteling hebben.
    
    Deze kunnen in één bestand of in gegroepeerde bestanden worden aangeleverd.
    
    - Voorbeelden van één bestand:
        - PKCS #12: één bestand met de bestandsextensie .pfx of .p12.
        - PEM: PEM-versleuteld certificaat en privésleutel (plus optioneel tussenliggende certificeringsinstanties die aan de basiscertificeringsinstantie zijn gekoppeld), in één bestand met de extensie .pem. De items in het bestand hoeven niet aan een specifieke volgorde te voldoen.
    - Voorbeelden van gegroepeerde bestanden:
        - PEM-versleuteld certificaat in een .crt- of .cer-bestand PLUS
        - PEM-versleutelde privésleutel in een .key-bestand PLUS (optioneel)
        - PEM-versleutelde certificeringsinstantie in een of meer .ca-bestanden

### Standaardlocaties voor bestanden en mappen:

#### RMT-server:

- Installatiemap: `/opt/tableau/tabrmt/master`
- Configuratiebestand: `/var/opt/tableau/tabrmt/master/config.json`
- Logboeken: `/var/opt/tableau/tabrmt/master/logs`

#### Agent:

- Installatiemap: `/opt/tableau/tabrmt/agent`
- Bootstrap: `/var/opt/tableau/tabrmt/agent/bootstrap`
- Logboeken: `/var/opt/tableau/tabrmt/agent/logs`

## Wie kan dit doen?

Als u Resource Monitoring Tool wilt installeren, moet u over al het volgende beschikken:

- Gebruikersaccount met volledige sudo-toegang.
- Siterol van Tableau Server-beheerder.
- Beheerdersaccount voor Resource Monitoring Tool.

## Volgende stap

Installeer de RMT-server:

- [Met behulp van de webinterface](https://help.tableau.com/current/server-linux/nl-nl/rmt-admin-master-install.htm)
- [Met behulp van de opdrachtregel](https://help.tableau.com/current/server-linux/nl-nl/rmt-admin-master-install-cli.htm)

## Andere artikelen in deze sectie