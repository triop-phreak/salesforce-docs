---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c4b02d5c716891f7e2a19a0f832894febe984a6ed0370260ead3cd4b674e3542
title: Configurare un sito per le sottoscrizioni
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/subscribe.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/subscribe.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5f1ffb2fcf65e8a06320206f3abd0d6d23b7e8dcc2dd48a564a02d23edb4ccb6
description: Set up a Tableau Server site for view and workbook subscriptions.
---
[Passa al contenuto principale](#main-content)

# Configurare un sito per le sottoscrizioni

Quando gli utenti eseguono la sottoscrizione a una cartella di lavoro o a una vista, uno snapshot della vista viene inviato loro tramite e-mail in base a una pianificazione, in modo che possano visualizzare gli aggiornamenti più recenti senza dover accedere a Tableau Server. Gli amministratori, i responsabili di progetto con i ruoli del sito appropriati e i proprietari del contenuto hanno la possibilità di sottoscrivere altri utenti alle cartelle di lavoro e alle viste. Per maggiori informazioni, consulta [Eseguire la sottoscrizione alle viste](https://help.tableau.com/current/pro/desktop/it-it/subscribe_user.htm).

**Nota:** per creare e ricevere le sottoscrizioni, gli utenti devono accedere a database e viste correlati. Per maggiori dettagli, vedi [questo elenco di requisiti](https://help.tableau.com/current/server-linux/it-it/subscribe_alert_access.htm).

Stai cercando Tableau Server su Windows? Vedi [Configurare un server per le sottoscrizioni](https://help.tableau.com/current/server/it-it/subscribe.htm "Apre l’argomento in una nuova scheda del browser").

## Prerequisito: configurare il server per l’invio di e-mail di sottoscrizione

Per poter abilitare le sottoscrizioni per un sito, devi completare la procedura per abilitare le sottoscrizioni sul server. Segui i passaggi descritti in questi argomenti per configurare le sottoscrizioni sul server.

1. [Configurare l’impostazione SMTP](https://help.tableau.com/current/server-linux/it-it/config_smtp.htm)
2. [Configurare la notifica degli eventi del server](https://help.tableau.com/current/server-linux/it-it/email.htm)

## Abilitare le sottoscrizioni

Dopo aver configurato le notifiche di eventi SMTP e server, puoi abilitare gli sottoscrizioni.

Per abilitare le sottoscrizioni:

1. Accedi a Tableau Server come amministratore del server.
2. Vai alla scheda Generale della pagina Impostazioni del sito che vuoi configurare per le sottoscrizioni:
    
    - Se hai un solo sito, nel pannello di navigazione laterale fai clic su Impostazioni e quindi su Generale.
    - Se hai più siti, seleziona il sito da configurare, fai clic su Impostazioni e quindi su Generale.
3. Scorri fino a Sottoscrizioni e seleziona le opzioni di sottoscrizione per gli utenti.
    
    **Nota:** le opzioni di sottoscrizione sono visibili solo dopo che l’amministratore di TSM ha abilitato l’opzione di configurazione a livello di server, Consenti agli utenti di ricevere e-mail per le viste alle quali hanno sottoscritto. Per maggiori informazioni, consulta [Configurare la notifica degli eventi del server](https://help.tableau.com/current/server-linux/it-it/email.htm).
    
    1. Seleziona Consenti agli utenti di sottoscrivere cartelle di lavoro e viste
    2. (Facoltativo) Per consentire ai proprietari dei contenuti di sottoscrivere altri utenti ai propri contenuti, seleziona Consenti ai proprietari dei contenuti di sottoscrivere altri utenti.
    3. (Facoltativo) Per consentire agli utenti di includere allegati con le proprie sottoscrizioni, seleziona Consenti agli utenti di aggiungere allegati alle viste sottoscritte. Questa opzione non sarà disponibile se l’amministratore di TSM non ha abilitato gli allegati in TSM. Per maggiori informazioni, consulta [Configurare la notifica degli eventi del server](https://help.tableau.com/current/server-linux/it-it/email.htm).
4. (Facoltativo) Scorri fino a Impostazioni e-mail.
    
    1. Inserisci un Indirizzo e-mail Da, che verrà visualizzato come indirizzo "Da" nei messaggi e-mail.
    2. Inserisci un Piè di pagina e-mail per i messaggi e-mail.
        
        L’indirizzo "Da" e il piè di pagina del messaggio di un sito vengono utilizzati anche nei messaggi e-mail per gli [avvisi basati sui dati](https://help.tableau.com/current/server-linux/it-it/data_alerts_admin.htm).
5. (Facoltativo) Scorri fino a Etichette dei dati a visibilità elevata nelle sottoscrizioni delle viste e delle cartelle di lavoro e seleziona Includi gli avvisi sulla qualità e le etichette della sensibilità a visibilità elevata nelle e-mail di sottoscrizione delle viste e delle cartelle di lavoro. Nelle versioni precedenti, scorri fino a Avvisi sulla qualità dei dati nelle sottoscrizioni e seleziona Includi gli avvisi sulla qualità dei dati nelle e-mail di sottoscrizione.
    
    **Nota:** gli avvisi sulla qualità dei dati nelle e-mail di sottoscrizione sono visibili solo quando Tableau Catalog è abilitato. Per maggiori informazioni, consulta [Abilitare Tableau Catalog](https://help.tableau.com/current/server-linux/it-it/dm_catalog_enable.htm).
6. Fai clic su Salva.

Per specificare le pianificazioni di sottoscrizione disponibili per gli utenti, vedi [Creare o modificare una pianificazione](https://help.tableau.com/current/server-linux/it-it/schedule_manage_create.htm).

## Testare le sottoscrizioni in un sito

1. [Sottoscrizione alla vista](https://help.tableau.com/current/pro/desktop/it-it/subscribe_user.htm).
2. Nel sito con la sottoscrizione che desideri testare fai clic su Pianificazioni nel pannello di navigazione laterale.
3. Seleziona la pianificazione scelta per la sottoscrizione, quindi fai clic su Azioni > Esegui ora.
    
    Lo snapshot della vista deve essere inviato tramite e-mail entro 10 minuti. In caso di problemi, vedi la pagina [Risoluzione dei problemi delle sottoscrizioni](https://help.tableau.com/current/server-linux/it-it/subscribe_trouble.htm).
    
    ![E-mail con una visualizzazione di Tableau a cui l’utente ha effettuato la sottoscrizione.](/tableau/current/it-it/server-linux/it-it/Img/subscribe_content_4.png)

## Gestire tutte le sottoscrizioni utente

1. Nel pannello di navigazione laterale fai clic su Attività e quindi su Sottoscrizioni.
    
    Verranno visualizzate tutte le sottoscrizioni utente per il sito corrente, incluse informazioni come il nome del sottoscrittore, il nome della vista e la pianificazione della consegna.
2. Seleziona l’abbonamento che desideri aggiornare. Dal menu Azioni, seleziona Cambia pianificazione, Modifica soggetto, Modifica modalità di visualizzazione vuota o Annulla sottoscrizione.
    
    L’opzione vista vuota consente di inviare e-mail di abbonamento solo se in una vista sono presenti dati. È la scelta ideale per gli avvisi ad alta priorità.

## Sottoscrizioni sospese

Per impostazione predefinita, una sottoscrizione viene sospesa dopo 5 errori consecutivi e le e-mail di sottoscrizione non vengono inviate. Per modificare il valore della soglia di errore delle sottoscrizioni che possono verificarsi prima della sospensione, utilizza l’opzione di configurazione tsm, backgrounder.subscription\_failure\_threshold\_for\_run\_prevention. Questa opzione stabilisce la soglia per il numero di sottoscrizioni consecutive fallite necessarie prima di sospendere la sottoscrizione. Questa è un’impostazione a livello di server.

Solo gli amministratori del server possono configurare il numero soglia di fallimenti della sottoscrizione prima che la sottoscrizione venga sospesa.

Gli amministratori del server possono scegliere di ricevere notifiche tramite e-mail quando una sottoscrizione viene sospesa. A tale scopo, puoi passare alla pagina **Impostazioni account -> Notifiche di sottoscrizione**. Questa impostazione è a livello di sito, pertanto è necessario configurarla separatamente.

### Riprendere le sottoscrizioni sospese

Se una sottoscrizione fallisce più di cinque volte, riceverai un’e-mail di notifica la quale ti avverte che la tua sottoscrizione è stata sospesa. Ci sono alcuni metodi per riprendere una sottoscrizione sospesa se sei il proprietario o l’amministratore di una sottoscrizione:

- Dall’area **I miei contenuti** delle pagine Web di Tableau, viene visualizzata un’icona nella colonna Ultimo aggiornamento per indicare che la sottoscrizione è sospesa. **Seleziona ... > Riprendi sottoscrizione** per riprenderla.
- Nella scheda **Sottoscrizioni** della cartella di lavoro interessata, appare un’icona nella colonna dell’ultimo aggiornamento per indicare che la sottoscrizione è sospesa. **Seleziona ... > Riprendi sottoscrizione** per riprenderla.
- Dalla scheda **Sottoscrizioni** alla voce **Attività**, appare un’icona nella colonna Ultimo aggiornamento per indicare che la sottoscrizione è sospesa. **Seleziona ... > Riprendi sottoscrizione** per riprenderla (solo per gli amministratori del server).

Quando riprendi una sottoscrizione, il conteggio degli avvisi di fallimento torna a zero. La valutazione successiva della sottoscrizione avverrà al momento della successiva valutazione pianificata.

## Vedi anche

[Eseguire la sottoscrizione alle viste](https://help.tableau.com/current/pro/desktop/it-it/subscribe_user.htm) in Tableau Desktop e nella guida all’authoring Web.

[Amministrazione a livello di progetto](https://help.tableau.com/current/server-linux/it-it/projects.htm#project-admin) per scoprire quali ruoli del sito consentono di disporre delle funzionalità complete di Responsabile di progetto.