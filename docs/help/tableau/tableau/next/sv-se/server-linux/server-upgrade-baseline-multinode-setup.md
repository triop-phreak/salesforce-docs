---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 176e4b3ea5503351d814a87f64900d07d82f167fe46cad664ffada201ea2883d
title: Uppgradering av flera noder – Kör installationsprogrammet
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/server-upgrade-baseline-multinode-setup.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/server-upgrade-baseline-multinode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d9737a08f1605b6e277b5dfb5c5617184de4a8f1e4a27b70844a5bbb2d485c78
description: Run Setup on the initial node during a multi-node Tableau Server upgrade.
---
[Hoppa till huvudinnehåll](#main-content)

# Uppgradering av flera noder – Kör installationsprogrammet

## Kör installationsprogrammet

1. Logga in som användare med sudo-åtkomst till den inledande noden i klustret.
2. Gå till katalogen dit du kopierade `.rpm`\- eller `.deb`Tableau Server\-paketet.
3. Använd pakethanteraren för att installera Tableau Server-paketet.
    
    Du måste installera den nya versionen på samma plats som den befintliga. Installationsplatsen måste vara densamma på alla noder. Installera inte till en plats med en symbolisk länk eller till en mapp på en NFS-volym (Network File System).
    
    - På RHEL-liknande distributioner inklusive CentOS, har du möjlighet att installera Tableau på en icke-standardplats.
        
        - **Standardplats** – För att installera till standardplatsen (`/opt/tableau/tableau_server`) kör du följande kommandon där `<version>` formateras som större-mindre-underhåll: `2025-3-5`):
            
            `sudo yum update`
            
            `sudo yum install tableau-server-<version>.x86_64.rpm`
        - **Icke-standardplats**—För att installera på en plats som inte är standard måste du använda `rpm -i`. Du måste också installera alla beroende paket. Se anteckningen nedan.
            
            Kör följande kommando:
            
            sudo rpm -i --prefix /preferred/install/path tableau-server.rpm
        
        **Obs!** När du använder `yum` för att installera Tableau Server laddas alla beroende paket ned och installeras automatiskt. Detta är den föredragna installationsmetoden för Tableau. Om du vill installera på en icke-standardplats, eller om din organisation inte vill låta dig använda `yum` och du måste installera med `rpm -i` måste du också installera alla beroende paket separat. Information om att installera beroende paket hittar du på [Installera Tableau Server på en frånkopplad dator som kör Linux](https://help.tableau.com/v0.0/server-linux/sv-se/install_air_gapped.htm#InstallAirgap).
    - Kör följande kommandon på Ubuntu, där `<version>` formateras som större-mindre-underhåll (t.ex: `2019-2-5`):
        
        sudo apt-get update
        sudo apt-get upgrade
        sudo apt-get -y install gdebi-core
        sudo gdebi -n tableau-server-<version>\_amd64.deb

Fortsätt till [Uppgradering av flera noder -- Kör installationsprogrammet på varje nod](https://help.tableau.com/v0.0/server-linux/sv-se/server-upgrade-baseline-multinode-setup-add-nodes.htm).