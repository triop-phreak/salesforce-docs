---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 20c71ce4f016e749186b33354e426b5e2e5def99773f92b6dd24202571a39c9f
title: Risoluzione dei problemi di Tableau Prep Builder
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/prep/prep_troubleshoot.md
canonical_url: https://help.tableau.com/current/prep/it-it/prep_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a641837011004f37d0b3e070847a3493bb6d0fff8d69e50b7c81113bbf1765ce
description: Troubleshoot Tableau Prep Builder issues and collect logs and crash dumps.
---
[Passa al contenuto principale](#main-content)

# Risoluzione dei problemi di Tableau Prep Builder

In questo articolo vengono elencati i problemi che possono verificarsi quando si utilizza Tableau Prep Builder e suggerimenti per risolverli.

Quando esegui la risoluzione dei problemi relativi al flusso, sia che tu stia eseguendo il debug autonomamente o contattando l’assistenza, in genere devi raccogliere i file di log e i file di dump degli arresti anomali per l’analisi, oltre a documentare le fasi necessarie per riprodurre l’errore. Indicare esattamente le fasi eseguite prima che si verificasse l’errore, così come fornire il file di flusso, è il modo migliore per aiutare lo sviluppatore o il team di assistenza a diagnosticare il problema.

## Raccolta dei file di log e di dump degli arresti anomali

I file di log di Tableau Prep sono archiviati nella cartella Repository personale di Tableau Prep. Per impostazione predefinita, il percorso è:

**Windows**: `C:\Users\<username>\Documents\My Tableau Prep Repository\Logs`.

**MacOS**: `/users/<username>/Documents/My Tableau Prep Repository/Logs`

Per diagnosticare correttamente il problema, devi raccogliere tutti i file di log. Se esegui Tableau Prep Builder, si tratta di tutto il contenuto della cartella “Repository personale di Tableau Prep/Log”. Se esegui Tableau Prep dalla riga di comando, includi i file di log da “Repository personale di Tableau Prep/Repository della riga di comando/Log”.

Questa tabella descrive i diversi file di log generati.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><th>Nome file di log</th><th>Processo che genera il file di log</th><th>Descrizione</th></tr><tr><td>app.log</td><td>Tableau Prep.exe</td><td>File di log dell’interfaccia utente. Prodotto dal codice JavaScript in esecuzione nel processo Electron.</td></tr><tr><td>backendProcessManager.log</td><td>Tableau Prep.exe</td><td>Prodotto dal codice JavaScript che avvia e monitora il processo Java.</td></tr><tr><td><p>preprestapi.log</p></td><td><p>Java.exe</p></td><td><p>File di log prodotto dal codice Java. Le voci del log riguardanti l’utilizzo dell’API REST, la compilazione, la gestione della cache e l’avvio e l’arresto del processo tabminerva (in precedenza prepservice) devono trovarsi qui.</p></td></tr><tr><td>log.txt</td><td><p>prepservice.exe</p><p>tabminerva.exe</p></td><td><p>Questo log è prodotto dal codice C++.</p><p>Include tutte le interazioni con le risorse tecnologiche condivise di Tableau, tra cui le connessioni ai database, le query, l’esecuzione, la memorizzazione nella cache esterna, la pipeline delle query, i protocolli e altro ancora.</p></td></tr><tr><td>tdeserver.txt</td><td>tdeserver64.exe</td><td><p>Questo è il file di log creato dal precedente Motore dati Tableau. Tableau Prep utilizza ancora Motore dati Tableau.</p></td></tr><tr><td>tabprotosrv.txt</td><td>tabprotosrv.exe</td><td><p>Log del server del protocollo. Qualsiasi elemento in cui utilizzi un driver di database ospitato genera righe di log in questo file.</p></td></tr><tr><td>hyperd.log</td><td>hyperd.exe</td><td><p>Log Hyper. Le query e gli errori correlati alle query si trovano in questo file.</p></td></tr></tbody></table>

### Abilitare la registrazione delle query

A partire da Tableau Prep Builder versione 2026.2, puoi attivare l’impostazione Abilita registrazione query nel menu Guida > Impostazioni e prestazioni senza dover riavviare l’applicazione. Quando è attivata, questa impostazione genera un file di query XML per ogni query eseguita da Tableau Prep Builder. Questa funzionalità può essere utile per diagnosticare problemi relativi al flusso. I log vengono generati e archiviati nella cartella Query.

![Menu della Guida in Tableau Prep che mostra le opzioni del menu Impostazioni e prestazioni.](/tableau/current/it-it/prep/it-it/Img/prep_enable_query_logging.png)

Puoi trovare questi log di query nelle directory seguenti:

**Windows**: `C:\Users\<username>\Documents\My Tableau Prep Repository\Query`

**MacOS**: `/users/<username>/Documents/My Tableau Prep Repository/Query`

### Esecuzione di LogShark

LogShark è un’utilità della riga di comando open source gratuita che puoi utilizzare per estrarre informazioni dai file di registro di Prep per risolvere i problemi e ottenere informazioni su errori e utilizzo. Usando il plug-in LogShark `Prep.twbx`, puoi generare cartelle di lavoro con un errore e una dashboard di flusso per aiutarti ad analizzare e visualizzare i problemi di Prep.

Per informazioni sull’installazione e l’esecuzione di LogShark, vedere [Configurazione del computer per LogShark](https://tableau.github.io/Logshark/docs/logshark_prefunc).

### Creazione di file di dump di arresto anomalo

Oltre ai file di log, devi raccogliere i file di dump di arresto anomalo. Tutto quanto non è stato registrato nei file di log potrebbe essere descritto in dettaglio qui ed essere utile per la risoluzione dei problemi relativi all’avvio dell’applicazione, alle eccezioni o ai problemi durante l’esecuzione di query su .Hyper.

La creazione di file di dump di arresto anomalo è utile per i processi seguenti.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Processo</th><th>Descrizione</th></tr><tr><td>tabminerva.exe (in precedenza prepservice.exe)</td><td>Processo nativo che ospita il resto della logica di business di Tableau Prep. È anche il processo che contiene la tecnologia nativa condivisa di Tableau, inclusi i connettori di database.</td></tr><tr><td>hyperd.exe</td><td>Processo del database Hyper. Ogni volta che una query genera un errore. I file di dump di arresto anomalo di Hyper possono essere utili quando si verifica un errore, perché gran parte delle operazioni eseguite da Tableau Prep comporta l’esecuzione di query su Hyper.</td></tr></tbody></table>

Per creare file di dump di arresto anomalo, procedi come segue, a seconda del tuo sistema operativo.

#### Windows

1. Apri Gestione attività.
2. Fai clic con il pulsante destro del mouse sull’intestazione colonna e seleziona Process name (Nome processo) e Command Line (Riga di comando). In questo modo vengono visualizzati i diversi processi da cui selezionare quello che desideri utilizzare per creare un file di dump di arresto anomalo.
3. Fai clic con il pulsante destro del mouse sul processo tabminerva.exe (in precedenza prepservice.exe).
4. Seleziona Crea file di dump.
    
    Si aprirà una finestra di dialogo che mostrerà la posizione del file di dump di arresto anomalo nel sistema.

#### MacOS

In MacOS sono disponibili due tipi di file diagnostici utili per la risoluzione dei problemi di Tableau Prep:

- Report di arresto anomalo: registra lo stack delle chiamate al momento dell’arresto anomalo, in modo simile a una traccia dello stack.
- File principale: uno snapshot completo della memoria del processo al momento dell’arresto.

In entrambi i casi è necessario terminare il processo di Tableau Prep. Dopo aver raccolto questi file, dovrai riavviare Tableau Prep.

**Prerequisito**: per la raccolta di file principali è richiesto l’accesso come amministratore.

**Fase 1**. Creare un report di arresto anomalo

1. Apri il terminale.
2. Esegui il comando: `pgrep tabminerva | xargs kill -SEGV`
    
    Questo comando termina il processo tabminerva.exe inviando un segnale di errore di segmentazione, che fa sì che MacOS generi automaticamente un report di arresto anomalo.
3. Trova il report di arresto anomalo salvato in: `~/Library/Logs/DiagnosticReports/`
    
    Il nome file è conforme al formato tabminerva\_AAAA-MM-GG-HHMMSS\_nomecomputer.crash o tabminerva\_AAAA-MM-GG-HHMMSS\_nomecomputer.ips

Quando invii questo file all’assistenza o al team di sviluppo Tableau, assicurati di precisare di aver inviato intenzionalmente un segnale di errore di segmentazione per generare il report. Questo distingue la tua operazione da un vero e proprio arresto anomalo.

**Fase 2**. Creare un file principale

Per creare il file principale, utilizza una delle seguenti opzioni:

**Creare un file principale e terminare la sessione di Tableau Prep**

1. Apri il terminale.
2. Esegui il comando `sudo chmod 1777 /cores` per concedere l’accesso in scrittura alla directory del file principali.
3. Esegui il comando `ulimit -c unlimited` per rimuovere il limite relativo alle dimensioni del file principale per la sessione corrente del terminale.
4. Esegui il comando `pgrep tabminerva | xargs kill -SEGV` per terminare il processo e generare il file principale.
5. Trova il file principale in `/cores/`, denominato `core.<process_id>`.

**Creare un file principale mantenendo Tableau Prep in esecuzione**

Questa opzione utilizza l’utilità gcore per acquisire un dump principale di un processo in esecuzione senza terminarlo. Questo processo richiede l’installazione dello strumento da riga di comando Xcode. Per verificare se questa opzione è installata, apri il terminale ed esegui `Bash xcode-select --install`.

1. Apri il terminale.
2. Esegui il comando: `sudo gcore -o /tmp/tabminerva.core $(pgrep tabminerva)`
    
    In questo modo il file di base viene salvato in `/tmp/tabminerva.core`. Tableau Prep continua a funzionare normalmente.

## Errori comuni quando si usa la riga di comando per eseguire i flussi

Puoi eseguire i flussi dalla riga di comando per aggiornare i file di output anziché aprire Tableau Prep Builder per eseguire manualmente ciascun flusso. Mentre questo processo aiuta a costruire l’efficienza nel processo di flusso, se la sintassi non è corretta, o se mancano le credenziali per le connessioni o le posizioni di output, si riceveranno errori durante l’esecuzione di questo processo.

Per un elenco di tutte le opzioni della riga di comando supportate in Tableau Prep, consulta [Riferimento della riga di comando di Tableau Prep](https://help.tableau.com/current/prep/it-it/prep_command_line_reference.htm).

La seguente tabella descrive gli errori più comuni e come risolverli. Per informazioni su come eseguire i flussi dalla riga di comando, consulta [Aggiornare i file di output del flusso dalla riga di comando](https://help.tableau.com/current/prep/it-it/prep_run_commandline.htm).

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><th>Errore</th><th>Causa</th><th>Come risolvere il problema</th></tr><tr><td>"Argomenti mancanti"</td><td>Manca uno degli argomenti richiesti dalla riga di comando.</td><td>Usare "tableau-prep-cli -help" per un elenco degli argomenti per la riga di comando.</td></tr><tr><td>"Impossibile leggere il file delle connessioni."</td><td>Ci sono errori nella sintassi o nel formato del file credentials.json per le connessioni di input.</td><td>Controllare la sintassi delle connessioni di input nel file .json. Per ulteriori informazioni ed esempi, consulta <a href="https://help.tableau.com/current/prep/it-it/prep_run_commandline.htm" target="_blank" class="xref">Aggiornare i file di output del flusso dalla riga di comando</a></td></tr><tr><td><p>"Ci sono errori nel flusso. Impossibile eseguire il flusso.</p><p>Verificare che il file .json delle credenziali includa tutte le credenziali richieste. Per visualizzare i dettagli di errore, apri il flusso in Tableau Prep Builder.</p></td><td><p>Nel file credentials.json mancano le credenziali per le connessioni di input o il flusso presenta errori.</p></td><td><p>Verifica che il file .json disponga delle credenziali per tutte le connessioni e aprire il file di flusso in Tableau Prep Builder per verificare se vi sono errori nel flusso.</p><p>Se il flusso presenta degli errori, è necessario correggerli e ripubblicare il flusso su Tableau Server, quindi provare ad eseguire nuovamente il processo.</p></td></tr><tr><td>"Impossibile trovare una corrispondenza per &lt;hostname of inputConnections &gt;"</td><td>Nel file credentials.json manca una voce per il nome host (nome del server).</td><td><p>Assicurarsi che il file credentials.json includa le credenziali corrette per il nome host (nome del server).</p><p>Per ulteriori informazioni ed esempi, consulta <a href="https://help.tableau.com/current/prep/it-it/prep_run_commandline.htm" target="_blank" class="xref">Aggiornare i file di output del flusso dalla riga di comando</a></p></td></tr><tr><td>"Non disponiamo delle credenziali di tutte le connessioni nel file tfl/tflx. I seguenti collegamenti non sono stati trovati: &lt;hostname of inputConnections&gt;"</td><td>Il file credentials.json è mancante o ha credenziali errate per il nome host (nome del server) mostrato nel messaggio di errore.</td><td><p>Assicurarsi che il file credentials.json includa le credenziali corrette per il nome host (nome del server) mostrato nel messaggio di errore.</p><p>Per ulteriori informazioni ed esempi, consulta <a href="https://help.tableau.com/current/prep/it-it/prep_run_commandline.htm" class="xref">Aggiornare i file di output del flusso dalla riga di comando</a></p></td></tr><tr><td>"Errore di accesso al server &lt;serverUrl&gt; come utente &lt;userName&gt;. Controllare le credenziali."</td><td>Le credenziali del file credentials.json sono errate per Tableau Server.</td><td><p>Assicurati che il file credentials.json includa tutte le credenziali e gli elementi corretti per la connessione di output.</p><p>Per ulteriori informazioni ed esempi, consulta <a href="https://help.tableau.com/current/prep/it-it/prep_run_commandline.htm" class="xref">Aggiornare i file di output del flusso dalla riga di comando</a></p></td></tr><tr><td>"Impossibile accedere correttamente come &lt;userName&gt; al server &lt;serverUrl&gt;(&lt;contentUrl&gt;)"</td><td>Le credenziali del file credentials.json sono errate per Tableau Server.</td><td><p>Assicurati che il file credentials.json includa tutte le credenziali e gli elementi corretti per la connessione di output.</p><p>Per ulteriori informazioni ed esempi, consulta <a href="https://help.tableau.com/current/prep/it-it/prep_run_commandline.htm" class="xref">Aggiornare i file di output del flusso dalla riga di comando</a></p></td></tr><tr><td>"Non disponiamo delle credenziali di Tableau Server per pubblicare l’estratto di uno o più nodi di output in un file tfl/tflx."</td><td>Il file credentials.json non è stato passato come argomento da riga di comando o mancano le credenziali per la connessione di output.</td><td><p>Assicurarsi che il percorso del file credentials.json sia incluso nella riga di comando e verificare che il file credentials.json includa tutte le credenziali e gli elementi corretti per la connessione di output.</p><p>Per ulteriori informazioni ed esempi, consulta <a href="https://help.tableau.com/current/prep/it-it/prep_run_commandline.htm" class="xref">Aggiornare i file di output del flusso dalla riga di comando</a></p></td></tr><tr><td>"Server api Loom rest non avviato"</td><td>L’installazione o la configurazione dell’ambiente non è corretta.</td><td><p>Verifica che Tableau Prep Builder sia installato correttamente e di star eseguendo il comando come amministratore.</p><p>Per informazioni su come installare Tableau Prep Builder, vedi <a href="https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_download_and_install.htm" target="_blank">Installare Tableau Desktop o Tableau Prep Builder dall’Interfaccia utente</a>.</p></td></tr><tr><td>"Errore. Il file di flusso non esiste."</td><td>Il percorso del file di flusso non è corretto.</td><td>Assicurarsi che il percorso corretto del file di flusso sia incluso nella riga di comando.</td></tr><tr><td>"Errore. Il file delle connessioni non esiste."</td><td>Il percorso del file credentials.json non è corretto.</td><td>Assicurati che il percorso corretto del file credentials.json sia incluso nella riga di comando.</td></tr><tr><td>"Impossibile trovare una corrispondenza per &lt;mapr01:5181&gt;,&lt;mapr02:5181&gt;,&lt;mapr03:5181&gt;"</td><td>È necessario specificare un ID porta specifico durante la connessione ad Apache Drill utilizzando ZooKeeper.</td><td>Includi un file credentials.json nella riga di comando che specifica "porta": 31010 per le credenziali di input.</td></tr></tbody></table>

## Errori comuni di Tableau Prep

La tabella seguente descrive alcuni errori comuni che possono verificarsi quando utilizzi Tableau Prep e alcune soluzioni da provare.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><tbody><tr><th>Errore</th><th>Causa</th><th>Come risolvere il problema</th><th>Articolo della Knowledge Base</th></tr><tr><td>Impossibile connettersi a Tableau Server. Verifica che il server sia in esecuzione e che l’URL sia corretto. <code>tableauErrorCode=0xD5A9A6F9; tableauStatusCode=UNAUTHENTICATED; exceptionName=VizportalAuthenticationException</code></td><td>Un proxy o un firewall impedisce al browser incorporato di Tableau Prep Builder di completare l’handshake di accesso a Tableau Cloud.</td><td><p>Collabora con il reparto IT per inserire nell’elenco consentiti gli URL di Tableau Cloud attraverso il proxy.</p><p>Disconnettiti e accedi di nuovo da Tableau Prep Builder.</p><p>Se è presente uno script di configurazione automatica del proxy, verifica che gestisca l’autenticazione senza richiedere le credenziali.</p></td><td><a href="https://kb.tableau.com/articles/issue/Unable-to-sign-in-to-Tableau-Online-from-Tableau-Prep-Builder-in-an-authentication-required-Proxy-environment?lang=it-it" target="_blank">Impossibile accedere a Tableau Online da Tableau Prep Builder in un ambiente proxy che richiede l’autenticazione (in inglese)</a></td></tr><tr><td><p>Il certificato SSL necessario potrebbe essere mancante o non corrispondere al certificato di Tableau Server per [nomehostserver].</p><p>Viene visualizzato anche nella forma “Unable to find requested certificate path for flow ID” (Impossibile trovare il percorso del certificato richiesto per l’ID flusso) durante l’esecuzione di flussi sul server.</p></td><td>File della catena di certificati SSL mancante in Tableau Server o non installato sul computer che esegue Tableau Prep Builder. In alcuni casi, il problema è causato da un servizio di bilanciamento del carico AWS che utilizza un criterio TLS incompatibile.</td><td><p>Assicurati che il file della catena di certificati SSL sia caricato in Tableau Server.</p><p>Installa il certificato sul computer in cui è in esecuzione Prep Builder (se facendo doppio clic e selezionando “Install Certificate” (Installa certificato) viene restituito il messaggio “The file is invalid for use as the following: Security Certificate” (Il file non è valido per l’utilizzo seguente: certificato di sicurezza), il file di certificato stesso potrebbe essere danneggiato. Collabora con il reparto IT per esportare un file di catena valido.</p><p>Se ti trovi dietro un servizio di bilanciamento del carico AWS, esegui il downgrade del criterio a ELBSecurityPolicy-TLS-1-2-2017-01.</p></td><td><a href="https://kb.tableau.com/articles/issue/error-the-required-ssl-certificate-might-be-missing-or-doesn-t-match-the-tableau-server-certificate-for-serverhostname-signing-in-from-tableau-prep?lang=it-it" target="_blank">Errore: il certificato SSL richiesto potrebbe essere mancante o non corrispondere al certificato di Tableau Server. Accesso da Tableau Prep (in inglese)</a></td></tr><tr><td><p>L’esecuzione di Tableau Prep Builder è stata arrestata perché un processo sottostante si è arrestato in modo imprevisto. Se il problema persiste, provare a reinstallare il prodotto.</p></td><td><p>Questo problema può essere causato da più fattori: configurazione della VPN o della rete (problema confermato con la VPN di Cato Network, che blocca la comunicazione localhost), interferenza del software antivirus o un file di porta danneggiato quando si apre un file .tfl specifico.</p><p><b>Nota</b>: Tableau Prep Builder non deve mai essere installato su un nodo di Tableau Server. Questa è una causa nota di questo errore.</p></td><td><p>Reinstalla, controlla le esclusioni del software antivirus, verifica la comunicazione localhost IPv4/IPv6</p><p>Se il problema è specifico della VPN, prova una VPN alternativa per isolarlo o coinvolgi il team addetto alla rete per verificare la presenza di blocchi localhost</p><p>Se è correlato a un file .tfl specifico, raccogli i log di Prep e i dump IPS per esaminare gli arresti anomali del processo tabminerva</p><p>Assicurati che Tableau Prep Builder non sia installato su alcun nodo di Tableau Server.</p></td><td><a href="https://kb.tableau.com/articles/issue/error-tableau-prep-stopped-running-because-an-underlying-process-stopped-unexpectedly-when-starting-tableau-prep?lang=it-it" target="_blank">Errore: l’esecuzione di Tableau Prep è stata interrotta perché un processo sottostante si è arrestato in modo imprevisto all’avvio di Tableau Prep (in inglese)</a></td></tr><tr><td>AqlProcessor evaluation failed: Canceled (Valutazione AqlProcessor non riuscita: annullata). Flusso non riuscito dopo una fase di pivot</td><td>Problema noto quando si modifica il valore di una colonna trasformata tramite pivot dopo una fase di pivot.</td><td><p>Nota: questa correzione si applica alle versioni 2022.2 e successive.</p><p>Esegui l’aggiornamento a una versione coperta dalla correzione.</p><p>Come soluzione alternativa per le versioni precedenti, evita di modificare i valori delle colonne trasformate tramite pivot nelle fasi a valle del pivot.</p></td><td><a href="https://kb.tableau.com/articles/Issue/error-system-error-an-error-occurred-while-communicating-with-data-source-loomdatasource-occurs-when-changing-the-value-of-a-pivoted-column-after-the-pivot-step?lang=it-it" target="_blank">Errore: errore di sistema: si è verificato un errore durante la comunicazione con l’origine dati (LoomDataSource) quando si modifica il valore di una colonna trasformata tramite pivot dopo la fase di pivot (in inglese)</a></td></tr><tr><td>Questo flusso richiede più memoria di quella attualmente allocata per eseguire questa azione. Valuta la possibilità di filtrare i dati o di suddividere il flusso in parti più piccole.</td><td>Le dimensioni o la complessità del flusso richiede più memoria di quella disponibile per completare il processo del flusso in Tableau Cloud.</td><td><p>Semplifica il flusso. Prova a rimuovere i campi inutilizzati, ad applicare filtri, a spostare filtri o aggregazioni prima di un join per ridurre la tabella.</p><p>Prova a dividere il flusso in flussi più piccoli, utilizzando gli output dei flussi come input per un flusso finale.</p><p>Per altre idee, consulta <a href="https://www.tableau.com/it-it/blog/best-practices-authoring-data-preparation-flow" target="_blank">Procedure consigliate per migliorare le prestazioni dei flussi di preparazione dei dati</a> (in inglese).</p></td><td><a href="https://help.salesforce.com/s/articleView?id=001474406&amp;type=1" target="_blank">Errore “Impossibile allocare ###### byte di memoria: è stato superato il limite ‘global memory limit’ di ###### byte” durante il tentativo di eseguire un flusso (in inglese)</a></td></tr><tr><td>Impossibile pubblicare l’origine dati: il flusso viene eseguito correttamente in locale o durante l’output in un file .hyper, ma non riesce quando viene pubblicato in Tableau Cloud.</td><td>Il flusso non riesce a causa delle dimensioni del file temporaneo, che superano i limiti di Tableau Cloud. Il problema si verifica anche quando un flusso non riesce con errori SQL relativi alla memoria (ad esempio, in caso di operazioni JOIN di grandi dimensioni) che emergono solo in Tableau Cloud, non in locale.</td><td><p>Passa l’output a un file .hyper locale per verificare che il problema sia specifico del cloud.</p><p>Riduci la complessità del flusso, suddividilo in flussi più piccoli, rimuovi le colonne inutilizzate o utilizza connessioni live.</p></td><td>Non applicabile</td></tr><tr><td>Prep Builder non si apre in Windows. I log di debug mostrano un errore relativo a un percorso di cartella temporanea relativo.</td><td><p>La variabile di ambiente TEMP di Windows è impostata su un percorso relativo (ad esempio, <code>%USERPROFILE%\AppData\Local\Temp</code>) o contiene una voce di percorso duplicata.</p><p>Tableau Prep Builder richiede un percorso assoluto.</p></td><td><p>Verifica che la variabile di ambiente TEMP di Windows sia impostata su un percorso assoluto (ad esempio, <code>C:\Users[username]\AppData\Local\Temp</code>)</p><p>Rimuovi eventuali voci duplicate dalla variabile TEMP.</p></td><td>Non applicabile</td></tr></tbody></table>

## Altri articoli in questa sezione