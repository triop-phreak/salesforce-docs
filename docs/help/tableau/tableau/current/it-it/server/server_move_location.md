---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a614cbfc558c59eb8d6fa7ae642561cb702fed2d64daf491b7fdffc92dd64119
title: Spostare Tableau Server in un’altra unità
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/server_move_location.md
canonical_url: https://help.tableau.com/current/server/it-it/server_move_location.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c45781c0c97b67e689b77a1f8873cc25f57250c1d455ce77802e66d81fa6b3c1
description: Move Tableau Server to another drive on Windows.
---
[Passa al contenuto principale](#main-content)

# Spostare Tableau Server in un’altra unità

Per impostazione predefinita, Tableau Server su Windows viene installato nell’unità di sistema (generalmente C:\\). Ciò significa che tutti i file di programma e i file di dati vengono installati in tale unità. Nel caso in cui tu debba spostare Tableau Server su un’altra unità (se un nuovo criterio richiede che i dati dell’applicazione non siano presenti sull’unità di sistema, ad esempio, oppure stai esaurendo spazio sull’unità originale), puoi farlo seguendo la procedura seguente. I passaggi sono esempi di uno spostamento di Tableau Server da un’unità all’altra dello stesso computer e potrebbero non corrispondere esattamente all’installazione e alla configurazione. Per istruzioni sullo spostamento di Tableau Server su un nuovo computer, vedi [Migrazione a nuovo hardware](https://help.tableau.com/current/server/it-it/upgrade_migrate.htm).

## Prima di iniziare

Prima di iniziare, verifica di:

- Disporre di un backup corrente dei dati e delle risorse dell’installazione esistente, nonché di un’esportazione delle impostazioni. Ne avrai bisogno per ripristinare l’installazione di Tableau Server nella nuova unità. Per maggiori informazioni sulla creazione di un backup, consulta [Eseguire un backup completo e ripristinare Tableau Server](https://help.tableau.com/current/server/it-it/backup_restore.htm).
    
    Puoi eseguire il ripristino solo da un backup che ha lo stesso tipo di archivio identità del server in esecuzione. Ad esempio, un backup da un server che utilizza l’autenticazione locale può essere ripristinato su un Tableau Server inizializzato con autenticazione locale, ma un backup da un server che utilizza l’autenticazione Active Directory non può essere ripristinato su un server inizializzato con autenticazione locale.
- Disporre di credenziali amministrative per il Tableau Server computer. Qui è dove lavorerai e dovrai essere connesso al computer come amministratore.
- Disporre di una copia del programma di installazione per la versione Tableau Server in corso di spostamento. Ne avrai bisogno per eseguire l’installazione di Tableau Server nella nuova unità.
- Conoscere i metodi di autenticazione utilizzati dall’installazione corrente. Ad esempio, se Tableau Server è configurato per SSL, SAML o Kerberos, dovrai eseguire il backup del certificato correlato o dei file keytab separatamente e quindi copiarli nella nuova unità dopo la reinstallazione di Tableau Server.
- Conoscere e comprendere eventuali impostazioni e configurazioni iniziali dei nodi nell’installazione corrente.

Quando sarai pronto a spostare Tableau Server su un’altra unità e avrai eseguito il backup completo dei dati e di tutte le risorse e salvato i file in una posizione sicura su un computer diverso:

1. Apri un prompt dei comandi come amministratore sul computer iniziale di Tableau Server.
2. Passa alla directory degli script (Per impostazione predefinita:`C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`) ed esegui lo script obliterate per rimuovere completamente Tableau Server dal computer:
    
    tableau-server-obliterate.cmd -a -y -y -y
3. Riavvia il computer.
4. Installa Tableau Server nella nuova unità. A tale scopo, esegui il programma di installazione. Per informazioni dettagliate, vedi [Installare TSM](https://help.tableau.com/current/server/it-it/setup.htm).
5. Attiva e registra Tableau Server. Vedi [Attivare e registrare Tableau Server](https://help.tableau.com/current/server/it-it/activate.htm).
    
    Al termine del processo di installazione verrà aperta una finestra del browser e ti verrà chiesto di creare un utente amministrativo iniziale. Chiudei questa impostazione senza creare l’utente.
6. Configurazione delle impostazioni iniziali dei nodi. Vedi [Configurare le impostazioni iniziali dei nodi](https://help.tableau.com/current/server/it-it/config_general.htm)
7. Copia il file di backup _.tsbak_ nella posizione specificata dalla variabile `basefilepath.backuprestore`. Per impostazione predefinita, è: `` `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\backups\` ``
    
    **Nota:** puoi modificare il percorso del file di backup. Per maggiori informazioni, consulta [Percorsi dei file di tsm](https://help.tableau.com/current/server/it-it/cli_default_filepaths_tsm.htm).
8. Apri un prompt dei comandi come amministratore.
9. Arresta Tableau Server:
    
    `tsm stop`
10. Ripristina il tuo backup dei dati di Tableau Server e le risorse salvate in precedenza. Sono inclusi il ripristino del database e le eventuali risorse da ripristinare manualmente, oltre all’importazione delle impostazioni esportate dall’installazione originale.
    
    Per i dettagli, vedi [Ripristino della funzionalità core di Tableau Server](https://help.tableau.com/current/server/it-it/backup_restore.htm#Restorin).
11. Avvia Tableau Server:
    
    tsm start

## Attivazione dei codici prodotto per Tableau Server

Puoi attivare lo stesso codice prodotto di Tableau Server per un massimo di tre volte. In questo modo puoi testare Tableau Server (in ambienti sandbox o QA, ad esempio), nonché utilizzare Tableau in produzione. Per ottimizzare le attivazioni, devi disattivare il codice prodotto quando rimuovi Tableau Server da un computer, a meno che non reinstalli Tableau sullo stesso computer. In questo modo puoi utilizzare l’attivazione in un computer diverso. Se ad esempio sposti Tableau Server da una macchina virtuale o un computer a un altro, disattiva il codice prodotto, quindi rimuovi Tableau dal computer originale. Quando installi Tableau nel nuovo computer, puoi attivare la chiave senza conflitti. Se utilizzi la gestione delle licenze basata su ruoli, assicurati di attivare un codice Creator o Explorer. In caso contrario, potresti perdere l’accesso come amministratore a Tableau. Se rimuovi Tableau Server per reinstallarlo nello stesso computer, non è necessario disattivare la chiave. Quando viene reinstallato, Tableau userà la chiave. Se, ad esempio, stai spostando Tableau da un’unità in un computer in un’unità diversa nello stesso computer. Per informazioni su come disattivare un codice prodotto, vedi [Disattivazione delle licenze tsm](https://help.tableau.com/current/server/it-it/cli_licenses_tsm.htm#TSMDeactivate).

Quando rimuovi Tableau Server utilizzando lo script obliterate, puoi scegliere di disattivare ed eliminare le informazioni del codice prodotto utilizzando uno switch "`-l`". In questo modo, verranno disattivate e rimosse tutte le informazioni relative alle informazioni di licenza Tableau, incluso Tableau Desktop se già installato. Se sai di voler disattivare la chiave, ti consigliamo di disattivarla _prima_ di eseguire lo script. Per maggiori informazioni, consulta [Rimuovere Tableau Server dal computer](https://help.tableau.com/current/server/it-it/remove_tableau.htm).