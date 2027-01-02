---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a25c3d2143adae5df467c1824227c1d7b96d0be9820d1c3d5f504d3d00c78413
title: Upgrade van één server -- Set-up uitvoeren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server-upgrade-baseline-singlenode-setup.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server-upgrade-baseline-singlenode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 46e29bf42569ba1e1d189924f977381d7e52ddd6e41a81d61dd41d18e4aebc87
description: Run Setup to upgrade a single-node Tableau Server installation.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Upgrade van één server -- Set-up uitvoeren

## Set-up uitvoeren

Voer deze stappen uit om een installatie met één knooppunt van Tableau Server te upgraden.

1. Log in als gebruiker met sudo-toegang tot de computer waarop u een upgrade uitvoert.
2. Navigeer naar de directory waarnaar u het pakket `.rpm` of `.deb`Tableau Server hebt gekopieerd.
3. Gebruik de pakketbeheerder om het Tableau Server-pakket te installeren.
    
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
4. Voer het upgrade-script uit.
    
    Als Tableau Server niet is gestopt wanneer u het script uitvoert, laat het script u dat weten en biedt het aan om de server te stoppen. U kunt er ook voor kiezen om de server te stoppen voordat u het script uitvoert met behulp van de opdracht `tsm stop`. Tableau Server moet worden gestopt om de upgrade te voltooien.
    
    sudo /opt/tableau/tableau\_server/packages/scripts.<version\_code>/upgrade-tsm --accepteula
    
    waarbij `<version_code>` de lange vorm is van de nieuwe versie waarnaar u een upgrade uitvoert, bijvoorbeeld `scripts.20183.18.1128.2033`.
    
    Wanneer u een upgrade uitvoert, wordt het script uitgevoerd met gebruik van het account waarmee u bent ingelogd. Voer uw wachtwoord in als u hierom wordt gevraagd. Zie [Wat is er veranderd – Wat u moet weten voordat u een upgrade uitvoert](https://help.tableau.com/current/server-linux/nl-nl/upgrade_know_before.htm#NoPasswordUpgrade-19-3) voor meer informatie. U kunt een andere gebruiker met beheerdersrechten opgeven met behulp van de optie `-u` en een gebruiker met beheerdersrechten opgeven op de computer waarop het eerste knooppunt is geïnstalleerd. U wordt gevraagd om het wachtwoord voor de beheerder.
    
    Om alle beschikbare opties voor het script `upgrade-tsm` te zien, gebruikt u de optie `-h`. Bijvoorbeeld: 
    
    sudo /opt/tableau/tableau\_server/packages/scripts.<version\_code>/upgrade-tsm -h
5. Nadat de upgrade is voltooid, sluit u de terminalsessie en logt u opnieuw in. Hierdoor weet u zeker dat uw sessie de bijgewerkte TSM-versie gebruikt.
6. Tableau Server starten:
    
    `tsm start`

Ga door naar [Tableau Server-upgrade verifiëren](https://help.tableau.com/current/server-linux/nl-nl/server-upgrade-baseline-verify-ug.htm).