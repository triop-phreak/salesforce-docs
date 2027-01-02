---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 22ff00deebe826dacedf3632cb247fd0c85a4e24fb91f87193446c0689843b87
title: Installare il client Windows
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/to_bridge_window_install.md
canonical_url: https://help.tableau.com/current/online/it-it/to_bridge_window_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6cbe50330dad0d837a4433fe24323efcddb28014155865a6105bf061d793857a
description: Install and upgrade the Tableau Bridge Windows client.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Installare il client Windows

Per le installazioni in Windows, Tableau consiglia di installare il client Bridge in un computer dedicato protetto dal firewall in modo che non entri in competizione con le risorse di altre applicazioni.In un computer è possibile installare un solo client.

### Requisiti del client Bridge

Di seguito sono riportati i requisiti di accesso e di amministrazione per il client Bridge.

- Per eseguire l’accesso interattivo a Tableau Cloud, è necessaria l’interfaccia utente del client Bridge.
- Un _profilo utente_ nell’unità di avvio per archiviare il contenuto di `My Tableau Bridge Repository.`
- L’utente che esegue l’accesso deve essere l’amministratore locale del computer (o equivalente) per eseguire il client Bridge in modalità Servizio.
- Accesso all’archivio credenziali del sistema operativo specifico per l’utente corrente per archiviare:
    - Token di accesso al server online specifici per l’utente corrente della sessione di Windows.
    - Credenziali di connessione dati (semplici informazioni di accesso) per richieste di estrazione remota.

### Raccomandazioni per il sistema

