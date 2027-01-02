---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7b65a3d6c4da8c482c8f168bd0af04815595b0f6567cc29eec55e77fdbe61177
title: Esplorare le dashboard con Tableau Agent
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/dashboard-narratives.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/dashboard-narratives.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 64106c09662b911295188e7ad97d0e1940991587b94a75b2c971303289f19026
description: Create AI-generated dashboard narratives and insights with Tableau Agent (beta).
products:
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Esplorare le dashboard con Tableau Agent

Tableau Agent nelle dashboard è un assistente con intelligenza artificiale che può aiutare gli utenti aziendali a:

- Ottenere un riepilogo del contenuto della dashboard
- Ottenere informazioni dettagliate sulle visualizzazioni presenti nella dashboard
- Porre domande approfondite usando il linguaggio naturale

In qualità di autore di dashboard, puoi attivare o disattivare ogni funzionalità a livello di dashboard.Puoi anche configurare Informazioni dettagliate della dashboard in modo da includere o escludere determinati fogli di lavoro oppure concentrarti solo su determinati tipi di informazioni dettagliate.

Al momento, Tableau Agent nelle dashboard non può aiutarti a creare una dashboard.

## Primi passi

Prima di poter iniziare a utilizzare Tableau Agent nelle dashboard, è necessario configurare alcuni aspetti.

### Requisiti generali

