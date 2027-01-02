---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0a48c01560161e9f949fcfe127c35fdc0eaba82f82b445c0e7a75f083b231684
title: "Upgrade multi-nodo: eseguire lo script di upgrade"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server-upgrade-baseline-multinode-run-script.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server-upgrade-baseline-multinode-run-script.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 472a03aae8d45d0c3cc8f35675de594cb6001f3d139bacd045756b8ea83bc59c
description: Run the upgrade script during a multi-node Tableau Server upgrade.
---
[Passa al contenuto principale](#main-content)

# Upgrade multi-nodo: eseguire lo script di upgrade

**Nota importante:** per gli ambienti che utilizzano l’autenticazione Active Directory, l’account che esegue lo script di upgrade deve essere un utente di dominio. Questo utente deve inoltre essere membro del gruppo di amministratori locali del nodo iniziale. L’esecuzione dello script con un account locale che non fa parte del dominio genera un errore di comunicazione di Active Directory.

## Eseguire lo script di upgrade

1. Dopo aver installato la nuova versione su _ogni nodo del cluster_, esegui lo script di upgrade sul nodo iniziale.
    
    Se Tableau Server non è stato arrestato quando si esegue lo script, lo script segnalerà il problema e offrirà la possibilità di arrestare il server. Puoi anche scegliere di arrestare il server prima di eseguire lo script utilizzando il comando `tsm stop`. Tableau Server deve essere arrestato per completare l’upgrade.
    
    Le opzioni da includere dipendono dalla versione a cui stai eseguendo l’aggiornamento:
    
    - Versione 2019.3 o successiva:
        
        `sudo` `/opt/tableau/tableau_server/packages/scripts.<version_code>/``upgrade-tsm --accepteula`
        
        dove `<version_code>` è la forma estesa della nuova versione a cui stai eseguendo l’aggiornamento, ad esempio `scripts.20183.18.1128.2033`.
        
        A partire dalla versione 2019.3.0, quando esegui l’aggiornamento dalla 2019.2.x o successiva, lo script viene eseguito utilizzando l’account con cui hai effettuato l’accesso. Se viene richiesto, inserisci la tua password. Per maggiori informazioni, consulta [Cosa è cambiato - Cose da sapere prima dell’aggiornamento](https://help.tableau.com/current/server-linux/it-it/upgrade_know_before.htm#NoPasswordUpgrade-19-3). Puoi specificare un altro utente con autorizzazioni amministrative utilizzando l’opzione `-u` e specificando un utente con autorizzazioni amministrative sul computer in cui è installato il nodo iniziale. Verrà richiesta la password per l’utente amministratore.
    - Dalla versione 2018.1 alla versione 2019.2.x:
        
        `sudo` `/opt/tableau/tableau_server/packages/scripts.<version_code>/``upgrade-tsm -u <system_admin> --accepteula`
        
        dove `<version_code>` è la forma estesa della nuova versione a cui stai eseguendo l’aggiornamento, ad esempio `scripts.20183.18.1128.2033`, e <`system_admin`\> è un utente con autorizzazioni amministrative per il computer in cui è installato il nodo iniziale. Verrà richiesta la password per l’utente amministratore.
        
        L’opzione `-u` è stata aggiunta a partire dalla versione 2018.1. Per maggiori informazioni, consulta [Cosa è cambiato - Cose da sapere prima dell’aggiornamento](https://help.tableau.com/current/server-linux/it-it/upgrade_know_before.htm#2018-1-upgrade-tsm).
    
    Per visualizzare tutte le opzioni disponibili per lo script `upgrade-tsm`, utilizza l’opzione `-h`. Ad esempio: 
    
    `sudo` `/opt/tableau/tableau_server/packages/scripts.<version_code>/``upgrade-tsm -h`
2. Dopo aver completato l’upgrade, esci dalla sessione del terminale ed effettua nuovamente l’accesso. In questo modo, la tua sessione utilizzerà la versione aggiornata di TSM.
3. Avvia Tableau Server:
    
    `tsm start`

Passa a [Verificare l’upgrade di Tableau Server](https://help.tableau.com/current/server-linux/it-it/server-upgrade-baseline-verify-ug.htm).