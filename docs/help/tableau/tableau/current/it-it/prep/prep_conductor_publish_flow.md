---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f22346be5f2a036d196b5d34189c36c663388db496fba3691cb1288106bf2e76
title: Pubblicare un flusso in Tableau Server o Tableau Cloud
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/prep/prep_conductor_publish_flow.md
canonical_url: https://help.tableau.com/current/prep/it-it/prep_conductor_publish_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 23a796d0646ab29a0956c5870dc7b8597bd8c96e2adcb23cd758554046345f3f
description: Publish a flow to Tableau Server or Tableau Cloud from Tableau Prep Builder.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Passa al contenuto principale](#main-content)

# Pubblicare un flusso in Tableau Server o Tableau Cloud

> [!IMPORTANT]
> 
> **Importante:** a partire dalla versione 2020.4.1, Data Management non è più necessario per pubblicare i flussi in Tableau Server o Tableau Cloud, né per eseguire manualmente i flussi sul web. È necessario (con Tableau Prep Conductor abilitato) solo se prevedi di eseguire i flussi in base a una pianificazione.

Pubblica i flussi in Tableau Server o Tableau Cloud per condividerli con altri utenti o eseguirli in modo automatico in base a una pianificazione e aggiornare l’output del flusso utilizzando Tableau Prep Conductor. Puoi anche eseguire manualmente singoli flussi sul server. I flussi creati o modificati sul Web (versione 2020.4 e successive) devono essere pubblicati prima di poter essere eseguiti.

A partire da Tableau Cloud versione 2026.2.4, gli utenti Creator possono anche caricare flussi direttamente sul sito. Per maggiori informazioni, consulta [Gestire un flusso](https://help.tableau.com/current/online/it-it/prep_conductor_manage_flow.htm).

Per informazioni sulla pubblicazione dei flussi sul web, consulta **Pubblicazione dei flussi** nella Guida di [Tableau Server](https://help.tableau.com/current/server/it-it/prep_web_auth.htm#publishing-flows) o [Tableau Cloud](https://help.tableau.com/current/online/it-it/prep_web_auth.htm#publishing-flows). Per informazioni sull’esecuzione di flussi, consulta [Eseguire il flusso](https://help.tableau.com/current/prep/it-it/prep_conductor_run_flow.htm).

## Prima di pubblicare

Per assicurarti che sia possibile eseguire il flusso, verifica quanto segue:

1. Verifica che non siano presenti errori nel flusso.
    
    I flussi che contengono errori avranno esito negativo quando tenterai di eseguirli in Tableau Server o Tableau Cloud. Gli errori nel flusso sono identificati da un punto esclamativo rosso e un punto rosso con un indicatore Errori nell’angolo superiore destro del canvas.
    
    ![Un flusso di Tableau Prep che mostra l'icona di errore a forma di triangolo rosso per le fasi del flusso con errori.](/tableau/current/it-it/prep/it-it/Img/prep_flow_error.png)
2. Verifica che il flusso non includa i connettori di input o le funzionalità non compatibili con la versione di Tableau Server. I flussi creati sul Web sono sempre compatibili con la versione del server in cui sono stati creati.
    
    È comunque possibile pubblicare flussi da Tableau Prep Builder che includono connettori o funzionalità non ancora supportati nella versione di Tableau Server in uso, ma non è possibile pianificarne l’esecuzione.
    
    Ad esempio, il connettore SAP HANA è stato introdotto nella versione 2019.1.4 di Tableau Prep Builder, ma questo connettore non è supportato nella versione 2019.2 di Tableau Server per Tableau Prep Conductor. Quando si pubblica il flusso, viene visualizzato un messaggio simile al seguente:
    
    ![Notifica che indica che è utilizzata una versione obsoleta di Tableau Prep Conductor.](/tableau/current/it-it/prep/it-it/Img/prep_incompatible2.png)
    
    **Nota**: per pianificare flussi per l’esecuzione su Tableau Server, è necessario utilizzare Tableau Server versione 2019.1 o successive e abilitare Tableau Prep Conductor.
    
    Per eseguire il flusso in Tableau Server, è necessario eseguire le azioni appropriate per rendere il flusso compatibile. Per maggiori informazioni sull’utilizzo di flussi incompatibili, vedi [Compatibilità delle versioni con Tableau Prep](https://help.tableau.com/current/prep/it-it/prep_conductor_compatibility.htm).
3. I flussi che includono fasi di input o di output con connessioni a una condivisione di rete richiedono l’inserimento nell’elenco consentiti. Questa opzione non è supportata in Tableau Cloud e i file devono essere inseriti in pacchetti con il flusso su pubblica.
    
    **Nota:** attualmente i flussi creati sul Web possono inviare l’output solo a un’origine dati pubblicata o un database.
    
    **Tableau Prep Builder**
    
    Le fasi di input e output di flusso che puntano ai file archiviati in una condivisione di rete (percorso UNC) non sono consentiti, a meno che il file e il percorso non siano accessibili dal server e siano inclusi nell’elenco consentiti dell’organizzazione. Se pubblichi il flusso senza aggiungere il percorso del file all’elenco consentiti, il flusso verrà pubblicato, ma riceverai un errore quando proverai a eseguire il flusso manualmente o utilizzando una pianificazione in Tableau Server.
    
    Se i file non sono archiviati in un percorso elencato sicuro, quando pubblichi il flusso verrà visualizzato un messaggio di avviso.
    
    ![Messaggio di errore che indica che il percorso di output non è presente nell'elenco consentiti e che crea un collegamento all'elenco per aggiungerlo.](/tableau/current/it-it/prep/it-it/Img/prep_serverfiles_safelist.png)
    
    Fai clic sul collegamento "elenco" nel messaggio per visualizzare un elenco di percorsi consentiti. Sposta i file in uno dei percorsi nell’elenco e verifica che il flusso punti in questi nuovi percorsi.
    
    ![Elenco dei percorsi dei file dell'elenco consentiti.](/tableau/current/it-it/prep/it-it/Img/prep_conductor_safelist_locations.png)
    
    In Tableau Server, per configurare i percorsi di rete consentiti, utilizza le opzioni di comando tsm descritte in [Fase 4. Inserire i percorsi di input e output in un elenco di indirizzi attendibili](https://help.tableau.com/current/server/it-it/prep_conductor_configure_network_shares.htm) nella Guida di Tableau Server.
    
    Se non desideri spostare i file in un percorso elencato sicuro, devi creare un pacchetto dei file di input con il flusso e pubblicare l’output del flusso su Tableau Server come origine dati pubblicata. Per maggiori informazioni sull’impostazione di queste opzioni, vedi [Pubblicare un flusso da Tableau Prep Builder](#Publish) in questo argomento.
4. (**Solo Tableau Prep Builder**) Se le fasi di output del flusso sono impostate su Pubblica come origine dati, tutte le fasi di output del flusso devono puntare allo stesso server o allo stesso sito in cui viene pubblicato il flusso. Possono puntare a progetti diversi su tale server o sito, ma è possibile selezionare un solo server o sito.
    
    Per impostare il percorso di pubblicazione per le fasi di output, effettua le operazioni seguenti:
    
    1. Nel riquadro di flusso, seleziona la fase di output.
    2. Nel riquadro di pubblicazione seleziona **Pubblica come origine dati**.
    3. Seleziona il server o il sito e il progetto in cui desideri pubblicare il flusso. Accedi al server o al sito se necessario.
    4. Inserisci un nome e una descrizione per ogni output.
        
        Il nome del file di output dovrebbe essere sufficientemente distintivo in modo che la persona che gestisce il flusso possa facilmente identificare quali file di output aggiornare. Il nome del file viene visualizzato nella Panoramica e nella pagina Connessioni per il flusso in Tableau Server o Tableau Cloud.
    5. Salva il flusso.
        
        ![Campo Salva output in impostato su Origine dati pubblicata. Viene visualizzata una tabella di dati.](/tableau/current/it-it/prep/it-it/Img/prep_publishasdatasource2.png)
        
        Per ulteriori informazioni sulla configurazione delle fasi di output per la pubblicazione, consulta [Creare file di estrazione dati e origini dati pubblicate](https://help.tableau.com/current/prep/it-it/prep_save_share.htm#Extract).
5. Imposta il metodo di autenticazione server (versione 2025.3 e successive)
    
    Per offrire un migliore supporto per l’accesso Single Sign-On (SSO) e l’autenticazione a più fattori (MFA) quando accedi a Tableau Server o Tableau Cloud da Tableau Prep Builder, puoi scegliere di eseguire l’autenticazione utilizzando il browser incorporato incluso in Tableau Prep o il browser esterno. L’impostazione predefinita è Utilizza impostazioni server.
    
    Quando esegui l’accesso, Tableau Prep Builder controlla se il metodo di autenticazione preferito del server è impostato su Browser esterno. Questa impostazione viene abilitata dall’amministratore. Se tale impostazione non è abilitata, per impostazione predefinita Tableau Prep utilizza il browser incorporato. Puoi anche selezionare manualmente un’altra opzione dal menu e Tableau Prep utilizzerà il metodo selezionato durante l’autenticazione.
    
    ![Menu del metodo di autenticazione server di Tableau Prep Builder.](/tableau/current/it-it/prep/it-it/Img/prep_server_authentication_method_menu.png)
    
    Per visualizzare o modificare il tuo metodo di autenticazione, effettua le seguenti operazioni:
    
    1. Nel menu in alto di Tableau Prep Builder seleziona Server > Metodo di autenticazione server.
    2. Nel menu fai clic su una delle seguenti opzioni per impostare il metodo di autenticazione:
        
        - Utilizza impostazioni server (impostazione predefinita): utilizza il metodo di autenticazione preferito impostato dall’amministratore. Può essere il browser predefinito o il browser incorporato. Per maggiori informazioni su come configurare questa impostazione come amministratore, consulta [Opzioni di tsm configuration set](https://help.tableau.com/current/server-linux/it-it/cli_configuration-set_tsm.htm#wgserverauthenticationprepbuilderexternalbrowser).
        - Browser incorporato: utilizza la versione predefinita di Chromium fornita con Tableau Builder.
        - Browser predefinito: utilizza il browser predefinito impostato per il computer in uso, ad esempio Chrome, Edge, Firefox, Safari e così via.

## Pubblicare un flusso da Tableau Prep Builder

**Nota**: quando pubblichi un flusso, vieni assegnato automaticamente come proprietario del flusso predefinito. Se il flusso si connette a un’origine dati pubblicata, il server utilizza il proprietario del flusso per connettersi all’origine dati pubblicata. Solo l’amministratore del sito o del server può modificare il proprietario del flusso e solo impostando se stesso.

1. Apri il tuo flusso in Tableau Prep Builder.
2. Dal menu superiore seleziona **Server** > **Pubblica flusso**.
    
    ![Un menu del server con l'opzione Pubblica flusso.](/tableau/current/it-it/prep/it-it/Img/prep_server_publish_flow.png)
3. Completa i campi per la tua piattaforma. Quindi fai clic su **Pubblica**. Tableau Server o Tableau Cloud si aprono automaticamente nel browser predefinito nella pagina **Panoramica** del flusso.

1. Nella finestra di dialogo Pubblica su Tableau Server completa i seguenti campi:
    - **Progetto:** fai clic sull’opzione a discesa per selezionare il progetto dalla gerarchia del progetto. Deve essere lo stesso progetto in cui vengono pubblicati i file di output.
    - **Nome:** inserisci un nome per il flusso. Questo nome viene visualizzato sul server nelle pagine Flusso. Se desideri sovrascrivere un flusso esistente, fai clic sull’opzione a discesa per selezionare un nome dall’elenco.
    - **Descrizione (facoltativa):** inserisci una descrizione per il flusso.
    - **Tag (facoltativo):** fai clic su Aggiungi per digitare uno o più tag per identificare il flusso in modo che gli utenti possano individuarlo facilmente. I tag possono inoltre essere aggiunti dopo la pubblicazione nelle pagine Flusso in Tableau Server.
2. Fai clic su Modifica nella sezione Connessioni per modificare le impostazioni delle connessioni o cambiare l’autenticazione.
    
    ![Un modulo per pubblicare un flusso su Tableau Server.](/tableau/current/it-it/prep/it-it/Img/prep_serverfiles2.png)
    
    #### File
    
    Per impostazione predefinita, le connessioni di input dei file sono inseriti in pacchetti con il flusso. I file in pacchetti non vengono aggiornati quando il flusso viene eseguito in Tableau Server. Tutti i file devono avere la stessa impostazione, ovvero Carica o Connessione diretta.
    
    **Connessione diretta**
    
    Per recuperare i dati più recenti durante l’aggiornamento dei file di output, seleziona Connessione diretta se Tableau Server può connettersi al percorso del file e il percorso è incluso nell’elenco di indirizzi attendibili dell’organizzazione.
    
    ![Pubblica il flusso su Tableau Server con pulsanti di opzione per scegliere una connessione.](/tableau/current/it-it/prep/it-it/Img/prep_serverfiles.png)
    
    **File archiviati in una condivisione di rete**
    
    Se le fasi di input o output puntano ai file archiviati in una condivisione di rete (percorso UNC) e il percorso non è incluso nell’elenco consentiti dell’organizzazione, verrà visualizzato un messaggio di avviso. Fai clic sul collegamento nel messaggio per visualizzare l’elenco dei percorsi elencati sicuri, sposta i file e punta le fasi di input e output nel nuovo percorso file. Per maggiori informazioni, consulta la fase 3 in [Prima di pubblicare](#pre-publish).
    
    Per informazioni su come aggiungere percorsi all’elenco consentiti dell’organizzazione, consulta [Fase 4. . Inserire i percorsi di input e output in un elenco di indirizzi attendibili](https://help.tableau.com/current/server/it-it/prep_conductor_configure_network_shares.htm) nella Guida di Tableau Server.
    
    ![Messaggio di errore che indica che il percorso di output non è presente nell'elenco consentiti e che crea un collegamento all'elenco per aggiungerlo.](/tableau/current/it-it/prep/it-it/Img/prep_serverfiles_safelist.png)
    
    **Parametri nel percorso del file di input**
    
    A partire dalla versione 2022.1.1, puoi pianificare ed eseguire flussi sul Web che includono parametri nel percorso del file di input. Ciò richiede una connessione file diretta.
    
    Se i tuoi file sono inclusi in un pacchetto con il flusso o stai utilizzando una versione precedente di Tableau Prep, tutti i parametri inclusi nei percorsi dei file vengono modificati nel valore corrente (predefinito) e il percorso del file viene reso statico. Per maggiori informazioni sull’utilizzo dei parametri nei flussi, consulta [Applicare parametri alle fasi di input](https://help.tableau.com/current/prep/it-it/prep_parameters.htm#parameters_input_steps) .
    
    #### Database
    
    Se il flusso si connette a uno o più database, seleziona uno dei seguenti tipi di autenticazione che desideri utilizzare per connetterti alle origini dati di input del flusso.
    
    - **Account Esegui come utente del server:** l’account Esegui come utente del server autentica tutti gli utenti.
    - **Avvisa utente:** devi modificare la connessione in Tableau Server e inserisci le credenziali del database prima di eseguire il flusso.
    - **Password incorporata:** le credenziali utilizzate per la connessione ai dati verranno salvate con la connessione e utilizzate quando il flusso viene eseguito in base a una pianificazione. Se apri il flusso per modificarlo, dovrai immettere nuovamente le tue credenziali.
        
        ![Finestra di dialogo Pubblica flusso su Tableau Online con le impostazioni di connessione. È stata selezionata la password incorporata.](/tableau/current/it-it/prep/it-it/Img/prep_publishwithdatabase.png)
        
        **Aggiungi credenziali** (versione 2020.1.1 e successive)
        
        Se ti connetti ai connettori cloud, puoi aggiungere le tue credenziali direttamente dalla finestra di dialogo Pubblica flusso per incorporarle nel flusso.
        
        1. Fai clic su Modifica nella sezione Connessioni oppure su Modifica credenziali nel messaggio di avviso. Fai clic su Aggiungi credenziali nel menu a discesa Autenticazione.
            
            ![Finestra di dialogo Pubblica flusso su Tableau Server che mostra la finestra di dialogo Connessioni con l'opzione Aggiungi credenziali.](/tableau/current/it-it/prep/it-it/Img/prep_embed_cloud_cred2.png)
        2. Nella finestra di dialogo di conferma fai clic su Continua. Tableau Prep Builder apre automaticamente la pagina Impostazioni account per il server a cui sei connesso.
            
            ![Finestra di dialogo Aggiungi credenziali al tuo account.](/tableau/current/it-it/prep/it-it/Img/prep_embed_cloud_cred3.png)
        3. Aggiungi le credenziali, quindi torna a Tableau Prep Builder.
            
            ![La scheda Impostazioni account sul server mostra un elenco di origini dati e pulsanti per aggiungere le tue credenziali.](/tableau/current/it-it/prep/it-it/Img/prep_embed_cloud_cred4.png)
        4. Nella finestra di dialogo Completa l’aggiunta delle credenziali, fai clic su Fine.
            
            ![La finestra di dialogo Completa l’aggiunta delle credenziali con un pulsante Fine.](/tableau/current/it-it/prep/it-it/Img/prep_embed_cloud_cred5.png)
        5. Fai clic su Modifica nella sezione Connessioni e verifica che le credenziali siano state aggiunte e incorporate nel flusso.
            
            ![La finestra di dialogo Pubblica flusso su Tableau Server che mostra la finestra di dialogo Connessioni con le credenziali appena aggiunte.](/tableau/current/it-it/prep/it-it/Img/prep_embed_cloud_cred6.png)

1. Nella finestra di dialogo Pubblica su Tableau Cloud, completa i seguenti campi:
    - **Progetto:** fai clic sull’opzione a discesa per selezionare il progetto dalla gerarchia del progetto. Deve essere lo stesso progetto in cui vengono pubblicati i file di output.
    - **Nome:** inserisci un nome per il flusso. Questo nome viene visualizzato sul server nelle pagine Flusso. Se desideri sovrascrivere un flusso esistente, fai clic sull’opzione a discesa per selezionare un nome dall’elenco.
    - **Descrizione (facoltativa):** inserisci una descrizione per il flusso.
    - **Tag (facoltativo):** fai clic su Aggiungi per digitare uno o più tag per identificare il flusso in modo che gli utenti possano individuarlo facilmente. I tag possono inoltre essere aggiunti dopo la pubblicazione nelle pagine Flusso in Tableau Server.
2. Fai clic su Modifica nella sezione Connessioni per modificare le impostazioni delle connessioni o cambiare l’autenticazione.
    
    ![Un modulo per pubblicare un flusso su Tableau Server.](/tableau/current/it-it/prep/it-it/Img/prep_serverfiles2.png)
    
    #### File
    
    Tableau Cloud non supporta le connessioni dirette ai file per i dati dei passaggi di input ed è necessario inserire i file in pacchetti con il flusso. I file in pacchetti non vengono aggiornati quando il flusso viene eseguito in Tableau Cloud.
    
    L’esecuzione di Tableau Prep Conductor per aggiornare flussi di Tableau Prep che si connettono a file flat tramite Bridge non è supportata. Per consentire la corretta riuscita degli aggiornamenti di flussi di Prep Conductor, sposta il file flat in una posizione accessibile direttamente da Tableau Cloud (Google Drive, Box, Dropbox e così via).
    
    **Nota**: la pianificazione e l’esecuzione di flussi che includono parametri nel percorso del file di input non sono attualmente supportate in Tableau Cloud perché richiedono una connessione diretta al file. Quando pubblichi il flusso, tutti i parametri inclusi nei percorsi dei file vengono modificati sul valore corrente (predefinito) e il percorso del file viene reso statico.  
      
    In alternativa, puoi eseguire flussi con parametri nel percorso del file in Tableau Prep Builder o utilizzando la riga di comando. Per maggiori informazioni sull’utilizzo dei parametri nei flussi, consulta [Applicare parametri alle fasi di input](https://help.tableau.com/current/prep/it-it/prep_parameters.htm#parameters_input_steps) .
    
    #### Database
    
    Per mantenere aggiornati i dati durante la pubblicazione dei flussi in Tableau Cloud, puoi connetterti direttamente solo a origini dati ospitate nel cloud. Per ulteriori informazioni sulle connessioni dirette supportate da Tableau Cloud, vedi [Consentire connessioni dirette ai dati ospitati su una piattaforma cloud](https://help.tableau.com/current/online/it-it/to_connect_live_sql.htm).
    
    Se ti connetti a origini dati locali, a partire dalla versione 2025.1 puoi utilizzare un client Tableau Bridge per connetterti ai tuoi dati e aggiornarli in Tableau Cloud. Per utilizzare il client Tableau Bridge:
    
    - Il client Tableau Bridge deve essere configurato in modo da utilizzare un pool di client Bridge (non il pool predefinito)
    - Uno o più client Bridge connessi devono essere inclusi nel pool e i client devono essere attivi
    - Il dominio deve essere specificato tramite Elenco consentiti rete privata e configurato in modo da far parte del pool.
    
    ![Impostazioni del sito Tableau Bridge che mostrano la configurazione del pool Bridge.](/tableau/current/it-it/prep/it-it/Img/prep_bridge_setting.png)
    
    Per maggiori informazioni, consulta [Configurare il pool di client Bridge](https://help.tableau.com/current/online/it-it/to_enable_bridge_live_connections.htm) nella Guida di Tableau Cloud.
    
    **Nota**: in caso di connessione a origini dati locali in versioni precedenti di Tableau Prep, devi prima di tutto convertire le origini dati in un’origine dati pubblicata e Tableau Cloud può utilizzare un client Tableau Bridge per connettersi ai dati se Tableau Bridge è configurato per l’origine dati.
    
    Per ulteriori informazioni sull’utilizzo di Tableau Bridge, vedi [Consentire ai Publisher di mantenere le connessioni in tempo reale ai dati locali](https://help.tableau.com/current/online/it-it/to_enable_bridge_live_connections.htm#clientsummary).
    
    Se il flusso si connette a un’origine dati basata su cloud che supporta una connessione diretta, seleziona uno dei seguenti tipi di autenticazione che desideri utilizzare per connetterti alle origini dati di input del flusso.
    
    - **Avvisa utente:** devi modificare la connessione in Tableau Cloud e inserisci le credenziali del database prima di eseguire il flusso.
    - **Password incorporata:** le credenziali utilizzate per la connessione ai dati verranno salvate con la connessione e utilizzate quando il flusso viene eseguito in base a una pianificazione. Se apri il flusso per modificarlo, dovrai immettere nuovamente le tue credenziali.
    
    ![Finestra di dialogo Pubblica flusso su Tableau Online con le impostazioni di connessione.](/tableau/current/it-it/prep/it-it/Img/prep_publishdatasource_online.png)
    
    - Se per connetterti all'origine dati locale non utilizzi un client Tableau Bridge, seleziona il pulsante di opzione Pubblica origine dati. Selezionando questa opzione si converte la connessione all’input dell’origine dati in un’origine dati pubblicata durante la pubblicazione del flusso in Tableau Cloud.
    
    Se Tableau Bridge è configurato per l’origine dati e l’origine dati è supportata da Tableau Cloud, i dati possono essere aggiornati quando il flusso viene eseguito. Per ulteriori informazioni, vedi [Consentire connessioni dirette ai dati ospitati su una piattaforma cloud](https://help.tableau.com/current/online/it-it/to_connect_live_sql.htm).
    
    - Per sostituire le connessioni dell’origine dati locale per il flusso in Tableau Prep Builder con l’origine dati pubblicata, seleziona Aggiornare gli input del flusso per utilizzare le origini dati pubblicate nella sezione Altre opzioni prima di pubblicare il flusso.
    
    Se non selezioni la casella di controllo, il flusso in Tableau Prep Builder rimane collegato all’origine dati locale e il flusso in Tableau Prep Builder può non essere più sincronizzato con la versione pubblicata del flusso. Per continuare a lavorare con il tuo flusso, dovresti scaricare il flusso da Tableau Cloud per modificarlo e poi ripubblicarlo.
    
    ![La finestra di dialogo Pubblica flusso su Tableau Online con la casella di controllo Aggiorna gli input di flusso per usare le origini dati pubblicate evidenziata.](/tableau/current/it-it/prep/it-it/Img/prep_conductor_publish_online4.png)
    
    **Aggiungi credenziali** (versione 2020.1.1 e successive)
    
    Se ti connetti ai connettori cloud, puoi aggiungere le tue credenziali direttamente dalla finestra di dialogo Pubblica flusso per incorporarle nel flusso.
    
    1. Fai clic su Modifica nella sezione Connessioni oppure su Modifica credenziali nel messaggio di avviso. Fai clic su Aggiungi credenziali nel menu a discesa Autenticazione.
        
        ![La finestra di dialogo Pubblica flusso su Tableau Online che mostra la finestra di dialogo Connessioni con l'opzione Aggiungi credenziali.](/tableau/current/it-it/prep/it-it/Img/prep_embed_cloud_Online_cred2.png)
    2. Nella finestra di dialogo di conferma fai clic su Continua. Tableau Prep Builder apre automaticamente la pagina Impostazioni account per il server a cui sei connesso.
        
        ![Finestra di dialogo Aggiungi credenziali al tuo account.](/tableau/current/it-it/prep/it-it/Img/prep_embed_cloud_cred3.png)
    3. Aggiungi le credenziali, quindi torna a Tableau Prep Builder.
        
        ![La scheda Impostazioni account sul server mostra un elenco di origini dati e pulsanti per aggiungere le tue credenziali.](/tableau/current/it-it/prep/it-it/Img/prep_embed_cloud_cred4_254.png)
    4. Nella finestra di dialogo Completa l’aggiunta delle credenziali, fai clic su Fine.
        
        ![La finestra di dialogo Completa l’aggiunta delle credenziali con un pulsante Fine.](/tableau/current/it-it/prep/it-it/Img/prep_embed_cloud_cred5.png)
    5. Fai clic su Modifica nella sezione Connessioni e verifica che le credenziali siano state aggiunte e incorporate nel flusso.
        
        ![La finestra di dialogo Pubblica flusso su Tableau Online che mostra la finestra di dialogo Connessioni con le credenziali appena aggiunte.](/tableau/current/it-it/prep/it-it/Img/prep_embed_cloud_Online_cred6.png)

### Chi può farlo

- Amministratore del server, Creator amministratore sito e Creator consentono l’accesso completo per la connessione e la pubblicazione.
- Creator può eseguire attività di Web authoring.
- Explorer (autorizzato a pubblicare)