- Assicurati che le origini dati e le cartelle di lavoro siano ottimizzate per l’utilizzo con l’IA.Per maggiori informazioni consulta [Procedure consigliate di Tableau Agent](https://help.tableau.com/current/online/it-it/web_author_einstein_best_practice.htm).
- Attiva Tableau Agent nelle dashboard per il tuo sito.
    
    - **Tableau Cloud**: richiede Tableau Cloud+, Tableau+ o un sito di prova di Tableau Cloud.Per maggiori informazioni, consulta [Attivare l’intelligenza artificiale nel tuo sito Tableau Cloud](https://help.tableau.com/current/online/it-it/setup_tabAI_site_setting.htm).
    - **Tableau Server** (versione 2026.3 e successive): attualmente in versione beta.Richiede di esprimere il consenso e disporre di Tableau Server+.Se utilizzi un gateway personalizzato con autenticazione OAuth, Tableau Agent nelle dashboard non è disponibile.Per maggiori informazioni, consulta [Attivare l’intelligenza artificiale per il tuo sito Tableau Server](https://help.tableau.com/current/server/it-it/sites_gai_server.htm).
- Concedi le autorizzazioni della cartella di lavoro Accesso all’IA e Query sui dati completi per gli utenti della dashboard.Per maggiori informazioni, consulta [Prerequisiti](https://help.tableau.com/current/pro/desktop/it-it/dashboard_narratives_overview.htm#prerequisites).

### Requisiti per gli utilizzatori della dashboard

Per accedere a Tableau Agent nelle dashboard come utilizzatore di una dashboard, devi soddisfare i seguenti requisiti:

- Devi trovarti in una dashboard.Le funzionalità di Tableau Agent nelle dashboard non sono disponibili nei fogli di lavoro o nelle storie.
- Devi aver eseguito l’accesso a un sito Tableau Cloud con Tableau Cloud+, Tableau+, a un sito di prova di Tableau Cloud o a un sito Tableau Server (versione 2026.3 o successive) con Tableau Server+.Tableau Agent nelle dashboard deve essere attivato.
- Devi disporre delle autorizzazioni Accesso all’IA e Query sui dati completi per ogni cartella di lavoro in cui desideri utilizzare Tableau Agent nelle dashboard.In Tableau Cloud, a partire dalla versione 2026.3.1, se apri una dashboard e non hai accesso, puoi richiederlo (se questa funzionalità è abilitata dal tuo amministratore).Verrà inviata direttamente un’e-mail all’autore della cartella di lavoro per concederti l’accesso.
- La dashboard deve includere almeno una visualizzazione e tale visualizzazione non può essere vuota.

**Nota**: ogni funzionalità (Panoramica della dashboard, Informazioni dettagliate della dashboard, e Domande e risposte sulla dashboard) possono essere attivate o disattivate dall’autore della dashboard.Le funzionalità attivate determinano gli elementi a cui hai accesso nella dashboard.

## Utilizzatori di dashboard

In qualità di utilizzatore di dashboard, utilizza queste funzionalità per ottenere un riepilogo delle dashboard, ottenere informazioni e approfondire i dati ponendo domande personalizzate.

### Panoramica della dashboard

La funzionalità Panoramica della dashboard aiuta a comprendere il contenuto della dashboard.In sostanza, questa funzionalità risponde alla domanda “questa dashboard è quello che mi serve per la mia domanda analitica?”.

In generale, questa funzionalità è più utile per i nuovi utenti di una dashboard o per coloro che desiderano un riepilogo generale dei suoi contenuti.Il riepilogo può cambiare ogni volta che i dati sottostanti vengono aggiornati.

![Dashboard di Tableau con Tableau Agent aperto che mostra un riepilogo della dashboard](/tableau/current/it-it/public/desktop/it-it/Img/tab_gai_dashboard_overview_264.1.png)

#### Ottieni panoramica della dashboard

1. In una dashboard, fai clic sull’icona di Tableau Agent ![Icona di Tableau Agent.](/tableau/current/it-it/public/desktop/it-it/Img/tab_gai_desktop_agent_icon.png) per aprire il riquadro di Tableau Agent, quindi fai clic su Ok.
2. Nel riquadro di Tableau Agent, seleziona Ottieni panoramica della dashboard.A partire dalla versione 2026.3.1, puoi anche chiedere una panoramica digitando nella casella di testo.
    
    ![Schermata di benvenuto di Tableau Agent per gli utilizzatori di dashboard.](/tableau/current/it-it/public/desktop/it-it/Img/tab_gai_dashboards_consumer_welcome_screen_264.1.png)
3. Per aggiornare la panoramica della dashboard, nella casella di testo fai clic sul pulsante +, quindi seleziona Ottieni panoramica della dashboard dal menu Azioni oppure richiedi una nuova panoramica digitando nella casella di testo.
    
    ![Riquadro di Tableau Agent che mostra il menu Azioni.](/tableau/current/it-it/public/desktop/it-it/Img/tab_gai_dashboard_actions_menu_264.1.png)

### Informazioni dettagliate della dashboard

Informazioni dettagliate della dashboard ti aiuta a comprendere l’analisi su una dashboard.Questa funzionalità esamina le visualizzazioni specifiche nella dashboard e fornisce informazioni dettagliate in linguaggio naturale ricavate dai dati, visualizzazione per visualizzazione. Informazioni dettagliate della dashboard è utile per chi desidera comprendere più a fondo le informazioni analitiche contenute nella dashboard.Le informazioni dettagliate possono cambiare ogni volta che i dati sottostanti vengono aggiornati.

**Nota**: Informazioni dettagliate della dashboard ha accesso solo ai dati utilizzati nella dashboard (quelli disponibili quando scarichi la dashboard).Eventuali campi inutilizzati nell’origine dati non sono accessibili da Tableau Agent e non sono inclusi nelle informazioni dettagliate create.

![Dashboard con Tableau Agent aperto che mostra un elenco di informazioni dettagliate.](/tableau/current/it-it/public/desktop/it-it/Img/tab_gai_dashboard_insights_264.1.png)

#### Ottieni informazioni dettagliate della dashboard

1. Se apri il riquadro di Tableau Agent per la prima volta, in una dashboard fai clic sull’icona di Tableau Agent ![Icona di Tableau Agent.](/tableau/current/it-it/public/desktop/it-it/Img/tab_gai_desktop_agent_icon.png).Quindi fai clic su Ok.
2. Seleziona Ottieni Informazioni dettagliate della dashboard.A partire dalla versione 2026.3.1, puoi anche chiedere informazioni dettagliate digitando nella casella di testo.
    
    ![Schermata di benvenuto di Tableau Agent per gli utilizzatori di dashboard.](/tableau/current/it-it/public/desktop/it-it/Img/tab_gai_dashboards_consumer_welcome_screen_264.1.png)
3. Se ti trovi in una dashboard esistente e hai già richiesto una panoramica della dashboard, esegui una delle seguenti operazioni:
    
    - Fai clic sul pulsante +, quindi seleziona Ottieni informazioni dettagliate della dashboard dal menu Azioni.
    - Chiedi informazioni dettagliate della dashboard digitando nella casella di testo.
        
        ![Riquadro di Tableau Agent che mostra il menu Azioni.](/tableau/current/it-it/public/desktop/it-it/Img/tab_gai_dashboard_actions_menu_264.1.png)

### Domande e risposte sulla dashboard

Domande e risposte sulla dashboard ti consente di approfondire i dati della dashboard, nonché l’origine dati sottostante.Utilizzando la casella di testo puoi porre domande sui dati utilizzando il linguaggio naturale.

#### Tipi di domande supportati

In Tableau Agent sono disponibili diverse azioni principali per supportare le richieste e le domande degli utenti, tra cui:

- **Analizzare i dati in base alle dimensioni**: “Mostra la ripartizione dei ricoveri in pronto soccorso per specialità e livello di gravità del triage”.
- **Filtrare in base a dimensioni o misure**: “Quante di queste visite hanno riguardato pazienti di età inferiore a 18 anni che alla fine sono stati ricoverati?”.
- **Lavorare con le date**: “Qual è stato il tempo medio di attesa durante la prima settimana di giugno 2025?”.
- **Confrontare più misure e dimensioni**: “In base alla località, com’è stato il confronto tra i nostri punteggi di soddisfazione del cliente e i tempi di attesa per maggio, giugno e luglio di quest’anno rispetto all’anno scorso?”.
- **Ottenere ipotesi basate sui dati sul motivo per cui si è verificato un evento**: “Che cosa ha influito sul miglioramento dei punteggi di soddisfazione del cliente a Meadowbrook a maggio?”.
- **Eseguire il drill-down dei dettagli**: “Quanti dei punteggi elevati di soddisfazione del cliente sono stati registrati durante turni in cui era presente un cane da terapia?”.

Evita di chiedere informazioni generiche o su fattori esterni alla dashboard.Ad esempio, Tableau Agent non è in grado di rispondere con precisione alla domanda “I miei profitti sono influenzati dal mercato azionario?” a meno che nell’origine dati non siano presenti dati azionari.

![Dashboard di Tableau con Tableau Agent aperto che mostra il testo e i risultati delle tabelle in risposta a una domanda sui dati.](/tableau/current/it-it/public/desktop/it-it/Img/tab_gai_dashboard_Q_A_264.1.png)

#### Campionamento dei valori dati

Per migliorare le risposte, Tableau Agent deve comprendere non solo i nomi dei campi del tuo insieme di dati, ma anche i valori di testo specifici contenuti in tali campi.A partire dalla versione 2026.3.1, quando avvii Tableau Agent, i tuoi dati verranno campionati automaticamente.

**Come funziona il campionamento**

1. **Scansione automatica in background**: quando apri Tableau Agent in una sessione della dashboard, il campionamento dei campi di testo viene avviato in background.Dopo essere stati campionati, i valori dei dati vengono memorizzati nella cache e riutilizzati per le sessioni successive per ottimizzare le prestazioni. La scansione viene ripetuta automaticamente dopo 24 ore o quando cambia la struttura dell’origine dati.
2. **Notifiche di stato**: Tableau Agent visualizza un indicatore in linea mentre la scansione è in corso.Al termine dell’operazione, questo indicatore scompare automaticamente.
3. **Interazione immediata**: non devi attendere il completamento del campionamento prima di porre una domanda.Tuttavia, se attendi il completamento della scansione, le risposte potrebbero essere migliori.

**Quali dati vengono campionati?**

- **Dimensioni di testo**: fino a 50 dimensioni categoriche o di testo per origine dati.
- **Limite di valori**: fino a 100 valori campione distinti per campo di testo.
- **Campi esclusi**: vengono esclusi i campi nascosti, le colonne ID o chiave (ad esempio i campi che terminano con \_id o \_uuid), le misure numeriche e le date.
- **Sicurezza e sicurezza a livello di riga**: il campionamento viene eseguito rigorosamente con le tue credenziali utente attive, allo scopo di garantire la sicurezza a livello di riga.I valori non autorizzati non vengono mai campionati né esposti.

#### Filtri

A partire dalla versione 2026.3, Tableau Agent può suggerire filtri della dashboard pertinenti, sotto forma di chip filtro, come contesto aggiuntivo quando poni una domanda nella casella di testo.

**Cosa include un chip filtro**:

- **Inclusi**: filtri con un controllo visibile sulla dashboard (compresi i controlli parametro che influiscono su un filtro di visualizzazione o lo determinano) oppure filtri condivisi tra i fogli dashboard.
- **Esclusi**: filtri locali della visualizzazione senza un controllo visibile dell’interfaccia utente o una condivisione tra fogli.Tuttavia, i filtri locali della visualizzazione vengono comunque passati in background al motore di intelligenza artificiale per fornire contesto.

**Nota**: Tableau Agent utilizza tutti i filtri inclusi nella dashboard quando crea panoramiche o informazioni dettagliate della dashboard.

![Riquadro di Tableau Agent che mostra il chip filtro nella casella di testo.](/tableau/current/it-it/public/desktop/it-it/Img/tab_gai_dashboard_qa_filter_chip.png)

- Nella casella di testo seleziona il chip filtro per visualizzare l’elenco dei filtri inclusi.
- Puoi ignorare i filtri contestuali della dashboard se la tua domanda fa riferimento a un campo per quella visualizzazione specifica.
- Il filtro contestuale viene acquisito da uno snapshot dello stato della cartella di lavoro quando invii la domanda e non viene aggiornato live.Se modifichi un filtro dopo aver posto una domanda, ma prima di ricevere una risposta, la risposta riflette lo stato del filtro al momento dell’invio e il chip dovrebbe indicarlo.
- Seleziona la X sul chip filtro se non desideri includere questi filtri come contesto per la tua richiesta.

#### Porre domande sui tuoi dati

1. Se apri il riquadro di Tableau Agent per la prima volta, in una dashboard fai clic sull’icona di Tableau Agent ![Icona di Tableau Agent.](/tableau/current/it-it/public/desktop/it-it/Img/tab_gai_desktop_agent_icon.png).Quindi fai clic su Ok.
2. Nella casella di testo, digita la tua domanda utilizzando il linguaggio naturale.
    
    **Nota**: per utilizzare questa funzionalità con Domande e risposte sulla dashboard è necessario disporre delle autorizzazioni Accesso all’IA e Query sui dati completi.A partire dalla versione 2026.3.1, se la funzionalità è abilitata dall’amministratore, puoi richiedere l’accesso direttamente nel riquadro Tableau Agent.Verrà inviata automaticamente un’e-mail all’autore della cartella di lavoro per concederti l’accesso.Per maggiori informazioni, consulta [Autorizzazioni](https://help.tableau.com/current/online/it-it/permissions.htm#DashboardAgent).

Tableau Agent restituirà una risposta in formato tabella o persino una visualizzazione (versione 2026.3 e successive) su cui puoi passare il puntatore del mouse per visualizzare le informazioni per gli indicatori.

![Riquadro di Tableau Agent che mostra una visualizzazione nella finestra di risposta.](/tableau/current/it-it/public/desktop/it-it/Img/tab_gai_dashboard_qa_viz_response_264.1.png)

- Utilizza l’opzione Separa ![Icona a comparsa del riquadro di Tableau Agent.](/tableau/current/it-it/public/desktop/it-it/Img/tab_gai_dashboard_qa_popout_icon.png) (versione 2026.3 e successive) nella parte superiore del riquadro di Tableau Agent per aprire il riquadro in una finestra mobile.
    
    ![Riquadro di Tableau Agent visualizzato in una finestra mobile, separata dal riquadro stesso.](/tableau/current/it-it/public/desktop/it-it/Img/tab_gai_dashboard_qa_popout.png)
- Se la risposta richiede troppo tempo, puoi selezionare l’opzione Interrompi richiesta (versione 2026.3 e successive) nella casella di testo e riproporre la domanda.
    
    ![Riquadro Tableau Agent che mostra l’opzione Interrompi richiesta nella casella di testo.](/tableau/current/it-it/public/desktop/it-it/Img/tab_gai_dashboard_qa_stop_request.png)
- Se la risposta non è corretta e desideri risolvere i problemi relativi alla risposta, puoi copiare i dettagli tecnici da inviare all’amministratore.Per maggiori informazioni, consulta [Risolvere i problemi relativi ai risultati di Tableau Agent](#Troubleshoot-results).

## Autori di dashboard

**Suggerimento**: per ottenere risultati migliori da Tableau Agent, assicurati che i dati siano ottimizzati per l’utilizzo da parte del modello LLM.Consulta [Migliorare la qualità delle risposte per Domande e risposte sulla dashboard](#improve_response) e [Procedure consigliate di Tableau Agent](https://help.tableau.com/current/online/it-it/web_author_einstein_best_practice.htm).

In qualità di autore di dashboard, devi utilizzare Tableau Agent su una dashboard esistente, in quanto tale funzionalità non consente di creare una dashboard.Per accedere a Tableau Agent nelle dashboard, passa a una scheda dashboard nell’ambiente di authoring di una cartella di lavoro e fai clic sull’icona Tableau Agent ![Icona di Tableau Agent.](/tableau/current/it-it/public/desktop/it-it/Img/tab_gai_desktop_agent_icon.png) nella barra degli strumenti.Verrà aperto il riquadro.Accetta la dichiarazione di non responsabilità per continuare.

Con il riquadro di Tableau Agent aperto in una dashboard, sono disponibili più opzioni.Puoi:

- Fare clic su un pulsante per visualizzare la panoramica o le informazioni dettagliate della dashboard
- Chiedere una panoramica o informazioni dettagliate (versione 2026.3.1 e successive) o porre domande sui dati utilizzando la casella di testo
- Configurare le impostazioni di Tableau Agent

### Attivare Tableau Agent nelle dashboard per gli utilizzatori

Per consentire agli utenti della dashboard di accedere alle funzionalità Panoramica della dashboard, Informazioni dettagliate della dashboard e Domande e risposte sulla dashboard, devi concedere loro le autorizzazioni Accesso all’IA e Query sui dati completi.Concedendo queste autorizzazioni agli utenti, tutte le funzionalità vengono attivate per impostazione predefinita e risultano disponibili nella dashboard.

In Tableau Cloud, a partire dalla versione 2026.3.1, se la funzionalità è abilitata dall’amministratore, gli utenti possono richiedere l’accesso direttamente nel riquadro Tableau Agent.Quando fanno clic sul pulsante Richiedi accesso, viene inviata automaticamente un’e-mail all’autore della dashboard se questa opzione è configurata per il tuo sito.Per maggiori informazioni, consulta [Configurare IA in Tableau](https://help.tableau.com/current/online/it-it/setup_tabAI_site_setting.htm#configure-ai-in-tableau).

Puoi personalizzare le funzionalità di Tableau Agent per singola dashboard, attivandole e disattivandole in base alle esigenze.

1. In una dashboard, in modalità di authoring, fai clic sull’icona di Tableau Agent ![Icona di Tableau Agent.](/tableau/current/it-it/public/desktop/it-it/Img/tab_gai_desktop_agent_icon.png) per aprirlo.Se è la prima volta che apri il riquadro, fai clic su Ok.
2. Nella parte inferiore del riquadro di Tableau Agent, fai clic su Configura impostazioni.
    
    ![Riquadro di Tableau Agent che mostra il messaggio di benvenuto e due pulsanti Ottieni panoramica della dashboard e Ottieni informazioni dettagliate della dashboard.](/tableau/current/it-it/public/desktop/it-it/Img/tab_gai_dashboard_welcome_screen_auth_264.1.png)
3. Per ogni funzionalità, seleziona il pulsante di attivazione/disattivazione accanto a Mostra su questa dashboard.
    
    ![Riquadro Configura impostazioni di Tableau Agent quando viene aperto da una dashboard.](/tableau/current/it-it/public/desktop/it-it/Img/tab_gai_dashboard_configure_settings_264.1.png)

### Migliorare la qualità delle risposte per Domande e risposte sulla dashboard

_Supportata in Tableau Cloud (Tableau Cloud+ o Tableau+) 2026.2.6 e versioni successive_

Per consentire a Tableau Agent di fornire risposte più accurate e specifiche per l’organizzazione durante Domande e risposte sulla dashboard, puoi configurare preferenze di business per curare i metadati dell’origine dati disponibili per l’agente.

Con le preferenze di business puoi fornire regole, istruzioni o comportamenti predefiniti per consentire a Tableau Agent di rispondere a domande specifiche dell’attività sulle tue origini dati, ad esempio “quali sono i prodotti disponibili quando il valore di quantity\_on\_hand è positivo” o “imposta l’anno fiscale come predefinito”.Le preferenze di business consentono di spiegare in che modo un’azienda utilizza i dati.

Le preferenze di business si applicano a livello di cartella di lavoro.Quando carichi le preferenze di business in una cartella di lavoro, Tableau Agent farà riferimento al documento delle preferenze di business per qualsiasi dashboard associata a tale cartella di lavoro.

**Nota**: a partire dalla versione 2026.3.1, puoi caricare, visualizzare gli errori e modificare le preferenze di business a livello di cartella di lavoro direttamente nella cartella di lavoro.

#### Livelli delle preferenze di business

A partire dalla versione 2026.3, Tableau Agent nelle dashboard può integrarsi con Tableau Knowledge per inserire preferenze di business globali.Tableau Knowledge è una soluzione di gestione delle informazioni aziendali che aiuta gli agenti di intelligenza artificiale a comprendere i dati e il contesto aziendale della tua organizzazione connettendo contenuti di Tableau Cloud e informazioni aziendali in grafici delle conoscenze live.Per maggiori informazioni, consulta [Informazioni su Tableau Knowledge](https://help.tableau.com/current/online/it-it/tableau_knowledge_about.htm).

**Nota**: per consentire a Tableau Agent nelle dashboard di inserire le preferenze di business globali definite in Tableau Knowledge, quest’ultimo deve essere attivato nelle impostazioni del sito.Tableau Knowledge è disponibile solo in Tableau Cloud.Per maggiori informazioni, consulta [Attivare l’intelligenza artificiale nel tuo sito Tableau Cloud](https://help.tableau.com/current/online/it-it/setup_tabAI_site_setting.htm).

Le preferenze di business possono essere applicate a livello globale (tramite Tableau Knowledge) o a livello di cartella di lavoro:

**Preferenze di business globali** (Tableau Knowledge):

- create e gestite direttamente in Tableau Knowledge per essere applicate a un intero grafico delle conoscenze.
- Tableau Agent utilizza le preferenze di business globali quando elabora le richieste degli utenti e vi risponde, se la cartella di lavoro è inclusa come nodo nel grafico delle conoscenze e tale grafico è quello predefinito.
    
    Le preferenze globali definite in Tableau Knowledge vengono utilizzate da Tableau Agent durante il routing e l’esecuzione delle query, ma non vengono visualizzate durante il recupero o la visualizzazione dell’elenco delle preferenze di business a livello di cartella di lavoro in Tableau.

**Preferenze di business a livello di cartella di lavoro**:

- caricate direttamente in una cartella di lavoro specifica da Tableau Agent in Configura impostazioni.
- Tableau Agent utilizza queste preferenze quando risponde alle query all’interno delle dashboard di tale cartella di lavoro.
- Le preferenze di business della cartella di lavoro sono visibili e accessibili quando richiedi o gestisci l’elenco delle preferenze nelle impostazioni della cartella di lavoro.
- Quando carichi le preferenze di business in una cartella di lavoro, Tableau Agent farà riferimento al documento delle preferenze di business per qualsiasi dashboard associata a tale cartella di lavoro.
- Se il tuo sito utilizza Tableau Knowledge, Tableau Knowledge inserisce automaticamente le preferenze di business a livello di cartella di lavoro quando la cartella di lavoro viene pubblicata e le include nel nodo della cartella di lavoro se è incluso nel grafico delle conoscenze.

#### Requisiti del file delle preferenze di business

**Nota**: per caricare un file delle preferenze di business, devi disporre delle autorizzazioni Accesso all’IA per la cartella di lavoro e delle autorizzazioni di scrittura/modifica per la cartella di lavoro o l’origine dati pubblicata (PDS) sottostante.

Quando crei un file delle preferenze di business, verifica che soddisfi i seguenti requisiti:

- **Formati di file**: i tipi di file supportati sono file di testo (.txt) e file Markdown (.md).
    
    **Nota**: i caricamenti di documenti globali di Tableau Knowledge supportano anche i file .pdf, .docx e .csv.
- **Struttura**: ogni preferenza deve essere specificata su una nuova riga che inizia con #.Tableau Agent legge questa riga come intestazione.Tutto il testo che segue l’intestazione fino al successivo carattere # viene considerato parte di tale preferenza e viene considerato come una singola preferenza.
- **Limite di elementi**: sono supportate fino a 50 preferenze (o fino a 8.000 caratteri).
    
    **Nota**: il limite di 8.000 caratteri inizia dall’intestazione della prima preferenza valida e include gli spazi (front matter escluso).Se un file supera gli 8.000 caratteri, le preferenze vengono caricate in ordine fino a tale limite.Inoltre, la dimensione totale del file (incluso il front matter) non può superare 500 KB.
- **Intestazione dei metadati** (facoltativa): puoi includere un blocco front matter YAML tra tre trattini (---) all’inizio del file per descrivere l’utilizzo.Questo blocco viene salvato come parte del file, ma è ignorato da Tableau Agent.

Per aiutarti con la creazione di un file delle preferenze di business, puoi scaricare un file di esempio e utilizzarlo come modello, sostituendo il contenuto suggerito con il tuo.

![Esempio di file Markdown che mostra le preferenze di business di esempio utilizzate da Tableau Agent in Domande e risposte sulla dashboard.](/tableau/current/it-it/public/desktop/it-it/Img/tab_gai_dashboard_business_preferences_sample.png)

#### Suggerimenti per la creazione di preferenze di business

Segui queste linee guida quando crei il documento delle preferenze di business:

- **Sii conciso**: scrivi istruzioni brevi e semplici per evitare di confondere l’agente.
- **Includi informazioni aziendali specifiche**: definisci regole specifiche del dominio, una terminologia univoca o metriche personalizzate, ad esempio “imposta l’anno fiscale come predefinito”.
- **Sii esplicito e specifico**: descrivi chiaramente la logica di dominio univoca.Fai riferimento ai nomi esatti dei campi e specifica come vengono applicati i calcoli, in modo che Tableau Agent non debba indovinare il tuo schema o modello semantico.
- **Evita i conflitti**: la creazione di preferenze di business a livello di cartella di lavoro in conflitto con le preferenze di business globali definite in Tableau Knowledge può generare confusione nell’agente.
- **Evita le ambiguità**: elimina le regole duplicate o sovrapposte.Assicurati che ogni riga sia ben distinta in modo che Tableau Agent possa applicarla in modo coerente.
- **Scomponi le istruzioni complesse**: suddividi la logica complessa o a più fasi in singole preferenze organizzate in un elenco puntato per migliorare la precisione della risposta.

Per ulteriori suggerimenti e procedure consigliate, consulta “Creare preferenze di business” in [Procedure consigliate di Tableau Agent](https://help.tableau.com/current/online/it-it/web_author_einstein_best_practice.htm#create-business-preferences).

#### Considerazioni e limitazioni

- Pubblica la cartella di lavoro per salvare il documento delle preferenze di business caricato come parte delle tue impostazioni di configurazione.Se il nodo della cartella di lavoro esiste anche in Tableau Knowledge, le preferenze di business a livello di cartella di lavoro vengono aggiornate anche in tale posizione.I file caricati non vengono salvati quando chiudi una bozza.
- Se pubblichi un nuovo aggiornamento su Tableau Cloud da Tableau Desktop, il file delle preferenze di business verrà rimosso.Scarica il file delle preferenze di business prima di pubblicare eventuali aggiornamenti, quindi caricalo di nuovo.
- Le opzioni Annulla e Ripeti non sono attualmente supportate.Se carichi il file errato, non puoi usare Annulla per ripristinare lo stato precedente.Dovrai annullare la sessione di modifica e riaprirla per caricare un file diverso.
- I documenti delle preferenze di business attualmente si applicano solo alla funzionalità Domande e risposte sulla dashboard.

#### Caricare o gestire le preferenze di business

1. In una dashboard, in modalità di authoring, fai clic sull’icona di Tableau Agent ![Icona di Tableau Agent.](/tableau/current/it-it/public/desktop/it-it/Img/tab_gai_desktop_agent_icon.png) per aprirlo.Se è la prima volta che apri il riquadro, fai clic su Ok.
2. Nella parte inferiore del riquadro di Tableau Agent, fai clic su Configura impostazioni.
3. In Domande e risposte sulla dashboard, verifica che l’impostazione Mostra su questa dashboard sia attivata.
    
    ![Riquadro Configura impostazioni di Tableau Agent che mostra le opzioni di configurazione di Domande e risposte della dashboard per le preferenze di business.](/tableau/current/it-it/public/desktop/it-it/Img/tab_gai_dashboard_business_preferences_config_264.1.png)
4. In Cartella di lavoro - Preferenze di business, fai clic su Modifica.
5. Nella finestra di dialogo Cartella di lavoro - Preferenze di business, esegui una delle seguenti operazioni:
    
    - **Scarica un esempio**: fai clic sulla freccia a discesa accanto a Carica file e seleziona Scarica un esempio per ottenere un modello che mostra come strutturare il file delle preferenze.
    - **Carica un file**: fai clic su Carica file, seleziona il file .txt o .md e fai clic su Apri.
    - **Scarica il file**: fai clic sulla freccia a discesa accanto a Carica file e seleziona Scarica il file.
    - **Sostituisci un file esistente**: seleziona Carica file per sostituire il file esistente.
    - **Rimuovi le preferenze di business**: fai clic sull’icona di eliminazione per eliminare il file delle preferenze caricato.
        
        ![Finestra di dialogo Cartella di lavoro - Preferenze di business che mostra le preferenze di business caricate con errori.](/tableau/current/it-it/public/desktop/it-it/Img/tab_gai_dashboard_business_preferences_config_errors_264.1.png)
6. Pubblica la dashboard per salvare il file caricato nella cartella di lavoro.

### Configurare le impostazioni delle informazioni dettagliate

Per modificare le impostazioni predefinite di Informazioni dettagliate della dashboard, fai clic su Configura impostazioni nella parte inferiore del riquadro per aprire il riquadro Configura.

**Fogli di lavoro**

Nell’area Visualizzazioni incluse sono elencati tutti i fogli di lavoro presenti nella dashboard.Deseleziona la casella di controllo relativa a tutte le visualizzazioni che non desideri vengano prese in considerazione dalla funzionalità Informazioni dettagliate della dashboard.

![Riquadro di configurazione di Informazioni dettagliate della dashboard di Tableau Agent che mostra la sezione delle visualizzazioni incluse.](/tableau/current/it-it/public/desktop/it-it/Img/tab_gai_dashboard_narratives_config_included_visualizations.png)

**Tipi di informazioni dettagliate**

Tableau Agent supporta numerosi tipi di informazioni dettagliate.Se Tableau Pulse è abilitato nel sito Tableau Cloud, saranno disponibili ulteriori tipi di informazioni dettagliate.Non tutti i tipi di informazioni dettagliate verranno valutati per tutte le visualizzazioni.Ad esempio, i confronti temporali non saranno disponibili a meno che non sia presente una dimensione di data continua.

L’area Tipi di informazioni dettagliate elenca l’analisi descrittiva cercata da Tableau Agent in ogni visualizzazione. Se non desideri includere informazioni dettagliate specifiche nell’output, deseleziona la casella di controllo per quel tipo di informazioni dettagliate.Deselezionando una casella di controllo si impedisce che quel tipo di informazioni dettagliate venga valutato per l’intera dashboard.Non puoi configurare tipi di informazioni dettagliate per una visualizzazione specifica.

![Riquadro di configurazione di Tableau Agent per Narrazioni della dashboard che mostra i tipi di informazioni dettagliate inclusi.](/tableau/current/it-it/public/desktop/it-it/Img/tab_gai_dashboard_narratives_config_included_insights.png)

Per maggiori dettagli sulla funzione di ogni tipo di informazioni dettagliate, seleziona l’icona delle informazioni nell’interfaccia utente o consulta “Informazioni dettagliate della dashboard” in [Tableau Agent nelle dashboard](https://help.tableau.com/current/pro/desktop/it-it/dashboard_narratives_overview.htm).

### Testare l’output

In qualità di autore di dashboard, puoi utilizzare Tableau Agent nelle dashboard mentre ti trovi nell’ambiente di creazione.Questo può essere utile per verificare che una dashboard presenti l’analisi prevista e includa una storia basata sui dati chiara.

È anche importante testare l’output se prevedi di attivare questa funzionalità per i tuoi utilizzatori, per assicurarti che tutto funzioni correttamente.

## Suggerimenti per ottenere risultati migliori

- Utilizza l’elenco di controllo [Procedure consigliate di Tableau Agent](https://help.tableau.com/current/online/it-it/web_author_einstein_best_practice.htm) per assicurarti che l’origine dati, le cartelle di lavoro e la dashboard siano ottimizzate per Tableau Agent.
- Carica le preferenze di business per migliorare la qualità delle risposte per Domande e risposte sulla dashboard.
- Evita nomi campo duplicati.I nomi campo duplicati o troppo simili possono confondere Tableau Agent, che non saprà su quale campo eseguire una query.Assicurati che i nomi campo siano univoci, distinti e descrittivi.
- Evita dashboard troppo complesse.È preferibile una struttura semplice a griglia.Ad esempio, se sono presenti molti oggetti mobili sovrapposti, Tableau Agent potrebbe non essere in grado di comprendere efficacemente il layout della dashboard.
- Assegna un titolo a tutte le visualizzazioni.Tableau Agent farà del suo meglio per interpretare quanto visualizzato, ma è meglio essere espliciti.
- Date relative: Tableau Agent gestisce gli intervalli di date specifici in modo più affidabile rispetto ai termini delle date relative (come “ultimo trimestre” o “quest’anno”).Ad esempio, quando poni una domanda, utilizza “Mostra vendite dal 1° aprile 2026 al 30 giugno 2026” o “Filtra per il secondo trimestre del 2026”.
- I grafici creati con manipolazioni dei dati sottostanti possono inviare informazioni fuorvianti al modello LLM.Per ridurre l’impatto sugli utilizzatori delle dashboard, prova a non includere i grafici creati con modifiche ai dati specifiche dei grafici.
    - Ad esempio, i grafici a cascata vengono creati utilizzando un tipo di indicatore Gantt con una misura negativa per garantire che la lunghezza della barra sia corretta.Il modello LLM riceve la misura negativa e pertanto interpreterà in modo errato la direzione dell’indicatore.

## Mantenere il controllo sui dati

Come avviene per tutte le tecnologie basate sull’intelligenza artificiale, è importante verificare i risultati ottenuti quando si utilizza Tableau Agent.Tableau Agent fa del suo meglio per comprendere i tuoi dati, ma potrebbe non essere sempre in grado di riuscirci.Quando esamini le informazioni dettagliate, controlla sempre l’accuratezza dell’output.Ricorda che sei tu a conoscere i tuoi dati meglio di chiunque altro.

Se Tableau Agent non funziona correttamente, puoi provare a ottenere nuovamente le informazioni dettagliate.Puoi anche fornire feedback sui risultati in qualsiasi momento con i pulsanti Pollice su o Pollice giù visualizzati con ogni risposta di Tableau Agent.

![Tableau Agent con un’icona Pollice su e un’icona Pollice giù selezionabili per consentirti di fornire feedback sulla risposta dell’agente.](/tableau/current/it-it/public/desktop/it-it/Img/tab_gai_dashboard_feedback_264.1.png)

### Risolvere i problemi relativi ai risultati di Tableau Agent

A volte, quando Tableau Agent sbaglia, fornire feedback potrebbe non bastare.Se hai bisogno di aiuto per capire cosa non ha funzionato, a partire dalla versione 2026.3.1, Tableau Agent ti consente di raccogliere facilmente tutti i dettagli tecnici che potrebbero tornarti utili per collaborare con il tuo amministratore o con un agente dell’assistenza di Tableau per risolvere il problema.

1. Nella parte inferiore della risposta per cui hai bisogno di assistenza, seleziona l’icona Copia dettagli![Icona Copia dettagli di Tableau Agent nelle dashboard per copiare l’ID traccia relativa a una risposta della conversazione.](/tableau/current/it-it/public/desktop/it-it/Img/tab_gai_dashboard_copy_details_troubleshooting_icon.png) per aprire il popover Copia dettagli.
2. Seleziona Copia dettagli.In questo modo copi l’ID traccia della sessione.Tale ID traccia può aiutare Tableau a risolvere il problema.
    
    **Nota**: non viene visualizzato alcun messaggio di feedback a indicare che hai copiato l’ID traccia, ma tale informazione verrà inserita quando lo incollerai nel documento.
    
    ![Il popover Copia dettagli di Tableau Agent nelle dashboard ti consente di copiare l’ID traccia di una conversazione.](/tableau/current/it-it/public/desktop/it-it/Img/tab_gai_dashboard_copy_details_troubleshooting_popover.png)
3. Incolla l’ID traccia nel documento.

## Limitazioni di Tableau Agent nelle dashboard

Tableau Agent nelle dashboard presenta le seguenti limitazioni:

- **Misure tra livelli diversi**: non consente di confrontare misure relative a livelli di dettaglio diversi, ad esempio confrontare direttamente gli importi dei prestiti locali con una media globale.
- **Utilizzo dei parametri**: il passaggio di valori dei parametri nelle query non è attualmente supportato.
- **Formati degli anni fiscali**: non rileva automaticamente le date fiscali impostate tramite Proprietà data standard.
    - _Soluzione alternativa_: crea un campo calcolato utilizzando un offset data, quindi nascondi il campo originale o aggiungi una descrizione dettagliata, ad esempio “_Campo data del calendario fiscale per il riconoscimento dei ricavi_”.
- **Applicazione di filtri ai nomi**: query specifiche come “clienti con cognome \[X\]” non daranno alcun risultato.
    - _Soluzione alternativa_: esegui una query utilizzando “che inizia con...” o separa i nomi completi in campi Nome cliente e Cognome cliente distinti.
- **Connessioni virtuali**: attualmente Tableau Agent non riconosce i nomi campo quando un’origine dati utilizza una connessione virtuale.Il valore fieldNames viene invece restituito come LUID, di conseguenza Tableau Agent seleziona i campi errati.
- **Filtri utente**: sebbene Tableau Agent rispetti i filtri utente applicati a livello di origine dati, se i filtri utente vengono applicati a livello di cartella di lavoro o di vista per garantire la sicurezza e la governance a livello di riga, Tableau Agent nelle dashboard non risponderà ad alcuna domanda.
- **Personalizzazione (“I miei dati”)**: Tableau Agent non prevede alcun concetto di identità utente corrente.Alla domanda “Quali sono le mie vendite?” non viene data risposta.
    
    - _Soluzione alternativa_: indica in modo esplicito l’utente, ad esempio “Quali sono le vendite per venditore = Mario Rossi?”.
- **Preferenze di business**: le preferenze di business non sono supportate nel riquadro Impostazioni di configurazione in Tableau Desktop.Se pubblichi una cartella di lavoro utilizzando Tableau Desktop e la cartella di lavoro pubblicata esistente su Tableau Cloud contiene preferenze di business, la nuova versione pubblicata da Desktop sovrascriverà e rimuoverà le preferenze di business esistenti.
    
    - _Soluzione alternativa_: utilizza la modifica Web oppure, prima di pubblicare su Tableau Cloud, scarica le preferenze di business e quindi caricale di nuovo.
- **Tableau Desktop**: Tableau Agent nelle dashboard non è disponibile quando ti connetti a Tableau Server.Puoi configurare le impostazioni di Tableau Agent nelle dashboard quando sei connesso a un sito Tableau Cloud con Tableau Cloud+, Tableau+ o a un sito di prova di Tableau Cloud con Tableau Agent nelle dashboard attivato.Le funzionalità di Tableau Agent nelle dashboard per ottenere panoramica e informazioni dettagliate oppure porre domande utilizzando Domande e risposte sulla dashboard non sono supportate.