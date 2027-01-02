---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 959db3151bf741b26c285cdfc9c4ca604d0aa64ecf4b46a33d0cb375c59c31da
title: Compatibilità delle versioni con Tableau Prep
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/prep/prep_conductor_compatibility.md
canonical_url: https://help.tableau.com/current/prep/it-it/prep_conductor_compatibility.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e67cbd2039ad4a460f1559274adab1667a46e050337d737cf302d398568b4657
description: Understand version compatibility between Tableau Prep Builder and Tableau Server.
products:
  - Tableau Prep
---
[Passa al contenuto principale](#main-content)

# Compatibilità delle versioni con Tableau Prep

Se nuove funzionalità o connettori vengono introdotti in una nuova versione di Tableau Prep Builder e stai utilizzando una versione precedente, la compatibilità potrebbe rappresentare un problema se tenti di aprire un flusso.

**Nota:** a partire dalla versione 2020.4, è possibile creare e modificare i flussi direttamente in Tableau Server e Tableau Cloud. I flussi creati sul Web saranno sempre compatibili con la versione del server in uso. Per maggiori informazioni sulla creazione di flussi sul web, consulta **Tableau Prep sul web** nella Guida di [Tableau Server](https://help.tableau.com/current/server/it-it/prep_web_auth.htm) e [Tableau Cloud](https://help.tableau.com/current/online/it-it/prep_web_auth.htm).

Analogamente, se pubblichi dei flussi su Tableau Server o Tableau Cloud per pianificarne l’esecuzione utilizzando Tableau Prep Conductor e i flussi includono nuove funzionalità o connettori non supportati nella tua versione di Tableau Server o Tableau Cloud, potresti incorrere in errori di compatibilità che potrebbero impedire la pianificazione e l’esecuzione dei flussi.

## Formato del numero di versione

A partire da Tableau Prep Builder versione 2022.3, lo schema di numerazione delle versioni di rilascio è ora allineato con Tableau Desktop e Tableau Server. Nelle versioni precedenti, i numeri di versione per Tableau Desktop e Tableau Prep Builder hanno formati diversi. Ad esempio:

![Diagramma che illustra la relazione tra Tableau Prep Builder e Tableau Desktop, con i numeri di versione.](/tableau/current/it-it/prep/it-it/Img/desktop_prep_upgrade_version.png)

Le versioni di manutenzione per Tableau Desktop e Tableau Prep Builder non seguivano la stessa sequenza.

|   | Esempio di upgrade della versione | Esempio di prima versione di manutenzione |
| --- | --- | --- |
| Prep Builder | 2022.1.1 | 2022.1.2 |
| Desktop | 2022.1 | 2022.1.1 |

## Ricerca della versione

**Nota**: per scaricare una versione specifica di Tableau Prep Builder, apri la pagina [Download](http://www.tableau.com/it-it/support/esdalt) e seleziona Tableau Prep Builder dall’elenco sul lato sinistro della pagina.

**Tableau Prep Builder**

Per trovare la versione di rilascio per il prodotto in uso, apri Tableau Prep Builder, quindi nel menu superiore esegui una di queste operazioni:

- **Windows**: nel menu superiore fai clic su Guida > Informazioni su Tableau Prep Builder o Informazioni su Tableau Prep, a seconda della versione.
- Mac: nel menu superiore fai clic su Tableau Prep Builder > Informazioni su Tableau Prep Builder o Tableau Prep > Informazioni su Tableau Prep, a seconda della versione.

Il numero di versione viene visualizzato nell’angolo inferiore sinistro della finestra di dialogo.

![Schermata iniziale di Tableau Prep Builder.](/tableau/current/it-it/prep/it-it/Img/prep_version_about_builder.png)

**Tableau Server**

Tableau Prep Conductor è stato introdotto nell’ambito di Data Management nella versione 2019.1 di Tableau Server. Per pianificare flussi per l’esecuzione su Tableau Server, è necessario utilizzare Tableau Server versione 2019.1 o successive e abilitare Tableau Prep Conductor.

Per trovare la versione di Tableau Server, apri Tableau Server nel browser Web. Nella barra dei menu superiore fai clic sull’icona delle informazioni ![Punto interrogativo all’interno di un cerchio.](/tableau/current/it-it/prep/it-it/Img/prep_info_icon_server.png) nell’angolo in alto a destra e seleziona Informazioni su Tableau Server. Si apre una finestra di dialogo che indica la versione di Tableau Server utilizzata. Per informazioni su come attivare Tableau Prep Conductor, consulta [Fase 2: configurare le impostazioni di flusso per Tableau Server](https://help.tableau.com/current/server/it-it/prep_conductor_configure_server_site_settings.htm) nella Guida di Tableau Server.

![Casella informativa Informazioni su Tableau Server.](/tableau/current/it-it/prep/it-it/Img/prep_version_Conductor.png)

**Tableau Cloud**

Tableau Prep Conductor è stato introdotto nell’ambito di Data Management nella versione 2019.3 di Tableau Cloud. Per pianificare flussi per l’esecuzione su Tableau Cloud, è necessario utilizzare Tableau Cloud versione 2019.3 o successive e abilitare Tableau Prep Conductor.

Per trovare la tua versione, apri Tableau Cloud nel browser web. Nella barra dei menu superiore fai clic sull’icona delle informazioni nell’angolo in alto a destra e seleziona Informazioni su Tableau Cloud. Si apre una finestra di dialogo che indica la versione di Tableau Cloud utilizzata. Per informazioni sull’attivazione di Tableau Prep Conductor, consulta [Tableau Prep Conductor](https://help.tableau.com/current/online/it-it/prep_conductor_online_intro.htm) nella Guida di Tableau Cloud.

![Casella informativa Informazioni su Tableau Cloud.](/tableau/current/it-it/prep/it-it/Img/prep_version_Online.png)

## Compatibilità tra versioni diverse di Tableau Prep Builder

In genere, una nuova versione di Tableau Prep Builder può aprire flussi creati in una versione precedente. I problemi di compatibilità, tuttavia, possono verificarsi quando si tenta di aprire un flusso tra versioni più recenti e precedenti di Tableau Prep Builder o addirittura quando si aprono flussi nella stessa versione di Tableau Prep Builder usando computer diversi.

Ad esempio:

- Il flusso include connettori di input o funzionalità non supportati nella versione in cui è aperto il flusso.
- Il computer utilizzato per aprire il flusso non dispone dei connettori di input necessari installati o dispone di una versione del driver per il connettore che non è compatibile. Tableau Prep Builder richiede l’installazione di driver a 64 bit per l’utilizzo dei connettori di input del flusso.

Se la compatibilità rappresenta un problema, quando tenti di aprire il flusso, potrebbe aprirsi ma contenere errori o il flusso potrebbe non aprirsi e potresti ricevere un messaggio di errore. Nell’esempio seguente, il flusso non si apre e viene visualizzato un messaggio di errore e vengono elencate le funzionalità e le opzioni incompatibili per risolvere il problema.

![La finestra del flusso di Tableau Prep Builder visualizza una finestra di dialogo che indica che il flusso è stato creato in una versione più recente e include funzionalità non supportate nella versione corrente.](/tableau/current/it-it/prep/it-it/Img/prep_compatibility_message.png)

### Correzione dei problemi di compatibilità con Tableau Prep Builder

Per risolvere i problemi di compatibilità, prova a eseguire una delle operazioni seguenti:

- Esegui l’aggiornamento all’ultima versione di Tableau Prep Builder.
    
    Fai clic sul pulsante di aggiornamento nella parte inferiore del riquadro Individua per scaricare l’ultima versione del prodotto e seguire le istruzioni per [Installare Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_download_and_install.htm) nella Guida alla distribuzione di Tableau Desktop e Tableau Prep Builder. Se non disponi dell’accesso al pulsante di aggiornamento nel riquadro Individua, le istruzioni su come scaricare l’ultima versione del prodotto sono incluse nell’argomento **Installare Tableau Prep Builder**.
- Verifica che il computer sia compatibile con Tableau Prep Builder. Ad esempio, verifica che i driver a 64 bit siano installati per i connettori utilizzati dal flusso. Per installare i driver, consulta la pagina [Download dei driver](https://www.tableau.com/it-it/support/drivers).
- Aprir una copia del flusso con le funzionalità incompatibili rimosse.

## Compatibilità tra versioni diverse di Tableau Prep Builder e Tableau Server

Pubblicare flussi da una versione più recente di Tableau Prep Builder a una versione precedente di Tableau Server può causare problemi di compatibilità. Ad esempio, le nuove funzionalità aggiunte in Tableau Prep Builder versione 2021.3.1 potrebbero non essere compatibili con Tableau Server versione 2021.2, ma sarebbero compatibili con Tableau Server versione 2021.4 e tutte le versioni principali successive di Tableau Server, come la versione 2022.3.

In Tableau Server, Tableau Prep Conductor rileva le funzionalità incluse in un flusso quando è stato pubblicato. Se vengono individuate funzionalità non supportate, è comunque possibile pubblicare il flusso su Tableau Server, ma questo non potrà essere eseguito, pianificato o aggiunto a un’attività. Tableau Cloud viene aggiornato automaticamente su base regolare, quindi in genere è compatibile con tutte le versioni di Tableau Prep Builder.

Se disponi di una versione precedente di Tableau Server, puoi comunque eseguire manualmente flussi i incompatibili in Tableau Prep Builder o utilizzando la riga di comando. Per ulteriori informazioni sull’utilizzo di questo processo, consulta [Aggiornare i file di output del flusso dalla riga di comando](https://help.tableau.com/current/prep/it-it/prep_run_commandline.htm).

### Rilevare caratteristiche incompatibili

A seconda della versione di Tableau Prep Builder che stai utilizzando, esistono diversi modi per individuare caratteristiche incompatibili.

#### Tableau Prep Builder (versione 2020.1.1 e successive)

Accedi a Tableau Server e Tableau Prep Builder rileverà e disabiliterà le funzionalità incompatibili. Le funzionalità che non sono compatibili saranno visualizzate in grigio oppure riceverai un messaggio di incompatibilità quando pubblichi il flusso. Se vuoi utilizzare comunque la funzionalità ed eseguire il flusso manualmente o dalla riga di comando, puoi abilitare le funzionalità disattivate dal menu.

**Nota**: a partire da Tableau Prep Builder versione 2020.1.4, una volta effettuato l’accesso al server, Tableau Prep Builder memorizza il nome del server e le credenziali alla chiusura dell’applicazione. Di conseguenza, la prossima volta che apri l’applicazione sarai già connesso al server.

1. Passa il puntatore del mouse sulla funzionalità disabilitata per vedere se è disabilitata perché non è compatibile con la tua versione del server, quindi fai clic sul pulsante Usa funzionalità. Questa opzione è disponibile nel riquadro con il flusso e nei menu del riquadro del profilo, del riquadro Risultati e della griglia dati.
    
    **Nota**: le funzionalità possono essere disabilitate per altri motivi, ad esempio perché gli aggiornamenti dei dati sono sospesi o se l’opzione non è disponibile per un particolare passaggio o tipo di dati.
    
    ![Messaggio di avviso di incompatibilità che indica che il flusso in Tableau Prep non è compatibile con la versione di Tableau Server. ](/tableau/current/it-it/prep/it-it/Img/prep_incompatible3.png)
2. La funzionalità selezionata viene applicata e tutte le funzionalità incompatibili sono abilitate e disponibili per l’utilizzo. Le funzionalità incompatibili sono segnalate da un avviso, in modo da poterle individuare e rimuovere facilmente se desideri eseguire il flusso utilizzando una pianificazione nella tua versione di Tableau Server.

Per disabilitare completamente questa funzionalità e abilitare tutte le funzionalità incompatibili, procedi come segue:

1. Dal menu superiore, seleziona Guida \>Impostazioni e prestazioni > Disabilita funzionalità incompatibili.
    
    ![Menu Impostazioni e prestazioni di Tableau Prep.](/tableau/current/it-it/prep/it-it/Img/prep_incompatible4_262png.png)
2. Seleziona Disabilita funzionalità incompatibili per cancellare il segno di spunta accanto all’opzione. Per abilitare nuovamente la funzionalità, seleziona Disabilita funzionalità incompatibili. Questa opzione dovrebbe essere attivata per impostazione predefinita.

#### Tableau Prep Builder (versione 2019.3.1 e successive)

Durante la creazione del flusso, man mano che aggiungi funzionalità, Tableau Prep Builder potrebbe rilevarle come non compatibili contrassegnandole con un’icona di avviso. Devi aver effettuato l’accesso al server per visualizzare questi avvisi. Questo nuovo sistema di avviso consente di identificare rapidamente le caratteristiche incompatibili nel flusso, in modo da poter decidere se mantenere la funzione nel flusso o rimuoverla.

Passa il puntatore del mouse sugli avvisi nel riquadro con il flusso per visualizzare le informazioni sulla funzione incompatibile oppure utilizza il centro avvisi per visualizzare maggiori dettagli. Nel centro avvisi, fai clic sul collegamento Visualizza nel flusso per navigare direttamente al passaggio, annotazione, campo o modifica che ha attivato l’avviso.

![Flusso di Prep che mostra un messaggio di avviso relativo a una funzionalità incompatibile.](/tableau/current/it-it/prep/it-it/Img/prep_compatibility_message_alert.png)

#### Tableau Prep Builder (tutte le versioni)

Se pubblichi un flusso con funzionalità incompatibili, viene visualizzato il messaggio seguente e vengono elencate le funzionalità che non sono supportate nella versione di Tableau Server a cui hai eseguito l’accesso. Nella versione 2019.2.3 e precedenti di Tableau Prep Builder, è l’unico modo per visualizzare quali caratteristiche sono incompatibili nel flusso.

**Nota**: il messaggio di errore indica la versione di Tableau Prep Builder al momento dell’introduzione della funzionalità. Tableau Prep Builder non rilascia funzioni nelle versioni di manutenzione quindi, perché la funzione sia compatibile, Tableau Server deve eseguire la successiva versione di rilascio principale. Nell’esempio seguente, la funzionalità Duplica campi è stata introdotta nella versione 2019.2.3 di Tableau Prep Builder, quindi non sarà compatibile con la versione di manutenzione 2019.2.3 di Tableau Server. Sarà invece compatibile con la successiva versione principale per Tableau Server, la versione 2019.3.

![Messaggio di errore Versione del flusso incompatibile.](/tableau/current/it-it/prep/it-it/Img/prep_versionerror1.png)

Se continui a pubblicare il flusso, la pubblicazione verrà completata. Tuttavia, quando apri il flusso in Tableau Server o Tableau Cloud, viene visualizzato il messaggio seguente:

![Pagina Panoramica del flusso che mostra un messaggio di errore che indica che il flusso include funzionalità incompatibili e non può essere eseguito.](/tableau/current/it-it/prep/it-it/Img/prep_conductor_version_error.png)

Per pianificare ed eseguire il flusso in Tableau Server, puoi eseguire una delle operazioni seguenti:

- Cerca l’ultima versione principale di [Tableau Server](https://www.tableau.com/it-it/support/releases/server) compatibile con la versione di Tableau Prep Builder che stai utilizzando. Ad esempio, se utilizzi le funzionalità introdotte in Tableau Prep Builder versione 2019.2.3, per eseguire il flusso in Tableau Server è necessaria la versione del server 2020.3 o successiva.
    
    Tableau Cloud viene aggiornato automaticamente su base regolare, solitamente ogni trimestre. Prima di tutto testa il flusso per assicurarti che sia compatibile con la versione corrente di Tableau Cloud prima della pubblicazione.
- Prima di pubblicare il flusso rimuovi da esso le funzionalità non compatibili, quindi procedi alla pubblicazione.
- Se hai già pubblicato il flusso su Tableau Server, prova a modificare il flusso direttamente sul server (versione 2019.4 e successive), scarica il flusso e rimuovi le funzionalità oppure crea il flusso in una versione precedente di Tableau Prep Builder usando solo le funzionalità disponibili in tale versione.
    
    **Nota**: per scaricare una versione specifica di Tableau Prep Builder, apri la pagina [Download](http://www.tableau.com/it-it/support/esdalt) e seleziona Tableau Prep Builder dall’elenco sul lato sinistro della pagina.

### Risoluzione dei problemi di compatibilità

Se il flusso è già stato pubblicato in Tableau Server, prova a eseguire la procedura seguente per rimuovere le funzionalità incompatibili utilizzando la versione corrente di Tableau Prep Builder. Dopo aver rimosso le funzionalità, e una volta che il messaggio o gli avvisi di incompatibilità della versione non sono più visualizzati, pubblica nuovamente il flusso su Tableau Server o Tableau Cloud e pianificalo utilizzando Tableau Prep Conductor.

**Nota**: Tableau Prep Conductor fa parte di Data Management. Deve essere abilitato in Tableau Server o Tableau Cloud per eseguire i flussi tramite la funzionalità di pianificazione. Per maggiori informazioni su Data Management, consulta [Tableau Data Management](https://www.tableau.com/it-it/products/add-ons/data-management). Per maggiori informazioni sull’attivazione di Tableau Prep Conductor in Tableau Server o Tableau Cloud, consulta [Fase 2: configurare le impostazioni di flusso per Tableau Server](https://help.tableau.com/current/server/it-it/prep_conductor_configure_server_site_settings.htm) nella Guida di Tableau Server o [Tableau Prep Conductor](https://help.tableau.com/current/online/it-it/prep_conductor_online_intro.htm) nella Guida di Tableau Cloud.

#### Identificare le funzionalità non compatibili

Se stai lavorando in Tableau Server, attualmente non vengono elencate le funzionalità non compatibili nel flusso. Per identificare l’elenco delle funzionalità da rimuovere dal flusso, apri il flusso in Tableau Prep Builder, quindi identificale e rimuovile nel flusso.

1. Apri il flusso. Se ti trovi in Tableau Prep Conductor, dal menu Altre azioni![Opzione di menu Altre opzioni, rappresentata da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_server_rmoremenu.png), fai clic su Download per scaricare e aprire il flusso in Tableau Prep Builder o apri semplicemente il flusso in Tableau Prep Builder.
2. Se il flusso è stato scaricato, fai clic sul flusso scaricato per aprirlo.
3. A seconda della versione, esegui una di queste operazioni:
    
    - **Versione 2019.3.1 e successive**: dal menu in alto seleziona Server > Accedi. Assicurati di selezionare lo stesso server che è incompatibile con il flusso. Tutti i passaggi, le annotazioni, i campi o le modifiche incompatibili devono essere contrassegnati da un’icona di avviso.
        
        Nell’angolo superiore destro del riquadro di flusso, fai clic su Avviso per visualizzare i dettagli di ciascuna caratteristica incompatibile. Fai clic su Visualizza nel flusso per navigare verso la funzione incompatibile e intervenire.
        
        ![Tre avvisi di incompatibilità della versione in Tableau Prep.](/tableau/current/it-it/prep/it-it/Img/prep_version_compatibility_alerts2.png)
    - **Versione 2019.2.3 e precedenti**: dal menu in alto seleziona Server > Pubblica flusso. Se è necessario accedi nuovamente al server, assicurandoti di selezionare lo stesso server non compatibile con il flusso. Verrà visualizzata una finestra di dialogo di avviso in cui sono elencate le funzionalità non compatibili con la versione del server in uso. Annota le funzionalità in modo da poterle identificare e rimuovere dal flusso. Fai clic su Annulla per chiudere la finestra di dialogo.
        
        ![Messaggio di errore Versione del flusso incompatibile.](/tableau/current/it-it/prep/it-it/Img/prep_versionerror1.png)
4. Dal menu superiore, fai clic su File > Salva con nome per salvare una copia del flusso. Utilizza le opzioni delle sezioni seguenti per rimuovere le caratteristiche incompatibili dal flusso.

#### Rimuovere funzionalità incompatibili dal flusso

Puoi utilizzare vari metodi per trovare e rimuovere funzionalità dal flusso. Questa sezione mostra alcune opzioni che consentono di risolvere gli errori di incompatibilità.

#### Origini dati incompatibili

Se l’origine dati non è compatibile, ad esempio un nuovo connettore aggiunto non è ancora supportato in Tableau Prep Conductor, sarà necessario connettersi a un’origine dati supportata.

Per modificare la connessione dati, consulta [Sostituisci l’origine dati](https://help.tableau.com/current/prep/it-it/prep_add_input_data.htm#input_replace).

#### Funzionalità incompatibili

Per rimuovere le funzionalità incompatibili, è necessario individuare le fasi in cui le funzionalità sono state utilizzate e rimuoverle. Per individuare le funzionalità non compatibili, segui le istruzioni riportate in [Identificare le funzionalità non compatibili](#identify_incompat_features).

1. Se la funzionalità è un tipo di fase, nel riquadro di flusso fai clic sulla fase in cui è stata utilizzata la funzionalità. Fai clic con il pulsante destro del mouse o premi Ctrl + clic (MacOS) sul passaggio e seleziona Rimuovi.
2. Se la funzionalità è un’operazione di pulizia, nel riquadro di flusso fai clic sulla fase in cui è stata utilizzata la funzionalità. Per visualizzare un elenco delle modifiche, puoi posizionare il puntatore del mouse sulle annotazioni nel riquadro Flusso o nel riquadro Profili o Risultati.
    
    **Nota**: in Tableau Prep Builder versione 2019.1.3 e successive puoi passare all’icona che rappresenta la modifica che si sta cercando in una fase nel riquadro di flusso o nella scheda del profilo, quindi seleziona l’annotazione dall’elenco delle modifiche. La modifica viene evidenziata nel riquadro Modifiche, nel riquadro Profilo o nel riquadro Risultati e nella griglia di dati.
3. Apri il riquadro Modifiche se necessario e seleziona la modifica corrispondente alla caratteristica da rimuovere. Fai clic sulla modifica per selezionarla e fai clic su Rimuovi per eliminarla dal flusso.
    
    ![Riquadro Modifiche in un flusso di Tableau Prep con evidenziata la “X” per rimuovere una modifica dal flusso.](/tableau/current/it-it/prep/it-it/Img/prep_conductor_remove_feature.png)
4. Ripeti questi passaggi per sostituire altre funzionalità. Salva il flusso e ripubblicalo.