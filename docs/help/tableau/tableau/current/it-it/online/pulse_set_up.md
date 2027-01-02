---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4889087bdd6347a41056d6a1f409aeeaa7857c76cd911ad97a13b3e208abab81
title: Configurare il sito per Tableau Pulse
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/pulse_set_up.md
canonical_url: https://help.tableau.com/current/online/it-it/pulse_set_up.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 11317f5f3d23bd5a4f92e35735264eb1b196c14ab1575bc9fa0c3fb22301af3d
description: Set up your Tableau Cloud site for Tableau Pulse and learn how to control governance for metrics.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Configurare il sito per Tableau Pulse

Tableau Pulse fornisce agli utenti informazioni dettagliate personalizzate sulle metriche a cui sono interessati, direttamente nel loro flusso di lavoro.Gli utenti con un ruolo sul sito Creator, Explorer amministratore sito o Explorer (autorizzato a pubblicare) possono aggiungere definizioni di metriche e tutti gli utenti possono seguire le metriche per ottenere informazioni dettagliate ed essere informati delle modifiche ai dati.Per informazioni sulle definizioni, sulle metriche e su come crearle, consulta [Creare metriche con Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm).Per informazioni sul modo in cui gli utenti Viewer interagiscono con le metriche, consulta [Esplorare le metriche con Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_explore_metrics.htm).

![Home page di Pulse](/tableau/current/it-it/online/it-it/Img/pulse_home.png)

Gli utenti che seguono le metriche ricevono riepiloghi periodici con informazioni dettagliate sui dati tramite e-mail o in Slack.Tableau Pulse consente agli utenti che non accedono regolarmente a Tableau di comprendere i dati direttamente nello strumento in cui lavorano abitualmente.Se gli utenti desiderano saperne di più, possono visitare una metrica in Tableau Cloud per eseguire un’analisi dei dati guidata in modalità self-service e verificare in che modo i diversi fattori influiscono sui dati.

## Distribuire Tableau Pulse per il sito

