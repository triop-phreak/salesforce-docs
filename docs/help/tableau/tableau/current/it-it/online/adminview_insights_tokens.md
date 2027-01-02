---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ca6f1b80c08c1a6dc55046faa8e10eeb1b4f03cd21a7ef554061a58fddf05b01
title: Origine dati Token
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/adminview_insights_tokens.md
canonical_url: https://help.tableau.com/current/online/it-it/adminview_insights_tokens.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8363b3dc4477eeba097e55e1e29513288514d52bd6bda8d342c369f20eb9bc73
description: Build custom views from the Tokens data source to monitor PAT, refresh, and OAuth token expiration.
---
[Passa al contenuto principale](#main-content)

# Origine dati Token

I token contengono informazioni sui token utente attivi e non scaduti sul sito, inclusi i token di accesso personale (PAT), i token di aggiornamento e i token OAuth. Gli amministratori del sito possono monitorare l’utilizzo e la scadenza dei token attraverso l’origine dati, ruotando i token essenziali secondo necessità.

Nell’origine dati sono inclusi i seguenti token:

- **Database OAuth**: consente di gestire i token di accesso utilizzati per le connessioni OAuth. I token sono validi finché un utente di Tableau Cloud li elimina o il provider di dati li revoca. Per maggiori informazioni, consulta [Connessioni OAuth](https://help.tableau.com/current/online/it-it/protected_auth.htm).
- **Client Oauth**: consente di gestire i token di aggiornamento utilizzati dai client connessi, come Tableau Desktop e Tableau Prep. Per maggiori informazioni, consulta [Accesso ai siti dai client collegati](https://help.tableau.com/current/online/it-it/to_connected_clients.htm).
- **Token di accesso personali (PAT)**: consentono di gestire i token di autenticazione di lunga durata utilizzati per accedere a Tableau Cloud, ad esempio attività e script automatizzati creati con l’API REST di Tableau. Per maggiori informazioni, consulta [Token di accesso personali](https://help.tableau.com/current/online/it-it/security_personal_access_tokens.htm).

In qualsiasi momento gli amministratori del sito possono revocare rapidamente un token annullando la licenza per un utente con il token indesiderato. Ovviamente vengono creati nuovi token quando l’utente ottiene una nuova licenza. Per la procedura relativa alla rimozione o alla revoca di tipi specifici di token, visita i collegamenti nella sezione precedente.

## Creazione di viste personalizzate

Se sei amministratore del sito o hai accesso al progetto Admin Insights, puoi accedere alle origini dati di Admin Insights direttamente da Tableau Cloud utilizzando Web authoring o tramite Tableau Desktop per creare viste personalizzate. Per maggiori informazioni sulla connessione alle origini dati di Admin Insights, consulta [Utilizzare Admin Insights per creare viste personalizzate](https://help.tableau.com/current/online/it-it/adminview_insights.htm).

### Esempio: quando sono stati aggiornati per l’ultima volta i token del database OAuth?

Utilizza la procedura seguente per creare una vista che misuri l’ultimo aggiornamento dei token del database OAuth e la conformità alla rotazione dei token all’interno di un’organizzazione.

1. Connettiti all’origine dati Token.
2. Nel riquadro Dati trascina Tipo di token nello spazio Filtri. Seleziona la casella di controllo Database OAuth e fai clic su OK.
3. Trascina Tipo di database, Nome utente database e Ultimo aggiornamento nello spazio Righe.
4. Nello spazio Righe fai clic con il tasto destro su Ultimo aggiornamento e seleziona Data esatta dal menu contestuale. Converti il campo da continuo a distinto.
5. Nel menu fai clic su Analisi > Crea campo calcolato.
    
    1. Nome: Days Since Last Update
    2. Calcolo:
        
        ```
        ROUND(TODAY()-[Last Updated])
        ```
6. Fai clic su OK.
7. Nel riquadro Dati trascina il campo Days Since Last Update nello spazio Righe. Converti il campo da continuo a distinto.

### Esempio: quando scadono i token del database OAuth incorporati?

Per evitare problemi quali errori di caricamento delle viste e aggiornamenti delle estrazioni non riusciti, è importante monitorare la scadenza dei token del database OAuth incorporati. Utilizza la procedura seguente per creare una vista che identifichi i token prossimi alla scadenza, consentendo agli utenti di aggiornare le proprie credenziali in modo proattivo.

**Nota:** in Tableau non viene memorizzata la scadenza per i token del database OAuth. Per ottenere questa informazione, contatta l’amministratore del database per verificare i dettagli sulla scadenza per ciascun tipo di database.

1. Connettiti all’origine dati Token.
2. Nel riquadro Dati trascina Tipo di token nello spazio Filtri. Seleziona la casella di controllo Database OAuth e fai clic su OK.
3. Trascina Tipo di database e E-mail proprietario nello spazio Righe.
4. Nel menu fai clic su Analisi > Crea campo calcolato. In questo esempio utilizziamo un database Snowflake con un periodo di scadenza di 90 giorni.
    
    1. Nome: `Expires At (all tokens)`
    2. Calcolo:
        
        IF \[Token Type\] = 'OAuth Database'  
        THEN  
        IF \[Database Type\] = 'snowflake'  
        THEN DATEADD('day', 90, \[Last Updated\])  
        // add conditions for other database types here //  
        ELSE NULL  
        END  
        ELSE \[Expires At\]  
        END
5. Nel menu fai clic su Analisi > Crea campo calcolato.
    
    1. Nome: `Days Until Expiration`
    2. Calcolo:
        
        DATEDIFF('day', TODAY(), \[Expires At (all tokens)\])
6. Trascina Days Until Expiration nello spazio Righe. Converti il campo da continuo a distinto.
7. Trascina Days Until Expiration nello spazio Filtri. Seleziona Tutti i valori, impostando il massimo su 14. Filtra i token in scadenza nei prossimi 14 giorni o quelli già scaduti. Regola le impostazioni in base alle esigenze.
8. Utilizza i valori risultanti per contattare gli utenti i cui token scadranno a breve.

### Esempio: quali utenti dispongono di token di accesso personale per il sito?

Nell’esempio seguente vengono visualizzati i nomi e i ruoli del sito degli utenti che dispongono di token di accesso personale per il sito. Puoi modificare il filtro per altri tipi di token.

1. Connettiti alle origini dati Token e Utenti TS.
2. Seleziona Dati > Modifica relazioni di combinazione.
3. Nella finestra di dialogo Relazioni di combinazione imposta l’origine dati primaria su Token e seleziona il pulsante di opzione Personalizzato.
4. Fai clic su Aggiungi.
5. Nella finestra di dialogo Aggiungi/Modifica mapping campo esegui il mapping di E-mail proprietario a E-mail utente e fai clic su OK > OK.
6. Nel riquadro Dati trascina Tipo di token nello spazio Filtri. Seleziona la casella di controllo Token di accesso personale e fai clic su OK.
7. Nel riquadro Dati trascina Nome utente, Ruolo sul sito utente, Ora scadenza e Ora ultimo utilizzo nello spazio Righe.
8. Verifica che E-mail utente è il campo di collegamento nel riquadro Dati. Se è presente un collegamento interrotto, fai clic sull’icona accanto al nome campo per collegare le due origini dati.
9. Nello spazio Righe fai clic con il tasto destro su Ora scadenza e seleziona Data esatta dal menu contestuale. Converti il campo da continuo a distinto.
10. Ripeti la fase 7 per Ora ultimo utilizzo.

## Utilizzare i dati in modo più efficace

Utilizzando Tableau Prep, puoi creare un join tra Token ed altre origini dati di Admin Insights nei seguenti campi per ottenere maggiore visibilità sul tuo sito. Se stai analizzando i dati di più siti di Tableau Cloud, devi anche creare un join in base a “LUID sito = LUID sito”.

- Per visualizzare il ruolo sul sito del proprietario del token, crea un join tra Token e Utenti TS basato su “E-mail proprietario” = “E-mail utente”.
- Per visualizzare l’iscrizione al gruppo del proprietario del token, crea un join tra Token e Gruppi basato su “E-mail proprietario” = “E-mail utente”.

Per maggiori informazioni, consulta [Aggregare, creare un join o unificare i dati](https://help.tableau.com/current/prep/it-it/prep_combine.htm) nella Guida di Tableau Prep.

## Schema dei dati

Nella tabella seguente sono elencati i campi inclusi nell’origine dati Token. Ogni riga di dati corrisponde a una combinazione di ID token ed e-mail del proprietario.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Cartella</th><th>Nome del campo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td rowspan="5">Database</td><td>Asset Key ID</td><td>Numerico</td><td>ID della voce del database. Si applica ai token del database OAuth.</td></tr><tr><td>Database Type</td><td>Stringa</td><td>Tipo di database, ad esempio Salesforce, Snowflake e così via. Si applica ai token del database OAuth.</td></tr><tr><td>Database User Name</td><td>Stringa</td><td>Nome dell’utente che si connette al database. Si applica ai token del database OAuth.</td></tr><tr><td>Instance URL</td><td>Stringa</td><td>URL dell’istanza per il provider di dati, ad esempio https://login.salesforce.com. Si applica ai token del database OAuth.</td></tr><tr><td>Last Updated</td><td>Data/ora</td><td>Data e ora dell’ultima modifica delle credenziali dell’origine dati in formato UTC. Si applica ai token del database OAuth.</td></tr><tr><td rowspan="2">Devices</td><td>Device ID</td><td>Stringa</td><td>ID del client connesso associato al token. Si applica ai token del client OAuth.</td></tr><tr><td>Device Name</td><td>Stringa</td><td>Nome del client connesso associato al token. Si applica ai token del client OAuth.</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>Stringa</td><td>LUID del sito Tableau Cloud. Utilizzato principalmente per fare riferimento al contenuto tramite l’API REST.</td></tr><tr><td>Site Name</td><td>Stringa</td><td>Nome del sito Tableau Cloud.</td></tr><tr><td rowspan="8">Token</td><td>Expires At</td><td>Data/ora</td><td>Data e ora di scadenza del token in formato UTC. Si applica ai token di accesso personale e del client OAuth.</td></tr><tr><td>GUID</td><td>Stringa</td><td>ID univoco del token. Si applica ai token di accesso personale e del client OAuth.</td></tr><tr><td>Issued At</td><td>Data/ora</td><td>Data e ora di rilascio del token in formato UTC.</td></tr><tr><td>Last Used At</td><td>Data/ora</td><td>Data e ora dell’ultimo utilizzo del token in formato UTC. Si applica ai token di accesso personale e del client OAuth.</td></tr><tr><td>Owner Email</td><td>Stringa</td><td>Indirizzo e-mail del proprietario del token.</td></tr><tr><td>PAT Name</td><td>Stringa</td><td>Nome del token di accesso personale. Si applica ai token di accesso personale.</td></tr><tr><td>Token Identifier</td><td>Stringa</td><td>Identifica in modo univoco una riga di dati utilizzando il GUID per i token di accesso personale e i token del client OAuth e l’ID chiave della risorsa per i token del database OAuth.</td></tr><tr><td>Token Type</td><td>Stringa</td><td>Valore enumerato per il tipo di token. Token di accesso personale, client OAuth o database OAuth.</td></tr><tr><td>-</td><td>Admin Insights Published At</td><td>Data/ora</td><td>Data e ora dell’ultima pubblicazione dell’origine dati Admin Insights in formato UTC.</td></tr></tbody></table>