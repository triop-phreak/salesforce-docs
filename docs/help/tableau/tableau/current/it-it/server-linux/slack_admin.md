---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b6f65dfa1877fb095f6e8ce003961372a61e4b0e21320907c83603f17d4a35d7
title: Integrare Tableau con Slack
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/slack_admin.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/slack_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6131596e3ebd81ac3f96ecde602ba6c853d411c9dc9f81dcf80e6d556e3c5d58
description: Integrate a Tableau site with a Slack workspace.
---
[Passa al contenuto principale](#main-content)

# Integrare Tableau con un’area di lavoro Slack

A partire dalla versione 2021.3, Tableau Server e Tableau Cloud supportano l’integrazione con l’app Tableau per Slack, così il tuo team può collaborare, condividere snapshot di Tableau, cercare contenuti di Tableau e ricevere notifiche sui dati di Tableau, direttamente nell’area di lavoro Slack.

L’app Tableau per Slack ti consente di connettere il tuo sito Tableau a un’area di lavoro Slack. Dopo l’attivazione, gli utenti di Tableau possono:

- Visualizzare le notifiche in Slack quando i membri del team condividono contenuti con loro, quando vengono menzionati in un commento o quando i dati raggiungono una soglia specificata in un avviso basato sui dati. Se un amministratore del sito in Tableau Cloud o un amministratore del server in Tableau Server abilita le notifiche su un sito, gli utenti possono controllare quali notifiche ricevono in Slack configurando le opzioni in [Impostazioni account](https://help.tableau.com/current/pro/desktop/it-it/useracct.htm).
- Visualizzare un’anteprima di una visualizzazione quando un URL di Tableau viene incollato in Slack, consentendo agli utenti di condividere i contenuti relativi ai dati con il contesto direttamente in Slack.
- Cercare viste o cartelle di lavoro di Tableau nei messaggi diretti e nei canali di Slack.
- Accedere a Elementi recenti e Preferiti dall’app Tableau per Slack.

Per ulteriori informazioni, consulta [Ricevere notifiche, cercare e condividere utilizzando l’app Tableau per Slack.](https://help.tableau.com/current/pro/desktop/it-it/slack_tableau.htm).

**Nota**: alcune preferenze per le notifiche potrebbero non essere disponibili se le funzionalità sono disattivate per il tuo sito. Ad esempio, se l’opzione Visibilità utenti è impostata su Limitata, le notifiche sono disattivate. Per maggiori informazioni, consulta [Informazioni di riferimento su Impostazioni del sito](https://help.tableau.com/current/server-linux/it-it/sites_add.htm) e [Gestire la visibilità degli utenti del sito](https://help.tableau.com/current/server-linux/it-it/user_visibility.htm#user).

Per integrare Slack con il sito Tableau, sono necessari diversi passaggi di configurazione, alcuni dei quali nel sito Tableau e altri nell’area di lavoro Slack a cui desideri connetterti. In questa panoramica sono descritti tali passaggi, sia per gli amministratori del sito Tableau su Tableau Cloud o per gli amministratori di Tableau Server su Tableau Server che per gli amministratori dell’area di lavoro Slack.

**Requisiti**

L’abilitazione di Tableau in Slack richiede un amministratore dell’area di lavoro Slack e un amministratore del sito Tableau in Tableau Cloud o un amministratore di Tableau Server in Tableau Server.

## Connettere un sito Tableau Server a un’area di lavoro Slack

Un amministratore di Tableau Server può connettere un’area di lavoro Slack a un sito di Tableau Server. La connessione del sito Tableau a un’area di lavoro Slack consiste in tre attività:

- **Amministratore area di lavoro Slack**: crea un’applicazione Slack privata sulla piattaforma API Slack.
- **Amministratore di Tableau Server**: utilizza le informazioni sull’app per aggiungere un client OAuth.
- **Amministratore di Tableau Server**: collega il sito Tableau a Slack.

Ogni sito Tableau può connettersi a un’area di lavoro Slack per ogni sito Tableau. Per informazioni sulla creazione di app Slack, consulta [Best practices and guidelines for Slack platform](https://api.slack.com/start).

**Nota**: se utilizzi un server proxy, assicurati di aver seguito le indicazioni per le impostazioni del proxy in [Configurazione di proxy e servizi di bilanciamento del carico per Tableau Server](https://help.tableau.com/current/server-linux/it-it/proxy.htm) prima di iniziare.

Inoltre, per **Windows**:

- Assicurati che per le variabili di ambiente di Windows siano già specificati `http_proxy` e `https_proxy`. Per maggiori informazioni e istruzioni sulla specificazione delle variabili di ambiente, consulta [Configurazione di proxy e servizi di bilanciamento del carico per Tableau Server](https://help.tableau.com/current/server-linux/it-it/proxy.htm).
- Aggiungi i domini Slack [in questo elenco](https://slack.com/help/urls) all’elenco consentiti. Per maggiori informazioni, consulta [Comunicare con Internet](https://help.tableau.com/current/server-linux/it-it/plan_network.htm).

### Fase 1. Creare un’app Tableau per Slack

**Amministratore dell’area di lavoro Slack:**

1. Vai alla [documentazione API](https://api.slack.com/apps) di Slack e seleziona Crea nuova app
2. Seleziona **Da zero**, quindi aggiungi un nome per l’app e l’area di lavoro in cui inserire l’app. Seleziona Crea nuova app.
3. Assegna un nome all’app e seleziona un’area di lavoro Slack.
4. Verranno visualizzate le impostazioni per le informazioni di base relative all’app. Puoi modificare i privilegi, la descrizione e altri elementi dell’app.
5. Seleziona **Bot** dalla sezione Aggiungi caratteristiche e funzionalità, quindi seleziona **Esamina gli ambiti da aggiungere**.
6. In Ambiti token bot aggiungi questi ambiti:
    - `chat:write`
    - `files:read`
    - `files:write`
    - `users:read`
    - `users:read.email`
7. Seleziona OAuth e autorizzazioni dal menu di navigazione.
    
    > [!IMPORTANT]
    > 
    > Importante: Se attivi la rotazione dei token per la tua app Tableau per Slack, le notifiche smetteranno di funzionare in Slack. La rotazione del token non può essere rimossa dopo l’aggiunta.
8. Seleziona Aggiungi nuovo URL di reindirizzamento.
9. Aggiungi un URL completo `https://<Tableau Server URL>/auth/add_oauth_token`
10. Seleziona **Informazioni di base** dal menu di navigazione.
11. Comunica l’ID client, il segreto client e l’URL di reindirizzamento all’amministratore di Tableau Server.
12. Aggiungi l’app Tableau per Slack nell’area di lavoro Slack selezionando Informazioni di base dal menu Impostazioni, quindi **Installa**.

**Nota**: gli amministratori possono condividere la propria app con altre aree di lavoro Slack attivando un’opzione di distribuzione. Per maggiori informazioni, consulta [Manage Distribution](https://app.slack.com/app-settings/T7KUQ9FLZ/A028CVA4MK9/distribute) nella documentazione di Slack.

### Fase 2. Aggiungere un client OAuth al sito Tableau

**Amministratore di Tableau Server:**

L’amministratore di Tableau Server aggiungerà il client OAuth dall’amministratore dell’area di lavoro Slack, quindi connetterà il sito Tableau a Slack.

1. Accedi al sito che desideri connettere a Slack. Nella pagina Impostazioni del sito seleziona la scheda **Integrazioni**.
    
    ![Scheda Integrazioni nelle impostazioni del sito Tableau](/tableau/current/it-it/server-linux/it-it/Img/slack_settings.png)
2. In Connettività Slack seleziona Aggiungi client OAuth.
3. Aggiungi l’ID client, il segreto client e l’URL di reindirizzamento dall’amministratore dell’area di lavoro Slack, quindi seleziona Aggiungi client OAuth nella finestra di dialogo.
4. Il tipo di connessione e l’ID client verranno visualizzati nella tabella.

### Fase 3. Finalizzare la connessione

**Amministratore di Tableau Server:**

Quando il client OAuth viene aggiunto in Connettività Slack:

1. Seleziona **Connetti a Slack**.
2. Segui le indicazioni per accedere alla tua area di lavoro Slack.
3. Seleziona **Consenti** per concedere al sito Tableau l’accesso all’area di lavoro di Slack.

Il sito Tableau e l’area di lavoro di Slack ora sono connessi. Nell’area di lavoro Slack, gli utenti di Tableau provvisti di licenza possono ricevere notifiche di Slack quando qualcuno condivide contenuti di Tableau, quando viene attivato un avviso basato sui dati o quando qualcuno viene @menzionato in un commento su una vista o una cartella di lavoro.

## Disconnettere un sito Tableau da Slack

In qualità di amministratore, puoi disconnettere un sito Tableau da un’area di lavoro Slack selezionando **Disconnetti da Slack** nella scheda **Integrazioni** delle impostazioni del sito. Gli utenti continueranno a ricevere notifiche per un certo tempo. Le informazioni sul client OAuth aggiunte nella fase 2 vengono conservate e possono essere utilizzate per connettersi a una nuova area di lavoro, se necessario.

Come utente Slack, puoi disconnetterti da Slack selezionando **Disconnettiti da Tableau** dalla scheda **Home** nell’app Tableau per Slack.

## Aggiornare l’app Tableau per Slack

Quando è disponibile una nuova versione dell’app Tableau per Slack, Tableau consiglia di aggiornare l’applicazione per mantenere elevate le prestazioni e utilizzare nuove funzionalità.

Per aggiornare l’app Tableau per Slack:

1. Dalla pagina **Impostazioni** del sito seleziona la scheda **Integrazioni**.  
    ![Scheda Integrazioni nelle impostazioni del sito Tableau](/tableau/current/it-it/server-linux/it-it/Img/slack_settings.png)
2. In **Connettività Slack** seleziona **Connetti a Slack**.
3. Seleziona **Aggiornamento**.

**Nota**: gli aggiornamenti delle app applicati da un amministratore di Tableau interessano tutti i siti di Tableau connessi alla stessa area di lavoro.

## Risolvere i problemi relativi all’app Tableau per Slack

Una delle procedure consigliate consiste nel [gestire le approvazioni delle app per l’area di lavoro Slack](https://slack.com/help/articles/222386767-Manage-app-approval-for-your-workspace). Tuttavia, se l’area di lavoro Slack consente agli utenti che non sono amministratori di rimuovere app, è possibile che un utente possa rimuovere l’app Tableau per Slack per il sito. In questo scenario, altri utenti vedranno l’app Tableau per Slack, che tuttavia non funzionerà come previsto. Per risolvere questo problema, chiedi all’amministratore di Slack di disinstallare e reinstallare l’app Tableau per Slack. Chiedi quindi all’amministratore di eseguire la procedura per connettere Slack al tuo sito Tableau.

Se l’anteprima del collegamento Tableau non viene aperta in Slack, verifica che il token **files:read** consenta i **bot** nell’app Tableau per gli [ambiti delle autorizzazioni di Slack](https://api.slack.com/scopes).