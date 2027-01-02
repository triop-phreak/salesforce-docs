---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e6c3b3c7126db533bd7eeab4c6812a0df5954740a5c36161f523fad4389b307c
title: Upgrade van meerdere knooppunten -- Set-up uitvoeren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server-upgrade-baseline-multinode-setup.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server-upgrade-baseline-multinode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b3873812297b2585d26ae07132009e3b0e4d956da26645e80f95fa73778d17af
description: Run Setup on the initial node during a multi-node Tableau Server upgrade.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Upgrade van meerdere knooppunten -- Set-up uitvoeren

## Set-up uitvoeren

1. Log in als gebruiker met sudo-toegang tot het eerste knooppunt in het cluster.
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

Ga door naar [Upgrade van meerdere knooppunten -- Set-up uitvoeren op elk knooppunt](https://help.tableau.com/current/server-linux/nl-nl/server-upgrade-baseline-multinode-setup-add-nodes.htm).