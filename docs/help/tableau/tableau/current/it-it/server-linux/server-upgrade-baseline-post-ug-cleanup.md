---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b29bc5261fee1c175bbcf7899bdd9c45ee3fdef28ca0de0d5a9c073cf277272c
title: Pulizia dopo l’upgrade
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server-upgrade-baseline-post-ug-cleanup.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server-upgrade-baseline-post-ug-cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 01c57dc2f2bf07cc9718552ec8d1ae0df4fcda870aa2545b8d61c4eaebedd997
description: Uninstall the previous Tableau Server version after a successful upgrade.
---
[Passa al contenuto principale](#main-content)

# Pulizia dopo l’upgrade

Come descritto in [Funzionamento dell’upgrade di Tableau Server](https://help.tableau.com/current/server-linux/it-it/server-upgrade-how-upgrade-works.htm), il processo di upgrade di Tableau Server installa una nuova versione affiancata alla versione esistente. Ora che l’upgrade è stato completato e verificato, puoi rimuovere la versione precedente di Tableau Server per liberare spazio su disco. Si tratta di un passaggio facoltativo.

## Disinstallare la versione precedente

Utilizza questa procedura per liberare spazio su disco disinstallando i pacchetti delle versioni precedenti di Tableau Server dopo l’upgrade a una versione più recente.

1. Verifica la versione in uso di Tableau Server nel file environment.bash. Nel prompt dei comandi, digita:
    
    grep TABLEAU\_SERVER\_DATA\_DIR\_VERSION /etc/opt/tableau/tableau\_server/environment.bash
2. Stabilisci quali versioni del pacchetto di Tableau Server sono installate sul computer.
    
    - Per distribuzioni di tipo RHEL, incluso CentOS, esegui il seguente comando:
        
        yum list installed tableau-server"\*"
    - Su Ubuntu, esegui il seguente comando:
        
        apt list --installed tableau-server"\*"
3. Rimuovi il pacchetto di Tableau Server usando il gestore di pacchetti.
    
    - Per distribuzioni di tipo RHEL, incluso CentOS, esegui il seguente comando:
        
        sudo yum remove tableau-server-<version>.x86\_64
    - Su Ubuntu, esegui i seguenti comandi:
        
        ```
        sudo apt-get purge tableau-server-<version>
        ```