---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cdaa5c739dc8a182deb0db5e5bc8fd1743c17437136aedc579b5f391d87168a4
title: TSM installeren en initialiseren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/setup.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 96f5cdcd2ca7425fb55d9e09f58bb960e94d4cf27159ed71e11f53bc82bfecde
description: Install Tableau Services Manager (TSM) and Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# TSM installeren en initialiseren

Dit onderwerp begeleidt u door het installatie- Tableau Server en initialisatieproces van Tableau Service Manager (TSM).

**Belangrijk:** installeer geen bètaversie van Tableau Server in uw productieomgeving. U mag ook nooit een productie Tableau Server\-installatie herstellen met behulp van een back-up van een bètaversie.

## Vereisten

Bekijk voordat u verdergaat het onderwerp [Voor de installatie...](https://help.tableau.com/current/server-linux/nl-nl/requ.htm).

### Optionele initialisatieparameters bekijken

Voordat u TSM installeert en initialiseert, is het van groot belang dat u de parameters controleert die u optioneel kunt instellen als onderdeel van de initialisatiebewerking. U kunt `initialize-tsm` slechts één keer uitvoeren, dus zorg ervoor dat u het uitvoert met alle opties die uw organisatie nodig heeft. Sommige opties, zoals niet-standaard systeemgebruiker en -groep, kunnen alleen worden geconfigureerd als onderdeel van de initialisatiebewerking. Andere configuraties, zoals forward-proxy- en dynamische poortinstellingen, kunnen handmatig worden ingesteld nadat u de initialisatie hebt uitgevoerd, maar dit is een veel arbeidsintensiever proces.

Voor een volledige lijst met optionele parameters, raadpleegt u [Help-uitvoer voor het initialize-tsm-script](https://help.tableau.com/current/server-linux/nl-nl/initialize_tsm-h.htm).

Enkele veelvoorkomende scenario's waarbij optionele initialisatieparameters worden gebruikt:

- Tableau Server configureren om met een forward-proxyserver te werken. Zie [Optioneel: algemene initialize-tsm-parameters](#optional_parameters), verderop in dit onderwerp, om Tableau Server tijdens de installatie te configureren. U kunt Tableau Server ook configureren nadat u het hebt geïnstalleerd, zie [Tableau Server configureren op Linux voor gebruik met een forward-proxy](https://help.tableau.com/current/server-linux/nl-nl/proxy.htm#Configur3)
- Dynamische poorttoewijzing opgeven. Standaard worden de meeste poorten die Tableau Server nodig heeft dynamisch toegewezen (gemapt) vanuit een vooraf gedefinieerd poortbereik. De poorttoewijzingen worden voor elke service of elk proces gemaakt tijdens de installatie. Als u de poorttoewijzing wilt wijzigen, raden wij u aan dit tijdens de installatie te configureren. Zie [Hernieuwde poorttoewijzing beheren met initialize-tsm](https://help.tableau.com/current/server-linux/nl-nl/ports.htm#PortsAtInitializeTSM).
- Een niet-standaard systeemgebruiker of -groep opgeven Deze configuratiewijziging kan alleen tijdens de initialisatie worden uitgevoerd. Zie [Systeemgebruikers en -groepen](https://help.tableau.com/current/server-linux/nl-nl/plan_identity_store.htm#System).
- Een niet-standaard datadirectory opgeven. Deze configuratiewijziging kan alleen tijdens de initialisatie worden uitgevoerd. Zie [Datadirectory](https://help.tableau.com/current/server-linux/nl-nl/requ.htm#Data).
- Configureer Tableau Server om te worden uitgevoerd in de FIPS-modus. Zie [Optioneel: algemene initialize-tsm-parameters](#optional_parameters), verderop in dit onderwerp, om Tableau Server tijdens de installatie te configureren. U kunt Tableau Server alleen configureren om na initialisatie te worden uitgevoerd in de FIPS-modus. Zie [FIPS-naleving in Tableau Server op Linux](https://help.tableau.com/current/server-linux/nl-nl/fips-compliance_tsm.htm#Configur3).

Als best practice voor de beveiliging is het raadzaam om de TSM-poort niet bloot te stellen (standaard is dit de TSM-poort, `8850`) aan internet.

## Tableau Server Installeren

Installeer Tableau Server met de pakketbeheerder van uw distributie en voer vervolgens een script uit om TSM te initialiseren. Het script is bij het geïnstalleerde pakket inbegrepen.

**Belangrijk**: de hostnaam van de server mag niet veranderen nadat u TSM start. Dit kan bijvoorbeeld gebeuren als u het cloud-init-pakket gebruikt om een virtuele machine te initialiseren en u Tableau Server op die virtuele machine installeert.

### Het Tableau Server-pakket installeren

Tableau Server wordt standaard geïnstalleerd in de directory `/opt`. Bij RHEL-achtige distributies kunt u een andere installatielocatie opgeven.

1. Meld u aan als gebruiker met toegang voor `sudo` voor de computer waarop u Tableau Server wilt installeren.
    
    **Opmerking:** Om mogelijke complicaties te voorkomen, raden wij u aan een gebruikersaccount te gebruiken dat geen speciale tekens bevat (bijvoorbeeld niet-ASCII, '+', '-'). Dit kan problemen veroorzaken, waaronder een mislukte volledige installatie van Tableau Server, afhankelijk van hoe uw omgeving is geconfigureerd.
2. Download het installatiepakket `.rpm` of `.deb` van de pagina [Tableau Server-downloads en releaseopmerkingen](https://www.tableau.com/nl-nl/support/releases/server/).
3. Navigeer naar de directory waarnaar u het pakket `.rpm` of `.deb` hebt gekopieerd.
4. Gebruik de pakketbeheerder om het Tableau Server-pakket te installeren.
    
    U moet de nieuwe versie op dezelfde locatie installeren als de bestaande versie. De installatielocatie moet op alle knooppunten hetzelfde zijn. Installeer niet op een locatie met een symbolische link of in een directory op een NFS-volume (Network File System).
    
    - Op RHEL-achtige distributies, waaronder CentOS, hebt u de mogelijkheid om Tableau op een andere locatie te installeren dan de standaardlocatie.
        
        - **Standaardlocatie**: Om te installeren op de standaardlocatie (`/opt/tableau/tableau_server`), voert u de volgende opdrachten uit, waarbij `<version>` is geformatteerd als major-minor-onderhoud (bijv.: `2025-3-5`):
            
            `sudo yum update`
            
            `sudo yum install tableau-server-<version>.x86_64.rpm`
        - **Niet-standaardlocatie**: Om te installeren op een niet-standaardlocatie, moet u `rpm -i` gebruiken. U moet ook alle afhankelijke pakketten installeren. Zie de onderstaande opmerking.
            
            Voer de volgende opdracht uit:
            
            sudo rpm -i --prefix /preferred/install/path tableau-server.rpm
        
        **Opmerking:** Wanneer u `yum` gebruikt om Tableau Server te installeren, worden alle afhankelijke pakketten automatisch gedownload en geïnstalleerd. Dit is de voorkeursmethode voor het installeren van Tableau. Als u wilt installeren op een locatie die niet de standaardlocatie is, of als uw organisatie u niet toestaat om `yum` te gebruiken en u moet installeren met behulp van `rpm -i`, moet u ook alle afhankelijke pakketten afzonderlijk installeren. Zie [Tableau Server installeren op een niet-verbonden computer met Linux](https://help.tableau.com/current/server-linux/nl-nl/install_air_gapped.htm#InstallAirgap) voor informatie over het installeren van afhankelijke pakketten.
    - Op Ubuntu voert u de volgende opdrachten uit, waarbij `<version>` is geformatteerd als major-minor-onderhoud (bijv.: `2019-2-5`):
        
        sudo apt-get update
        sudo apt-get upgrade
        sudo apt-get -y install gdebi-core
        sudo gdebi -n tableau-server-<version>\_amd64.deb

### TSM initialiseren

U kunt een aparte locatie opgeven voor de opslag van data (extracten en geëxtraheerde metadata), ongeacht of u Tableau op de standaardlocatie installeert.

1. Navigeer naar de `scripts`\-directory:
    
    cd /opt/tableau/tableau\_server/packages/scripts.<version\_code>/
2. Voer het volgende script uit om TSM te starten:
    
    `sudo ./initialize-tsm --accepteula --activation-service --<optional_parameters>`
    
    De enige vereiste parameter voor het script `initialize-tsm` is `--accepteula`. U moet deze parameter opnemen om de Licentieovereenkomst voor eindgebruikers van Tableau Server (EULA) te accepteren. De EULA is beschikbaar op de volgende locatie:
    
    `/opt/tableau/tableau_server/packages/docs.<version_code>/Commercial_EULA.txt`
    
    Controleer echter de volgende algemene parameters voordat u het script uitvoert.
    
    Optioneel: algemene initialize-tsm-parameters
    
    Er is een aantal parameters (ook wel aangeduid als _vlaggen_) die u kunt instellen wanneer u `initialize-tsm` uitvoert. Hieronder vindt u een lijst met veelvoorkomende vlaggen. Voor een volledige lijst voert u de opdracht uit, `sudo ./initialize-tsm -h`, of raadpleegt u [Help-uitvoer voor het initialize-tsm-script](https://help.tableau.com/current/server-linux/nl-nl/initialize_tsm-h.htm).
    
    - Gebruik de optie `--activation-service` om Tableau Server te activeren met behulp van de Tableau ATR-service (authorization-to-run). Vanaf Tableau Server 2021.4 en later is deze optie de standaard voor Tableau Server op Microsoft Windows, Tableau Server op Linux en Tableau Server in containers. Server ATR is alleen bedoeld voor nieuwe installaties, niet voor upgrades. Deze optie is ideaal voor cloudgebaseerde of virtuele omgevingen, maar is beschikbaar voor iedereen die zijn exemplaar van Tableau Server online kan activeren. Het selecteren van ATR voor productactivering is een permanente keuze die later niet ongedaan kan worden gemaakt. Zie [Tableau Server activeren met behulp van de ATR-service (authorization-to-run)](https://help.tableau.com/current/server-linux/nl-nl/atr_service.htm) voor meer informatie. Als u Server ATR niet wilt gebruiken om Tableau Server te activeren, gebruikt u de optie `--no-activation-service`.
    - De vlag `-a` om een gebruiker op te geven die aan de tsmadmin- en tableau-groepen moet worden toegevoegd in plaats van de gebruiker die dit script uitvoert. Als u met het root-account installeert, moet u de vlag `-a` opgeven.
    - De vlag `--unprivileged-user` om een ander serviceaccount in te stellen. Standaard wordt een nieuwe gebruiker aangemaakt met de naam `tableau`. Dit account is een serviceaccount zonder bevoegdheden waaronder de meeste Tableau-processen worden uitgevoerd. Wij raden aan om alleen een andere gebruiker aan te maken in het geval dat een `tableau`\-gebruikersaccount al bestaat op de computer.
    - De vlag `-d` om een niet-standaardlocatie van de 'datadirectory' op te geven waar Tableau Server extracten, informatie over extracten en meer opslaat.
        
        Tableau Server gebruikt standaard de volgende locatie voor de directory:
        
        `/var/opt/tableau/tableau_server`
        
        Wanneer u deze vlag instelt, maakt het script `intialize-tsm` machtigingen en past deze toe op de directory die u opgeeft. Er gelden belangrijke beperkingen voor het wijzigen van het standaard directorypad. Zie [Datadirectory](https://help.tableau.com/current/server-linux/nl-nl/requ.htm#Data).
    - We raden aan om Tableau Server tijdens de installatie te configureren voor een forward-proxy-oplossing.
        
        Om dit te doen, voegt u de vlaggen `--http_proxy` en/of `--https_proxy` toe om de forward-proxy-server op te geven. Geef de URL met de poort op, bijvoorbeeld:
        
        `--http_proxy=http://proxy.exampe.lan:80/`
        
        `--https_proxy=http://1.2.3.4:443/`
        
        Zorg ervoor dat u `http` gebruikt wanneer u de URL opgeeft voor de omgevingsvariabele `https_proxy`. Specificeer niet het `https`\-protocol voor de waarde van de omgevingsvariabele `https_proxy`.
        
        Om Tableau Server zo te configureren dat de forward-proxy wordt omzeild, neemt u de `--no_proxy`\-vlag op. U moet ook uitzonderingen toevoegen aan deze proxyconfiguratie om te garanderen dat alle communicatie binnen een lokaal Tableau Server-cluster (als u er nu al een hebt of er later een krijgt) niet naar de proxyserver wordt geleid. Bijvoorbeeld:
        
        `--no_proxy=localhost,127.0.0.1,localaddress,.localdomain.com`.
    - Als u de poorttoewijzing voor TSM- en Tableau Server-processen handmatig wilt beheren, moet u mogelijk een of meer poortgerelateerde schakelaars gebruiken met `initialize-tsm`. Zie [Hernieuwde poorttoewijzing beheren met initialize-tsm](https://help.tableau.com/current/server-linux/nl-nl/ports.htm#PortsAtInitializeTSM) voor meer informatie.
    - De vlag `--enable-fips` initialiseert Tableau Server in de FIPS-modus (Federal Information Processing Standard). Als Tableau Server zich in de FIPS-modus bevindt, kan de server niet worden overgeschakeld naar de niet-FIPS-modus.
        
        Deze selectie moet tijdens de installatie worden gemaakt en kan na de installatie niet meer worden gewijzigd. In een configuratie met meerdere knooppunten moet FIPS wel of niet zijn ingeschakeld voor alle knooppunten. Gemengde omgevingen worden niet ondersteund. Zie [FIPS-naleving in Tableau Server op Linux](https://help.tableau.com/current/server-linux/nl-nl/fips-compliance_tsm.htm) voor meer informatie.
        
        Volg de instructies op deze pagina om een niet-FIPS Tableau Server te migreren naar een Tableau Server waarvoor FIPS is ingeschakeld:
        
        **Opmerking**: deze optie is toegevoegd met versie 2025.3.1.
    - De vlag `--debug` voor probleemoplossing. Met deze optie worden alle opdrachten in het script weergegeven zodra deze worden uitgevoerd. Hierdoor kunt u problemen gemakkelijker oplossen. Als u deze optie gebruikt, krijgt u een uitgebreide uitvoer op het scherm.
        
        **Opmerking:** vanaf versie 2021.3 is deze optie verwijderd en wordt de scriptuitvoer die zou zijn weergegeven, vastgelegd in `/var/tmp/`.
3. Log uit en weer in bij de terminal voordat u Tableau Server configureert.
    
    Wanneer u opnieuw inlogt, wordt er een nieuwe sessie gemaakt waarin de wijzigingen in het groepslidmaatschap zijn doorgevoerd. De nieuwe sessie heeft ook toegang tot de omgevingsvariabelen die door het script `initialize-tsm` zijn toegevoegd.

## Volgende stap

- [Tableau Server activeren en registreren](https://help.tableau.com/current/server-linux/nl-nl/activate.htm)