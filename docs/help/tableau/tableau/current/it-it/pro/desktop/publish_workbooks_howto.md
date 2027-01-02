---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6d46162c73dd55e567905b910ba6fe106970f54c7e078760bda3bf603ab38fa3
title: Pubblicare una cartella di lavoro
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/publish_workbooks_howto.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/publish_workbooks_howto.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e6fe4bf1e0994b978c3dbd8986b0faee16f9f409aa17f87a80627ba2672f7b9c
description: Comprehensive steps and options for publishing a workbook to Tableau.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Passaggi completi per pubblicare una cartella di lavoro

1. In Tableau Desktop, apri la cartella di lavoro che desideri pubblicare.
2. Seleziona **Server** > **Pubblica cartella di lavoro**.
    
    Se l’opzione Pubblica cartella di lavoro non è disponibile nel menu Server, verifica che sia attivo un foglio di lavoro o una scheda dashboard (non la scheda Origine dati).
    
    Se necessario, accedi a un server. Per Tableau Cloud, inserisci **https://online.tableau.com**. Per maggiori informazioni, consulta [Accedere a Tableau Server o Tableau Cloud da Tableau Desktop](https://help.tableau.com/current/pro/desktop/it-it/sign_in_server.htm)
3. Nella finestra di dialogo Pubblica cartella di lavoro, seleziona il progetto, immetti un nome per la cartella di lavoro e aggiungi i tag di ricerca.
    
    I tag aiuteranno gli utenti a trovare le cartelle di lavoro correlate quando esplorano il server. Separa i tag utilizzando una virgola o uno spazio. Per aggiungere un tag contenente uno spazio, posizionalo tra virgolette.
    
    ![](/tableau/current/it-it/pro/desktop/it-it/Img/publish-add-tags.png)
