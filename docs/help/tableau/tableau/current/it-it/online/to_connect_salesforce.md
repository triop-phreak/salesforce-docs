---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cd9fb69341a482ccfd68cf995448527f329eb481b0d506ce5e918182f9446358
title: Creare cartelle di lavoro con i dati di Salesforce
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/to_connect_salesforce.md
canonical_url: https://help.tableau.com/current/online/it-it/to_connect_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e1314c0e3be2eea2a8a2467ad84c91137db5f1f766a7ad0860a9721b2417ec84
description: Create workbooks with Salesforce data on Tableau Cloud.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Creare cartelle di lavoro con i dati di Salesforce

Puoi modificare e analizzare rapidamente i dati di Salesforce in Tableau. Accedi a Salesforce direttamente dal tuo sito Tableau Cloud e seleziona i cloud che vuoi esplorare. Tableau integra i tuoi dati Salesforce per creare un progetto con cartelle di lavoro e origini dati pronte all’uso: puoi scegliere di esplorarle da solo o di condividerle con altri utenti sul sito.

## Contenuto del progetto Salesforce

Il progetto Salesforce include cartelle di lavoro e origini dati di base, tutte create utilizzando i tuoi dati Salesforce. Utilizza le cartelle di lavoro di base per rispondere rapidamente alle domande su Nonprofit, Sales e Service Cloud o connettiti a Salesforce Admin Insights per visualizzare le tendenze di utilizzo nella tua organizzazione.

![Dashboard con grafici e filtri che visualizzano la pipeline di vendita aperta per un team.](/tableau/current/it-it/online/it-it/Img/connect_salesforce_starter.png)

### Nonprofit Cloud

Connettiti a Nonprofit Cloud per analizzare i programmi della tua organizzazione e aumentarne l’impatto.

Include cartelle di lavoro di base per: _gestione dei casi no-profit (erogazione dei servizi e capacità del personale)_, _valutazioni della gestione dei casi no-profit_, _registrazione per la gestione dei casi no-profit_, _partecipazione alla gestione dei casi no-profit_ e _panoramica delle raccolte fondi no-profit_.

### Sales Cloud

Connettiti a Sales Cloud per visualizzare il tuo processo di vendita e supportare al meglio il team di vendita.

Include cartelle di lavoro di base per: _registrazione account_, _pipeline aperta_, _panoramica delle opportunità_, _registrazione opportunità_, _risultati di vendita trimestrali_, _account principali_ e _lead di marketing_.

### Salesforce Admin Insights

Connettiti a Salesforce Admin Insights per visualizzare le tendenze di utilizzo e il coinvolgimento nella tua organizzazione.

Include cartelle di lavoro di base per: _Salesforce Admin Insights_.

### Service Cloud

Connettiti a Service Cloud per analizzare ed esplorare le metriche e i casi di assistenza di importanza critica.

Include cartelle di lavoro di base per: _panoramica dell’assistenza_ e _registrazione casi_.

## Connettersi a Salesforce