L’impostazione del sito per la distribuzione di Tableau Pulse è disattivata per impostazione predefinita.Quando distribuisci Tableau Pulse, puoi scegliere di attivarlo per un singolo gruppo di utenti o per tutti gli utenti del sito.Potrebbe essere utile effettuare un’implementazione controllata per Tableau Pulse e attivarlo per un singolo gruppo, in modo che un sottoinsieme di utenti possa esplorarlo e valutarlo prima di renderlo disponibile all’intera organizzazione.Per informazioni su come creare un gruppo di utenti per Tableau Pulse, consulta [Creare un gruppo e aggiungere gli utenti](https://help.tableau.com/current/online/it-it/to_add_users_groups.htm).

Per distribuire Tableau Pulse, visita la pagina delle impostazioni del sito.

1. Dal menu di navigazione principale di Tableau Cloud seleziona Impostazioni.
2. In Tableau Pulse > Distribuzione, seleziona Attiva Tableau Pulse.
3. Scegli se attivare Tableau Pulse per tutti gli utenti o per un gruppo specifico.
4. Se scegli di limitare Tableau Pulse a un gruppo, seleziona il gruppo.
5. Seleziona Salva.

Gli utenti privi di accesso visualizzeranno un messaggio informativo se visitano un URL di Tableau Pulse.Inoltre, se limiti Tableau Pulse a un gruppo, tale gruppo sarà l’unico disponibile quando cerchi per aggiungere follower, anche se gli stessi utenti fanno parte di un altro gruppo.

### Disponibilità dell’API di Tableau Pulse

La limitazione di Tableau Pulse a un gruppo specifico non è supportata a livello di API esterna.Se l’impostazione del sito è completamente disattivata, l’API non consentirà agli utenti di accedere a Tableau Pulse.Se l’impostazione del sito per Tableau Pulse è attiva, tutti gli utenti potranno accedervi nelle situazioni in cui viene richiamato tramite l’API, ad esempio negli scenari incorporati, indipendentemente dal fatto che l’impostazione lo limiti a un gruppo specificato.Per maggiori informazioni sull’utilizzo dell’API per Tableau Pulse, consulta [Incorporare Tableau Pulse](https://help.tableau.com/current/api/embedding_api/it-it/docs/embedding_api_pulse.html) e [Metodi dell’API REST di Tableau Pulse](https://help.tableau.com/current/api/rest_api/it-it/REST/rest_api_ref_pulse.htm).

### Interrompere i riepiloghi che persistono per gli utenti privi di accesso

Dopo la distribuzione iniziale di Tableau Pulse, i servizi che eseguono query sulle origini dati e inviano riepiloghi delle metriche continuano a essere eseguiti indipendentemente dal fatto che l’impostazione del sito sia attivata o disattivata.L’impostazione del sito controlla se Tableau Pulse viene visualizzato nel menu di navigazione e se gli utenti sono in grado di accedere alla home page di Tableau Pulse e alle singole pagine delle metriche.

Poiché i servizi per Tableau Pulse continuano a essere eseguiti, tutti gli utenti che in precedenza avevano accesso e seguivano le metriche riceveranno riepiloghi per tali metriche, anche se limiti l’accesso a un gruppo a cui non appartengono o rimuovi gli utenti dal gruppo con accesso a Tableau Pulse.Se questi utenti tentano di aprire i collegamenti alle metriche inviate nei riepiloghi, visualizzeranno un avviso che segnala che non hanno accesso a Tableau Pulse e non potranno smettere di seguire queste metriche.

Per evitare che gli utenti che non possono accedere a Tableau Pulse ricevano i riepiloghi, rimuovi tali utenti dalle metriche che seguono.Esegui questa operazione prima di disattivare Tableau Pulse o di limitarlo a un gruppo più piccolo di utenti, in modo che tali utenti non ricevano riepiloghi con collegamenti a metriche a cui non possono accedere.

## Configurare il sito

In qualità di amministratore di Tableau, puoi aiutare i tuoi utenti a ottenere il massimo da Tableau Pulse.Prima di iniziare, verifica che siano disponibili i dati richiesti per le metriche e attiva le funzionalità.

- Verifica che sul sito siano presenti origini dati pubblicate da cui gli utenti possano creare metriche.Per informazioni sugli specifici requisiti dei dati per le metriche, consulta [Configurare i dati per Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_data_source_requirements.htm).Per verificare che gli utenti possano accedere ai dati, consulta [Comprendere la governance per Tableau Pulse](#permissons).
- Collega il sito Tableau a Slack se desideri che gli utenti ricevano i riepiloghi di Tableau Pulse in Slack.Per maggiori informazioni, consulta [Integrare Tableau con un’area di lavoro Slack](https://help.tableau.com/current/online/it-it/slack_admin.htm).
- Attiva IA in Tableau se vuoi consentire agli utenti di visualizzare riepiloghi personalizzati con informazioni dettagliate.Per maggiori informazioni, consulta [IA in Tableau per Tableau Pulse](#tableau-ai).

La funzionalità legacy Metriche è stata ritirata da Tableau Cloud nel febbraio 2024.Eventuali metriche legacy sul sito non verranno trasferite in Tableau Pulse.Se utilizzate metriche legacy, prendi nota dell’origine dati, della misura e della dimensione temporale, quindi ricreale in Tableau Pulse.Per maggiori informazioni sulle metriche legacy, consulta [Creare metriche e risolverne i problemi (ritirato)](https://help.tableau.com/current/online/it-it/metrics_create.htm).

## Comprendere la governance per Tableau Pulse

L’accesso a Tableau Pulse e alle sue funzionalità è controllato da una combinazione di impostazioni e autorizzazioni.

- Le impostazioni del sito controllano la possibilità di accedere a Tableau Pulse e di visualizzare le funzionalità che utilizzano l’intelligenza artificiale generativa.Consulta [Distribuire Tableau Pulse per il sito](#site-setting) e [IA in Tableau per Tableau Pulse](#tableau-ai).
- Le autorizzazioni per le origini dati e l’autenticazione ai dati stessi controllano la possibilità di visualizzare le metriche e di creare definizioni di metriche.Consulta [Autorizzazioni per la visualizzazione delle metriche](#permissions-viewing).
- Le impostazioni nelle definizioni delle metriche controllano chi può modificare o eliminare definizioni e obiettivi delle metriche.Consulta [Autorizzazioni per la modifica di metriche e obiettivi](#permissions-editing).

### In che modo i ruoli sul sito influiscono sull’accesso a Tableau Pulse

Gli utenti devono avere il ruolo sul sito Creator, Explorer amministratore sito o Explorer (autorizzato a pubblicare) per creare, modificare o eliminare definizioni di metriche in Tableau Pulse.Non ci sono limitazioni di ruolo sul sito per creare e visualizzare metriche, per seguire e aggiungere follower alle metriche o per impostare e modificare obiettivi per le metriche.Gli utenti con ruoli sul sito che non consentono un’azione non saranno in grado di eseguire tale azione, indipendentemente dalle autorizzazioni loro concesse.

### Autorizzazioni per la visualizzazione delle metriche

Le metriche in Tableau Pulse non fanno parte della gerarchia dei contenuti dei progetti in Tableau Cloud né sono regolate da autorizzazioni basate sui contenuti. Questo significa che non è possibile negare a un utente la possibilità di visualizzare una singola metrica.Tuttavia, modificando le autorizzazioni per un’origine dati pubblicata, è possibile controllare se gli utenti possono visualizzare le metriche basate su tale origine dati.Inoltre, i dati visualizzati dagli utenti quando esaminano una metrica rispettano la sicurezza a livello di riga applicata all’origine dati.

Per visualizzare una metrica, gli utenti devono disporre di:

- Funzionalità di autorizzazione Connetti e Visualizza per l’origine dati pubblicata a cui è connessa la metrica.Per maggiori informazioni Informazioni sulle autorizzazioni, consulta [Funzionalità e modelli di autorizzazione](https://help.tableau.com/current/online/it-it/permissions_capabilities.htm).
- Accesso ai dati nell’origine dati a cui è connessa la metrica.

Tableau Pulse non richiede agli utenti di eseguire l’accesso al database o alla connessione dati per l’origine dati.Affinché gli utenti possano accedere a dati della metrica, deve invece essere vera una delle seguenti condizioni:

- Le credenziali per l’origine dati sono incorporate.Per informazioni sulle credenziali incorporate, consulta [Impostare le credenziali per accedere ai dati pubblicati](https://help.tableau.com/current/online/it-it/publishing_sharing_authentication.htm).
- Le credenziali dell’utente vengono passate all’origine dati tramite Single Sign-On.
- Le credenziali dell’utente sono salvate per l’origine dati.Per maggiori informazioni, consulta [Gestire le credenziali salvate per le connessioni dati](https://help.tableau.com/current/online/it-it/manage_stored_credentials.htm).
- L’origine dati non richiede all’utente di eseguire l’autenticazione per accedere ai dati.

Se gli utenti provano a visualizzare una metrica per la quale non dispongono delle autorizzazioni necessarie, visualizzano un messaggio che indica che la metrica non esiste o che non hanno l’autorizzazione per accedervi.

### Autorizzazioni per la creazione di definizioni di metriche

Qualsiasi utente con il ruolo sul sito Creator, Explorer amministratore sito o Explorer (autorizzato a pubblicare) può creare definizioni di metriche.Non puoi negare agli utenti la possibilità di creare definizioni; tuttavia, puoi limitare le origini dati a cui gli utenti possono connettersi durante la creazione delle definizioni di metriche.

Per creare una definizione di metrica da un’origine dati, gli utenti devono disporre delle funzionalità di autorizzazione Crea definizioni di metrica per l’origine dati.Devono inoltre disporre dello stesso accesso richiesto per visualizzare una metrica connessa a tale origine dati.Per maggiori informazioni, consulta [Autorizzazioni per la visualizzazione delle metriche](#permissions-viewing).

Se vuoi che gli utenti possano visualizzare le metriche in base a un’origine dati ma non creare metriche in base a tale origine dati, consenti le funzionalità Visualizza e Connetti ma nega la funzionalità Crea definizioni di metrica.

### Autorizzazioni per la creazione di metriche

Non esiste alcuna impostazione per limitare chi può creare metriche in Tableau Pulse e non esistono limitazioni ai ruoli sul sito per la creazione di metriche.Viene creata una nuova metrica ogni volta che un utente filtra una metrica esistente se non esiste ancora una metrica con tale combinazione di filtri.Se gli utenti possono visualizzare una metrica esistente, possono creare nuove metriche modificando i filtri.

### Autorizzazioni per la modifica di metriche e obiettivi

È possibile modificare le impostazioni di una definizione di metrica per controllare chi può modificare o eliminare la definizione di metrica e chi può impostare, modificare o eliminare gli obiettivi per le metriche in base a tale definizione.Tieni presente che queste impostazioni non consentiranno agli utenti di modificare una definizione se il loro ruolo sul sito non lo consente.Non è necessario aggiungere gli amministratori di Tableau come editor, perché il loro ruolo sul sito consente loro di modificare tutte le definizioni e gli obiettivi delle metriche.Per maggiori informazioni, consulta [Limitare la modifica per le definizioni e gli obiettivi e le soglie manuali](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#edit-permissions).

## Configurare i riepiloghi

Puoi controllare quando e dove gli utenti ricevono i riepiloghi e gli avvisi fuori ciclo di Tableau Pulse.

### Limitare i canali in cui gli utenti possono ricevere i riepiloghi

Scegli se consentire agli utenti di ricevere riepiloghi e avvisi tramite e-mail, Slack o Microsoft Teams.Queste impostazioni riguardano tutti gli utenti per un sito.Gli utenti possono anche disattivare i canali nelle preferenze individuali di Tableau Pulse.

1. Dal menu di navigazione principale di Tableau Cloud seleziona Impostazioni.
2. In Tableau Pulse > Riepilogo, seleziona i canali in cui gli utenti possono ricevere i riepiloghi.
3. Seleziona Salva.

Per consentire agli utenti di ricevere riepiloghi in Slack o Microsoft Teams, devi connettere Tableau a queste applicazioni.Per maggiori informazioni, consulta [Integrare Tableau con un’area di lavoro Slack](https://help.tableau.com/current/online/it-it/slack_admin.htm) e [Configurare l’app Tableau per Microsoft 365](https://help.tableau.com/current/online/it-it/teams_set_up.htm).

### Impostare l’ora di inizio e la pianificazione dei riepiloghi

Puoi modificare l’ora in cui Tableau Pulse inizia a generare i riepiloghi.Puoi anche impostare il giorno della settimana e il giorno del mese in cui vengono generati i riepiloghi settimanali e mensili.Queste impostazioni sono utili se i dati vengono aggiornati a una data o un orario specifico, in modo che i riepiloghi di Tableau Pulse includano i dati più recenti.

1. Dal menu di navigazione principale di Tableau Cloud seleziona Impostazioni.
2. In Tableau Pulse > Pianificazione riepiloghi seleziona un’ora per Ora di inizio riepilogo.L'ora di inizio è il momento in cui Tableau Pulse inizia a generare i riepiloghi, non l'ora in cui i riepiloghi vengono inviati.La generazione e l’invio dei riepiloghi potrebbero richiedere più di un’ora.
3. Per Frequenza settimanale e Mensile, seleziona il giorno della settimana e il giorno del mese in cui Tableau Pulse genera questi riepiloghi.
4. Seleziona Salva.

## IA in Tableau per Tableau Pulse

IA in Tableau è la tecnologia di intelligenza artificiale generativa di Tableau.Tableau Pulse utilizza IA in Tableau per fornire queste funzionalità:

- Riepiloghi personalizzati delle informazioni dettagliate per le metriche che segui
- Corrispondenze semantiche migliori in qualsiasi lingua per Domande e risposte della funzione Chiedi
- Tableau Agent in Pulse per un’esplorazione approfondita e conversazionale di gruppi di metriche e informazioni dettagliate

Le impostazioni per queste funzionalità sono disattivate per impostazione predefinita, quindi dovrai attivare ciascuna impostazione singolarmente in Tableau Cloud per utilizzarle.

**Nota**: le impostazioni IA in Tableau per Tableau Pulse sono indipendenti dall’impostazione per la distribuzione di Tableau Pulse e questo significa che attivando Tableau Pulse non verranno attivate le impostazioni per IA in Tableau.

Tableau Pulse non utilizza i dati del sito per l’addestramento della sua intelligenza artificiale generativa.Quando IA in Tableau elabora una richiesta per generare un riepilogo delle informazioni dettagliate, la richiesta e la risposta vengono dimenticate.I tuoi dati non vengono archiviati all’esterno di Tableau e gli unici dati raccolti da IA in Tableau sono i feedback che gli utenti possono inviare volontariamente sui riepiloghi delle informazioni dettagliate.Per maggiori informazioni, consulta [L’intelligenza artificiale generativa di Einstein per Tableau](https://help.tableau.com/current/tableau/it-it/about_tableau_gai.htm).

### Attivare i riepiloghi delle informazioni dettagliate sulle metriche

Quando segui due o più metriche, Tableau Pulse fornisce una panoramica per aiutarti a visualizzare rapidamente le informazioni dettagliate più recenti sulle metriche di tuo interesse.Se disponibile, questo riepilogo delle informazioni dettagliate viene visualizzato nei riepiloghi e nella home page di Tableau Pulse.Per maggiori informazioni, consulta [I riepiloghi delle informazioni dettagliate evidenziano le metriche di interesse](https://help.tableau.com/current/online/it-it/pulse_insights_platform_insight_types.htm#insight-summaries-highlight-metrics-of-interest).

Per impostazione predefinita, le impostazioni di IA in Tableau sono disattivate per il tuo sito.Attiva questa impostazione per consentire agli utenti di visualizzare i riepiloghi personalizzati delle informazioni dettagliate e ottenere una rapida panoramica delle modifiche significative alle metriche.

**Nota**: questa funzionalità non richiede l’accesso alla tua organizzazione Salesforce.

1. Dal menu di navigazione principale di Tableau Cloud, seleziona Impostazioni, quindi seleziona la scheda Generale.
2. In IA in Tableau, seleziona Tableau Pulse: riepiloga informazioni dettagliate sulle metriche chiave.
3. Seleziona Salva.

**Nota**: le impostazioni IA in Tableau per Tableau Pulse sono indipendenti dall’impostazione per la distribuzione di Tableau Pulse e questo significa che attivando Tableau Pulse non verranno attivate le impostazioni per IA in Tableau.

Quando attivi l’impostazione IA in Tableau per Tableau Pulse, gli utenti visualizzeranno un avviso che li informa che l’intelligenza artificiale generativa può produrre risposte imprecise o dannose.Gli utenti hanno la possibilità di lasciare un feedback sulla qualità dei riepiloghi delle informazioni dettagliate che visualizzano selezionando una valutazione di tipo Mi piace o Non mi piace.

IA in Tableau per Tableau Pulse viene utilizzato per generare il testo per i riepiloghi delle informazioni dettagliate, ma non è coinvolto nell’identificazione delle informazioni dettagliate sui dati e vengono effettuati controlli per garantire che nessun numero venga modificato nei riepiloghi delle informazioni dettagliate.Le informazioni raccolte da Tableau Pulse si basano sugli stessi tipi di modelli statistici utilizzati per analizzare i dati nella tradizionale esperienza di authoring delle visualizzazioni di Tableau.

### Attivare corrispondenze semantiche migliori per Domande e risposte della funzione Chiedi in Tableau

Domande e risposte della funzione Chiedi rileva informazioni basate su una singola metrica e suggerisce ulteriori domande.Ora puoi inserire le tue domande che regolano la granularità temporale e applicare filtri dimensionali per la vista della metrica corrente.Ad esempio, “Vendite in California la scorsa settimana”, “Zoom sulla tecnologia” o “Che è successo ieri?”Per maggiori informazioni, consulta [Fare domande e scoprire informazioni dettagliate in Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_ask_discover_qa.htm) e [Fare domande e scoprire informazioni dettagliate in Tableau Pulse](https://www.tableau.com/it-it/blog/how-tableau-pulse-approaches-nlp-with-qa).

Per impostazione predefinita, l'opzione Corrispondenze semantiche migliori per Domande e risposte della funzione Chiedi è disattivata sul tuo sito.Attiva questa impostazione per ottenere risultati semantici migliori quando utilizzi Domande e risposte della funzione Chiedi per esplorare una singola metrica, in qualsiasi lingua.

Attivando questa impostazione si migliora la corrispondenza semantica per qualsiasi lingua quando si utilizza Domande e risposte della funzione Chiedi.Quando questa impostazione è attiva, il testo delle domande e delle informazioni dettagliate viene inviato a OpenAI come parte del processo di calcolo per la corrispondenza semantica.Tutte le chiamate a OpenAI passano attraverso [Einstein Trust Layer](https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_layer.htm&type=5).

**Nota**: questa funzionalità non richiede l’accesso alla tua organizzazione Salesforce.

1. Dal menu di navigazione principale di Tableau Cloud, seleziona Impostazioni, quindi seleziona la scheda Generale.
2. In AI in Tableau, seleziona Tableau Pulse: ottiene migliori corrispondenze semantiche sulle informazioni dettagliate in qualsiasi lingua quando si pongono domande.
3. Seleziona Salva.

**Nota**: le impostazioni IA in Tableau per Tableau Pulse sono indipendenti dall’impostazione per la distribuzione di Tableau Pulse e questo significa che attivando Tableau Pulse non verranno attivate le impostazioni per IA in Tableau.

Quando attivi l’impostazione IA in Tableau per Tableau Pulse, gli utenti visualizzeranno un avviso che li informa che l’intelligenza artificiale generativa può produrre risposte imprecise o dannose.Gli utenti hanno la possibilità di lasciare un feedback sulla qualità dei riepiloghi delle informazioni dettagliate che sono emerse come risposte selezionando una valutazione di tipo Mi piace o Non mi piace.

### Attivare Tableau Agent in Pulse

Tableau Agent in Pulse sfrutta IA in Tableau per portare l’analisi oltre le singole metriche e rivelare connessioni tra gruppi di metriche correlate.Per maggiori informazioni, consulta [Fare domande e scoprire informazioni dettagliate in Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_ask_discover_qa.htm).Tableau Agent in Pulse è una funzionalità di Tableau+; tuttavia, puoi provare gratuitamente Tableau Agent in Pulse per un periodo di tempo limitato.Per maggiori informazioni, consulta [Provare Tableau Agent in Pulse](https://help.tableau.com/current/online/it-it/tableau_gai_trial.htm).

**Nota:** Domande e risposte avanzate (Scopri) è stato rinominato in Tableau Agent in Pulse.La funzionalità rimane la stessa.È cambiato solo il nome.

Per impostazione predefinita, Tableau Agent in Pulse è disattivato per il sito.Attiva questa impostazione per abilitare un’esperienza conversazionale di domande e risposte basata su gruppi di metriche in Tableau Pulse.

**Importante:** per utilizzare Tableau Agent in Pulse è necessario che un’organizzazione Salesforce sia connessa a Tableau Cloud.Le impostazioni di connessione sono elencate all’inizio della sezione IA in Tableau delle impostazioni generali in Tableau Cloud.Inoltre, l'intelligenza artificiale generativa di Einstein in Salesforce deve essere configurata per l'organizzazione Salesforce selezionata.

Per rendere Tableau Agent in Pulse disponibile in Tableau Cloud, devi modificare la configurazione sia in Salesforce che nel sito Tableau Cloud.Segui le istruzioni per la procedura in più passaggi in [Configurare i siti Tableau Cloud per l’intelligenza artificiale](https://help.tableau.com/current/online/it-it/setup_tabAI_site_setting.htm#configure-tableau-cloud-sites-for-ai).

La versione di prova di Tableau Agent in Pulse non richiede una connessione dedicata a un’organizzazione Salesforce.Per informazioni su come avviare la versione di prova, consulta [Avviare la versione di prova di Tableau Agent in Pulse](https://help.tableau.com/current/online/it-it/tableau_gai_trial.htm#start-trial)

1. Segui le istruzioni nell'argomento della Guida [Configurare i siti Tableau Cloud per l'intelligenza artificiale](https://help.tableau.com/current/online/it-it/setup_tabAI_site_setting.htm#configure-tableau-cloud-sites-for-ai).
2. Dal menu di navigazione principale di Tableau Cloud, seleziona Impostazioni, quindi seleziona la scheda Generale.
3. In Impostazioni IA per funzionalità, individua la riga relativa a Tableau Agent in Pulse: scopri informazioni dettagliate più approfondite grazie all’analisi conversazionale.
4. Dal menu Azioni (...) seleziona Attiva.Per attivare la funzionalità solo per determinati gruppi di utenti, seleziona Accesso utente, quindi seleziona i gruppi a cui consentire l’accesso.
5. Seleziona Salva.

**Nota**: le impostazioni IA in Tableau per Tableau Pulse sono indipendenti dall’impostazione per la distribuzione di Tableau Pulse e questo significa che attivando Tableau Pulse non verranno attivate le impostazioni per IA in Tableau.

Quando attivi l’impostazione IA in Tableau per Tableau Pulse, gli utenti visualizzeranno un avviso che li informa che l’intelligenza artificiale generativa può produrre risposte imprecise o dannose.

## Disattivare la classificazione personalizzata delle informazioni dettagliate

Per impostazione predefinita, l'impostazione della classificazione personalizzata delle informazioni dettagliate è attivata per il tuo sito Tableau.Quando questa impostazione è attivata, gli utenti possono esprimere un feedback positivo o negativo in merito alle informazioni dettagliate.Tale feedback viene poi utilizzato dalla piattaforma per informazioni dettagliate di Tableau Pulse per personalizzare e classificare ulteriormente i tipi di informazioni dettagliate visibili all’utente.Questa impostazione è indipendente dall’impostazione relativa alla distribuzione di Tableau Pulse.

1. Dal menu di navigazione principale di Tableau Cloud, seleziona Impostazioni, quindi seleziona Generale.
2. In Classifica approfondimenti personalizzati, seleziona Attiva (gli utenti possono inviare feedback per migliorare le informazioni dettagliate che ricevono).
3. Seleziona Salva.

Quando la classificazione personalizzata delle informazioni dettagliate è disattivata, gli utenti non potranno inviare feedback positivi o negativi in relazione a singole informazioni dettagliate.

## Risolvere i problemi relativi alle metriche

Se gli utenti del tuo sito non visualizzano i dati quando creano una definizione di metrica o quando visualizzano una metrica, potrebbe essere presente un problema con l’origine dati.Tieni presente che se la data odierna è l’inizio del periodo corrente per la serie temporale, ad esempio il primo giorno del mese, il grafico mostrerà solo quel punto.Questo non è un problema dell’origine dati.I nuovi punti della serie temporale verranno aggiunti con l’avanzamento del periodo.

**Se un utente sta creando una definizione di metrica e non sono presenti dati nell’anteprima:** Tableau Pulse presenta i dati di anteprima per il periodo fino alla data corrente.Se per la misura selezionata non sono disponibili dati recenti, l’utente non vedrà l’anteprima nel grafico.Controlla l’origine dati per verificare che i dati vengano aggiornati.

**Se un utente sta visualizzando una metrica che in precedenza conteneva dati, ma ora non sono presenti dati:** controlla se un campo utilizzato dalla metrica è stato rimosso o modificato nell’origine dati.Modifica la definizione della metrica per tenere conto di questo cambiamento: la modifica si rifletterà su tutte le metriche basate su tale definizione.Per maggiori informazioni, consulta [Modificare una definizione di metrica](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#edit).