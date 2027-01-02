---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 345d17d44c30fa73c531012cc65fd3cf861a2aba6f6d0c39729717f59db9afce
title: Tableau Server installeren met extern bestandsarchief
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/server_external_filestore_storage_new_install.md
canonical_url: https://help.tableau.com/current/server/nl-nl/server_external_filestore_storage_new_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a1b9de3d26cf32af6a008d7f83dc1bfe68c3140556a582c0a66fbdc458222acc
description: Install Tableau Server with External File Store on a network share.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server installeren met extern bestandsarchief

In dit onderwerp wordt uitgelegd hoe u een netwerkshare kunt configureren als uw Tableau Server-bestandsopslag voor een nieuwe installatie. Als u dit probeert te doen op een bestaande installatie van Tableau Server waarop Bestandsarchief lokaal wordt uitgevoerd, raadpleegt u [Bestandsarchief opnieuw configureren](https://help.tableau.com/current/server/nl-nl/server_external_filestore_storage_reconfigure.htm).

## Vereisten

- U moet Tableau Server 2020.1 of hoger gebruiken.
- U hebt een netwerkshare nodig die u als opslagoptie kunt gebruiken. Voor aanbevelingen over de opslagoplossing raadpleegt u [Prestatieoverwegingen voor extern bestandsarchief](https://help.tableau.com/current/server/nl-nl/server_external_filestore_performance.htm).
    
    Gebruik **SMB-share** voor Windows-installaties.
    
    De opslagruimte schatten: U moet rekening houden met de hoeveelheid opslagruimte die nodig is voor het publiceren en vernieuwen van extracten. Bovendien moet u ook rekening houden met de grootte van de back-up van de opslagplaats, tenzij u specifiek kiest voor de optie om de back-up van uw opslagplaats afzonderlijk uit te voeren, zoals beschreven in het onderwerp [Optie 2: Een afzonderlijke back-up van de opslagplaats maken](https://help.tableau.com/current/server/nl-nl/server_external_filestore_storage_backup_restore.htm#backup-repository-separately).
    
    - Extracten:
        - Bedenk hoeveel extracten naar Tableau Server worden gepubliceerd en hoe groot de extracten zullen zijn. Test uw behoeften door verschillende extracten naar Tableau Server te publiceren en vervolgens de gebruikte schijfruimte te controleren. Met deze hoeveelheid schijfruimte kunt u berekenen hoeveel extracten er in de loop van de tijd naar Tableau Server worden gepubliceerd en hoe groot elk bestaand extract wordt.
        - Houd rekening met de ruimte die de temp-directory nodig heeft tijdens een extractvernieuwing. De temp-directory, waarin een extract wordt opgeslagen tijdens een vernieuwing, kan tot drie keer de uiteindelijke bestandsgrootte van het extract in beslag nemen.
    - Back-up maken van de opslagplaats:
        - Om een schatting te krijgen van de data in de opslagplaats, controleert u de grootte van de directory `<data directory>/pgsql/data/base`.
        - Om het exacte formaat van de data in de opslagplaats te verkrijgen, opent u het back-upbestand en gebruikt u het formaat van het bestand `workgroup.pg_dump`.
- Er moeten Advanced Management\-mogelijkheden op de server zijn geactiveerd. Zie [Over Tableau Advanced Management in Tableau Server](https://help.tableau.com/current/server/nl-nl/itm_intro.htm) voor meer informatie over Advanced Management.

## Tableau Server installeren met extern bestandsarchief

U kunt Tableau Server met Bestandsarchief installeren met behulp van een netwerkshare om Tableau Server-data op te slaan. Met deze oplossing hoeft u het bestandsarchiefproces niet meer lokaal uit te voeren. Voor meer informatie over deze oplossing en de voordelen ervan raadpleegt u [Extern bestandsarchief Tableau Server](https://help.tableau.com/current/server/nl-nl/server_external_filestore_storage.htm).

Voer de volgende stappen uit om tijdens de installatie uw Tableau Server met extern bestandsarchief te installeren:

### Stap 1: Netwerkshare configureren

Op de bestandsserver:

1. Maak en deel een directory die u wilt gebruiken als extern bestandsarchief voor Tableau Server.
2. Zorg ervoor dat de netwerkshare als een directory toegankelijk is op dezelfde locatie op alle Tableau Server-knooppunten.
3. Maak de directory Tableau in uw netwerkshare en geef volledige toegang aan de **Netwerkservice** en het domeingebruikersaccount dat u gaat gebruiken voor de gebruiker in **Uitvoeren als**.
    
    We raden u aan de directory '**Tableau**' te noemen.
    
    `\\hostname\<network share>\tableau\`
    
    **Opmerking:**  
    \- Het netwerkserviceaccount kan worden gebruikt om toegang te krijgen tot bronnen op externe computers binnen hetzelfde Active Directory-domein, maar we raden u aan om een domeinaccount te configureren voor een **Uitvoeren als**\-serviceaccount om in dit scenario te gebruiken. Zie [Uitvoeren als service-account](https://help.tableau.com/current/server/nl-nl/runas.htm) voor meer informatie.  
    \- Services die worden uitgevoerd als het Network Service-account, hebben toegang tot netwerkbronnen door de referenties van het computeraccount te gebruiken in de indeling _<domeinnaam> \\<computernaam> $_.  
    Als u Active Directory gebruikt om machtigingen en toegang tot gebruikers te beheren, vindt u hier een aanbevolen manier om de machtigingen voor uw netwerkshare te beheren:  
    \- Maak een Active Directory-beveiligingsgroep.  
    \- Voeg de computeraccounts voor het Tableau-cluster samen met de **Uitvoeren als-gebruiker** aan deze groep toe.  
    \- Verleen toegang aan de beveiligingsgroep op de netwerkshare. Als u een computer aan het cluster wilt toevoegen of eruit wilt verwijderen, hoeft u op deze manier de wijziging alleen maar in de beveiligingsgroep door te voeren.
4. **Controleren of de netwerkshare correct is geconfigureerd**: voer vanuit Tableau Server een opdracht uit om naar een netwerkshare te schrijven en controleer of u ernaar kunt schrijven.

### Stap 2: TSM downloaden en installeren

1. Download het Tableau Server-installatieprogramma.
2. Open een opdrachtprompt als gebruiker met beheerdersrechten op de computer waarop u Tableau Server wilt installeren.
3. Voer het installatieprogramma uit vanaf de opdrachtregel met behulp van de opties /SILENT en /ACCEPTEULA:
    
    `tableau-setup-tsm-<branch>.<build>-x64.exe/SILENT/ACCEPTEULA`
    
    **Opmerking:** er zijn diverse verschillende installatieopties die u tijdens de CLI-installatie kunt opgeven, bijvoorbeeld om het installatie- en logboekpad te wijzigen of om de TSM-controllerpoort op te geven. Voor een volledige lijst met switches die u tijdens de CLI-installatie kunt opgeven raadpleegt u [Switches en eigenschappen installeren voor Tableau Server](https://help.tableau.com/current/server/nl-nl/silent_installer_flags.htm).

### Stap 3: Tableau Server activeren en registreren

Geef de Tableau Server-code en de Advanced Management\-code op in de activeringsstap. U moet de volgende opdracht twee keer uitvoeren, eerst met de productcode van Tableau Server en vervolgens met de productcode van Advanced Management:

`tsm licenses activate -k <product key>`

### Stap 4. Extern bestandsarchief inschakelen

Het configureren van Tableau Server met een externe opslagplaats kan alleen via TSM CLI.

1. Schakel de netwerkopslagfunctie in met behulp van de volgende tsm-opdrachten:
    
    `tsm topology external-services storage enable --network-share \\hostname\<network share>\tableau\`
    
    Het installatieprogramma maakt automatisch de volgende directorystructuur in de share:
    
    **Back-ups van PostgreSQL-data:**
    
    _tableau\_data\\tabsvc\\repository\_backup_
    
    **Opmerking:** deze directory wordt gemaakt wanneer u voor het eerst een back-up maakt.
    
    **Extracten en revisies van de werkmap:**
    
    _tableau\_data tabsvc\\dataengine\\extracts_
    
    tableau\_data\\tabsvc\\dataengine\\revisions

### Stap 5: Initiële knooppuntinstellingen configureren

Volg de instructies in het onderwerp [Initiële knooppuntinstellingen configureren](https://help.tableau.com/current/server/nl-nl/config_general.htm).

### Stap 6: Installatie voltooien

U moet het eerste beheerdersaccount voor Tableau Server maken.

- Als u tijdens de installatie een lokaal identiteitenarchief hebt geconfigureerd, geeft u een naam en wachtwoord op die u wilt gebruiken.
- Als u tijdens de installatie een LDAP- of Active Directory-identiteitenarchief hebt geconfigureerd, moet u een gebruikersaccount opgeven dat lid is van de directory.

Om de eerste gebruiker te maken voert u de volgende tabcmd-opdracht uit:

`tabcmd initialuser --server localhost:80 --username '<new-admin-username>'`

Nadat u de opdracht hebt uitgevoerd, vraagt de shell om een beheerderswachtwoord.

### Stap 7: Taken na de installatie

Nadat u het Tableau Server-beheerdersaccount hebt gemaakt, gaat u verder met de implementatie door de configuratiestappen te doorlopen die worden beschreven in de onderwerpen [Taken na de installatie](https://help.tableau.com/current/server/nl-nl/config_post_install.htm).

## Wie kan dit doen?

Tableau Server-beheerders kunnen Tableau Server en Extern bestandsarchief installeren en configureren. Daarnaast hebt u de juiste machtigingen en toegang nodig om de netwerkshare te configureren voor gebruik met Tableau Server.

## Volgende

[Back-up maken en terugzetten met extern bestandsarchief](https://help.tableau.com/current/server/nl-nl/server_external_filestore_storage_backup_restore.htm)