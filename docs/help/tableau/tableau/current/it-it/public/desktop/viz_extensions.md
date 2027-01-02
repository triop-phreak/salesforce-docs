---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c137313e810d5be8c690d3719de8bb914b6403f77646f42b4906609eab2de65f
title: Aggiungere estensioni di visualizzazione al foglio di lavoro
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/viz_extensions.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/viz_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 694cbc50e125a032c3bb9e25d50d3fbeacfa4e5c3e6f93a82c0d942b81287432
description: Add Viz Extensions to a worksheet to extend visual capabilities.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Aggiungere estensioni di visualizzazione al foglio di lavoro

Le estensioni di visualizzazione sono applicazioni Web in grado di estendere le funzionalità visive native di Tableau.Le estensioni di visualizzazione offrono agli utenti la possibilità di interagire con tipi di visualizzazioni personalizzati nei propri fogli di lavoro.

Le estensioni di Tableau espandono le funzionalità dei fogli di lavoro tramite applicazioni Web create da Tableau, dai partner di Tableau e da sviluppatori di terze parti della nostra community.Se sei uno sviluppatore e desideri creare le tue estensioni personalizzate, consulta la documentazione dell’[API Extensions di Tableau](https://tableau.github.io/extensions-api/) su GitHub.

Un’estensione di visualizzazione è simile a un’[estensione di dashboard](https://help.tableau.com/current/pro/desktop/it-it/dashboard_extensions.htm?_gl=1*uu9rzu*_ga*MTY0NjQ4Mjc3NS4xNzA3NzcyMzUx*_ga_8YLN0SNXVS*MTcxMjE2NjcxNC41NC4xLjE3MTIxNzA1MzUuMC4wLjA.) in quanto è un’applicazione Web ospitata in [Tableau Exchange](https://exchange.tableau.com/it-it/).Ciò che la rende diversa da un’estensione di dashboard è il fatto che può essere aggiunta a un foglio di lavoro durante la creazione della visualizzazione, anziché aggiungerla a una dashboard come oggetto.

## Aggiungere un’estensione di visualizzazione a un foglio di lavoro

Esistono due modi per aggiungere un’estensione di visualizzazione al foglio di lavoro tramite la scheda Indicatori.Puoi aggiungerla come file locale, se l’hai già scaricato tramite Tableau Exchange.In alternativa, puoi scaricarlo da Tableau Exchange durante il flusso di authoring della visualizzazione.

### Aggiungere un’estensione di visualizzazione come file locale

Se hai già selezionato e scaricato un’estensione di visualizzazione da Tableau Exchange, questa verrà salvata sul tuo computer come file .trex.

1. Apri una cartella di lavoro di Tableau e connettiti all’origine dati.
2. In un foglio di lavoro, nella scheda Indicatori, espandi il menu a discesa Tipo di indicatore.
3. In Estensioni di visualizzazione seleziona Aggiungi estensione.  
      
    ![Menu a discesa della scheda Indicatori con l’opzione Estensioni di visualizzazione.](/tableau/current/it-it/public/desktop/it-it/Img/viz_ext_marks_AddExt.png)
4. Nella finestra di dialogo Aggiungi un’estensione visualizzata seleziona Accedi alle estensioni di visualizzazione locali.  
      
    ![Finestra di dialogo Aggiungi un’estensione con l’opzione Accedi alle estensioni di visualizzazione locali.](/tableau/current/it-it/public/desktop/it-it/Img/viz_ext_addlocal.png)
5. Individua e apri il file .trex salvato.
6. Se richiesto, consenti o nega l’accesso dell’estensione di visualizzazione ai dati della cartella di lavoro.

L’estensione di visualizzazione viene caricata nella vista e il tipo di indicatore cambia nel nome dell’estensione di visualizzazione.

### Aggiungere un’estensione di visualizzazione durante l’authoring della visualizzazione

Se non hai già selezionato e scaricato un’estensione di visualizzazione, puoi farlo durante il flusso di authoring di una visualizzazione.

1. Apri una cartella di lavoro di Tableau e connettiti all’origine dati.
2. In un foglio di lavoro, nella scheda Indicatori, espandi il menu a discesa Tipo di indicatore.
3. In Estensioni di visualizzazione seleziona Aggiungi estensione.  
      
    ![Menu a discesa della scheda Indicatori con l’opzione Estensioni di visualizzazione.](/tableau/current/it-it/public/desktop/it-it/Img/viz_ext_marks_AddExt.png)
4. Nella finestra di dialogo Aggiungi un’estensione visualizzata seleziona l’estensione di visualizzazione da caricare nel foglio di lavoro.In questo esempio carichiamo un diagramma di Sankey creato da Tableau.  
      
    ![Finestra di dialogo Aggiungi un’estensione per cercare e aggiungere un’estensione da Tableau Exchange.](/tableau/current/it-it/public/desktop/it-it/Img/viz_ext_addext.png)
5. Se richiesto, consenti o nega l’accesso dell’estensione di visualizzazione ai dati della cartella di lavoro.Per ulteriori informazioni, consulta Sicurezza dei dati, estensioni abilitate alla rete e in modalità sandbox.
6. Seleziona Apri.  
      
    ![Pagina di descrizione di Tableau Exchange per il diagramma di Sankey sviluppato da Tableau.](/tableau/current/it-it/public/desktop/it-it/Img/viz_ext_exchange.png)

L’estensione di visualizzazione viene caricata nella vista e il tipo di indicatore cambia nel nome dell’estensione di visualizzazione.  
  
![Menu a discesa della scheda Indicatori con l’estensione Sankey ingrandita nella sezione Estensioni di visualizzazione.](/tableau/current/it-it/public/desktop/it-it/Img/viz_ext_add_sankey.png)

## Utilizzare la scheda Indicatori per codificare gli indicatori

Trascina i campi nelle caselle di codifica della scheda Indicatori per creare la visualizzazione. Le caselle di codifica degli indicatori e le opzioni di formattazione sono determinate dallo sviluppatore.Controlla la descrizione dell’estensione in Tableau Exchange per informazioni sull’estensione di visualizzazione che stai caricando.

Per proseguire con l’estensione Sankey, segui queste istruzioni per la codifica:

L’estensione Sankey è progettata per utilizzare la codifica specifica dell’estensione per **Livelli** e **Collegamenti**.Questi possono essere utilizzati con le caselle incorporate per la codifica degli indicatori Informazioni e Dettagli per creare il diagramma di Sankey nel foglio di lavoro.

- **Livello** - I livelli Sankey rappresentano le dimensioni delle categorie correlate dal diagramma Sankey.In questa estensione puoi includere fino a 5 dimensioni discrete come livelli.
- **Collegamento** - I collegamenti Sankey connettono le categorie attraverso il diagramma Sankey.Questa codifica ridimensionerà la larghezza di ciascun collegamento in base a una misura numerica.

## Gestire le estensioni nelle cartelle di lavoro

A partire da Tableau 2026.2, puoi visualizzare, eliminare o sostituire tutte le estensioni utilizzate nella cartella di lavoro da un’unica posizione.

Per gestire le estensioni:

1. Dalla barra degli strumenti seleziona Analisi, quindi Gestisci estensioni cartella di lavoro.  
      
    ![Menu a discesa Analisi che mostra varie impostazioni e l’opzione Gestisci estensioni cartella di lavoro evidenziata.](/tableau/current/it-it/public/desktop/it-it/Img/vizext_manageextensions.png)
2. Nella finestra di dialogo Gestisci estensioni cartella di lavoro, seleziona l’estensione che desideri gestire.  
      
    ![Finestra di dialogo Gestisci estensioni cartella di lavoro che mostra i dettagli dell’estensione Sankey selezionata.](/tableau/current/it-it/public/desktop/it-it/Img/vizext_manageextension_dialog.png)
3. Scegli una delle seguenti azioni:
    
    **Eliminazione dell’estensione**: seleziona Elimina per rimuovere l’estensione dalla cartella di lavoro.Puoi vedere dove è attualmente utilizzata l’estensione nella finestra di dialogo Gestisci estensioni cartella di lavoro.L’eliminazione di un’estensione ne comporta la rimozione da tutti i fogli di lavoro, le dashboard e le storie.Le visualizzazioni che utilizzano l’estensione passano al tipo di indicatore Automatico nella scheda Indicatori.
    
    **Sostituzione dell’estensione:** seleziona Sostituisci per passare a un’estensione diversa.Scegli l’estensione a cui desideri passare e seleziona Conferma.La sostituzione di un’estensione sostituisce ogni istanza dell’estensione nell’intera cartella di lavoro.Tableau cerca di mantenere le tue impostazioni dove possibile, ma le impostazioni possono essere diverse a seconda delle estensioni o delle versioni.
4. Al termine delle modifiche, seleziona OK.

Nota: se la cartella di lavoro non contiene estensioni, la finestra di dialogo mostra il messaggio “Nessuna estensione in questa cartella di lavoro”.

## Verificare che le estensioni siano consentite in Tableau Cloud

Se non riesci ad aggiungere un’estensione di visualizzazione, controlla se le estensioni sono state consentite sul sito.Un amministratore di Tableau deve consentire l’esecuzione delle estensioni in un sito e aggiungere le estensioni abilitate alla rete a un elenco consentiti.Gli amministratori devono consentire solo estensioni verificate e attendibili.

Per maggiori informazioni sull’aggiunta di estensioni abilitate alla rete a un elenco consentiti, consulta [Guida di Tableau: Modificare le impostazioni predefinite per un sito](https://help.tableau.com/current/server/it-it/dashboard_extensions_server.htm#change-the-default-settings-for-a-site).

### Sicurezza dei dati, estensioni attendibili di Tableau ed estensioni abilitate alla rete

Le estensioni sono applicazioni Web che sono disponibili in due standard:

- Le _estensioni attendibili di Tableau_ sono state specificamente esaminate e distribuite negli host gestiti da Tableau.Includono le estensioni sviluppate e gestite da Tableau, quelle create dai partner di Tableau Exchange e distribuite con il servizio di revisione delle estensioni e il servizio di hosting di Tableau e le estensioni all’interno del nostro host delle estensioni in modalità sandbox legacy.
- Le _estensioni abilitate alla rete_ sono ospitate da un host di terze parti.Queste estensioni consentono agli sviluppatori di gestire la distribuzione delle proprie estensioni senza la mediazione di Tableau.Includono le estensioni gestite dai partner direttamente per fornire un migliore supporto alla produzione, quelle ospitate e distribuite all’interno della rete locale e infine quelle che richiedono la comunicazione con servizi di terze parti esterni a Tableau.

Prima di consentire un’estensione abilitata alla rete, assicurati che lo sviluppatore e il sito Web che la ospita siano attendibili.Puoi trovare informazioni sull’URL in cui è ospitata l’estensione e sul tipo di accesso ai dati richiesto dallo sviluppatore nella finestra di dialogo Gestisci estensioni cartella di lavoro.  
  
![Finestra di dialogo Gestisci estensioni cartella di lavoro che mostra i dettagli di un’estensione selezionata.](/tableau/current/it-it/public/desktop/it-it/Img/vizext_manageextension_dialog_magnified.png)

Per impostazione predefinita, le estensioni utilizzano il protocollo HTTPS, che garantisce un canale crittografato per l’invio e la ricezione di dati e assicura privacy e sicurezza.Per maggiori informazioni sulla sicurezza dei dati durante l’utilizzo delle estensioni, consulta [Sicurezza delle estensioni - Procedure consigliate per la distribuzione](https://help.tableau.com/current/server/it-it/security_extensions.htm).

### Consentire o negare l’esecuzione di un’estensione abilitata alla rete

Per impostazione predefinita, le estensioni abilitate alla rete devono richiedere l’autorizzazione per essere eseguite.Questa finestra di dialogo di autorizzazione fornisce informazioni sul server di terze parti in cui l’estensione è ospitata e sul livello di accesso ai dati che richiede.Ti consigliamo di esaminare queste informazioni prima di consentire l’esecuzione di un’estensione.

Le estensioni accedono in genere ai dati visibili in una vista.Un’estensione può richiedere un accesso più approfondito ai dati della cartella di lavoro quando richiede “Accesso completo ai dati”.Questo può includere l’accesso a tutti i dati sottostanti, a nomi di tabelle e campi dalle origini dati e a informazioni sulle connessioni all’origine dati.Prima di consentire l’esecuzione dell’estensione nella cartella di lavoro, ti consigliamo di esaminare le informazioni dichiarate nella finestra di dialogo delle autorizzazioni dell’estensione e decidere se consentire o negare l’esecuzione dell’estensione e l’accesso a questi dati.

### Reimpostare l’accesso ai dati per l’estensione abilitata alla rete

Se scegli Nega anziché Consenti nella finestra di dialogo di autorizzazione dell’estensione, l’estensione non verrà caricata nel foglio di lavoro.Se credi che l’estensione sia attendibile e desideri consentirle l’accesso, puoi reimpostare le autorizzazioni aggiungendo di nuovo la stessa estensione di visualizzazione nella cartella di lavoro. In tal modo verrà ricaricata la finestra di dialogo di richiesta dell’autorizzazione.

### Assicurati che l’estensione disponga delle autorizzazioni per accedere alla cartella di lavoro o alla vista

Se pubblichi una cartella di lavoro contenente un’estensione, assicurati che l’estensione abbia accesso ai dati visibili nella vista.I dati visibili sono noti anche come dati di riepilogo.Per concedere questo accesso in Tableau Server o Tableau Cloud, assicurati che la cartella di lavoro o la vista consenta l’autorizzazione Scarica i dati di riepilogo.L’estensione non scarica i dati,ma richiede l’autorizzazione solo per poter interagire con i dati nella vista.

A seconda del fatto che tu abbia scelto di mostrare i fogli come schede al momento della pubblicazione della cartella di lavoro, puoi impostare l’autorizzazione Scarica i dati di riepilogo a livello di cartella di lavoro o di vista.Se i fogli non vengono mostrati come schede, puoi impostare l’autorizzazione a livello di vista.

Se pubblichi la cartella di lavoro o la vista in Tableau Public, l’estensione richiede anche l’accesso ai dati visibili.Per concedere l’autorizzazione, apri Impostazioni e seleziona Consenti accesso.

## Verificare che JavaScript sia abilitato in Tableau Desktop

Le estensioni di visualizzazione interagiscono con i dati utilizzando il catalogo multimediale delle estensioni API di Tableau, una raccolta JavaScript.Se desideri utilizzare le estensioni, assicurati che JavaScript sia abilitato nelle impostazioni di sicurezza:

Scegli Guida > Impostazioni e prestazioni > Imposta sicurezza visualizzazione Web della dashboard > Abilita JavaScript.

## Ricevere assistenza per le estensioni di visualizzazione di terze parti e create da partner di Tableau

Le estensioni di terze parti e create da partner di Tableau non sono supportate direttamente da Tableau.Tuttavia, se hai bisogno di aiuto, alcuni sviluppatori di estensioni forniscono un collegamento al sito Web dello sviluppatore a cui puoi rivolgerti per ricevere assistenza.

Per ottenere assistenza:

1. Cerca il collegamento al sito Web dello sviluppatore nella finestra di dialogo Gestisci estensioni cartella di lavoro o nella pagina di descrizione dell’estensione in Tableau Exchange.
2. Individua l’ID e la versione dell’estensione all’interno della finestra di dialogo Gestisci estensioni cartella di lavoro.Fornire questi dettagli allo sviluppatore è essenziale per la risoluzione dei problemi, in quanto consente di verificare se è utilizzata una versione obsoleta e di individuare l’origine del problema.
3. Contatta direttamente lo sviluppatore dell’estensione tramite il sito Web dello sviluppatore.

Per domande relative all’API Extensions, invitiamo gli sviluppatori a condividere le domande e richiedere assistenza tramite il [canale DataDev Slack](https://tableau-datadev.slack.com/archives/CHJ9BHKG9) oppure a [segnalare su GitHub un problema](https://github.com/tableau/extensions-api/issues) relativo all’API Extensions.