---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5cdb626e9b5ebf9d2512eea3c0733ac6c0a2dcbbe4d698601aa55585addd36db
title: Snelstartinstallatie
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/jumpstart.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/jumpstart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b580b71a9419822dcb973e6036e47dae5b7eca0395f844a974acf4ff2b325faf
description: Perform a basic, quick-start installation of Tableau Server.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Snelstartinstallatie

In dit onderwerp worden alle stappen beschreven die nodig zijn om een eenvoudige, snelle installatie van Tableau Server uit te voeren via de opdrachtregel. Het doel van de hier beschreven configuratie is om de snelste en eenvoudigste manier te bieden om Tableau Server te installeren op een computer met een ondersteunde CentOS- of Ubuntu-distributie van Linux. Gebruik deze procedure als oefening om de installatie, het beheer en de gebruikerservaring van Tableau Server uit te proberen voordat u de server daadwerkelijk implementeert.

**Belangrijk**: Gebruik deze procedure niet als een op zichzelf staande resource voor de implementatie van Tableau Server in een productieomgeving. Raadpleeg de inhoud op [Tableau Server installeren en configureren](https://help.tableau.com/current/server-linux/nl-nl/install_config_top.htm) om Tableau Server in een productieomgeving te implementeren.

Met de procedures in dit onderwerp installeert u een instantie van Tableau Server voor Linux met de volgende kenmerken:

- Besturingssysteem: Ondersteunde RHEL-achtige Linux-distributie of Ubuntu. (Vanaf juli 2022 ondersteunt Tableau geen Debian-distributies meer. Zie [dit Tableau Community-bericht](https://community.tableau.com/s/news/a0A4T0000011xDOUAY/debian-end-of-life) voor meer informatie.)
- Identiteitenarchief: lokale verificatie
- Gateway-poort: 80
- Tableau Server-beheerdersaccount: admin

## Voordat u begint

Bekijk het onderwerp [Voor de installatie...](https://help.tableau.com/current/server-linux/nl-nl/requ.htm). Bij de onderstaande procedure wordt ervan uitgegaan dat u Linux op conforme hardware hebt geïnstalleerd en dat u voldoet aan de omgevingsvereisten die in dat onderwerp worden gespecificeerd.

Houd er rekening mee dat de computer waarop u de installatie uitvoert, moet voldoen aan de minimale hardwarevereisten die in [Minimale hardwarevereisten en aanbevelingen voor Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/server_hardware_min.htm) zijn gespecificeerd. Het installatieprogramma installeert Tableau Server niet op systemen die niet voldoen aan de minimale hardwarevereisten.

## Stap 1: Het Tableau Server-pakket installeren en Tableau Services Manager starten

Installeer Tableau Server met de pakketbeheerder van uw distributie en voer vervolgens een script uit om Tableau Services Manager (TSM) te initialiseren. Tableau Services Manager is een beheertoolset waarmee u Tableau-services kunt installeren, configureren en beheren.

Het initialisatiescript is bij het geïnstalleerde pakket inbegrepen. Zie [TSM installeren en initialiseren](https://help.tableau.com/current/server-linux/nl-nl/setup.htm) voor meer informatie.

1. Meld u aan als gebruiker met toegang voor `sudo` tot de computer waarop u Tableau Server wilt installeren.
2. Navigeer naar de directory waar u het Tableau Server-installatiepakket naartoe hebt gekopieerd.
3. Gebruik de pakketbeheerder om het Tableau Server-pakket te installeren.
    
    Installeer niet op een locatie met een symbolische link of in een directory op een NFS-volume (Network File System).
    
    - Voer op RHEL-achtige distributies, waaronder CentOS, de volgende opdrachten uit, waarbij `<version>` is geformatteerd als major-minor-onderhoud (bijv.: `2019-2-5`):
        
        `sudo yum update`
        
        `sudo yum install tableau-server-<version>.x86_64.rpm`
        
        **Opmerking:** Wanneer u `yum` gebruikt om Tableau Server te installeren, worden alle afhankelijke pakketten automatisch gedownload en geïnstalleerd. Dit is de voorkeursmethode voor het installeren van Tableau. Als uw organisatie u niet toestaat om `yum` te gebruiken en u moet `rpm -i` gebruiken om te installeren, moet u ook alle afhankelijke pakketten afzonderlijk installeren.
    - Op Ubuntu voert u de volgende opdrachten uit, waarbij `<version>` is geformatteerd als major-minor-onderhoud (bijv.: `2019-2-5`):
        
        sudo apt-get update
        sudo apt-get upgrade
        sudo apt-get -y install gdebi-core
        sudo gdebi -n tableau-server-<version>\_amd64.deb
4. Navigeer naar de `scripts`\-directory:
    
    cd /opt/tableau/tableau\_server/packages/scripts.<version\_code>/
5. Voer het volgende script uit om TSM te starten:
    
    `sudo ./initialize-tsm --accepteula`
6. Nadat de initialisatie is voltooid, sluit u de terminalsessie:
    
    `exit` of `logout`

## Stap 2: Tableau Server activeren en registreren

Voordat u Tableau Server kunt configureren, moet u een licentie ervan activeren en registreren. Zie [Tableau Server activeren en registreren](https://help.tableau.com/current/server-linux/nl-nl/activate.htm) voor meer informatie.

1. Open een Bash-sessie en meld u aan met hetzelfde account dat u eerder hebt gebruikt om `initialize-tsm` uit te voeren.
2. Activeer de Tableau Server-licentie. Voer de volgende opdracht uit:
    
    `[tsm licenses](https://help.tableau.com/current/server-linux/nl-nl/cli_licenses_tsm.htm) activate -k <license_key>`
3. Registreer Tableau Server. Genereer een bewerkbare sjabloon door de volgende opdracht uit te voeren:
    
    `[tsm register](https://help.tableau.com/current/server-linux/nl-nl/cli_register_tsm.htm) --template > /path/to/registration_file.json`
4. Open een tekstbewerkingsprogramma, vul het registratiebestand in, sla het op en geef het door met de volgende opdracht:
    
    `[tsm register](https://help.tableau.com/current/server-linux/nl-nl/cli_register_tsm.htm) --file /path/to/registration_file.json`

## Stap 3: Het lokale identiteitenarchief configureren

U moet de identiteitenarchiefinstellingen configureren. Deze procedure vereenvoudigt de installatie door het identiteitenarchief in te stellen op lokale verificatie. Er worden standaard werkmapvoorbeelden geïnstalleerd. Zie [Initiële knooppuntinstellingen configureren](https://help.tableau.com/current/server-linux/nl-nl/config_general.htm) voor meer informatie over het aanpassen van deze standaardinstellingen.

- Geef het configuratiebestand door met de volgende opdracht:
    
    ``[tsm settings](https://help.tableau.com/current/server-linux/nl-nl/cli_settings_tsm.htm) import -f `/opt/tableau/tableau_server/packages/scripts.<version_code>/`config.json``

## Stap 4: De installatie voltooien

De laatste stappen van de installatie zijn het toepassen van de wijzigingen, het initialiseren en starten van TSM en het aanmaken van het beheerdersaccount. Meer details over deze stappen vindt u op [Initiële knooppuntinstellingen configureren](https://help.tableau.com/current/server-linux/nl-nl/config_general.htm).

1. Pas de configuraties toe die u in de vorige stappen hebt gemaakt. Voer de volgende opdracht uit:

`[tsm pending-changes](https://help.tableau.com/current/server-linux/nl-nl/cli_pending-changes.htm) apply`

3. Initialiseer en start Tableau Server. Voer de volgende opdracht uit:

`[tsm initialize](https://help.tableau.com/current/server-linux/nl-nl/cli_initialize_tsm.htm) --start-server --request-timeout 1800`

5. Maak een Tableau Server-beheerdersaccount aan. Voer de volgende opdracht uit:
    
    `tabcmd [initialuser](https://help.tableau.com/current/server-linux/nl-nl/tabcmd_cmd.htm#initialu) --server 'localhost:80' --username 'admin' --password '<password>'`
    
    Waarbij `'<password>'` een sterk wachtwoord is. Plaats het wachtwoord en andere argumenten tussen enkele aanhalingstekens.

Gebruik het `admin`\-account dat u hebt gemaakt om toegang te krijgen tot de beheerwebpagina's van Tableau Server. Zie [Aanmelden bij het beheergebied Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/sign_in_server_admin.htm).

## Stap 5: PostgreSQL-stuurprogramma's installeren

Om te valideren of Tableau Server correct is geïnstalleerd en correct werkt en om de ingebouwde beheerweergaven te controleren, moet u het PostgreSQL-stuurprogramma installeren.

1. Download PostgreSQL-stuurprogramma's vanaf de [pagina Stuurprogramma downloaden](https://www.tableau.com/nl-nl/support/drivers).
2. Kopieer het jar-bestand naar deze map (mogelijk moet u het handmatig maken): `/opt/tableau/tableau_driver/jdbc`.
3. TSM opnieuw starten:
    
    `tsm restart`
4. Als u wilt valideren dat de stuurprogramma's zijn geïnstalleerd, gaat u naar [Beheerweergaven](https://help.tableau.com/current/server-linux/nl-nl/adminview.htm) in Tableau Server.