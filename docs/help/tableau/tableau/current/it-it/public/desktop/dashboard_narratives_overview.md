---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 853e34f8b424db8348b50528eeee1cec98fad1c65d66e3c78374fca25b40f5e5
title: Tableau Agent nelle dashboard
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/dashboard_narratives_overview.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/dashboard_narratives_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4f70f80b91fa03925d156c0a8c41bccc838f1796e1f74e92f5171d02b259208f
description: Create AI-generated dashboard narratives and insights with Tableau Agent (beta).
products:
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Tableau Agent nelle dashboard

**Nota**: Tableau Agent nelle dashboard è disponibile in Tableau Server versione 2026.3 e successive.Se ti connetti al tuo provider LLM utilizzando un gateway personalizzato con autenticazione OAuth, Tableau Agent nelle dashboard non è supportato.Per utilizzare Tableau Agent nelle dashboard con Tableau Server, devi aderire alla versione beta.Per maggiori informazioni, consulta [Attivare l’intelligenza artificiale per il tuo sito Tableau Server](https://help.tableau.com/current/server/it-it/sites_gai_server.htm).

In qualità di analista dei dati, ti impegni a creare delle dashboard che aiutino gli utenti aziendali a trovare rapidamente informazioni dettagliate sui dati consentendo loro di intervenire sulle questioni più importanti.Tuttavia, questi utilizzatori possono impiegare del tempo per trovare le informazioni dettagliate giuste, consultare la dashboard per individuare i dati su cui concentrarsi o persino capire se questa dashboard è adatta alle loro esigenze.

Inoltre, potrebbero avere domande o voler approfondire per comprendere determinati punti dati.Questo può comportare ulteriore lavoro per te in quanto autore.

Ti presentiamo Tableau Agent nelle dashboard, un assistente con intelligenza artificiale per gli utilizzatori di dashboard.Tableau Agent può offrire una panoramica dei dati in una dashboard e ottenere rapidamente informazioni dettagliate pertinenti con il semplice clic di un pulsante.Gli utenti possono anche porre domande approfondite sui dati sottostanti semplicemente digitando la domanda in una casella di testo utilizzando il linguaggio naturale.

Tableau Agent non può aiutarti a creare una dashboard.Può tuttavia fornire un breve riepilogo sulla dashboard, informazioni dettagliate tramite grafico e rispondere alle domande con testo e tabelle.

![Dashboard di Tableau con il riquadro Tableau Agent aperto che mostra una panoramica, informazioni dettagliate e risposte alle domande.](/tableau/current/it-it/public/desktop/it-it/Img/tab_gai_dashboard_all_264.1.png)

## Cosa include

Tableau Agent nelle dashboard include tre funzionalità:

- Panoramica della dashboard
- Informazioni dettagliate della dashboard
- Domande e risposte sulla dashboard

Tutte queste funzionalità tengono in considerazione la tua sicurezza rispettando rigorosamente tutte le autorizzazioni esistenti, i controlli di accesso e la sicurezza a livello di riga di Tableau.Gli utenti potranno accedere solo ai dati che tu desideri possano visualizzare.Per sfruttare appieno tutte queste funzionalità, agli utenti devono essere assegnate le autorizzazioni Accesso all’IA e Query sui dati completi.Per maggiori informazioni, consulta [Prerequisiti](#Prerequisites).

### Panoramica della dashboard

_Supportata in Tableau Cloud (con Tableau Cloud+ o Tableau+) e Tableau Server versione 2026.3 e successive (con Tableau Server+)_

Panoramica della dashboard analizza le visualizzazioni presenti in una dashboard e restituisce un riepilogo che illustra il contenuto della dashboard.In questo modo gli utilizzatori della dashboard possono ottenere informazioni sul contesto della dashboard, integrarla rapidamente ed essere certi che la dashboard è rispondente alle loro esigenze.

In qualità di autore di dashboard, puoi attivare o disattivare questa funzionalità per singola dashboard.L’opzione per configurare le funzionalità di Tableau Agent nelle dashboard è disponibile in Tableau Desktop e sul Web in Tableau Cloud e Tableau Server.

![Dashboard di Tableau con Tableau Agent aperto che mostra un riepilogo della dashboard.](/tableau/current/it-it/public/desktop/it-it/Img/tab_gai_dashboard_overview_264.1.png)

### Informazioni dettagliate della dashboard

_Supportata in Tableau Cloud (con Tableau Cloud+ o Tableau+) e Tableau Server versione 2026.3 e successive (con Tableau Server+)_

Informazioni dettagliate della dashboard crea un insieme di informazioni dettagliate riepilogative basate sulle visualizzazioni presenti nella dashboard.Nelle informazioni dettagliate create non accede o include campi inutilizzati nell’origine dati.Con Informazioni dettagliate della dashboard, gli utilizzatori di dashboard possono concentrarsi rapidamente sulle informazioni dettagliate che li interessano maggiormente, visualizzazione per visualizzazione.

In qualità di autore, puoi attivare o disattivare Narrazioni della dashboard per gli utilizzatori in base alla dashboard.Puoi anche configurare la narrazione della dashboard in modo da includere o escludere determinati fogli di lavoro oppure concentrarti solo su determinati tipi di informazioni dettagliate.

L’opzione per configurare le funzionalità di Tableau Agent nelle dashboard è disponibile in Tableau Desktop e sul Web in Tableau Cloud e Tableau Server.

![Dashboard di Tableau con Tableau Agent aperto che mostra le informazioni dettagliate per visualizzazione.](/tableau/current/it-it/public/desktop/it-it/Img/tab_gai_dashboard_insights_264.1.png)

Tableau Agent può creare i seguenti tipi di informazioni dettagliate:

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td><b>Tipo di informazioni dettagliate</b></td><td><b>Definizione</b></td></tr><tr><td>Contributo concentrato</td><td>Mostra quando un numero limitato di membri della dimensione costituisce la maggioranza (almeno il 50%) del contributo a una metrica.</td></tr><tr><td>Principali driver</td><td>Mostra i valori per i membri della dimensione che hanno subito maggiori modifiche nella stessa direzione della modifica osservata nella metrica.</td></tr><tr><td>Tendenza attuale</td><td>Mostra le tendenze attuali per comunicare il tasso di variazione, la direzione e le fluttuazioni del valore della metrica.</td></tr><tr><td>Modifica delle tendenze</td><td>Mostra le nuove tendenze che variano in modo significativo dalla tendenza attuale.Queste informazioni dettagliate comunicano il tasso di variazione, la direzione e le fluttuazioni del valore della metrica.</td></tr><tr><td>Elementi che contribuiscono di meno</td><td>Mostra i valori più bassi in una dimensione per una metrica in un determinato intervallo di tempo.</td></tr><tr><td>Principali detrattori</td><td>Mostra i valori per i membri della dimensione che hanno subito maggiori modifiche nella direzione opposta rispetto alla modifica osservata nella metrica.</td></tr><tr><td>Valori imprevisti (outlier)</td><td>Mostra quando il valore di una metrica per un determinato intervallo di tempo è superiore o inferiore all’intervallo previsto in base alle osservazioni storiche della metrica.</td></tr></tbody></table>

### Domande e risposte sulla dashboard

Supportata in Tableau Cloud (con Tableau Cloud+ o Tableau+) e Tableau Server versione 2026.3 e successive (con Tableau Server+)

Quando hai una domanda sulla dashboard o desideri semplicemente approfondire i dati, Domande e risposte sulla dashboard è la soluzione ideale.Con le autorizzazioni appropriate, anche gli utenti Viewer possono digitare una domanda sui propri dati e Tableau Agent eseguirà una query sull’origine dati sottostante.

Con Domande e risposte sulla dashboard puoi porre domande di tipo “Quale” e “Perché” utilizzando il linguaggio naturale.Ad esempio, puoi chiedere “Quali strutture della California classificate come centri di pronto soccorso hanno un tempo medio di attesa superiore a 90 minuti?” oppure“Perché “Cliente A” presenta ha un utile negativo così elevato?”.

Tableau Agent può rispondere a queste domande utilizzando l’origine dati della cartella di lavoro, sia pubblicata che incorporata.

Tableau Agent può rispondere con testo e tabelle o persino con una visualizzazione e tu puoi approfondire la risposta per scoprire come è arrivato a quella conclusione.Domande e risposte sulla dashboard mostra tutti i passaggi logici seguiti da Tableau Agent per arrivare alla risposta, oltre a un riepilogo dei dati utilizzati, così da garantirti che la risposta sia corretta.

In qualità di autore di dashboard, puoi attivare o disattivare questa funzionalità per singola dashboard.L’opzione per configurare le funzionalità di Tableau Agent nelle dashboard è disponibile in Tableau Desktop e sul Web in Tableau Cloud e Tableau Server.

Puoi anche migliorare la qualità delle risposte di Tableau Agent caricando le preferenze di business per la tua organizzazione, ad esempio il modo in cui la tua azienda utilizza dati specifici o la terminologia specifica della tua attività.Il caricamento delle preferenze di business è attualmente supportato solo in Tableau Cloud.

Inoltre, se la tua organizzazione utilizza Tableau Knowledge, Tableau Agent in Domande e risposte sulla dashboard si collega direttamente al tuo grafico delle conoscenze.Valuta le preferenze di business globali definite nel grafico per orientare le risposte, inserendo automaticamente tutte le preferenze di business caricate a livello di cartella di lavoro.Per maggiori informazioni, consulta [Migliorare la qualità delle risposte per Domande e risposte sulla dashboard](https://help.tableau.com/current/pro/desktop/it-it/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A) e [Informazioni su Tableau Knowledge](https://help.tableau.com/current/online/it-it/tableau_knowledge_about.htm).

**Nota**: Tableau Knowledge è attualmente supportato in Tableau Cloud e non è disponibile quando ti connetti a Tableau Server.

![Dashboard di Tableau che mostra una risposta restituita da Tableau Agent.](/tableau/current/it-it/public/desktop/it-it/Img/tab_gai_dashboard_Q_A_264.1.png)

## Tableau Agent e fiducia

_Si applica solo a Tableau Cloud_

Tableau Agent si basa su [Einstein Trust Layer](https://help.tableau.com/current/tableau/it-it/tableau_gai_einstein_trust_layer.htm) e ne eredita tutte le funzionalità di sicurezza, governance e attendibilità.Quando interagisci con Tableau Agent, tutti i dati inviati al modello linguistico di grandi dimensioni (LLM) non vengono salvati nel modello e nessun dato del cliente viene mai utilizzato per addestrare il modello.

Einstein Trust Layer può essere utilizzato per mascherare le informazioni di identificazione personale (PII) prima che vengano inviate al modello linguistico di grandi dimensioni (LLM) utilizzando il mascheramento dei dati basato su modello.Utilizzando tecniche di apprendimento automatico e di corrispondenza di modelli, le informazioni di identificazione personale (PII) nei prompt vengono sostituite con token generici e poi smascherate con i valori originali nella risposta.Per maggiori informazioni su come configurare il mascheramento dei dati, consulta [Selezione dei dati da mascherare](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5) nella Guida di Salesforce.Per un ulteriore livello di protezione, Einstein Trust Layer garantisce che, una volta elaborati il prompt e la risposta, il modello linguistico di grandi dimensioni (LLM) dimentichi sia il prompt che la risposta.

### Tableau Server (versione 2026.3 e successive)

Le funzionalità di IA in Tableau quando sei connesso a Tableau Server non vengono elaborate tramite Einstein Trust Layer.Le tue richieste vengono invece inviate al provider LLM, direttamente o tramite un gateway personalizzato.Questo include il mascheramento delle PII per le diverse lingue.È tua responsabilità assicurarti che il servizio e il tuo contratto siano in grado di rilevare e proteggere efficacemente le informazioni personali nelle lingue supportate da Tableau Agent.

## Considerazioni sulla fatturazione di Tableau Agent

**Nota**: a partire da ottobre 2025, IA in Tableau non utilizza più crediti per le richieste di Einstein per l’utilizzo dell’intelligenza artificiale.Altri servizi, come i servizi Data 360, possono comunque utilizzare altri tipi di crediti.I crediti Data 360 includono i crediti Data Service e i crediti Flex.Il tipo e il numero di crediti utilizzati variano in base al modello di credito scelto per la tua organizzazione Salesforce.Per maggiori informazioni, consulta [Einstein Request & Flex Credit Rate Card Updates: FAQ](https://help.salesforce.com/s/articleView?id=005197697&type=1) e [Considerazioni sulla fatturazione per controllo e feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) nel Centro assistenza di Salesforce.

L’utilizzo delle funzionalità di IA generativa quando sei connesso a Tableau Cloud può implicare il consumo di crediti Data 360 se utilizzi la funzionalità di raccolta e archiviazione dei dati di Einstein (nota anche come audit trail) durante la configurazione di IA in Tableau.Per maggiori informazioni, consulta [Utilizzo di IA in Tableau](https://help.tableau.com/current/tableau/it-it/tableau_gai_usage.htm).

Puoi visualizzare il consumo dei crediti nella tua organizzazione Salesforce utilizzando dashboard predefinite e Digital Wallet, oppure connetterti ai dati di Data 360 da Tableau e creare visualizzazioni utilizzando i dati delle tabelle di Digital Wallet. Per maggiori informazioni, consulta [Visualizzare il consumo di crediti](https://help.tableau.com/current/tableau/it-it/tableau_gai_usage_view.htm).

Quando ti connetti a Tableau Agent in Tableau Server, utilizzi la tua istanza del provider LLM.Poiché i tuoi dati vengono trasmessi tramite questa connessione dedicata, le tue richieste non vengono elaborate tramite Einstein Trust Layer né comportano alcun costo associato.Il tuo utilizzo verrà fatturato direttamente, in base al tuo contratto specifico con il provider LLM.

## Prerequisiti

Prima di poter utilizzare Tableau Agent nelle dashboard di Tableau, devi soddisfare i seguenti prerequisiti:

- Connettiti a un sito Tableau Cloud con Tableau Cloud+ o Tableau+, a un sito della versione di prova di Tableau Cloud o a Tableau Server (versione 2026.3 e successive) con Server+.
- (Amministratore) Verifica che l’impostazione del sito IA in Tableau per Tableau Agent nelle dashboard sia attivata.Per maggiori informazioni, consulta [Attivare l’intelligenza artificiale nel tuo sito Tableau Cloud](https://help.tableau.com/current/online/it-it/setup_tabAI_site_setting.htm).
- (Amministratore, responsabile di progetto o proprietario del contenuto) Concedi alla cartella di lavoro le autorizzazioni Accesso all’IA e Query sui dati completi per gli utenti della dashboard.Se l’opzione è abilitata, gli utenti di Tableau Cloud possono anche richiedere l’accesso direttamente da Tableau Agent nella cartella di lavoro.Per maggiori informazioni, consulta [Configurare IA in Tableau](https://help.tableau.com/current/online/it-it/setup_tabAI_site_setting.htm#configure-ai-in-tableau) e [Autorizzazioni](https://help.tableau.com/current/online/it-it/permissions.htm#DashboardAgent).
- (Autore) Utilizza l’elenco di controllo [Procedure consigliate di Tableau Agent](https://help.tableau.com/current/online/it-it/web_author_einstein_best_practice.htm) per assicurarti che l’origine dati, le cartelle di lavoro e la dashboard siano ottimizzate per Tableau Agent.
- (Autore) Crea un file .txt o .md delle preferenze di business per aiutare Tableau Agent a comprendere meglio terminologia, procedure e dati aziendali.Per maggiori informazioni, consulta [Migliorare la qualità delle risposte per Domande e risposte sulla dashboard](https://help.tableau.com/current/pro/desktop/it-it/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A).

## Chi può farlo

Il tuo ruolo sul sito influirà sulle operazioni che puoi eseguire con Tableau Agent nelle dashboard.

- **Creator** e **Creator amministratore sito**: possono visualizzare e utilizzare Tableau Agent nelle dashboard in modalità di creazione e visualizzazione.Possono configurare le impostazioni in modalità di creazione.
- **Explorer (autorizzato a pubblicare**) ed **Explorer amministratore sito**: possono visualizzare e utilizzare Tableau Agent nelle dashboard in modalità di creazione e visualizzazione.Possono configurare le impostazioni in modalità di creazione.
- **Explorer**: può visualizzare e utilizzare Tableau Agent nelle dashboard in modalità di visualizzazione.
- **Viewer**: può visualizzare e utilizzare Tableau Agent nelle dashboard in modalità di visualizzazione.Sono necessarie le autorizzazioni della cartella di lavoro Accesso all’IA e Query sui dati completi.

## Altri articoli in questa sezione