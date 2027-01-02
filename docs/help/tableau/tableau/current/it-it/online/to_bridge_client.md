---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 16d18e72a1be25a58c593c3da82ef4b6bf748a5811cea2f04ec6f90e9c5777fb
title: Informazioni sul client Bridge
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/to_bridge_client.md
canonical_url: https://help.tableau.com/current/online/it-it/to_bridge_client.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3d2c51597b82e96f2d2d49ffbc5c935073e7ce021e700b84602038ab09d487df
description: Understand the Tableau Bridge client and its requirements for Windows and Linux.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Informazioni sul client Bridge

In questo argomento vengono descritti il client Bridge e i requisiti per l’esecuzione e l’utilizzo. Nella maggior parte dei casi, l’amministratore del sito è responsabile dell’installazione e della gestione del client.

**Nota**: il supporto per i token di aggiornamento monouso (talvolta chiamati token di aggiornamento graduale o rotazione dei token di aggiornamento) per le connessioni OAuth è stato aggiunto in Tableau Cloud con la versione 2025.2 (estate 2025) e in Tableau Server con la versione 2025.3 se supportato dall’IdP del provider dell’origine dati. Questi non sono ancora supportati per le connessioni Tableau Bridge a Tableau Cloud. Se utilizzi la configurazione OAuth esterna per la connessione, consulta la documentazione relativa alla [configurazione e all’utilizzo di OAuth](https://tableau.github.io/connector-plugin-sdk/docs/oauth "Documentazione sulla configurazione di OAuth") in GitHub per maggiori informazioni.

## Panoramica del client per Linux e Windows

- Il client Bridge è necessario per consentire la connettività tra Tableau Cloud e i dati in una rete privata.
- L’opzione Client connessi deve essere abilitata per consentire l’esecuzione automatica dei client Tableau Bridge nel sito e, se abilitata, supportare l’autenticazione a più fattori con l’autenticazione Tableau.
- Le sessioni client sono gestite da token di aggiornamento generati dopo un accesso riuscito a Tableau Cloud dal client Bridge. Se il token di aggiornamento non viene utilizzato per 14 giorni, scade. Una volta che il token di aggiornamento è scaduto, è necessario un nuovo accesso a Tableau Cloud. Se un token di aggiornamento viene utilizzato regolarmente, il periodo di tempo per la scadenza dipende da quando è stato attivato un sito. I token di aggiornamento generati nei siti attivati a giugno 2023 (Tableau 2023.2) o successivamente scadono dopo 180 giorni. I token di aggiornamento generati in tutti gli altri siti scadono dopo un anno.
- Per Windows, in un computer è possibile installare un solo client. Per Linux, è possibile installare un solo client per contenitore all’interno di un cluster.
- I driver di database appropriati devono essere installati nel computer in cui è in esecuzione il client.
- Per le connessioni di estrazione, l’utente connesso a Tableau Cloud dal client deve disporre di un ruolo Creator, Explorer (autorizzato a pubblicare) o di uno dei due tipi di ruolo di amministratore del sito: Creator amministratore sito o Explorer amministratore sito. Se l’utente non è un amministratore del sito, deve essere il proprietario dei contenuti.
- Per le connessioni live, l’utente connesso a Tableau Cloud dal client deve disporre di uno dei due tipi di ruolo di amministratore del sito: Creator amministratore sito o Explorer amministratore sito.
- Per mantenere le connessioni live, i database a cui si connettono i contenuti di Tableau _non_ possono essere accessibili dalla rete Internet pubblica.

### Informazioni sul client Bridge per Linux

Puoi distribuire il client Tableau Bridge in un contenitore in Linux. Per utilizzare Bridge in Linux, è necessario creare un’immagine Docker personalizzata, installare il pacchetto RPM e quindi eseguire Bridge dall’interno dell’immagine del contenitore. Consulta [Installare Bridge per Linux per contenitori](https://help.tableau.com/current/online/it-it/to_bridge_linux_install.htm).

### Informazioni sul client Bridge per Windows

Quando il client è in esecuzione, è accessibile dalla barra delle applicazioni di Windows nel computer in cui è installato.

![Connessione Tableau Bridge a un’origine dati online.](/tableau/current/it-it/online/it-it/Img/bridge_client_overview.png)

Il client è composto dai seguenti elementi:

1. **Nome client**, che è anche il nome del computer in cui è installato il client.
2. **Stato connessione** indica se il client è connesso a Tableau Cloud.
3. **Sito**: il sito Tableau Cloud per cui è registrato il client.
4. **Menu Impostazioni**, che contiene le opzioni per disabilitare le segnalazioni degli errori e scollegare il client da un sito.
5. **Origini dati**: per impostazione predefinita, in quest’area viene visualizzato un elenco delle query live sottoposte a bilanciamento del carico (o in pool) da parte dei client nel sito. Questo elenco può contenere anche le origini dati che sono state assegnate allo specifico client utilizzando le pianificazioni Bridge (legacy).
    
    **Nota:** in questo elenco non vengono visualizzate le origini dati o le connessioni virtuali aggiornate con le pianificazioni di aggiornamento di Bridge. Per visualizzare le origini dati o le connessioni virtuali aggiornate con le pianificazioni di aggiornamento di Bridge, passa alla pagina Processi e applica un filtro in base ad Aggiornamenti Bridge.
6. **Stato pooling**: indica se l’origine dati fa parte del pool di client.
    - Live: lo stato Live indica che l’origine dati ha una connessione live e fa parte del pool di client. **Nota:** le connessioni virtuali con connessioni live non vengono visualizzate in questo elenco.
    - Vuoto: uno stato vuoto indica che il client non fa parte del pool. Ciò è dovuto al fatto che l’origine dati utilizza le pianificazioni Bridge (legacy).
7. **Opzioni legacy**: queste opzioni vengono visualizzate al passaggio del mouse per modificare o visualizzare le informazioni di connessione, passare alla pianificazione ed eseguire un aggiornamento manuale al passaggio del mouse per le origini dati che utilizzano pianificazioni Bridge (legacy).
8. **Modalità client** indica se il client è in esecuzione come applicazione o servizio Windows. Per maggiori informazioni, vedi la sezione seguente.

### Requisiti di Windows per le connessioni di estrazione

- Per aggiornare le estrazioni, il client può essere eseguito come servizio Windows o come applicazione.
- Se il client è impostato per l’esecuzione come applicazione, gli aggiornamenti possono essere completati solo quando il computer è acceso, l’utente Windows è connesso e Bridge è in esecuzione.
    
    Se il computer è spento, l’utente si disconnette da Windows o chiude il client, gli aggiornamenti per le origini dati o le connessioni virtuali in esecuzione nel client (tramite il pool o manualmente) non saranno in grado di raggiungere Tableau Cloud e le origini dati o le connessioni virtuali non potranno essere aggiornate finché l’utente non esegue nuovamente l’accesso. Durante questo periodo di tempo, il proprietario dei contenuti riceverà e-mail di notifica degli errori di aggiornamento da Tableau Cloud. Per maggiori informazioni, consulta [Interrompere l’aggiornamento dei dati tramite Bridge](https://help.tableau.com/current/online/it-it/to_sync_signout_unlink.htm).
- Per garantire che gli aggiornamenti delle origini dati basate su file vengano completati senza problemi, un client configurato per l’esecuzione come servizio deve fare riferimento al percorso UNC completo del file di origine e non a quello dell’unità mappata. Ad esempio, usa "\\\\filesrv\\Data\\file.csv" invece di "C:\\Data\\file.csv".
    
    Anche per un client configurato per l’esecuzione come applicazione, è consigliabile che il client faccia riferimento al percorso UNC completo. Per maggiori informazioni, consulta [Modificare il percorso del file per un’origine dati](https://help.tableau.com/current/online/it-it/to_sync_client_settings.htm#file-path).

### Requisiti di Windows per le connessioni live

- Per eseguire le query live, il client può essere eseguito come servizio Windows o come applicazione Windows.

- Ogni sito Tableau Cloud può avere più client che mantengono connessioni live. Questi client possono essere utilizzati anche per l’aggiornamento delle estrazioni.
- Se il client è impostato per l’esecuzione come applicazione, le query live possono essere eseguite solo quando il computer è acceso, l’utente Windows è connesso e Bridge è in esecuzione.
    
    Se il computer è spento, l’utente si disconnette da Windows o chiude il client, gli aggiornamenti per le origini dati o per le connessioni virtuali non saranno in grado di raggiungere Tableau Cloud e i contenuti non potranno essere mantenuti aggiornati.

### Modalità Applicazione o Servizio

Un client può operare in due modalità: Applicazione o Servizio.

La modalità di esecuzione del client dipende dall’account utente di Windows con cui è in esecuzione, dalle impostazioni del sito Tableau Cloud per cui è registrato il client e dalle esigenze generali di aggiornamento dei dati.

- **Applicazione:** quando il client è impostato in modalità Applicazione, viene eseguito come _applicazione_ di Windows.
    
    In questa modalità, il client può facilitare le query live e gli aggiornamenti pianificati per i contenuti che si connettono a dati in una rete privata mentre l’utente dedicato è connesso a Windows. Se l’utente dedicato si disconnette da Windows, il client non sarà in grado di mantenere le query live e di aggiornare le estrazioni sulla base di una pianificazione.
- **Servizio:** quando il client è impostato in modalità Servizio, viene eseguito come _servizio_ di Windows.
    
    In questa modalità, il client viene eseguito continuamente anche se l’utente è disconnesso da Windows. L’account utente di Windows deve essere un membro del gruppo Administrators locale per eseguire il client in modalità servizio. L’account deve inoltre essere in grado di accedere come utente e memorizzare nella cache le credenziali. Questa modalità è consigliata per i client in pool che eseguono il bilanciamento del carico delle query live e degli aggiornamenti pianificati. La modalità Servizio è la modalità predefinita.

Linee guida per la modalità

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 33%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 33%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 33%;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Connessione all’estrazione con aggiornamento pianificato</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Connessione live</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Modalità Applicazione</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" colspan="2"><ul><li colspan="2">Configurare rapidamente e convalidare che il client mantenga aggiornati i contenuti.</li><li colspan="2">Avere un maggiore controllo sul momento in cui il client esegue le attività di aggiornamento dei dati.</li><li colspan="2">Non richiede che l’utente sia un amministratore locale nel computer.</li><li colspan="2">Richiede che l’utente sia connesso a Windows.</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;" rowspan="2">Modalità Servizio</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" colspan="2"><ul><li>Configurare il client una sola volta: se il computer deve essere riavviato, il client si riconnette automaticamente a <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span>.</li><li>Richiede che l’account utente di Windows sia un membro del gruppo Administrators locale nel computer. Inoltre, per aggiornare le origini dati basate su file, l’account deve disporre dell’accesso di dominio all’unità condivisa di rete in cui sono ospitati i dati.</li><li>Non richiede che l’utente sia connesso a Windows.</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Consigliata per il bilanciamento del carico degli aggiornamenti. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/online/it-it/to_enable_bridge_live_connections.htm" class="xref">Configurare i pool</a>.</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Consigliata per il bilanciamento del carico delle query live. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/online/it-it/to_enable_bridge_live_connections.htm" class="xref">Configurare i pool</a>.</p></td></tr></tbody></table>

### Requisiti del client Windows

Per eseguire e utilizzare il client, è necessario soddisfare un determinato insieme di requisiti, nonché alcuni requisiti aggiuntivi specifici per l’attività di aggiornamento dei dati.

### Requisiti di base

- Microsoft Windows 10 o versione successiva, 64 bit
- Windows Server 2016, Windows Server 2019, Windows Server 2022
    
    **Nota**: Windows Server 2025 non è ancora supportato. Per maggiori informazioni, consulta l’articolo [Tableau Server Is Not Compatible With Windows Server 2025](https://help.salesforce.com/s/articleView?id=004811287&type=1) nella Knowledge Base del prodotto.
- Tableau consiglia di installare il client Bridge in un computer dedicato protetto dal firewall.
- Il computer in cui è in esecuzione il client deve trovarsi nello stesso dominio Windows e avere accesso al database sottostante specificato nell’origine dati o nella connessione virtuale.
- Sia il computer che l’account utente di Windows devono avere accesso ai dati sottostanti specificati nell’origine dati o nella connessione virtuale.
- L’opzione _Client connessi_ di Tableau Cloud deve rimanere abilitata per consentire l’esecuzione automatica del client e, se abilitata, supportare l’autenticazione a più fattori con l’autenticazione Tableau. Per maggiori informazioni sull’opzione Client connessi, consulta [Requisito Client connessi per Tableau Bridge](https://help.tableau.com/current/online/it-it/to_connected_clients.htm#bridge).

Per maggiori informazioni, consulta [Pooling della capacità](https://help.tableau.com/current/online/it-it/to_bridge_scale.htm#Pooling).

### Requisiti aggiuntivi per la modalità Servizio

- Per eseguire il client in modalità **Servizio**, l’account utente di Windows che esegue Bridge deve essere un membro del gruppo Administrators locale nel computer. L’utente non deve necessariamente accedere a Windows, ma il computer deve essere acceso con Windows in esecuzione.
- Quando utilizzi il client in modalità Servizio e ti connetti a dati di file ospitati in un’unità condivisa di rete, è necessario che l’account disponga dell’accesso di dominio all’unità condivisa di rete.

## Ripristinare un client in esecuzione in modalità Servizio

In alcuni casi, un imprevisto può interrompere il normale funzionamento delle connessioni dei contenuti. Quando questo accade, viene visualizzato un avviso, di solito contenente informazioni relative alla causa del problema. Tuttavia, se Tableau Cloud non riesce a fornire informazioni per la risoluzione del problema nell’avviso e Tableau Bridge è eseguito come servizio, puoi utilizzare il comando Ripristina per tentare di reimpostare le connessioni.

Per ripristinare un client in modalità Servizio, fai clic con il pulsante destro del mouse sull’icona di Bridge nella barra delle applicazioni di Windows e scegli Ripristina. In questo modo esegui l’arresto e il riavvio del servizio, il che può essere sufficiente per risolvere il problema.

## File temporanei

I file temporanei di Bridge si trovano nella cartella `C:\Users\<username>\AppData\Local\Temp`.

I file temporanei vengono rimossi periodicamente durante la connessione a Tableau Cloud o dopo aver chiuso il client.

- Dopo un aggiornamento, i file `TEMP_*` vengono rimossi.
- I file `hyper_` vengono eliminati dopo la chiusura del client Bridge.
- La cartella TableauTemp non viene rimossa a causa dei requisiti di sistema.

L’impostazione client `cleanUpTempDirOnStartUp` determina se rimuovere i file temporanei all’avvio del client Bridge. Se impostata su False, i file temporanei non vengono rimossi.