---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a25d927ef36b6155525fd2c0203e437a3dcf87ce9897666c34c254addaf2d741
title: Resource Monitoring Tool installeren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/rmt-admin-installation.md
canonical_url: https://help.tableau.com/current/server/nl-nl/rmt-admin-installation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2b3d3256507e83bd23bcea06bde91fd8de5943d5d183621a6c120364f8879d9c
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

- Vanaf versie **2025.3.4** is de workflow enigszins gewijzigd na een update van het Windows-installatieprogramma. De dialoogvensters die u ziet, kunnen een iets andere formulering hebben dan in eerdere versies en u kunt de niet-standaard installatielocatie configureren door in het welkomstvenster te klikken op Options.
- Vanaf versie **2022.3** hebt u de mogelijkheid om de RabbitMQ-berichtenservice en de PostgreSQL-database die door Resource Monitoring Tool worden gebruikt op een cloudplatform te configureren. Momenteel worden AWS AMQ voor RabbitMQ en Amazon RDS voor PostgreSQL-database ondersteund. Met deze toevoeging kunt u ervoor kiezen om de opslagplaats en berichtenwachtrijservice met RMT Server op dezelfde machine of afzonderlijk op het AWS-platform te installeren.
- Vanaf versie **2020.4** kan de Resource Monitoring Tool op Linux-machines worden geïnstalleerd. Eerder werd de Resource Monitoring Tool\-installatie alleen ondersteund op Windows-machines.

## Voordat u de Resource Monitoring Tool installeert

