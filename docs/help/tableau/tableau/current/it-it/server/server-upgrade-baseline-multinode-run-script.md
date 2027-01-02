---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 088f5319b977b17617eb9318c2dd14fd63755ceb9e49799f61d276e1445e5005
title: "Upgrade multi-nodo: eseguire lo script di upgrade"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/server-upgrade-baseline-multinode-run-script.md
canonical_url: https://help.tableau.com/current/server/it-it/server-upgrade-baseline-multinode-run-script.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2b2dba033ef76da45e18b5163d5a0f053df9c70674db283cc58cddbdc5240123
description: Run the upgrade script during a multi-node Tableau Server upgrade.
---
[Passa al contenuto principale](#main-content)

# Upgrade multi-nodo: eseguire lo script di upgrade

**Nota importante:** per gli ambienti che utilizzano l’autenticazione Active Directory, l’account che esegue lo script di upgrade deve essere un utente di dominio. Questo utente deve inoltre essere membro del gruppo di amministratori locali del nodo iniziale. L’esecuzione dello script con un account locale che non fa parte del dominio genera un errore di comunicazione di Active Directory.

## Eseguire lo script di upgrade

1. Dopo aver installato la nuova versione su _ogni nodo del cluster_, esegui lo script di upgrade sul nodo iniziale. Se Tableau Server è in esecuzione, lo script ti informerà e ti chiederà se desideri arrestarlo. Tableau Server deve essere arrestato per eseguire lo script di upgrade.
    
    Se la schermata finale dell’installazione è ancora aperta, puoi selezionare Esegui automaticamente lo script di upgrade. Verrà aperta una finestra di comando per l’esecuzione dello script. In alternativa, esegui lo script direttamente dal prompt dei comandi.
    
    **Nota:** se lo script di upgrade ha esito negativo, i dettagli sull’errore vengono visualizzati nella finestra di comando e puoi rieseguire lo script per provare a ripetere l’upgrade. Lo script viene riavviato dal punto in cui non è riuscito. Ciò consente di risparmiare tempo e facilita le operazioni se l’upgrade non riesce. Per maggiori informazioni, consulta [Upgrade non riuscito](https://help.tableau.com/current/server/it-it/trouble_install_upgrade.htm#CheckpointUpgradeTroubleshooting).
    
    - Per eseguire lo script di upgrade dal programma di installazione:
        
        1. Seleziona Avvia automaticamente lo script di upgrade e fai clic su OK:
            
            ![Finestra di dialogo che indica che l’upgrade di Tableau Server è ancora in corso.](/tableau/current/it-it/server/it-it/Img/tsm-installer-win_wix-tsm-to-tsm-upgrade-final-runscript.png)
        2. Si aprirà una finestra di comando per lo script. Poiché hai effettuato la connessione come utente con diritti di amministratore locale, lo script verrà eseguito utilizzando le tue credenziali. Se viene richiesto, inserisci la tua password.
        
        Facendo clic su OK, viene chiusa la finestra di dialogo del programma di installazione. Se hai deselezionato l’opzione per avviare automaticamente lo script di upgrade, dovrai eseguire lo script manualmente dalla riga di comando.
    - Per eseguire lo script di upgrade da un prompt dei comandi:
        
        1. Apri un prompt dei comandi come amministratore.
            
            È necessario aprire una nuova finestra di comando perché il programma di installazione aggiorna il percorso per la nuova installazione.
        2. Passa alla directory degli script per la nuova versione appena installata.
            
            Per impostazione predefinita:
            
            `C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`
        3. Esegui lo script di upgrade:
            
            `upgrade-tsm`
            
            Poiché hai effettuato la connessione come utente con diritti di amministratore locale, lo script verrà eseguito utilizzando le tue credenziali. Se viene richiesto, inserisci la tua password. Puoi specificare un utente e una password diversi utilizzando le opzioni `--username` e `--password`.
            
            Per visualizzare tutte le opzioni per lo script di upgrade-tsm, utilizza l’opzione `-h`:
            
            `upgrade-tsm -h`
        
        Il completamento dello script di upgrade richiederà un certo tempo.
2. Al termine delle operazioni dello script di upgrade, avvia Tableau Server. Puoi eseguirlo dall’interfaccia Web di TSM o da un prompt dei comandi:
    
    - In TSM, fai clic su Tableau Server arrestato e su Avvia Tableau Server:
        
        ![Menu a discesa con l’opzione Avvia Tableau Server selezionata.](/tableau/current/it-it/server/it-it/Img/tsm-ui-start-server.png)
    - Da un prompt dei comandi:
        
        1. Apri un nuovo prompt dei comandi come amministratore.
        2. Inserisci questo comando:
            
            `tsm start`

Passa a [Verificare l’upgrade di Tableau Server](https://help.tableau.com/current/server/it-it/server-upgrade-baseline-verify-ug.htm).