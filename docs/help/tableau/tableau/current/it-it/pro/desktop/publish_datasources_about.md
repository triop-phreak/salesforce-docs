---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: db1621482d86b8d62337335a44a18f395303e584420b44557c752a9d2ad52d33
title: Best practice per le origini dati pubblicate
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/publish_datasources_about.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/publish_datasources_about.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 311da28f1adad0b8487cbd5a924fe2031529803bb053fd89ecad3472361bfea7
description: Understand best practices for creating and publishing data sources.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Best practice per le origini dati pubblicate

La pubblicazione di origini dati su Tableau Cloud o su Tableau Server è fondamentale ai fini del mantenimento di un’unica origine per i dati. La pubblicazione consente inoltre la condivisione dei dati tra colleghi, inclusi quelli che non utilizzano Tableau Desktop, ma che dispongono dell’autorizzazione per modificare le cartelle di lavoro nell’ambiente di modifica Web. Gli aggiornamenti a un’origine dati pubblicata passano a tutte le cartelle di lavoro connesse, indipendentemente dal fatto che queste siano pubblicate o meno.

Questo articolo riguarda le origini dati pubblicate in Tableau Cloud e Tableau Server. Per informazioni sulle origini dati pubblicate in Tableau Public, consulta [Utilizzare origini dati pubblicate in Tableau Public](https://help.tableau.com/current/public/desktop/it-it/public_pds.htm).

## Struttura di un’origine dati pubblicata

Un’origine dati di Tableau è costituita dagli elementi seguenti:

**Informazioni sulla connessione dati** che descrivono i dati che desideri introdurre all’interno di Tableau per l’analisi. Quando ti colleghi ai dati in Tableau Desktop, puoi creare join, inclusi join tra tabelle con tipi di dati diversi. È possibile rinominare i campi nella pagina Origine dati così da renderli più descrittivi per le persone che lavorano con l’origine dati pubblicata.

**Un’estrazione**, se decidi di crearne una. Le linee guida per la creazione di un’estrazione sono riportate di seguito, nonché nelle risorse aggiuntive.

**Informazioni su come accedere ai dati o aggiornarli**. La connessione include anche le informazioni di accesso. Di seguito sono riportati alcuni esempi di queste informazioni:

- Il percorso a un file di Excel originale.
- Le credenziali incorporate o i token di accesso OAuth per l’accesso diretto ai dati.
- In alternativa, nessuna credenziale, in modo che agli utenti venga chiesto di immetterle quando desiderano accedere ai dati (sia per visualizzare una cartella di lavoro che si connette a essa o per collegare una nuova cartella di lavoro ai dati).

Per maggiori informazioni, consulta [Impostare le credenziali per accedere ai dati pubblicati](https://help.tableau.com/current/pro/desktop/it-it/publishing_sharing_authentication.htm).

**Personalizzazione e pulizia** che consentono di utilizzare l’origine dati in modo efficiente. Quando stai lavorando con una vista, è possibile aggiungere calcoli, insiemi, gruppi, contenitori e parametri; definire qualsiasi formattazione di campo personalizzata, nascondere i campi inutilizzati e così via.

Tutti questi perfezionamenti diventano parte dei metadati contenuti nell’origine dati che tu pubblichi e gestisci.

## Preparare un’origine dati per la pubblicazione

Quando pubblichi un’origine dati, tieni presente le procedure consigliate seguenti:

- Crea la connessione per le informazioni che vuoi introdurre all’interno di Tableau ed esegui eventuali operazioni di personalizzazione e di pulizia che consentiranno a te e ad altri un utilizzo efficiente dell’origine dati.
- Se necessario, crea un’estrazione dei dati che desideri pubblicare. Per maggiori informazioni, consulta la sezione seguente [Quando utilizzare le estrazioni](#when-extract).
- Sviluppa una convenzione di denominazione dell’origine dati.
    
    - Dopo aver pubblicato un’origine dati, puoi rinominarla in Tableau Cloud o Tableau Server. Per rinominare un’origine dati pubblicata, scegli il menu Altre azioni accanto al nome dell’origine dati. Quindi, scegli Rinomina e inserisci il nuovo nome. Puoi anche utilizzare l’[API REST Aggiorna origine dati](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#update_data_source) per rinominare un’origine dati pubblicata. Assicurati di utilizzare una convenzione di denominazione ben ponderata, per aiutare gli altri utenti dei dati a determinare a quale origine dati connettersi.
    - Quando un’origine dati pubblicata viene rinominata, tutte le cartelle di lavoro che utilizzano tale origine dati utilizzeranno il nuovo nome dopo il completamento del successivo aggiornamento dell’origine dati. Come nel caso della ridenominazione delle cartelle di lavoro, la ridenominazione di un’origine dati pubblicata non viene salvata nella cronologia delle revisioni di un’origine dati.
    - Puoi aggiungere e modificare le didascalie per l’origine dati, ma la modifica della didascalia non cambia il nome dell’origine dati pubblicata sottostante. Se modifichi il nome dell’origine dati pubblicata sottostante, la didascalia non viene aggiornata. Tuttavia non devi preoccuparti: viene ancora fatto riferimento all’origine dati corretta. Vedrai il nome aggiornato dell’origine dati pubblicata sottostante nella scheda Origine dati.
- Valuta l’assegnazione dei ruoli seguenti tra i tuoi utenti di Tableau: 
    
    - Un amministratore dei dati (o team) che crea e pubblica le origini dati per la community di Tableau, che soddisfa i requisiti di dati dell’organizzazione.
    - Un amministratore del sito che gestisce il contenuto pubblicato, gli aggiornamenti delle estrazioni e le autorizzazioni sul server su cui esegui le pubblicazioni (Tableau Server o Tableau Cloud).
    
    La gestione centralizzata consente di evitare la proliferazione delle origini dati. Gli autori che si connettono ai dati gestiti possono essere certi che le risposte che troveranno al loro interno rispecchieranno lo stato corrente dell’azienda.

## Quando utilizzare le estrazioni

Nelle condizioni seguenti è possibile che ti venga richiesta di pubblicare un’estrazione o che tu scelga di farlo, anziché eseguire una connessione live.

### Pubblicazione su Tableau Cloud dei dati che non può raggiungere direttamente

Tableau Cloud nel cloud non può raggiungere le origini dati che mantieni nella tua rete locale. A seconda della connessione, ti potrebbe venire richiesto di pubblicare un’estrazione e impostare una pianificazione di aggiornamento utilizzando Tableau Bridge.

Alcune origini dati ospitate nel cloud richiedono sempre le estrazioni. Queste includono Google Analytics, Salesforce.com, Oracle, OData e alcune origini dati ODBC. Puoi impostare direttamente su Tableau Cloud le pianificazioni degli aggiornamenti per alcune di queste origini dati, per altre puoi utilizzare Tableau Bridge.

Le origini dati dei connettori dati Web richiedono sempre le estrazioni. Se ti connetti all’origine dati utilizzando l’autenticazione standard con nome utente e password, puoi eseguire l’aggiornamento mediante Tableau Bridge. Se esegui la connessione all’origine dati WDC utilizzando l’autenticazione OAuth, sarà necessario utilizzare un metodo alternativo di aggiornamento.

Per maggiori informazioni sul supporto di connessioni di estrazioni e live in relazione ai dati che Tableau Cloud non può raggiungere direttamente, consulta [Utilizzare Tableau Bridge per espandere le opzioni di freschezza dei dati](https://help.tableau.com/current/online/it-it/help.htm#to_sync_local_data.htm) nella Guida di Tableau Cloud.

### Migliorare le prestazioni

Anche se il server supporta le connessioni live ai dati, un’estrazione potrebbe avere più senso. Se ad esempio il database è di grandi dimensioni o la connessione è lenta, è possibile estrarre un sottoinsieme che includa solo le informazioni pertinenti. L’estrazione può risultare più semplice e veloce da utilizzare con la connessione live.

Nei casi in cui è possibile utilizzare una connessione live o un’estrazione che aggiorni in base a una pianificazione, è possibile provare a utilizzare entrambe le opzioni per valutare quella ottimale per il tuo caso.

### Abilitazione di funzionalità che l’origine dati non supporta intrinsecamente

Poniamo ad esempio di voler utilizzare la funzione Mediana con i dati di SQL Server.

Per maggiori informazioni sulla creazione di estrazioni di dati, consulta [Estrarre i dati](https://help.tableau.com/current/pro/desktop/it-it/extracting_data.htm).

## Pubblicazione separata dei dati o incorporazione nelle cartelle di lavoro

È possibile pubblicare le origini dati come risorse autonome a cui si collega la cartella di lavoro oppure puoi pubblicare cartelle di lavoro con le origini dati incluse al loro interno.

Quando pubblichi una cartella di lavoro, se una connessione specifica qualsiasi altra cosa diversa da un’origine dati Tableau pubblicata nello stesso progetto, i dati vengono pubblicati come parte della cartella di lavoro, a volte definiti come _incorporati_ nella cartella di lavoro.

Quando i dati sono incorporati in una cartella di lavoro:

- L’accesso all’origine dati è limitato alla cartella di lavoro in cui sono stati pubblicati. Né tu né altri utenti potete connettervi a tali dati da un’altra cartella di lavoro.
- È possibile impostare le pianificazioni degli aggiornamenti di estrazione con la medesima procedura per le origini dati che pubblichi separatamente.

Ogni modalità di pubblicazione offre i suoi vantaggi. La tabella seguente mostra alcuni punti comuni di confronto. Non è un elenco completo e questi sono generalizzazioni. Le modalità con cui questi e altri fattori si applicano all’utente sono specifici dell’ambiente in uso.

<table style="width: 90%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><thead><tr><th>Pubblicazione separata</th><th>Incorporazione nella cartella di lavoro</th></tr></thead><tbody><tr><td><p>La pubblicazione delle origini dati è un passaggio verso la centralizzazione della gestione dei dati. È possibile creare criteri adatti a ridurre al minimo la proliferazione delle origini dati e consentire agli utenti di trovare i dati appropriati per il loro lavoro.</p></td><td><p>Ogni origine dati incorporata dispone di una connessione distinta ai dati.</p><p>Ciascuna possiede il potenziale di visualizzare qualcosa di diverso dall’altra in qualsiasi momento e la proliferazione dell’origine dati è diffusa.</p></td></tr><tr><td><p>Finalizzata alla condivisione; diventa disponibile per gli altri utenti di Tableau che vogliono connettersi ad essa.</p></td><td><p>I dati sono disponibili solo all’interno della cartella di lavoro, gli altri utenti di <span class="mc-variable Variables.ProductName variable">Tableau Desktop</span> non possono connettersi ad essi.</p></td></tr><tr><td><p>Senza le linee guida di gestione del contenuto e self-service, vedere un lungo elenco di origini dati a cui connettersi può essere fonte di confusione per gli utenti che si basano sui dati per eseguire il proprio lavoro ed è più difficile da gestire nel server.</p></td><td><p>Gli utenti creano le proprie connessioni e sanno esattamente quali dati stanno ricevendo.</p></td></tr><tr><td><p>Gli utenti che modificano un’origine dati condivisa potrebbero essere incerti o non consapevoli degli effetti che tali modifiche esercitano sulle cartelle di lavoro connesse.</p></td><td><p>La modifica dei dati richiede l’apertura della cartella di lavoro, in cui è possibile visualizzare il risultato della modifica.</p></td></tr><tr><td><p>Anche se gli effetti delle modifiche all’origine dati sulle cartelle di lavoro connesse sono pianificati, l’aggiornamento di queste cartelle è complicato.</p></td><td><p>Come sopra; tuttavia, se più cartelle di lavoro utilizzano dati simili che devono essere aggiornati, potrebbe essere utile connettersi invece a un’origine dati pubblicata.</p></td></tr><tr><td><p>Le estrazioni possono essere aggiornate in base a una pianificazione. È possibile configurare una pianificazione di aggiornamento per l’estrazione e tutte le cartelle di lavoro che si connettono a essa mostrano sempre i dati più recenti.</p></td><td><p>Le estrazioni incorporate che non sono aggiornate possono risultare utili per mostrare gli snapshot nel tempo.</p><p>Se desideri mantenere i dati aggiornati, ogni cartella di lavoro deve avere la propria pianificazione di aggiornamento.</p></td></tr><tr><td><p>In genere, è utile ottimizzare le prestazioni sul server o sul sito.</p></td><td><p>Le prestazioni potrebbero essere compromesse quando il server contiene più cartelle di lavoro che si connettono ai dati originali e ogni cartella di lavoro dispone di una propria pianificazione di aggiornamento.</p></td></tr></tbody></table>

## Mantenere le estrazioni aggiornate

Quando si pubblica un’origine dati con un’estrazione, è possibile aggiornarla in base a una pianificazione. La modalità con cui pianifichi gli aggiornamenti dipende dal tipo di origine dati e dal fatto che tu stia eseguendo la pubblicazione su Tableau Server o Tableau Cloud.

Per maggiori informazioni, consulta i seguenti argomenti: 

- [Mantenere i dati aggiornati](https://help.tableau.com/current/online/it-it/help.htm#to_keep_data_fresh.htm) su Tableau Cloud
- [Mantenere i dati aggiornati](https://help.tableau.com/current/server/it-it/data_fresh_section.htm) su Tableau Server