- Bekijk de volgende vereisten en instructies:
    - [Minimale hardwarevereisten en -aanbevelingen voor Resource Monitoring Tool van Tableau](https://help.tableau.com/current/server/nl-nl/rmt-min-hardware-req.htm)
    - [Controlelijst vóór installatie: Resource Monitoring Tool van Tableau](https://help.tableau.com/current/server/nl-nl/rmt-install-checklist.htm)
    - De volgende besturingssystemen worden ondersteund:
        - Windows Server 2022 (vanaf versie 2023.3.1)
        - Windows Server 2016
        - Windows Server 2019
- Zorg ervoor dat de Tableau Server-installatie die u gaat monitoren gelicentieerd is met de Advanced Management\-licentie. U moet een geldige Advanced Management\-licentie hebben om de Resource Monitoring Tool te gebruiken.
- Controleer de grootte van Tableau Server-logboeken. Nadat de agent is geïnstalleerd en geconfigureerd, verwerkt Resource Monitoring Tool relevante historische data uit Tableau Server-logboeken voordat de data worden weergegeven. Als er veel historische logboekdata zijn, kan het even duren om de informatie te verwerken. Dit kan weer leiden tot vertraging bij het verwerken van recentere gebeurtenissen op de server.
    
    Als u zich zorgen maakt over de vertraging en het ontbreken van historische informatie u niet deert, kunt u het volgende doen om de bestaande bestanden op te schonen:
    
    - [Overbodige bestanden verwijderen](https://help.tableau.com/current/server/nl-nl/maintenance_cleanup.htm) en overweeg het gebruik van [Momentopnamen van logboekbestanden (archieflogboeken)](https://help.tableau.com/current/server/nl-nl/logs_archive.htm) voordat u logboekbestanden verwijdert.
    
    **Opmerking:** prestatiedata zoals CPU-gebruik en geheugengebruik worden niet verzameld in de historische logboekdata. Ze worden verzameld nadat de agent is geïnstalleerd en geconfigureerd. Het opschonen van historische data heeft dus geen invloed op de prestatiedata.
- Schakel de ingebouwde alleen-lezengebruiker voor de Tableau Server-opslagplaats in. Deze gebruiker wordt gebruikt bij het installeren van de Resource Monitoring Tool\-agent. **Dit is vereist vanaf versie 2022.3.** Zie [Data verzamelen met de Tableau Server-opslagplaats](https://help.tableau.com/current/server/nl-nl/perf_collect_server_repo.htm#enable-access-to-the-tableau-server-repository) voor meer informatie.
- Bepaal of u de opslagplaats en berichtenwachtrijservice extern van Resource Monitoring Tool wilt configureren.

### Installatiearchitectuur

Een algeheel overzicht van de Resource Monitoring Tool\-installatie. In dit diagram ziet u twee Tableau Server-clusters die worden gemonitord door de RMT-server.

![Diagram dat de relaties tussen een masterserver en Tableau-serverclusters aangeeft voor zowel productie- als ontwikkelings-/testdoeleinden.](/tableau/current/nl-nl/server/nl-nl/Img/rmt-setup-architecture.png)

Een gedetailleerd overzicht van de Resource Monitoring Tool\-componenten die op de RMT-server en -agent zijn geïnstalleerd.

![Een diagram dat de programma's en afhankelijkheden van de Tableau Resource Monitoring Tool weergeeft.](/tableau/current/nl-nl/server/nl-nl/Img/rmt-setup-architecture-details.png)

## Installatieoverzicht

De RMT-server kan in elk besturingssysteem worden geïnstalleerd en is niet afhankelijk van het besturingssysteem waarin de agent is geïnstalleerd. Dit betekent dat u RMT Server en de agent in verschillende besturingssystemen kunt installeren.

De agent wordt echter geïnstalleerd op de Tableau Server-clusterknooppunten, dus de keuze van het besturingssysteem voor de agent is afhankelijk van de Tableau Server-installatie.

U kunt meerdere Tableau Server-clusters monitoren met dezelfde Resource Monitoring Tool. Elk Tableau-cluster moet worden ingesteld als een afzonderlijke omgeving.

### Externe configuratie

De opslagplaats en de berichtenwachtrijservice kunnen beide extern van RMT Server op het AWS-platform worden gehost. Gebruik de AWS RDS-instantie voor het hosten van de opslagplaats en AWS AMQ voor de berichtenwachtrij. Voor meer informatie over de configuratie, stapsgewijze instructies en andere details, raadpleegt u:

- [Externe opslagplaats voor Resource Monitoring Tool van Tableau](https://help.tableau.com/current/server/nl-nl/rmt-external-repo.htm)
- [Externe berichtenwachtrijservice (RabbitMQ) voor Resource Monitoring Tool van Tableau](https://help.tableau.com/current/server/nl-nl/rmt-external-messagequeue.htm)

### Installatie in Windows

U kunt de webinterface of de opdrachtregel gebruiken om RMT Server en de agent te installeren.

Hier volgen de stappen voor het installeren van Resource Monitoring Tool:

1. Installeer de RMT-server [met behulp van de webinterface](https://help.tableau.com/current/server/nl-nl/rmt-admin-master-install.htm) of [met behulp van de opdrachtregel](https://help.tableau.com/current/server/nl-nl/rmt-admin-master-install-cli.htm).
    
    Wanneer u het Resource Monitoring Tool\-installatieprogramma start, worden bepaalde programma's die nodig zijn voor het uitvoeren van Resource Monitoring Tool eerst geïnstalleerd. De geïnstalleerde programma's zijn RabbitMQ, Erlang en een speciale PostgreSQL-database. Vervolgens wordt de RMT-server geïnstalleerd.
2. Installeer de agent [met behulp van de webinterface](https://help.tableau.com/current/server/nl-nl/rmt-admin-agent-install.htm) of [met behulp van de opdrachtregel](https://help.tableau.com/current/server/nl-nl/rmt-admin-agent-install-cli.htm).
    
    Installeer de agent op alle Tableau Server-knooppunten. De agent verzendt informatie over het gebruik en de prestaties van Tableau Server naar de RMT-server voor rapportage.

### Antivirus

Wij raden u aan om [Logboekbestanden van Resource Monitoring Tool van Tableau](https://help.tableau.com/current/server/nl-nl/rmt-admin-logs.htm) uit te sluiten van uw antivirusscans. Dit zal de prestaties verbeteren door conflicten te voorkomen wanneer Resource Monitoring Tool data naar de logbestanden schrijft.

### HTTPS

U kunt het beste HTTPS gebruiken om gevoelige informatie en gebruikersreferenties te beschermen.

De instelling **HTTPS vereisen** in de serverconfiguratie wordt gebruikt voor communicatie tussen de gebruikers en de RMT-server. Het wordt ook gebruikt wanneer u een agent registreert. Regelmatige agentcommunicatie tussen de agent en RMT Server om data te verzamelen, vindt plaats via Rabbit MQ.

Standaard wordt de RMT-server geïnstalleerd met een zelfondertekend certificaat en wordt dat certificaat gebruikt voor HTTPS-communicatie, zoals communicatie tijdens de registratie van de agent. U kunt uw eigen certificaat gebruiken ter vervanging van het zelfondertekende certificaat. U kunt dit doen tijdens de installatie van RMT Server op de pagina Serverconfiguratie of nadat de installatie is voltooid. In het volgende gedeelte worden de vereisten beschreven:

#### Modus voor SSL-certificaten en vereisten

De Resource Monitoring Tool ondersteunt de volgende modi voor het gebruik van SSL-certificaten:

- **Standaard:** in deze modus wordt het standaard zelfondertekende certificaat gebruikt dat door het installatieprogramma wordt geleverd.
- **Archief:** in deze modus kunt u de vingerafdruk van een certificaat invoeren in het Windows-certificaatarchief.
- **Lokaal:** met deze modus kunt u een op bestanden gebaseerd certificaat opgeven in de map `<installation directory>\config`. Dit is standaard `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\config`.

Als u uw eigen certificaat gebruikt, kunt u **Lokaal** of **Archief** selecteren.

- Als u **Lokaal** kiest, moeten het certificaat, de certificeringsinstantie en de persoonlijke sleutels aanwezig zijn in de gegroepeerde bestanden of in één bestand.
- Als u voor de optie **Archief** kiest, kunt u het certificaat en de vingerafdruk vooraf opslaan in het archief en hiernaar verwijzen tijdens de installatie. Het certificaat en de privésleutel moeten samen worden verpakt en er moet naar kunnen worden verwezen via één vingerafdruk. Het verpakte certificaat moet worden opgeslagen op een specifieke locatie die is gedefinieerd door de .NET-vereisten die worden gedocumenteerd op de Microsoft-website [hier](https://docs.microsoft.com/en-us/dotnet/api/system.security.cryptography.x509certificates.storename?view=netcore-3.1). Nadat u het certificaat op de computer hebt geïmporteerd, kunt u dit certificaat gebruiken om HTTPS te configureren.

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

- Installatiemap: `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master`
- Configuratiebestand: `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\config.json`
- Logboekmap: `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\logs`

#### Agent:

- Installatiemap: `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\agent`
- Logboekmap: `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\agent\logs`

## Wie kan dit doen?

Als u Resource Monitoring Tool wilt installeren, moet u over al het volgende beschikken:

- Beheerdersrechten op de computer waarop u Resource Monitoring Tool installeert.
- Siterol van Tableau Server-beheerder.
- Beheerdersaccount voor Resource Monitoring Tool.

## Volgende stap

Installeer de RMT-server:

- [Met behulp van de webinterface](https://help.tableau.com/current/server/nl-nl/rmt-admin-master-install.htm)
- [Met behulp van de opdrachtregel](https://help.tableau.com/current/server/nl-nl/rmt-admin-master-install-cli.htm)

## Andere artikelen in deze sectie