4. Per Autorizzazioni, accetta le impostazioni predefinite del progetto.
    
    In genere, un amministratore del sito gestisce le autorizzazioni sul server. Se ritieni che la tua cartella di lavoro costituisca un’eccezione, collabora con l’amministratore per determinare la migliore linea d’azione. Vedi [Impostare le autorizzazioni per la pubblicazione di un’origine dati o di una cartella di lavoro](https://help.tableau.com/current/pro/desktop/it-it/publish_workbooks_permissions_add.htm#permissions).
5. Per Origini dati: seleziona Modifica per specificare se i dati devono essere incorporati nella cartella di lavoro o pubblicati separatamente oppure per modificare la modalità di autenticazione degli utenti con le origini dati.
    
    - Se stai pubblicando un’estrazione e vuoi configurare una pianificazione di aggiornamento, è necessario selezionare Incorpora password o Consenti l’accesso di aggiornamento.
    - Se la cartella di lavoro si connette a un’origine dati Tableau, è consigliabile incorporare la password. Se invece scegli di richiederla gli utenti, questi devono ricevere autorizzazioni aggiuntive per l’origine dati.
    
    Per maggiori informazioni, consulta [Impostare le credenziali per accedere ai dati pubblicati](https://help.tableau.com/current/pro/desktop/it-it/publishing_sharing_authentication.htm).
6. Configura le [Opzioni di pubblicazione variabili](#variable-options) disponibili per questa cartella di lavoro.
7. Fai clic su Pubblica.
8. (Facoltativo) Imposta una pianificazione di aggiornamento per ogni estrazione pubblicata.
    
    Nel flusso di lavoro di pubblicazione vengono illustrate queste procedure. Per alcuni tipi di dati pubblicati in Tableau Cloud, il processo di pubblicazione avvia Tableau Bridge sul computer.
    
    Per maggiori informazioni, consulta [Pianificare l’aggiornamento di un’estrazione quando si pubblica una cartella di lavoro](https://help.tableau.com/current/pro/desktop/it-it/publish_workbooks_schedules.htm).

## Opzioni di pubblicazione variabili

Le opzioni seguenti vengono visualizzate quando sono appropriate per la cartella di lavoro.

### Mostrare o nascondere fogli

Per impostazione predefinita, Tableau Desktop pubblica tutti i fogli in una cartella di lavoro a fogli multipli. Nella sezione Fogli della finestra di dialogo Pubblica cartella di lavoro è possibile specificare i fogli da includere. È utile nascondere i fogli quando desideri pubblicare una dashboard o una storia senza visualizzare i fogli di lavoro utilizzati per crearla.

**Importante:** nascondere i fogli non è una misura di sicurezza. Chiunque disponga della funzionalità Scarica cartella di lavoro/Salva una copia può accedere ai fogli nascosti. Anche altre autorizzazioni di modifica possono consentire l’accesso ai fogli nascosti. Per maggiori informazioni, consulta [Accesso ai contenuti e proprietà](https://help.tableau.com/current/server/it-it/permissions.htm) nella Guida di Tableau Server.

### Mostra fogli come schede

Se selezioni più fogli da visualizzare, è possibile specificare la modalità di navigazione da parte degli utenti.

- Seleziona la casella di controllo Mostra fogli come schede per fornire la navigazione basata su schede.
    
    ![](/tableau/current/it-it/pro/desktop/it-it/Img/pubilsh_sheets_as_tabs.png)
- Deseleziona la casella di controllo per consentire agli utenti di aprire una sola vista alla volta.

La modalità di configurazione delle schede dei fogli influisce anche sulle autorizzazioni. Quando una cartella di lavoro mostra i fogli come schede, ai fogli vengono applicate le regole di autorizzazione a livello di cartella di lavoro. Quando i fogli non vengono mostrati come schede, le eventuali modifiche apportate alle autorizzazioni delle cartelle di lavoro non si applicano ai singoli fogli (ovvero alle viste). Le autorizzazioni a livello di vista devono essere impostate in modo indipendente. Per maggiori informazioni, consulta la scheda [Impostare le autorizzazioni per un contenuto](https://help.tableau.com/current/server/it-it/permissions.htm#set-permissions) nell’argomento [Autorizzazioni](https://help.tableau.com/current/server/it-it/permissions.htm).

### Mostra selezioni

Utilizza l’opzione Mostra selezioni per evidenziare una parte specifica della vista quando altri utenti aprono la cartella di lavoro. Prima di iniziare il processo di pubblicazione, effettua le selezioni in Tableau Desktop.

### Includi file esterni

In generale, se le viste contengono informazioni non disponibili per il server, puoi usare l’opzione Includi file esterni durante la pubblicazione. Con questa opzione è possibile includere un file flat locale. Quando selezioni Includi file esterni, Tableau inserisce una copia del file locale (come Excel o CSV) all’interno della cartella di lavoro sotto forma di pacchetto. In questo modo altri utenti possono visualizzare i dati, ma di fatto viene creato uno snapshot statico.

L’opzione Includi file esterni è disponibile o meno a seconda che tu esegua la pubblicazione su Tableau Server o su Tableau Cloud.

**Per Tableau Server**

Se esegui la pubblicazione di contenuto che fa riferimento a dati o immagini su un’unità mappata, puoi selezionare l’opzione Includi file esterni al momento della pubblicazione. In alternativa, puoi modificare le informazioni di connessione in modo che la cartella di lavoro faccia riferimento al percorso UNC dei dati. Ad esempio, potresti modificare **D:\\datasource.xls** in **\\\\filesrv\\datasource.xls**.

**Per Tableau Cloud**

Puoi pubblicare una cartella di lavoro connessa a dati locali, come Excel o dati di testo nella rete privata, come file Excel e dati SQL Server, a cui Tableau Cloud non può connettersi direttamente. Controlla se le connessioni nell’origine dati sono supportate da Tableau Bridge. Per maggiori informazioni, consulta [Connettori supportati](https://help.tableau.com/current/online/it-it/to_sync_local_data.htm#supported-connectors).

Esegui una di queste operazioni:

- Se tutti i connettori sono supportati da Tableau Bridge, puoi ignorare la casella di controllo **Includi file esterni**, ma devi utilizzare Bridge per mantenere aggiornati i dati. Per maggiori informazioni, consulta [Utilizzare Tableau Bridge per mantenere aggiornati i dati di Tableau Cloud](https://help.tableau.com/current/online/it-it/qs_refresh_local_data.htm).
- Se una delle connessioni nell’origine dati non è supportata da Tableau Bridge, puoi selezionare la casella di controllo **Includi file esterni**. Tableau Cloud potrà quindi aggiornare i dati a cui è possibile connettersi direttamente. I dati basati su file non possono essere aggiornati e in questo caso i relativi dati rimangono statici.
- Per i file flat (Excel, .csv, .txt), puoi evitare di selezionare Includi file esterni. Viene creata un’estrazione shadow e la vista dovrebbe essere visualizzata correttamente.   
    Inoltre, se pubblichi un’origine dati in modo indipendente (non incorporata in una cartella di lavoro), selezionando la casella Includi file esterni il file non verrà archiviato sul server. Per mantenere aggiornata un’origine dati pubblicata, devi utilizzare Tableau Bridge e assicurarti che il file sia ospitato in un percorso di rete (percorso UNC) raggiungibile.

### Anteprima dei layout dei dispositivi

Per visualizzare la modalità di visualizzazione delle progettazioni nei dispositivi mobili, fai clic su Anteprima dei layout dei dispositivi nel browser al termine della pubblicazione. Scegli quindi un tipo di dispositivo nella parte superiore della vista e una dashboard specifica dal menu a destra.

Se desideri un’anteprima del dispositivo, apri la cartella di lavoro in Tableau Desktop, [modifica i layout dei dispositivi](https://help.tableau.com/current/pro/desktop/it-it/dashboards_dsd_create.htm) ed esegui nuovamente la pubblicazione.

![Anteprima dei layout dei dispositivi con schede per desktop, tablet e telefono.](/tableau/current/it-it/pro/desktop/it-it/Img/dashboard_dsd_web_preview.png)

### Scegliere come generare le anteprime per le cartelle di lavoro con i filtri utente

Nel server, gli utenti possono esplorare il contenuto di Tableau con una visualizzazione di anteprima. Queste immagini di anteprima si basano sui fogli di lavoro. Se la cartella di lavoro contiene filtri utente, è possibile specificare il filtro dell’utente da utilizzare per la creazione delle anteprime. Se ad esempio desideri che l’anteprima mostri tutte le regioni di una previsione di vendita, genera le anteprime in base a un utente in grado di visualizzare tutte le regioni.

Negli scenari seguenti viene visualizzata un’immagine generica al posto dell’anteprima della vista.

- L’utente selezionato non dispone dell’autorizzazione per la visualizzazione dei dati.
- I dati provengono da un’origine dati di Tableau Server che utilizza filtri di origine dati, calcoli utente, rappresentazione o altri riferimenti utente.

![Passando il cursore sul pulsante Visualizzazione specifica dell’utente, viene visualizzata un’anteprima con maggiori dettagli.](/tableau/current/it-it/pro/desktop/it-it/Img/thumbnails2.png)

Per maggiori informazioni sui filtri utente, consulta [Limitare l’accesso a livello di riga di dati](https://help.tableau.com/current/pro/desktop/it-it/publish_userfilters.htm).