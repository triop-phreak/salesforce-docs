---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2b03821243ae861f065158e2c1671d3a55a9e6e96e1c7766e658742221f5278b
title: Origine dati Eventi TS
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/adminview_insights_events.md
canonical_url: https://help.tableau.com/current/online/it-it/adminview_insights_events.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a17d927012663b61ab394c02ced4211a4d9954cc9368f190b753eb1426777ba
description: Build custom views from the TS Events audit data source covering sign-in, publishing, and view access.
---
[Passa al contenuto principale](#main-content)

# Origine dati Eventi TS

Eventi TS opera come origine dati di controllo principale. Contiene dati sui vari eventi che si verificano sul sito, compresi gli accessi, le pubblicazioni e consultazione delle viste.

## Creazione di viste personalizzate

Se sei amministratore del sito o hai accesso al progetto Admin Insights, puoi accedere alle origini dati di Admin Insights direttamente da Tableau Cloud utilizzando Web authoring o tramite Tableau Desktop per creare viste personalizzate. Per maggiori informazioni sulla connessione alle origini dati di Admin Insights, consulta [Utilizzare Admin Insights per creare viste personalizzate](https://help.tableau.com/current/online/it-it/adminview_insights.htm).

### Esempio: quali sono le viste più popolari?

Utilizza la procedura seguente per creare una vista che mostri le viste più popolari sul sito.

1. Connettiti all’origine dati Eventi TS.
2. Nel riquadro Dati trascina Nome elemento nello spazio Righe e Numero di eventi nello spazio Colonne.
3. Nel riquadro Dati trascina Tipo di elemento nello spazio Filtri e seleziona la casella di controllo Vista.

## Utilizzare i dati in modo più efficace

Utilizzando Tableau Prep, puoi creare un join tra Eventi TS ed altre origini dati di Admin Insights nei seguenti campi per ottenere maggiore visibilità sul tuo sito. Se stai analizzando i dati di più siti di Tableau Cloud, devi anche creare un join in base a “LUID sito = LUID sito”.

- Crea un join di Eventi TS con Utenti TS in base a “ID utente attore = ID utente”
- Crea un join di Eventi TS con Contenuto del sito in base a “ID elemento = ID elemento” e “Tipo di elemento = Tipo di elemento”

Per maggiori informazioni, consulta [Aggregare, creare un join o unificare i dati](https://help.tableau.com/current/prep/it-it/prep_combine.htm) nella Guida di Tableau Prep.

## Schema dei dati

Nella tabella seguente sono elencati i campi inclusi nell’origine dati Eventi TS. Ogni riga di dati è correlata a un singolo evento che si verifica nel sito Tableau Cloud.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Cartella</th><th>Nome del campo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td rowspan="5">Who Acted</td><td>Actor License Role</td><td>Stringa</td><td>Ruolo della licenza per l’utente che ha avviato l’evento: Creator, Explorer o Viewer.</td></tr><tr><td>Actor Site Role</td><td>Stringa</td><td>Ruolo del sito per l’utente che ha avviato l’evento.</td></tr><tr><td>Actor User Id</td><td>Numero</td><td>ID dell’utente che ha avviato l’evento.</td></tr><tr><td>Actor User Name</td><td>Stringa</td><td>Indirizzo e-mail per l’utente che ha avviato l’evento.</td></tr><tr><td>Target User Id</td><td>Numero</td><td>ID dell’utente destinazione dell’evento.</td></tr><tr><td rowspan="14">What Was Acted Upon</td><td>Historical Item Name</td><td>Stringa</td><td>Nome dell’origine dati o della cartella di lavoro su cui è stato eseguito l’evento, al momento in cui è stato eseguito l’evento.</td></tr><tr><td>Historical Item Repository Url</td><td>Stringa</td><td><p>Percorso univoco di tipo URL per l’origine dati, la cartella di lavoro o la vista su cui è stato eseguito l’evento.</p><p>Questo valore conserva il percorso cronologico di un elemento durante il periodo in cui è stato eseguito l’evento.</p></td></tr><tr><td>Historical Project Name</td><td>Stringa</td><td>Nome del progetto nell’ambito del quale si è verificato l’evento, così come era denominato al momento dell’evento.</td></tr><tr><td>Item Id</td><td>Numero</td><td>ID dell’origine dati, della cartella di lavoro o della vista su cui è stato eseguito l’evento.</td></tr><tr><td>Item LUID</td><td>Stringa</td><td>LUID dell’origine dati, della cartella di lavoro o della vista su cui sono stati eseguiti gli eventi.</td></tr><tr><td>Item Type</td><td>Stringa</td><td>Se l’evento è stato eseguito sul contenuto, il valore è Origine dati, Cartella di lavoro o Vista. Il tipo di elemento sarà NULL se l’evento non è stato eseguito sul contenuto.</td></tr><tr><td>Item Name</td><td>Stringa</td><td><p>Nome visualizzato dell’elemento incluso nella sottoscrizione.</p><p>Nome corrente dell’origine dati o della cartella di lavoro su cui è stato eseguito l’evento.</p></td></tr><tr><td>Item Owner Email</td><td>Stringa</td><td><p>Indirizzo e-mail del proprietario dell’elemento.</p><p>L’e-mail dell’utente che è attualmente proprietario della vista, dell’origine dati o della cartella di lavoro su cui è stato eseguito l’evento.</p></td></tr><tr><td>Item Owner Id</td><td>Numero</td><td>ID dell’utente che è attualmente proprietario della vista, dell’origine dati o della cartella di lavoro su cui è stato eseguito l’evento.</td></tr><tr><td>Item Repository Url</td><td>Stringa</td><td><p>Percorso univoco di tipo URL per l’origine dati, la cartella di lavoro o la vista su cui è stato eseguito l’evento.</p><p>Questo valore descrive il percorso CORRENTE in cui è disponibile un elemento. Sarà NULL se l’evento non è stato eseguito per uno dei tre elementi sopra elencati o se l’elemento è stato eliminato nel frattempo.</p></td></tr><tr><td>Project Name</td><td>Stringa</td><td>Nome corrente del progetto in cui si è verificato l’evento, se è stato eseguito su un contenuto.</td></tr><tr><td>Site Luid</td><td>Stringa</td><td>LUID del sito in cui si è verificato l’evento</td></tr><tr><td>Site Name</td><td>Stringa</td><td>Nome del sito in cui si è verificato l’evento</td></tr><tr><td>Workbook Name</td><td>Stringa</td><td>Nome della cartella di lavoro su cui è stato eseguito l’evento, al momento in cui è stato eseguito l’evento.</td></tr><tr><td rowspan="5">What Action Was Taken</td><td>Event Date</td><td>Data/ora</td><td>Data e ora in cui si è verificato l’evento in questione in formato UTC.</td></tr><tr><td>Event Date (local)</td><td>Data/ora</td><td><p>Data e ora in cui si è verificato l’evento in questione, modificate in base al parametro Fuso orario impostato.</p><p><b>Nota:</b> per i dati meno recenti, una semplice modifica come questa non sarà accurata se per il tuo fuso orario è attiva l’ora legale.</p></td></tr><tr><td>Event Id</td><td>Numero</td><td>Identificatore unico per l’evento.</td></tr><tr><td>Event Name</td><td>Stringa</td><td>Nome dell’evento specifico.</td></tr><tr><td>Event Type</td><td>Stringa</td><td>Gli eventi sono raggruppati in tipi di azione, ad esempio Creazione, Accesso, Aggiornamento ed Eliminazione.</td></tr><tr><td rowspan="3">-</td><td>Admin Insights Published At</td><td>Data/ora</td><td>Data e ora dell’ultima pubblicazione dell’origine dati Admin Insights in formato UTC</td></tr><tr><td>Count of Distinct Actors</td><td>Campo calcolato</td><td>Misura che rappresenta il conteggio degli attori univoci (utenti che avviano gli eventi).</td></tr><tr><td>Number of Events</td><td>Campo calcolato</td><td>Misura che rappresenta il numero totale di eventi</td></tr></tbody></table>