---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 31285e9fe273165f8393a0495cfdf014d90083f6bb86bb1b506a29cb9a07f186
title: Eseguire la migrazione delle connessioni virtuali
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/guides/migration/cloud_migration_part2-5.md
canonical_url: https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part2-5.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a2a91cba0e802892ec380231190dc4f2a18c64f2987e801e2bd17effe74ba550
description: Sei nella Guida alla migrazione manuale di Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Eseguire la migrazione delle connessioni virtuali

Sei nella [Guida alla migrazione manuale di Tableau Cloud.](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm) Questa guida descrive come eseguire la migrazione manuale delle distribuzioni di Tableau Server con meno di 100 utenti a Tableau Cloud.

Se la tua organizzazione utilizza connessioni virtuali in Tableau Server, devi eseguirne la migrazione prima di procedere. Se non sono configurate connessioni virtuali per Tableau Server, salta questa procedura.

La migrazione delle connessioni virtuali da Tableau Server a Tableau Cloud è un processo manuale. Devi ricreare la connessione virtuale (o l’origine dati pubblicata e la connessione virtuale) sul sito Tableau Cloud, sostituire l’origine dati in ogni cartella di lavoro con la nuova connessione virtuale, quindi copiare/incollare eventuali formule di calcolo dall’origine dati della cartella di lavoro originale in quella aggiornata.

**Fase 1. Ricreare e testare la connessione virtuale in Tableau Cloud**

Vedi [Creare una connessione virtuale](https://help.tableau.com/current/online/it-it/dm_vconn_create_conn.htm).

**Fase 2. Ricreare le origini dati pubblicate create con la connessione virtuale**

Dovrai ricreare tutte le origini dati pubblicate che utilizzano le connessioni virtuali:

1. Segui la procedura in [Utilizzare una connessione virtuale](https://help.tableau.com/current/online/it-it/dm_vconn_use.htm).
2. [Crea un’origine dati pubblicata](https://help.tableau.com/current/pro/desktop/it-it/publish_datasources.htm) in Tableau Cloud in modo che rispecchi esattamente l’origine dati originale di Tableau Server. I seguenti dettagli devono corrispondere:
    - Tutti i campi nell’origine dati originale devono essere presenti nella nuova origine dati
    - Nomi dei campi: anche la distinzione tra maiuscole e minuscole deve corrispondere
    - La misura e la dimensione devono essere mappate dai campi originali a quelli nuovi
    - Impostazioni predefinite dei campi. Vedi [Modificare le impostazioni predefinite per i campi](https://help.tableau.com/current/pro/desktop/it-it/datafields_fieldproperties.htm).
3. Prendi nota se è richiesto Tableau Bridge per l’origine dati.

**Fase 3. Aggiornare le cartelle di lavoro per sostituire le origini dati precedenti**

Esegui questa procedura da Tableau Desktop per ogni cartella di lavoro di cui desideri eseguire la migrazione a Tableau Cloud:

1. Accedi a Tableau Server, passa alla cartella di lavoro di cui stai eseguendo la migrazione, quindi scarica la cartella di lavoro.
2. All’interno della cartella di lavoro seleziona **File > Chiudi**. Non chiudere Tableau Desktop.
3. Disconnettiti da Tableau Server: **Server > Accesso effettuato a http://example > Disconnetti**. Verrà visualizzato un avviso relativo alla disconnessione durante la connessione a Tableau Server. Fai clic su **OK**.
4. Accedi a Tableau Cloud: **Server > Accedi > Tableau Cloud**.
5. Dalla schermata iniziale di Tableau Desktop, seleziona il file della cartella di lavoro per aprirlo di nuovo.
    
    Verranno visualizzati due messaggi di errore _Impossibile completare l’azione_. Chiudi i messaggi di errore. All’apertura del foglio di lavoro, verrà visualizzato il messaggio _Foglio di lavoro non disponibile_. Non modificare la connessione dalla finestra principale.
6. Se hai già creato una nuova origine dati pubblicata, procedi con la fase 8. In caso contrario, aggiorna l’origine dati accedendo a **Dati > Nuova origine dati**.
    
    - Passa alla nuova connessione virtuale creata per questa cartella di lavoro, quindi fai clic su **Connetti**.
    - Apri la cartella di lavoro originale di Tableau Server e copia le formule. Incolla le formule nella cartella di lavoro aggiornata in Tableau Cloud.
7. Crea una nuova origine dati che corrisponda esattamente all’origine dati precedente. I nomi dei campi devono corrispondere esattamente.
8. Sostituisci l’origine dati: nella scheda Dati fai clic con il pulsante destro del mouse sull’origine dati appena creata, quindi scegli **Sostituisci origine dati**. In **Sostituisci origine dati** specifica l’origine corretta nel selettore **Sostituisci**, quindi fai clic su **OK**.
9. Fai clic con il pulsante destro del mouse sull’origine dati precedente, quindi scegli **Chiudi**.
10. Per pubblicare le origini dati:
    - Separatamente in Tableau Cloud, seleziona **Pubblica > Origine dati > Nome origine dati**.
    - Incorporate nella cartella di lavoro, seleziona **Pubblica > Cartella di lavoro**.

## Flusso di lavoro della migrazione

Questa guida è organizzata secondo un processo in più fasi per la migrazione a Tableau Cloud:

1. [Pianificare la migrazione](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part1.htm)
2. [Creare e configurare un sito di Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part2.htm)
3. **Ti trovi qui**: Eseguire la migrazione delle connessioni virtuali
4. [Eseguire la migrazione di origini dati, cartelle di lavoro e flussi di Prep in Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part3.htm#clou)
5. [Ricreare le pianificazioni di aggiornamento per Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part4.htm)
6. [Configurare le autorizzazioni e l’accesso ai contenuti per gli utenti migrati](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part5.htm)
7. [Aggiungere gli utenti rimanenti a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part6.htm)
8. [Elenco di controllo per la migrazione degli utenti finali](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part7.htm)