Connetterti ai tuoi dati Salesforce è semplice. Dopo aver effettuato l’accesso e selezionato i cloud da esplorare, Tableau crea un nuovo progetto e pubblica cartelle di lavoro e origini dati sul tuo sito. Al termine del processo di pubblicazione, puoi [modificare le cartelle di lavoro risultanti](https://help.tableau.com/current/pro/desktop/it-it/help.htm#web_author_build_view.htm) come di consueto, in modo da poterle personalizzare in base alle tue esigenze.

Per connetterti a Salesforce, devi essere un amministratore con il ruolo di Creator amministratore del sito e disporre dell’accesso API alla tua istanza Salesforce. L’accesso all’API richiede Salesforce Professional Edition o una versione superiore. Per maggiori informazioni, consulta [Impostare i ruoli sul sito degli utenti](https://help.tableau.com/current/online/it-it/users_site_roles.htm).

1. Accedi al tuo sito Tableau Cloud come amministratore e seleziona Impostazioni > Integrazioni.
2. Nella scheda Integrazioni fai clic su Connetti a dati Salesforce e completa le richieste per autorizzare l’accesso a Salesforce.
3. Nella finestra di dialogo Connetti a Salesforce seleziona i cloud da esplorare.
4. Specifica un nome e le autorizzazioni iniziali per il progetto. Puoi impostare le autorizzazioni **solo per gli amministratori** o scegliere di **ereditare le autorizzazioni dal progetto predefinito**. Per maggiori informazioni, consulta [Autorizzazioni](https://help.tableau.com/current/online/it-it/permissions.htm).
5. Controlla le selezioni e fai clic su Pubblica.

A questo punto, hai creato un nuovo progetto e pubblicato le cartelle di lavoro di base. Durante la preparazione delle estrazioni dei dati Salesforce, i dati di esempio vengono visualizzati nelle cartelle di lavoro in modo da poter esplorare il layout. Riceverai un’e-mail quando i dati Salesforce verranno aggiornati e aggiunti alle cartelle di lavoro.

**Nota:** a seconda delle dimensioni dell’origine dati, la creazione delle estrazioni potrebbe richiedere del tempo. Puoi visualizzare lo stato delle estrazioni Salesforce nella vista amministrativa [Attività in background per estrazioni](https://help.tableau.com/current/online/it-it/adminview_backgrnd.htm).

Per vedere il tuo progetto e gli altri contenuti a cui hai accesso, dal menu di navigazione fai clic su Esplora.

![Cartella del progetto Salesforce in Tableau Cloud.](/tableau/current/it-it/online/it-it/Img/connect_salesforce_project.png)

### Utilizzare credenziali Salesforce esistenti

Se ti sei già connesso a Salesforce, puoi utilizzare le credenziali esistenti per creare cartelle di lavoro di base aggiuntive.

Dalla scheda Integrazioni fai clic su Connetti a dati Salesforce e seleziona le credenziali Salesforce da utilizzare dal menu a discesa. Tableau crea un nuovo progetto ogni volta che vengono pubblicate cartelle di lavoro sul tuo sito.

**Nota:** le cartelle di lavoro verranno pubblicate sul sito con le tue credenziali Salesforce incorporate. Tutti gli utenti con l’autorizzazione per visualizzare la cartella di lavoro potranno visualizzare i dati in base a queste credenziali.

![Opzione per connettersi a dati di Salesforce.](/tableau/current/it-it/online/it-it/Img/connect_salesforce_credentials.png)

## Pianificare gli aggiornamenti per mantenere aggiornati i dati

Per assicurarti di visualizzare le informazioni più recenti durante la visualizzazione delle cartelle di lavoro o la connessione alle origini dati, dovrai pianificare gli aggiornamenti. Per impostazione predefinita, le estrazioni dati Salesforce create durante la pubblicazione delle cartelle di lavoro di base non vengono aggiornate automaticamente. Per maggiori informazioni sulle pianificazioni di aggiornamento, consulta [Pianificare aggiornamenti su Tableau Cloud](https://help.tableau.com/current/online/it-it/schedule_add.htm).

Procedi come segue per pianificare gli aggiornamenti delle estrazioni:

1. In Tableau Cloud passa al progetto con i tuoi contenuti Salesforce.
2. Seleziona l’origine dati che desideri aggiornare, fai clic su Azioni e scegli Aggiorna estrazioni...
3. Nella finestra di dialogo Crea aggiornamento estrazione seleziona il **tipo di aggiornamento** e la **frequenza di aggiornamento**, quindi fai clic su Crea.

## Sottoscrizioni

Viene eseguita automaticamente la sottoscrizione alle cartelle di lavoro di Salesforce e riceverai e-mail di notifica ogni volta che i dati vengono aggiornati. Se desideri aggiornare le tue preferenze di sottoscrizione, consulta [Creare una sottoscrizione a una vista o cartella di lavoro](https://help.tableau.com/current/online/it-it/subscribe_user.htm).

## Modificare le autorizzazioni per progetti, cartelle di lavoro e origini dati

Dopo esserti connesso ai dati Salesforce, puoi scegliere in che modo gli utenti interagiscono con il progetto, le cartelle di lavoro e le origini dati Salesforce pubblicate sul sito. Le autorizzazioni sono un ottimo modo per assicurarsi che gli utenti appropriati abbiano accesso al contenuto di base e consentire loro di creare le proprie cartelle di lavoro. Per maggiori informazioni sulla configurazione delle autorizzazioni sul sito, consulta [Autorizzazioni](https://help.tableau.com/current/online/it-it/permissions.htm).

## Creare cartelle di lavoro in Tableau Cloud

Con le origini dati Salesforce, puoi creare nuove cartelle di lavoro tramite il Web authoring in Tableau Cloud o utilizzare Chiedilo ai dati per eseguire query e creare automaticamente visualizzazioni.

- **Web authoring:** connettiti ai dati direttamente in Tableau Cloud per esplorare e creare visualizzazioni dei dati personalizzate. Per maggiori informazioni, consulta [Creator: introduzione al Web authoring](https://help.tableau.com/current/pro/desktop/it-it/getstarted_web_authoring.htm) nella Guida di Tableau Desktop.
- **Chiedilo ai dati:** interagisci con i dati semplicemente digitando una domanda e ottieni come risposta visualizzazioni automatiche dei dati. Per maggiori informazioni, consulta [Creare automaticamente le viste con Chiedilo ai dati](https://help.tableau.com/current/pro/desktop/it-it/ask_data.htm) nella Guida di Tableau Desktop.

## Risolvere il problema delle viste disabilitate, sostituendo i nomi dei campi

Se la tua organizzazione ha personalizzato la struttura dei dati Salesforce, potresti dover apportare le stesse modifiche nelle cartelle di lavoro di base dopo aver caricato i dati. Ad esempio, se la tua organizzazione ha rinominato il campo "Account" di Salesforce in "Cliente", dovrai apportare la stessa modifica nelle cartelle di lavoro per evitare che delle viste vengano disabilitate, come segue:

![Dashboard delle prestazioni di vendita disattivato.](/tableau/current/it-it/online/it-it/Img/jumpstarts_grayed_out.png)

Per correggere le viste disabilitate:

1. Fai clic su Modifica sopra la dashboard.
2. Passa direttamente al foglio disabilitato.
3. Nel riquadro Dati sulla sinistra individua i punti esclamativi rossi (!) accanto ai nomi dei campi, che indicano che la tua organizzazione utilizza nomi diversi.
4. Fai clic con il pulsante destro del mouse su ognuno di questi campi e scegli Sostituisci preferenze. Seleziona quindi il nome del campo corretto dall’elenco.

![Menu contestuale espanso da una misura con l’opzione per la sostituzione dei riferimenti evidenziata.](/tableau/current/it-it/online/it-it/Img/jumpstarts_replace_references.png)