Bridge è disponibile per il sistema operativo Windows.Puoi anche installare il client in una macchina virtuale.Per maggiori informazioni sulle versioni di Windows supportate e per altre raccomandazioni, consulta [Pianificare la distribuzione di Bridge](https://help.tableau.com/current/online/it-it/to_bridge_scale.htm).[Pianificare la distribuzione di Bridge](https://help.tableau.com/current/online/it-it/to_bridge_scale.htm)

## Installare Bridge

Procedi come segue per installare un client Bridge in Windows.Non è necessario un codice prodotto di Tableau per installare o utilizzare il client.

1. Scarica il programma di installazione dalla pagina [Download](https://www.tableau.com/it-it/support/releases/bridge) sul sito Web di Tableau.È consigliabile scaricare l’ultima versione elencata nella pagina per sfruttare gli aggiornamenti più recenti per la sicurezza e le funzioni.
2. Esegui il programma di installazione.Puoi installare il client utilizzando un account di servizio Windows condiviso.
    
    L’account utilizzato per eseguire il client è l’account che ha effettuato l’accesso a Windows al momento della configurazione.
    
    Se il client è configurato con un account utente locale individuale, non puoi modificare l’account in un account di servizio condiviso senza reinstallare Bridge.Per modificare l’account, disinstalla Bridge come utente corrente, accedi con l’account di servizio condiviso, quindi reinstalla e configura Bridge.
    
    Per la modalità Servizio, l’account utente di Windows deve essere un membro del gruppo Administrators locale nel computer.Inoltre, per aggiornare le origini dati basate su file, l’account deve disporre dell’accesso di dominio all’unità condivisa di rete in cui sono ospitati i dati.
3. Quando richiesto, accetta il contratto di licenza per continuare l’installazione.
4. (Facoltativo) Personalizza l’installazione facendo clic su Personalizza.Puoi modificare una delle seguenti opzioni:
    
    - **Percorso di installazione**: specifica un percorso diverso per l’installazione del client.A meno che l’amministratore Windows non abbia modificato esplicitamente le impostazioni predefinite del profilo dell’utente, le directory TEMP e i profili utente risiedono nell’unità di sistema (ad esempio, C:), anche se il client Bridge è installato in un’unità separata (ad esempio, D:).Si tratta di una considerazione importante per la pianificazione della capacità del disco rigido e delle prestazioni.Per ulteriori informazioni, consulta [Pianificazione dello spazio su disco per Windows](https://help.tableau.com/current/online/it-it/to_bridge_scale.htm#disk-windows).
    - **Crea un collegamento sul desktop**: deseleziona la casella di controllo se non desideri creare automaticamente un collegamento sul desktop per Bridge.
    - **Crea un collegamento nel menu Start**: deseleziona la casella di controllo se non desideri creare automaticamente un collegamento nel menu Start per Bridge.
    - **Abilita la segnalazione errori:** se Bridge ha un problema e si chiude in modo imprevisto, i log e i file di dump degli arresti anomali vengono generati e inviati a Tableau.Per disattivare questa opzione, deseleziona questa casella di controllo durante l’installazione.Puoi anche disattivare questa opzione (o riattivarla) nel client dopo l’installazione.Per maggiori informazioni, consulta [Segnalazioni di errori](#error_reports).
5. Fai clic su Installa per iniziare l’installazione del client.

Dopo aver installato il client, puoi avviarlo facendo doppio clic sul collegamento Bridge sul desktop o da Tableau Desktop (se installato nello stesso computer di Bridge).

### Informazioni su Repository personale di Tableau Bridge

Durante l’installazione di Bridge, viene creata una cartella denominata **Repository personale di Tableau Bridge** nel computer in cui è installato il client Bridge.Questa cartella del repository contiene sottocartelle critiche, ad esempio **Logs** e **Configuration**, necessarie per il corretto funzionamento di Bridge.

La cartella del repository viene creata nella cartella Documents: _\\Users\\<utente>\\Documents\\Repository personale di Tableau Bridge_.

**Importante:** è consigliabile non modificare la cartella utilizzata da Bridge come repository.

## Eseguire l’upgrade di Bridge

Mantenere Bridge aggiornato alla versione più recente garantisce la possibilità di utilizzare nuove funzionalità, aggiornamenti della sicurezza e correzioni dei problemi di prestazioni.A seconda dell’ambiente e delle esigenze di ridondanza, puoi scegliere uno dei tre metodi di upgrade seguenti.

### Metodo 1. Upgrade parallelo (consigliato)

Utilizza questo metodo per i pool con un unico client Bridge se devi ridurre al minimo i tempi di inattività e garantire uno stato di fallback.Questo comporta l’installazione della nuova versione su hardware separato.

**Per eseguire un upgrade parallelo:**

1. **Installa il nuovo client**: installa il client Tableau Bridge più recente su un nuovo computer (consulta la sezione [Installare Bridge](https://help.tableau.com/current/online/it-it/to_bridge_install.htm)).
2. **Unisci il nuovo client al pool**: aggiungi il nuovo client allo stesso pool del client esistente(consulta [Configurare i pool](https://help.tableau.com/current/online/it-it/to_enable_bridge_live_connections.htm)).
3. **Arresta il client precedente**: sul computer precedente arresta il client Bridge:

- Se è in esecuzione in **modalità Servizio**: cambia la modalità in **Applicazione** nell’angolo in basso a sinistra per assicurarti che il servizio si arresti completamente.
- Seleziona **Impostazioni** > **Esci**.

1. **Convalida**: monitora lo stato dei processi Bridge per assicurarti che il nuovo client sia stabile.
2. **Disattiva**: una volta confermata la stabilità del nuovo client, rimuovi il client precedente dal pool:

- Apri le impostazioni del pool in Tableau Cloud, identifica il computer precedente e fai clic su **Elimina**.

- **Pulisci**: attendi che sia trascorso il periodo di timeout dell’aggiornamento dell’estrazione (il valore predefinito è 24 ore) prima di disattivare o riutilizzare l’hardware precedente.

### Metodo 2. Upgrade di un pool con più client

Se il pool contiene già più client attivi, la ridondanza intrinseca del pool ti consente di eseguire l’upgrade senza l’ausilio di hardware aggiuntivo.

**Per aggiornare in sicurezza:**

1. **Esegui l’upgrade di un client**: seleziona un computer nel pool e segui le fasi della procedura **Upgrade non parallelo** descritta di seguito.
2. **Isola il client per eseguire il test**: dopo l’upgrade del primo client e quando questo è tornato online, arresta temporaneamente gli altri client (meno recenti) del pool per forzare l’esecuzione dei processi attraverso la nuova versione.

**Nota:** per arrestarli, passa dalla modalità **Servizio** alla modalità **Applicazione**, quindi seleziona **Impostazioni** > **Esci**.

1. **Monitora**: convalida lo stato dei processi Bridge sul client aggiornato.
2. **Completa il pool**: una volta confermata la stabilità del nuovo client, ripeti il processo di upgrade sui computer rimanenti del pool.

### Metodo 3. Upgrade non parallelo (computer singolo)

Se non puoi utilizzare hardware separato e devi eseguire l’upgrade sul computer esistente, segui questa procedura.

**Avviso:** durante questa procedura i processi Bridge non verranno eseguiti e non avrai la possibilità di valutare la stabilità del nuovo client tramite il confronto con un altro client.

**Per eseguire l’upgrade in un singolo computer**:

1. **Esci dal client corrente**: \* Se è in esecuzione in **modalità Servizio**, passa prima alla modalità **Applicazione** per arrestare il servizio in background.

- Seleziona **Impostazioni** > **Esci**.

1. **Installa l’aggiornamento**: esegui il programma di installazione per la nuova versione di Tableau Bridge.Questa sovrascriverà la versione esistente mantenendo la configurazione precedente.
2. **Riavvio**: dopo l’installazione il client si avvierà automaticamente.Se in precedenza utilizzavi la **modalità Servizio**, riporta l’interruttore su **Servizio**.

### Verifica post-upgrade

Indipendentemente dal metodo utilizzato, dopo l’upgrade verifica sempre quanto segue:

- **Modalità**: verifica che per il client sia impostata la modalità corretta (Servizio, non Applicazione).
- **Stato**: verifica che il client appaia come “Connesso” e “Pronto” nell’interfaccia di Bridge.
- **Timeout**: per i client rimossi, consulta [dataSourceRefreshSettings](https://help.tableau.com/current/online/it-it/to_sync_change_computer_site.htm) se hai personalizzato il timeout predefinito di 24 ore.

## Segnalazioni di errori

È possibile migliorare Bridge tramite l’invio automatico di segnalazioni di errori a Tableau.Le segnalazioni di errori sono costituite da file di dump degli arresti anomali che vengono inviati a Tableau quando il client Bridge si chiude in modo imprevisto (arresto anomalo).Questi file vengono utilizzati per identificare e risolvere i problemi che possono causare la chiusura imprevista del client.

**Importante:** disattivare questa opzione se i dati sono soggetti a eventuali normative sulla privacy.

### Contenuto di una segnalazione di errori

Il pacchetto crittografato è costituito dai file seguenti: file di crash e core dump e file manifesto relativi all’arresto anomalo.

I file possono contenere i dati seguenti:

- Informazioni relative al computer,ad esempio hardware, sistema operativo, dominio e così via.
- Snapshot del contenuto della memoria al momento dell’arresto anomalo,ad esempio quali origini dati avevano estrazioni aggiornate, quali avevano query live e così via.
- Le informazioni che Bridge stava elaborando al momento dell’arresto anomalo, incluse le informazioni identificative del cliente che potrebbero essere usate per correggere l’errore,ad esempio chi sta utilizzando Bridge con quale sito, il nome del client a cui l’utente è connesso e così via.

Per maggiori informazioni sul modo in cui Tableau gestisce le informazioni sensibili, consulta l’[Informativa sulla privacy di Tableau](https://www.tableau.com/it-it/privacy) sul sito Web di Tableau.

### Configurare la segnalazione automatica degli errori

È possibile configurare Bridge in modo che invii automaticamente segnalazioni di errori in uno dei due momenti seguenti: durante il processo di installazione del client o dopo l’installazione direttamente nel client.

#### Attivare l’opzione di segnalazione automatica degli errori durante l’installazione del client

Durante l’installazione l’opzione di invio automatico delle segnalazioni di errori dal client è selezionata per impostazione predefinita.Puoi, tuttavia, rimuovere la selezione.

![Una schermata di installazione di Tableau Bridge con opzioni per creare collegamenti sul desktop e abilitare la segnalazione degli errori.](/tableau/current/it-it/online/it-it/Img/bridge_installer_error_reporting_WOdriver.png)

#### Disattivare l’opzione di segnalazione automatica degli errori nel client

Se decidi di utilizzare l’impostazione predefinita durante il processo di installazione e successivamente decidi di non consentire l’invio automatico delle segnalazioni di errori, puoi modificare l’opzione dal menu client.

![Il menu delle impostazioni di Tableau Bridge offre l'opzione per inviare segnalazioni di errori.](/tableau/current/it-it/online/it-it/Img/bridge_send_error_reports.png)

## Installare Bridge dalla riga di comando

Se sei un amministratore locale nel computer, puoi installare il client Bridge dalla riga di comando.

### Sintassi generale della riga di comando

La sintassi per l’esecuzione del programma di installazione di Bridge dalla riga di comando è la seguente:

`tableauBridge<installer_name>.exe /option1 /option2 PROPERTY1 PROPERTY2`

Alcune note sulla sintassi:

- Il file `tableau<installer_name>.exe` è il programma di installazione del client per il prodotto e la versione in corso di installazione.
- Le opzioni specificano la modalità di esecuzione del processo di installazione.Ad esempio, la visualizzazione dell’output durante l’installazione e la creazione di file di registro.
- Le impostazioni delle proprietà specificano le impostazioni di configurazione che il programma di installazione deve eseguire durante il processo di installazione.

#### Esempio di comando del programma di installazione

L’esempio seguente mostra un comando del programma di installazione con alcune opzioni e alcune impostazioni delle proprietà.

`TableauBridge-20232.23.0611.2007-x64.exe/quiet /passive ACCEPTEULA=1`

Devi eseguire il comando dalla directory in cui si trova il file .exe oppure specificare il percorso completo del file .exe nel computer.Non eseguire il programma di installazione da una directory condivisa nella rete.Invece, scarica il file .exe in una directory sul computer in cui desideri installare il client.

### Opzioni e proprietà del programma di installazione

Puoi specificare una o più opzioni nella riga di comando del programma di installazione.

#### Opzioni del programma di installazione

Un paio di note relative alle opzioni: 

- Ogni opzione è preceduta da una barra (/).
- Le opzioni devono essere specificate prima delle proprietà.

<table class="simple-table"><colgroup><col style="width: 25%;"><col></colgroup><tbody><tr><th>Opzione</th><th>Descrizione</th></tr><tr><td><code>quiet</code></td><td>Esegue il programma di installazione senza messaggi (stato o avanzamento dell’installazione) e senza richiedere l’interazione dell’utente.Il client non si avvia al termine dell’installazione.</td></tr><tr><td><code>passive</code></td><td>Esegue il programma di installazione e visualizza le finestre di dialogo e lo stato dell’installazione.All’utente non è richiesto l’inserimento di dati.Il client si avvia al termine dell’installazione.</td></tr><tr><td><code>norestart</code></td><td>Blocca qualsiasi tentativo di riavvio.Per impostazione predefinita, il programma di installazione chiederà conferma prima di riavviare, a meno che non venga eseguito in modalità non interattiva.</td></tr><tr><td><code>log "<em>logfile.txt</em>"</code></td><td>Registra le informazioni sull’installazione nel percorso e nel file specificato.Specifica il percorso e il nome del file, ad esempio <code>/log "c:\logs\logfile.txt"</code>.Il file di log predefinito è la directory di sistema <code>%TEMP%</code>.</td></tr><tr><td><code>repair</code></td><td>Esegue il programma di installazione per ripristinare un’installazione esistente di Bridge.</td></tr><tr><td><code>h</code></td><td>Guida: elenca le opzioni e le proprietà del programma di installazione.</td></tr></tbody></table>

#### Proprietà del programma di installazione

Puoi anche includere una o più proprietà nella riga di comando del programma di installazione.

Alcune note relative alle proprietà:

- Tutte queste proprietà possono essere utilizzate per l’installazione iniziale del client.Non possono essere utilizzate per aggiornare le impostazioni dopo l’installazione iniziale.
- I nomi delle proprietà fanno distinzione tra maiuscole e minuscole.
- Non sono presenti spazi prima e dopo il segno di uguale.
- Ogni insieme di proprietà è delimitato da uno spazio.
- Le proprietà devono essere specificate dopo le opzioni.

<table class="simple-table" style="width: 100%;"><colgroup><col title="1" style="width: 22%;"><col title="2" style="width: 40%;"><col></colgroup><tbody><tr><th>Proprietà</th><th>Descrizione</th><th>Valore</th></tr><tr><td><code>ACCEPTEULA</code></td><td>Accetta il Contratto di licenza con l’utente finale (EULA).Se non imposti questa opzione su <code>1</code>, Bridge non può essere installato in modalità non interattiva.</td><td>1=Accetta<br>0=Non accettare (valore predefinito)</td></tr><tr><td><code>CRASHDUMP</code></td><td>Puoi impostare questa opzione su "1" per contribuire al miglioramento di Bridge inviando automaticamente segnalazioni di errori a Tableau quando il client si arresta in modo anomalo.Per maggiori informazioni, consulta <a href="#error_reports" class="xref">Segnalazioni di errori</a>.</td><td>1=Sì (valore predefinito)<br>0=No</td></tr><tr><td><code>DESKTOPSHORTCUT</code></td><td>Crea un collegamento sul desktop.</td><td>1=Sì (valore predefinito)<br>0=No</td></tr><tr><td><code>DRIVERDIR</code></td><td>Consente di specificare una directory di installazione (diversa da quella predefinita) per i driver per il database.Questa opzione crea la directory e una voce nel registro HKEY_LOCAL_MACHINE\.Il percorso predefinito per i driver è C:\Program Files\Tableau\Drivers.</td><td>Un percorso come <code>D:\Drivers</code></td></tr><tr><td><code>INSTALLDIR</code></td><td><p>Specifica una directory di installazione diversa da quella predefinita.</p><p>Se specifichi una directory personalizzata come posizione di installazione e prevedi di installare versioni future in questa stessa posizione, devi selezionare una sottocartella specifica di installazione per la versione.In caso contrario, devi prima disinstallare la versione precedente.</p><p>Le installazioni affiancate di più versioni nella stessa sottodirectory non sono supportate.</p></td><td>Un percorso come <code>D:\Software\Tableau Bridge</code>.</td></tr><tr><td><code>SKIPAPPLICATIONLAUNCH</code></td><td>Puoi impostare questa opzione su "1" per evitare che la nuova applicazione si apra automaticamente al termine del processo di installazione.Questa opzione si applica all’installazione manuale.Questa opzione non si applica alle installazioni non interattive, poiché Tableau Bridge non si apre automaticamente quando si usa questa opzione.</td><td>1=Sì<br>0=No (valore predefinito)</td></tr><tr><td><code>STARTMENUSHORTCUT</code></td><td>Crea una voce Tableau Bridge nel menu Start di Windows.</td><td>1=Sì (valore predefinito)<br>0=No</td></tr></tbody></table>

## Disinstallare Bridge

Benché non sia necessario disinstallare le versioni precedenti di Bridge quando installi una versione più recente, puoi disinstallare Bridge 2018.2 e le versioni successive se non sono più necessarie.

Il metodo principale per la disinstallazione del client è tramite il Pannello di controllo di Windows.

In alternativa, puoi utilizzare la procedura seguente per disinstallare Bridge dalla riga di comando.

1. Apri il prompt dei comandi come amministratore.
2. Nel percorso in cui è stato installato il file .exe esegui il comando seguente:
    
    `tableau<installer_name>.exe /uninstall /quiet`