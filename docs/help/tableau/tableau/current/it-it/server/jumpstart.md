---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 74cbaac9350519419b0ca526261d2cfc2b3b775cb8b5a26219c6117367062acc
title: Installazione rapida
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/jumpstart.md
canonical_url: https://help.tableau.com/current/server/it-it/jumpstart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e91fb9d5aaad67d6d11769c04599b00546803122c2cc30152353a64a9900c09d
description: Perform a basic, quick-start installation of Tableau Server.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Installazione rapida

In questo argomento vengono illustrati tutti i passaggi necessari per eseguire un’installazione rapida di base di Tableau Server. Lo scopo della configurazione qui descritta è quello di fornire il percorso più rapido e semplice per un’installazione di Tableau Server. Utilizza questa procedura per fare pratica, provando l’installazione, la gestione e l’esperienza utente di Tableau Server prima della distribuzione effettiva sul server.

**Importante**: non utilizzare questa procedura come risorsa autonoma per la distribuzione di Tableau Server in un ambiente di produzione. Per distribuire Tableau Server in un ambiente di produzione, fai riferimento al contenuto di [Installare e configurare Tableau Server](https://help.tableau.com/current/server/it-it/install_config_top.htm).

Nelle procedure di questo argomento verrà installata un’istanza di Tableau Server per Windows utilizzando un archivio identità locale.

## Prima di iniziare

Esamina l’argomento [Prima dell’installazione...](https://help.tableau.com/current/server/it-it/requ.htm). In questa procedura si presuppone che Windows sia stato installato su hardware conforme e in base ai requisiti ambientali specificati in tale argomento.

Nota che il computer su cui esegui l’installazione deve soddisfare i requisiti hardware minimi specificati in [Requisiti hardware minimi e raccomandazioni per Tableau Server](https://help.tableau.com/current/server/it-it/server_hardware_min.htm). Il programma di setup non installa Tableau Server su sistemi che non soddisfano i requisiti hardware minimi.

## Fase 1: installare Tableau Server e avviare Tableau Services Manager

1. Fai doppio clic sul file di installazione.
2. Segui le istruzioni sullo schermo per completare il setup e installare l’applicazione.
    
    ![Immagine del programma di installazione per la modifica del percorso del file](/tableau/current/it-it/server/it-it/Img/tsm-install-path.png)
    
    Il percorso di installazione predefinito è `C:\Program Files\Tableau\Tableau Server`. Puoi scegliere una posizione diversa, inclusa un’unità diversa, sia sfogliando le cartelle che digitando un nuovo percorso.
    
    Se richiesto da Windows Defender Firewall, fai clic su Consenti accesso. Potrebbe essere necessario farlo più volte per completare l’installazione.
3. Fai clic su Avanti.
    
    ![Immagine del programma di installazione per la modifica del tipo di installazione](/tableau/current/it-it/server/it-it/Img/tsm-install-type.png)
    
    Nella pagina Tipo di installazione del server puoi specificare se stai installando il primo nodo di un’installazione del server o nodi aggiuntivi in un’installazione multi-nodo. Non è necessario modificare questa impostazione dall’impostazione predefinita (Crea nuova installazione di Tableau Server) a meno che tu non stia installando più nodi di Tableau Server. Se stai installando più nodi di Tableau Server, consulta [Installare e configurare nodi aggiuntivi](https://help.tableau.com/current/server/it-it/install_additional_nodes.htm).
4. Fai clic su Avanti.
    
    ![Immagine del programma di installazione per la modifica del tipo di installazione](/tableau/current/it-it/server/it-it/Img/tsm-install-activation-type.png)
    
    Nella pagina Tipo di attivazione del prodotto seleziona se desideri utilizzare il servizio ATR (Authorization-to-Run) per attivare Tableau Server, quindi fai clic su Installa.
5. Al termine dell’installazione, fai clic su Fine. Il setup aprirà quindi la pagina Web di configurazione di TSM sul computer dove è in corso l’installazione di Tableau Server.

## Fase 2: attivare e registrare Tableau Server

Prima di poter configurare Tableau Server è necessario attivare una licenza e registrarsi. Per maggiori dettagli, consulta [Attivare e registrare Tableau Server](https://help.tableau.com/current/server/it-it/activate.htm).

1. [Accedere all’interfaccia utente Web di Tableau Services Manager](https://help.tableau.com/current/server/it-it/sign_in_tsm.htm).
2. Nella pagina **Attiva** inserisci o incolla il codice prodotto e fai clic su **Attiva codice prodotto**.
    
    Dopo l’attivazione del codice prodotto, questo viene visualizzato in **Codici prodotto attivati**.
    
    ![Schermata di attivazione di Tableau Server, con un campo per l’inserimento del codice prodotto di 20 caratteri della licenza.](/tableau/current/it-it/server/it-it/Img/install_01_activate.png)
3. Per attivare un altro codice prodotto, inserisci il nuovo codice prodotto e quindi fai clic su Attiva codice prodotto. Dopo l’attivazione del codice prodotto, questo viene visualizzato in Codici prodotto attivati.
4. Al termine dell’attivazione dei codici prodotto, fai clic su Avanti.
    
    **Nota:** se i codici prodotto attivati non offrono la capacità richiesta, ad esempio non sono disponibili core sufficienti o è disponibile solo un codice prodotto per il ruolo Viewer, in Tableau Services Manager verrà visualizzata la finestra di dialogo Licenze applicate insufficienti. Fai clic su Attiva un altro codice prodotto per aggiungere un altro codice prodotto e aumentare la capacità dell’installazione di Tableau Server.
    
    ![Notifica che informa che i codici prodotto attivati per la distribuzione di Tableau Server non sono sufficienti.](/tableau/current/it-it/server/it-it/Img/install_01_insufficient_product_keys.png)
5. Nella pagina Registrazione inserisci i tuoi dati nei campi e fai clic su Registrati.
    
    ![Fase di registrazione della procedura guidata di attivazione di Tableau Server, con campi obbligatori per l’inserimento delle informazioni di contatto, delle informazioni aziendali e dei dettagli sulla regione.](/tableau/current/it-it/server/it-it/Img/install_02_register.png)

## Fase 3: configurare l’archivio identità locale

Devi configurare le impostazioni dell’archivio identità. Questa procedura semplifica l’installazione impostando l’archivio identità per l’autenticazione locale. Per maggiori dettagli sulla personalizzazione di queste impostazioni predefinite, consulta [Configurare le impostazioni iniziali dei nodi](https://help.tableau.com/current/server/it-it/config_general.htm).

![Modulo di configurazione con impostazioni di installazione personalizzabili.](/tableau/current/it-it/server/it-it/Img/config_setup_default_win.png)

Dopo aver configurato le opzioni di questa pagina, fai clic su Inizializza.

Il processo di inizializzazione può richiedere alcuni minuti. Quando l’inizializzazione è completa, viene visualizzata la seguente pagina:

![Finestra di dialogo Inizializzazione completata.](/tableau/current/it-it/server/it-it/Img/config_setup_initialize_complete.png)

## Fase 4: aggiungere l’account amministratore

L’ultimo passaggio dell’attivazione di Tableau Server consiste nell’aggiungere l’account amministratore iniziale. L’amministratore disporrà di tutti i tipi di accesso al server, compresa la possibilità di gestire utenti, gruppi e progetti. Ulteriori dettagli sono disponibili in [Aggiungere un account Amministratore](https://help.tableau.com/current/server/it-it/startup.htm).

Al termine dell’inizializzazione di Tableau Server, il programma di installazione visualizzerà una pagina per creare l’amministratore di Tableau Server.

Specifica un nome e una password da utilizzare per l’account amministrativo.

Se esegui l’installazione in modalità remota, devi accedere a TSM nel computer fisico su cui è installato Tableau Server oppure devi connetterti in modalità remota al computer ed eseguire il comando tabcmd [initialuser](https://help.tableau.com/current/server/it-it/tabcmd_cmd.htm#initialu) da una shell.

Utilizza l’account amministratore creato in questo passaggio per accedere alle pagine Web di amministrazione di Tableau Server. Vedi [Accedere all’area di amministrazione di Tableau Server](https://help.tableau.com/current/server/it-it/sign_in_server_admin.htm).

## Fase 5: convalidare l’installazione

Si tratta di un passaggio facoltativo, ma un buon modo per verificare che Tableau Server sia installato ed eseguito correttamente è esaminare le [Viste amministrative](https://help.tableau.com/current/server/it-it/adminview.htm) incorporate in Tableau Server.