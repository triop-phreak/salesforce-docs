---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 871aa9b0a9b3e1197a047208aac62e1cb56505342f4d1753856ab2e4d58ab43d
title: "Upgrade multi-nodo: eseguire il programma di installazione"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server-upgrade-baseline-multinode-setup.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server-upgrade-baseline-multinode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f687f37f779bfc9372717666f1f4d654d8c38c2b2a79d5b1dbe92ddcedc8bb43
description: Run Setup on the initial node during a multi-node Tableau Server upgrade.
---
[Passa al contenuto principale](#main-content)

# Upgrade multi-nodo: eseguire il programma di installazione

## Eseguire il programma di installazione

1. Accedi come utente con accesso sudo al nodo iniziale del cluster.
2. Passa alla directory in cui hai copiato il pacchetto `.rpm` o `.deb` Tableau Server.
3. Utilizza il gestore di pacchetti per installare il pacchetto di Tableau Server.
    
    È necessario installare la nuova versione nello stesso percorso della versione esistente. Il percorso di installazione deve essere lo stesso in tutti i nodi. Non eseguire l’installazione in una posizione utilizzando un collegamento simbolico o in una directory in un volume NFS (Network File System).
    
    - Nelle distribuzioni RHEL-like, tra cui CentOS, puoi installare Tableau in una posizione non predefinita.
        
        - **Posizione predefinita**: per eseguire l’installazione nella posizione non predefinita (`/opt/tableau/tableau_server`), esegui i seguenti comandi, dove `<version>` è nel formato principale-secondaria-manutenzione (ad esempio: `2025-3-5`):
            
            `sudo yum update`
            
            `sudo yum install tableau-server-<version>.x86_64.rpm`
        - **Posizione non predefinita**: per eseguire l’installazione in una posizione non predefinita, devi utilizzare `rpm -i`. Dovrai inoltre installare tutti i pacchetti dipendenti. Consulta la nota sotto riportata.
            
            Esegui questo comando:
            
            sudo rpm -i --prefix /preferred/install/path tableau-server.rpm
        
        **Nota:** quando si utilizza `yum` per installare Tableau Server, tutti i pacchetti dipendenti vengono scaricati e installati automaticamente. Questo è il metodo consigliato per l’installazione di Tableau. Se desideri eseguire l’installazione in una posizione non predefinita oppure la tua azienda non consente l’utilizzo di `yum` e devi effettuare l’installazione tramite, `rpm -i`dovrai installare anche tutti i pacchetti dipendenti separatamente. Per informazioni sull’installazione dei pacchetti dipendenti, consulta [Installazione di Tableau Server su un computer air gapped con Linux](https://help.tableau.com/current/server-linux/it-it/install_air_gapped.htm#InstallAirgap).
    - In Ubuntu, esegui i seguenti comandi, dove `<version>` è nel formato principale-secondaria-manutenzione (ad esempio: `2019-2-5`):
        
        sudo apt-get update
        sudo apt-get upgrade
        sudo apt-get -y install gdebi-core
        sudo gdebi -n tableau-server-<version>\_amd64.deb

Passa a [Upgrade multi-nodo: eseguire il programma di installazione in ogni nodo](https://help.tableau.com/current/server-linux/it-it/server-upgrade-baseline-multinode-setup-add-nodes.htm).