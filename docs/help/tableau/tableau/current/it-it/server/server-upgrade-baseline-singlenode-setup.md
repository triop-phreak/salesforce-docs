---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9dc716377c35142b8c3bae4e77dfcb209c28ebf0d044bcb86b7a79e2f8edbfd4
title: "Upgrade di un server singolo: eseguire il programma di installazione"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/server-upgrade-baseline-singlenode-setup.md
canonical_url: https://help.tableau.com/current/server/it-it/server-upgrade-baseline-singlenode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e03fc029146efb77709a4394cfea63221a8d4057a44d3ed221564500a1e5c419
description: Run Setup to upgrade a single-node Tableau Server installation.
---
[Passa al contenuto principale](#main-content)

# Upgrade di un server singolo: eseguire il programma di installazione

## Eseguire il programma di installazione

Segui la procedura seguente per aggiornare un’installazione di Tableau Server basata su un singolo nodo.

1. Accedi al computer con un account membro del gruppo di amministratori locali.
    
    **Nota:** se Tableau Server utilizza Active Directory/LDAP per l’autenticazione, al momento dell’accesso devi utilizzare un account di dominio. L’utilizzo di un account amministratore locale comporterà errori durante l’esecuzione dello script di upgrade.
2. Passa alla cartella in cui è stato copiato il programma di installazione di Tableau Server ed eseguilo.
3. Il programma di installazione controlla le risorse di sistema per verificare che il computer soddisfi i requisiti minimi e consigliati.
4. Il programma di installazione mostra la posizione in cui è installata la versione esistente e installa la nuova versione nella stessa posizione. Non puoi modificare il percorso.
5. Al termine dell’installazione, l’ultima pagina del programma di installazione indica che l’upgrade non è ancora completato. Per completarlo, devi eseguire uno script di upgrade, `upgrade-tsm`. Se Tableau Server è in esecuzione, lo script ti informerà e ti chiederà se desideri arrestarlo. Tableau Server deve essere arrestato per completare l’upgrade.
    
    **Nota:** se lo script di upgrade ha esito negativo, i dettagli sull’errore vengono visualizzati nella finestra di comando e puoi rieseguire lo script per provare a ripetere l’upgrade. Lo script viene riavviato dal punto in cui non è riuscito. Ciò consente di risparmiare tempo e facilita le operazioni se l’upgrade non riesce. Per maggiori informazioni, consulta [Upgrade non riuscito](https://help.tableau.com/current/server/it-it/trouble_install_upgrade.htm#CheckpointUpgradeTroubleshooting).
    
    Esegui lo script di upgrade in uno dei due modi possibili.
    
    - Dal programma di installazione:
        
        1. Seleziona Avvia automaticamente lo script di upgrade e fai clic su OK:
            
            ![Finestra di dialogo che indica che l’upgrade di Tableau Server è ancora in corso.](/tableau/current/it-it/server/it-it/Img/tsm-installer-win_wix-tsm-to-tsm-upgrade-final-runscript.png)
        2. Si aprirà una finestra di comando per lo script. Poiché hai effettuato la connessione come utente con diritti di amministratore locale, lo script verrà eseguito utilizzando le tue credenziali. Se viene richiesto, inserisci la tua password.
        
        Facendo clic su OK, viene chiusa la finestra di dialogo del programma di installazione. Se hai deselezionato l’opzione per avviare automaticamente lo script di upgrade, dovrai eseguire lo script manualmente dalla riga di comando.
    - Nella riga di comando:
        
        1. Sul nodo iniziale, apri un prompt dei comandi come amministratore.
            
            È necessario aprire una nuova finestra di comando perché il programma di installazione aggiorna il percorso per la nuova installazione.
        2. Passa alla cartella degli script per la nuova installazione.
            
            Per impostazione predefinita:
            
            `C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`
        3. Esegui lo script di upgrade:
            
            `upgrade-tsm`
            
            Poiché hai effettuato la connessione come utente con diritti di amministratore locale, lo script verrà eseguito utilizzando le tue credenziali. Se viene richiesto, inserisci la tua password. Puoi specificare un utente e una password diversi quando esegui lo script utilizzando le opzioni `--username` e `--password`.
            
            Per visualizzare tutte le opzioni per lo script `upgrade-tsm` , utilizza l’opzione `-h`:  
            `upgrade-tsm -h`
6. Avvia Tableau Server. Puoi eseguirlo dall’interfaccia Web di TSM o da un prompt dei comandi:
    
    - In TSM, fai clic su Tableau Server arrestato e su Avvia Tableau Server:
        
        ![Menu a discesa con l’opzione Avvia Tableau Server selezionata.](/tableau/current/it-it/server/it-it/Img/tsm-ui-start-server.png)
    - Da un prompt dei comandi:
        
        1. Apri un nuovo prompt dei comandi come amministratore.
        2. Inserisci questo comando:
            
            `tsm start`
            
            Se si verifica un errore di riconoscimento del comando, chiudi tutte le finestre di comando e apri un prompt dei comandi come amministratore.
7. Il processo di upgrade mantiene le cartelle nello stesso percorso. Puoi identificarle dal codice della versione. Ad esempio:
    
    `C:\Program Files\Tableau\Tableau Server\packages\`

Passa a [Verificare l’upgrade di Tableau Server](https://help.tableau.com/current/server/it-it/server-upgrade-baseline-verify-ug.htm).