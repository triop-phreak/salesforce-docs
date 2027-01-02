---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6388ac3849b89939c903565c742284a070dbbc58d7f4b2c60c860ee65b39f5c6
title: Tableau Server installeren met extern bestandsarchief
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server_external_filestore_storage_new_install.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server_external_filestore_storage_new_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 29c95b8a9b3a5b03017b24ea1871a926b204280b5e9f90bdbc800ae39e4eab62
description: Install Tableau Server with External File Store on a network share.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server installeren met extern bestandsarchief

In dit onderwerp wordt uitgelegd hoe u een netwerkshare kunt configureren als uw Tableau Server-bestandsopslag voor een nieuwe installatie. Als u dit probeert te doen op een bestaande installatie van Tableau Server waarop Bestandsarchief lokaal wordt uitgevoerd, raadpleegt u [Bestandsarchief opnieuw configureren](https://help.tableau.com/current/server-linux/nl-nl/server_external_filestore_storage_reconfigure.htm).

## Vereisten

- U moet Tableau Server 2020.1 of hoger gebruiken.
- U hebt een netwerkshare nodig die u als opslagoptie kunt gebruiken. Voor aanbevelingen over de opslagoplossing raadpleegt u [Prestatieoverwegingen voor extern bestandsarchief](https://help.tableau.com/current/server-linux/nl-nl/server_external_filestore_performance.htm).
    
    Gebruik **NFS** voor Linux-installaties.
    
    De opslagruimte schatten: U moet rekening houden met de hoeveelheid opslagruimte die nodig is voor het publiceren en vernieuwen van extracten. Bovendien moet u ook rekening houden met de grootte van de back-up van de opslagplaats, tenzij u specifiek kiest voor de optie om de back-up van uw opslagplaats afzonderlijk uit te voeren, zoals beschreven in het onderwerp [Optie 2: Een afzonderlijke back-up van de opslagplaats maken](https://help.tableau.com/current/server-linux/nl-nl/server_external_filestore_storage_backup_restore.htm#backup-repository-separately).
    
    - Extracten:
        - Bedenk hoeveel extracten naar Tableau Server worden gepubliceerd en hoe groot de extracten zullen zijn. Test uw behoeften door verschillende extracten naar Tableau Server te publiceren en vervolgens de gebruikte schijfruimte te controleren. Met deze hoeveelheid schijfruimte kunt u berekenen hoeveel extracten er in de loop van de tijd naar Tableau Server worden gepubliceerd en hoe groot elk bestaand extract wordt.
        - Houd rekening met de ruimte die de temp-directory nodig heeft tijdens een extractvernieuwing. De temp-directory, waarin een extract wordt opgeslagen tijdens een vernieuwing, kan tot drie keer de uiteindelijke bestandsgrootte van het extract in beslag nemen.
    - Back-up maken van de opslagplaats:
        - Om een schatting te krijgen van de data in de opslagplaats, controleert u de grootte van de directory `<data directory>/pgsql/data/base`.
        - Om het exacte formaat van de data in de opslagplaats te verkrijgen, opent u het back-upbestand en gebruikt u het formaat van het bestand `workgroup.pg_dump`.
- Er moeten Advanced Management\-mogelijkheden op de server zijn geactiveerd. Zie [Over Tableau Advanced Management in Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/itm_intro.htm) voor meer informatie over Advanced Management.

## Tableau Server installeren met extern bestandsarchief

U kunt Tableau Server met Bestandsarchief installeren met behulp van een netwerkshare om Tableau Server-data op te slaan. Met deze oplossing hoeft u het bestandsarchiefproces niet meer lokaal uit te voeren. Voor meer informatie over deze oplossing en de voordelen ervan raadpleegt u [Extern bestandsarchief Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/server_external_filestore_storage.htm).

Voer de volgende stappen uit om tijdens de installatie uw Tableau Server met extern bestandsarchief te installeren:

### Stap 1: Netwerkshare configureren

Op de bestandsserver:

1. Maak en deel een directory die u wilt gebruiken als extern bestandsarchief voor Tableau Server.
2. Zorg ervoor dat de netwerkshare als een directory toegankelijk is op dezelfde locatie op alle Tableau Server-knooppunten.
3. Maak de directory Tableau in uw netwerkshare en geef volledige toegang aan **Tableau-gebruiker** en **Tableau-groep**. De Tableau-gebruiker heeft lees- en schrijfrechten nodig voor de directory op de netwerkshare. We raden u aan de directory '**Tableau**' te noemen.
    
    `/mnt/<network share>/tableau/`
4. **Controleren of de netwerkshare correct is geconfigureerd**: voer vanuit Tableau Server een opdracht uit om naar een netwerkshare te schrijven en controleer of u ernaar kunt schrijven.

### Stap 2: TSM downloaden en installeren

1. Download het juiste installatieprogramma voor de Linux-distributie die u gebruikt.
2. Meld u aan als gebruiker met sudotoegang tot de computer waarop u Tableau Server wilt installeren.
3. Download het rpm- of deb-installatiepakket.
4. Ga naar de directory waar u het rpm- of deb-pakket naartoe hebt gekopieerd.
5. Gebruik de pakketbeheerder om de Tableau Server te installeren.

- Op **RHEL-achtige** distributies, waaronder CentOS, hebt u de mogelijkheid om Tableau op een andere locatie te installeren dan de standaardlocatie.
- Standaardlocatie: voer de volgende opdrachten uit om te installeren op de standaardlocatie (/opt/tableau/tableau\_server):
    
    `sudo yum update`
    
    `sudo yum install tableau-server-<version>.x86_64.rpm`
- Niet-standaardlocatie: als u wilt installeren op een niet-standaardlocatie, moet u rpm -i gebruiken. U moet ook alle afhankelijke pakketten installeren. Zie de onderstaande opmerking.
    
    Voer de volgende opdracht uit:
    
    `sudo rpm -i--prefix/preferred/install/path tableau-server.rpm`
    
    **Opmerking:** wanneer u yum gebruikt om Tableau Server te installeren, worden alle afhankelijke pakketten automatisch gedownload en geïnstalleerd. Dit is de voorkeursmethode voor het installeren van Tableau Server. Als u wilt installeren op een locatie die niet de standaardlocatie is, of als uw organisatie u niet toestaat om yum te gebruiken en u moet installeren met behulp van rpm -i, moet u ook alle afhankelijke pakketten afzonderlijk installeren. Zie Tableau Server installeren op een Air-Gapped Computer met Linux voor informatie over het installeren van afhankelijke pakketten.
- Voer in **Ubuntu en Debian** de volgende opdrachten uit:
    
    `sudo apt-get update`
    
    `sudo apt-get -y install gdebi-core`
    
    `sudo gdebi -n tableau-server-<version>_amd64.deb`

### Stap 3: TSM initialiseren

1. Voer het volgende script uit om TSM te starten:
    
    `sudo ./initialize-tsm --accepteula --<optional_parameters>`
    
    De enige vereiste parameter voor het script initialize-tsm is --accepteula. U moet deze parameter opnemen om de Licentieovereenkomst voor eindgebruikers van Tableau Server (EULA) te accepteren. De EULA is beschikbaar op de volgende locatie:
    
    `/opt/tableau/tableau_server/packages/docs.<version_code>/Commercial_EULA.txt`
2. Meld u af en meld u opnieuw aan bij de terminal voordat u Tableau Server configureert.
    
    Wanneer u opnieuw inlogt, wordt er een nieuwe sessie gemaakt waarin de wijzigingen in het groepslidmaatschap zijn doorgevoerd. De nieuwe sessie heeft ook toegang tot de omgevingsvariabelen die zijn toegevoegd door het script initialize-tsm.
    
    U kunt ook de volgende opdracht uitvoeren om het pad voor de huidige sessie bij te werken (maar niet om uw groepslidmaatschap bij te werken):
    
    `source /etc/profile.d/tableau_server.sh`

### Stap 4: Tableau Server activeren en registreren

Geef de Tableau Server-code en de Advanced Management\-code op in de activeringsstap. U moet de volgende opdracht twee keer uitvoeren, eerst met de productcode van Tableau Server en vervolgens met de productcode van Advanced Management:

`tsm licenses activate -k <product key>`

### Stap 5. Extern bestandsarchief inschakelen

Het configureren van Tableau Server met een externe opslagplaats kan alleen via TSM CLI.

1. Schakel de netwerkopslagfunctie in met behulp van de volgende tsm-opdrachten:
    
    `tsm topology external-services storage enable --network-share /mnt/<network share name>/tableau`
    
    Het installatieprogramma maakt automatisch de volgende directorystructuur in de share:
    
    **Back-ups van PostgreSQL-data:**
    
    _tableau\_data/tabsvc/repository\_backup_
    
    **Opmerking:** deze directory wordt gemaakt wanneer u voor het eerst een back-up maakt.
    
    **Extracten en revisies van de werkmap:**
    
    _tableau\_data tabsvc/dataengine/extracts_
    
    tableau\_data/tabsvc/dataengine/revisions

### Stap 6: Initiële knooppuntinstellingen configureren

Volg de instructies in het onderwerp [Initiële knooppuntinstellingen configureren](https://help.tableau.com/current/server-linux/nl-nl/config_general.htm).

### Stap 7: Installatie voltooien

U moet het eerste beheerdersaccount voor Tableau Server maken.

- Als u tijdens de installatie een lokaal identiteitenarchief hebt geconfigureerd, geeft u een naam en wachtwoord op die u wilt gebruiken.
- Als u tijdens de installatie een LDAP- of Active Directory-identiteitenarchief hebt geconfigureerd, moet u een gebruikersaccount opgeven dat lid is van de directory.

Om de eerste gebruiker te maken voert u de volgende tabcmd-opdracht uit:

`tabcmd initialuser --server localhost:80 --username '<new-admin-username>'`

Nadat u de opdracht hebt uitgevoerd, vraagt de shell om een beheerderswachtwoord.

### Stap 8: Taken na de installatie

Nadat u het Tableau Server-beheerdersaccount hebt gemaakt, gaat u verder met de implementatie door de configuratiestappen te doorlopen die worden beschreven in de onderwerpen [Taken na de installatie](https://help.tableau.com/current/server-linux/nl-nl/config_post_install.htm).

## Wie kan dit doen?

Tableau Server-beheerders kunnen Tableau Server en Extern bestandsarchief installeren en configureren. Daarnaast hebt u de juiste machtigingen en toegang nodig om de netwerkshare te configureren voor gebruik met Tableau Server.

## Volgende

[Back-up maken en terugzetten met extern bestandsarchief](https://help.tableau.com/current/server-linux/nl-nl/server_external_filestore_storage_backup_restore.htm)