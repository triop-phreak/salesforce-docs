---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c79dc1ce42140003eb1e014c67620b6ca80ad5f3ddcb08611231a92e411aacba
title: Raccogliere i dati con il repository di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/perf_collect_server_repo.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/perf_collect_server_repo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 02549ba663de2b62edb93f2d0fb91ac852c746934b83c21cc20d6f360e18c136
description: Collect performance data from the Tableau Server PostgreSQL repository.
---
[Passa al contenuto principale](#main-content)

# Raccogliere i dati con il repository di Tableau Server

Il repository di Tableau Server è un database PostgreSQL in cui vengono archiviati i dati relativi a tutte le interazioni degli utenti, agli aggiornamenti delle estrazioni e altro ancora. Puoi abilitare l’accesso al repository e utilizzare i dati per facilitare l’analisi e la comprensione delle prestazioni di Tableau Server.

**Importante:** non modificare direttamente il repository. Ciò potrebbe interrompere il funzionamento di Tableau Server. Eventuali modifiche del repository da parte dei clienti renderanno l’installazione non supportabile da parte di Tableau.

Stai cercando Tableau Server su Windows? Consulta [Raccogliere i dati con il repository di Tableau Server](https://help.tableau.com/current/server/it-it/perf_collect_server_repo.htm).

Dopo aver abilitato l’accesso al repository di Tableau Server, puoi creare viste con i dati del repository. Le viste create con questi dati vengono talvolta definite viste amministrative personalizzate. Oltre a essere utilizzate per monitorare le prestazioni, le viste amministratore personalizzate consentono anche di tenere traccia delle attività degli utenti e delle cartelle di lavoro e di altro ancora. Per maggiori informazioni sul tipo di dati che è possibile utilizzare per queste viste, consulta [Creare viste amministrative personalizzate](https://help.tableau.com/current/server-linux/it-it/adminview_postgres.htm) e [Informazioni sul dizionario dei dati di Tableau Server](https://help.tableau.com/current/server-linux/it-it/data_dictionary.htm). In alternativa, se sei interessato solo ai dati delle prestazioni, puoi utilizzare le tabelle di database preselezionate nella cartella di lavoro delle prestazioni di esempio.

## Consentire l’accesso al repository di Tableau Server

Puoi utilizzare Tableau Desktop per connetterti ed eseguire query al repository di Tableau Server utilizzando due utenti predefiniti. L’utente denominato `tableau` ha accesso a diverse viste di database che è possibile utilizzare come parte della creazione di analisi personalizzate dell’attività di Tableau Server. L’utente denominato `readonly` ha accesso alle tabelle di database aggiuntive che è possibile utilizzare per creare viste ancora più approfondite. Consigliamo di utilizzare questo utente.

Prima di connetterti al repository, devi abilitare l’accesso al database per l’utente `readonly`. Per abilitare l’accesso al repository, utilizza il comando `tsm data-access repository-access enable`. Quando abiliti l’accesso al repository, viene generata anche una password per l’utente `readonly` . Questa password verrà utilizzata per accedere al repository. Potrebbe inoltre essere necessario aprire la porta 8060 nel nodo del repository per potersi connettere al database.

1. Verifica che la porta 8060 sia aperta sul computer in cui è installato il repository. Si tratta di un requisito per la connessione in remoto.
2. Abilita l’accesso al repository e crea una password per l’utente readonly:
    
    `tsm data-access repository-access enable --repository-username readonly --repository-password <PASSWORD>`
    
    Se la password include caratteri speciali, potrebbe essere necessario marcarli o racchiudere la password tra virgolette. Per informazioni su come passare i caratteri speciali nella shell bash, fai riferimento alla documentazione relativa alla distribuzione Linux che stai utilizzando.
    
    Questo comando riavvia Tableau Server.
    
    **Nota:** se in seguito decidi di disabilitare l’accesso remoto al repository di Tableau Server, utilizza il comando `tsm data-access repository-access disable`. Il comando disabilita l’accesso esterno al repository. Non disabilita l’accesso da localhost. Per maggiori informazioni, consulta [tsm data-access repository-access disable](https://help.tableau.com/current/server-linux/it-it/cli_data-access.htm#repository-access-disable).

## Connettersi al repository di Tableau Server

Questa sezione descrive come connettersi a un insieme personalizzato di tabelle dal repository di Tableau Server. Per maggiori informazioni sulle tabelle a cui è possibile connettersi, consulta [Informazioni sul dizionario dei dati di Tableau Server](https://help.tableau.com/current/server-linux/it-it/data_dictionary.htm).

1. In Tableau Desktop, seleziona Dati > Connettiti ai dati, quindi seleziona PostgreSQL come database a cui connettersi.
    
    **Nota:** potrebbe essere necessario installare i driver del database PostgreSQL. Scarica i driver da [www.tableau.com/it-it/support/drivers](http://www.tableau.com/it-it/support/drivers).
2. Nella finestra di dialogo della connessione a PostgreSQL, immetti il nome o l’URL di Tableau Server nella casella Server. Se disponi di un’installazione server distribuita, inserisci il nome o l’indirizzo IP del nodo in cui è ospitato il repository.
    
    Connettiti usando la porta che hai impostato per pgsql.port, che è 8060 per impostazione predefinita.
3. Specifica `workgroup` come database a cui connettersi.
4. Connettiti usando l’utente e la password specificati.
5. Fai clic sull’opzione **Richiedi SSL** se hai configurato il server Tableau per utilizzare SSL per la connessione al repository. Per ulteriori informazioni, consulta [Configurare SSL Postgres per consentire le connessioni dirette da client](https://help.tableau.com/current/server-linux/it-it/ssl_config_direct_cx.htm).
6. Fai clic su Connettiti.
    
    ![Una schermata di accesso PostgreSQL con campi per server, porta, database, nome utente e password.](/tableau/current/it-it/server-linux/it-it/Img/postgres_connection.png)
7. Seleziona una o più tabelle a cui connettersi.
    
    L’utente `tableau` ha accesso a tutte le tabelle che iniziano con un trattino basso o con `hist_`. Ad esempio, puoi connetterti a `_background_tasks` e `_datasources`. Le tabelle `hist_` includono informazioni sugli utenti del server che non sono attualmente visibili nella vista [Azioni per utente specifico](https://help.tableau.com/current/server-linux/it-it/adminview_user.htm). L’utente `readonly` ha accesso a tabelle aggiuntive utili per richiedere altre informazioni sull’utilizzo del server.
    
    ![Join di due origini dati: tipi di eventi storici ed eventi storici.](/tableau/current/it-it/server-linux/it-it/Img/adminview_custom2.png)
8. Fai clic su Vai al foglio di lavoro.

## Versione di PostgreSQL

Per trovare la versione di PostgreSQL utilizzata da Tableau Server, procedi come segue:

1. Accedi a Tableau Server come utente con accesso sudo.
2. Utilizza il comando seguente per visualizzare la versione di PostgreSQL installata nel computer:
    
    $ postgres --version psql --version

Se il comando precedente genera un errore, potrebbe essere necessario individuare la directory. Esegui questa procedura per individuare la directory:

1. $ locate find /opt/tableau –name psql
2. Passa al percorso ed esegui il comando version per trovare la versione di PostgreSQL:
    
    $ postgres psql --version

Puoi anche connetterti al database del gruppo di lavoro ed eseguire la query seguente per ottenere la versione: `select version()`

## Altri articoli in questa sezione