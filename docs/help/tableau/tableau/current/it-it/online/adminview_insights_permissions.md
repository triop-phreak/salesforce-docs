---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0b71856b11e6dec1b406d4955f0d90093d7257c61d9bab060460ef323ba81996
title: Origine dati Autorizzazioni
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/adminview_insights_permissions.md
canonical_url: https://help.tableau.com/current/online/it-it/adminview_insights_permissions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bac4e0485a71929f0f8cb599b0fd779cddbb3953761f86d5935cfa035769a75c
description: Build custom views from the Permissions data source to audit user and content access on your site.
---
[Passa al contenuto principale](#main-content)

# Origine dati Autorizzazioni

Autorizzazioni contiene le autorizzazioni esplicite per tutti gli utenti e i contenuti del sito. Gli amministratori possono utilizzare l’origine dati per identificare le lacune nella sicurezza delle autorizzazioni e garantire che solo gli utenti appropriati possano accedere a determinati contenuti.

**Nota:** i ruoli del sito determinano le funzionalità massime accessibili a un utente. Ad esempio, un utente Viewer non può utilizzare la modifica Web, anche se è autorizzato da una regola utente o di gruppo. In base all’ordine di valutazione delle autorizzazioni, gli utenti possono disporre di funzionalità diverse rispetto a quelle elencate nell’origine dati. Per maggiori informazioni, consulta [Autorizzazioni effettive](https://help.tableau.com/current/online/it-it/permission_effective.htm).

## Creazione di viste personalizzate

Se sei amministratore del sito o hai accesso al progetto Admin Insights, puoi accedere alle origini dati di Admin Insights direttamente da Tableau Cloud utilizzando Web authoring o tramite Tableau Desktop per creare viste personalizzate. Per maggiori informazioni sulla connessione alle origini dati di Admin Insights, consulta [Utilizzare Admin Insights per creare viste personalizzate](https://help.tableau.com/current/online/it-it/adminview_insights.htm).

### Esempio: quali utenti e gruppi hanno accesso ai contenuti?

Utilizza questa procedura per creare una vista che mostri quali utenti e gruppi hanno accesso al contenuto.

1. Connettiti all’origine dati Autorizzazioni.
2. Nel riquadro Dati trascina Tipo di elemento, Nome elemento, Padre elemento - Nome progetto e Controllo autorizzazioni - Nome progetto nello spazio Righe. Viene creata una vista gerarchica del contenuto del tuo sito che mostra come vengono determinate le autorizzazioni, ad esempio, se le autorizzazioni sono impostate a livello di progetto o su singoli elementi di contenuto.
3. Nel riquadro Dati trascina Nome beneficiario e Tipo di beneficiario nello spazio Righe. L’aggiunta di queste dimensioni mostra gli utenti e i gruppi con accesso al contenuto.
4. Nel riquadro Dati trascina Tipo di funzionalità nello spazio Righe. Vengono visualizzate le funzionalità per utenti e gruppi.

## Progetti bloccati e autorizzazioni ereditate

Quando un progetto è bloccato, gli elementi di contenuto in esso presenti ereditano le relative autorizzazioni da tale progetto. Questi elementi includono cartelle di lavoro, origini dati e flussi di Prep. Non contengono regole di autorizzazione esplicite.

Nell’origine dati Autorizzazioni gli elementi di contenuto in un progetto bloccato vengono visualizzati come una singola riga in cui Grantee Name (Nome beneficiario) e Capability Type (Tipo di funzionalità) sono NULL. I valori NULL indicano che l’elemento eredita le autorizzazioni dal progetto di controllo, identificato dal campo Controlling Permissions Project Name (Nome progetto controllo autorizzazioni). Non indicano una lacuna nei dati o la mancanza di accesso.

Per trovare le autorizzazioni applicabili a un elemento di contenuto, procedi come segue:

1. Connettiti all’origine dati Autorizzazioni.
2. Nel riquadro Dati trascina Item Name (Nome elemento), Item Type (Tipo di elemento), Controlling Permissions Project Name (Nome progetto controllo autorizzazioni), Grantee Name (Nome beneficiario) e Capability Type (Tipo di funzionalità) nello spazio Righe.
3. Nel riquadro Dati trascina Item Name (Nome elemento) nello spazio Filtri e seleziona un elemento di contenuto da un progetto bloccato. L’elemento viene visualizzato con valori NULL per Grantee Name (Nome beneficiario) e Capability Type (Tipo di funzionalità).
4. Modifica il filtro Item Name (Nome elemento) e quindi filtra in base al nome del progetto dal campo Controlling Permissions Project Name (Nome progetto controllo autorizzazioni). La vista mostra i beneficiari e le funzionalità che si applicano all’elemento di contenuto.

## Utilizzare i dati in modo più efficace

Utilizzando Tableau Prep, puoi creare un join tra Autorizzazioni ed altre origini dati di Admin Insights nei seguenti campi per ottenere maggiore visibilità sul tuo sito. Se stai analizzando i dati di più siti di Tableau Cloud, devi anche creare un join in base a “LUID sito = LUID sito”.

- Crea un join di Contenuto del sito con Autorizzazioni su “LUID elemento = LUID elemento” (join a sinistra)
- Crea un join di Autorizzazioni con Utenti TS in base a “LUID utente = LUID utente”
- Crea un join di Autorizzazioni con Gruppi in base a “LUID beneficiario = gruppo” (join a destra)

> [!TIP]
> 
> **Suggerimento:** per semplificare l’analisi, elimina la regola di gruppo Tutti gli utenti o modifica la regola per rimuovere le autorizzazioni.

Per maggiori informazioni, consulta [Aggregare, creare un join o unificare i dati](https://help.tableau.com/current/prep/it-it/prep_combine.htm) nella Guida di Tableau Prep.

## Schema dei dati

Nella tabella seguente sono elencati i campi inclusi nell’origine dati Autorizzazioni. Ogni riga di dati corrisponde a una combinazione di utente, elemento di contenuto e funzionalità di autorizzazione.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Cartella</th><th>Nome del campo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td rowspan="3">Capabilities</td><td>Capability Type</td><td>Stringa</td><td>Capacità di eseguire una determinata azione sull’elemento. Le opzioni includono Visualizza, Filtra, Scarica o Elimina e sono specifiche del tipo di elemento. Questo valore è NULL per gli elementi di contenuto in un progetto bloccato.</td></tr><tr><td>Permissions Description</td><td>Stringa</td><td>Descrizione del valore dell’autorizzazione.</td></tr><tr><td>Permission Value</td><td>Numero</td><td>Rappresentazione numerica delle autorizzazioni esplicite per un elemento di contenuto. Valori più bassi indicano la precedenza. Ad esempio, se si rifiuta una funzionalità per un gruppo (8), è possibile sostituirla concedendo tale funzionalità a un utente del gruppo (7).</td></tr><tr><td rowspan="3">Grantees</td><td>Grantee LUID</td><td>Stringa</td><td>LUID del beneficiario. LUID utente o LUID gruppo. Utilizzato principalmente per fare riferimento al contenuto tramite l’API REST.</td></tr><tr><td>Grantee Name</td><td>Stringa</td><td>Nome del beneficiario. E-mail dell’utente o nome del gruppo. Questo valore è NULL per gli elementi di contenuto in un progetto bloccato.</td></tr><tr><td>Grantee Type</td><td>Stringa</td><td>Tipo del beneficiario. Utente o gruppo.</td></tr><tr><td rowspan="7">Items</td><td>Controlling Permissions Project Name</td><td>Stringa</td><td>Nome del progetto che controlla le autorizzazioni per il progetto nidificato. Per gli elementi di contenuto in un progetto bloccato, questo campo identifica il progetto da cui l’elemento eredita le autorizzazioni. Per maggiori informazioni, consulta <a href="#locked-projects" class="xref">Progetti bloccati e autorizzazioni ereditate</a>.</td></tr><tr><td>Item Hyperlink</td><td>Stringa</td><td>URL completo dell’elemento sul sito. Utile per creare collegamenti ipertestuali su una dashboard.</td></tr><tr><td>Item LUID</td><td>Stringa</td><td>LUID dell’elemento. Il LUID è univoco per ogni tipo di elemento e sito. Utilizzato principalmente per fare riferimento al contenuto tramite l’API REST.</td></tr><tr><td>Item Name</td><td>Stringa</td><td>Nome visualizzato dell’elemento.</td></tr><tr><td>Item Parent Project Name</td><td>Stringa</td><td>Nome del progetto padre dell’elemento.</td></tr><tr><td>Item Type</td><td>Stringa</td><td>Tipo di elemento di contenuto. Ad esempio un’origine dati, un flusso di Prep, un progetto o una cartella di lavoro.</td></tr><tr><td>Top Parent Project Name</td><td>Stringa</td><td>Nome del progetto di primo livello dell’elemento.</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>Stringa</td><td>LUID del sito Tableau Cloud. Utilizzato principalmente per fare riferimento al contenuto tramite l’API REST.</td></tr><tr><td>Site Name</td><td>Stringa</td><td>Nome del sito Tableau Cloud.</td></tr><tr><td rowspan="5">-</td><td>Admin Insights Published At</td><td>Data/ora</td><td>Data e ora dell’ultima pubblicazione dell’origine dati Admin Insights in formato UTC.</td></tr><tr><td>User Email</td><td>Stringa</td><td>Indirizzo e-mail dell’utente con autorizzazione esplicita.</td></tr><tr><td>User LUID</td><td>Stringa</td><td>LUID dell’utente con autorizzazione esplicita.</td></tr><tr><td>User Site Role</td><td>Stringa</td><td>Ruolo del sito dell’utente.</td></tr><tr><td>Has Permission?</td><td>Campo calcolato</td><td>Indica se al beneficiario è consentito l’accesso a un elemento. Non tiene conto della funzionalità Amministratore del sito. Gli amministratori del sito dispongono di più autorizzazioni di quelle riconosciute dal calcolo.</td></tr></tbody></table>