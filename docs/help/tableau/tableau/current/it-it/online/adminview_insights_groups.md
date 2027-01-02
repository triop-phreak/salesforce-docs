---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a6878617362e597dd3ae77dcd6c1c8213228fb025e6783339a5bc2105f21de3b
title: Origine dati Gruppi
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/adminview_insights_groups.md
canonical_url: https://help.tableau.com/current/online/it-it/adminview_insights_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 532f1cbe0cba9b4afaf929b80df3a5e123703c7a4cadb3d6ededfdf6a215585d
description: Build custom views from the Groups data source to analyze group membership on your site.
---
[Passa al contenuto principale](#main-content)

# Origine dati Gruppi

L’origine dati Gruppi identifica l’appartenenza a gruppi degli utenti sul sito. È presente una riga di dati per ogni combinazione univoca di abbinamento di gruppo e utente. I gruppi senza membri e gli utenti che non fanno parte di un gruppo vengono inclusi come una riga di dati con valori Null rappresentati come “NULL”.

## Creazione di viste personalizzate

Se sei amministratore del sito o hai accesso al progetto Admin Insights, puoi accedere alle origini dati di Admin Insights direttamente da Tableau Cloud utilizzando Web authoring o tramite Tableau Desktop per creare viste personalizzate. Per maggiori informazioni sulla connessione alle origini dati di Admin Insights, consulta [Utilizzare Admin Insights per creare viste personalizzate](https://help.tableau.com/current/online/it-it/adminview_insights.htm).

### Esempio: quali utenti appartengono a un determinato gruppo?

Utilizza la procedura seguente per creare una vista che mostri gli utenti in un gruppo.

1. Connettiti all’origine dati Gruppi.
2. Nel riquadro Dati trascina Nome gruppo nello spazio Righe.
3. (Facoltativo) Nella vista seleziona i gruppi che desideri esplorare, quindi seleziona Mantieni solo.
4. Nel riquadro Dati trascina E-mail utente nello spazio Righe, posizionandolo a destra del campo Nome gruppo.

## Utilizzare i dati in modo più efficace

Utilizzando Tableau Prep, puoi creare un join tra Gruppi ed altre origini dati di Admin Insights nei seguenti campi per ottenere maggiore visibilità sul tuo sito. Se stai analizzando i dati di più siti di Tableau Cloud, devi anche creare un join in base a “LUID sito = LUID sito”.

- Crea un join di Gruppi con Utenti TS in base a “LUID utente = LUID utente”

Per maggiori informazioni, consulta [Aggregare, creare un join o unificare i dati](https://help.tableau.com/current/prep/it-it/prep_combine.htm) nella Guida di Tableau Prep.

## Schema dei dati

Nella tabella seguente sono elencati i campi inclusi nell’origine dati Gruppi. Ogni riga di dati corrisponde a una combinazione univoca di abbinamento di gruppo e utente.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Cartella</th><th>Nome del campo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td rowspan="4">Group</td><td>Group Is Licensed On Site</td><td>Booleano</td><td>Indica se l’opzione Concedi licenza all’accesso è o meno abilitata</td></tr><tr><td>Group LUID</td><td>Stringa</td><td>LUID del gruppo associato all’utente. Utile principalmente per fare riferimento a un gruppo nell’API REST.</td></tr><tr><td>Group Minimum Site Role</td><td>Stringa</td><td>Ruolo del sito minimo associato al gruppo. Sarà NULL se l’opzione Concedi licenza all’accesso non è abilitata.</td></tr><tr><td>Group Name</td><td>Stringa</td><td>Nome del gruppo</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>Stringa</td><td>LUID del sito associato all’utente. Utile principalmente per fare riferimento a un sito nell’API REST.</td></tr><tr><td>Site Name</td><td>Stringa</td><td>Nome del sito associato all’utente</td></tr><tr><td rowspan="2">User</td><td>User Email</td><td>Stringa</td><td><p>Indirizzo e-mail associato all’account dell’utente</p></td></tr><tr><td>User LUID</td><td>Stringa</td><td>LUID dell’utente. Utile principalmente per fare riferimento a utenti nell’API REST</td></tr><tr><td rowspan="3">-</td><td>Admin Insights Published At</td><td>Data/ora</td><td>Data e ora dell’ultima pubblicazione dell’origine dati Admin Insights in formato UTC</td></tr><tr><td>Count of Distinct Groups</td><td>Numero</td><td>Conteggio valori univoci dei gruppi sul sito</td></tr><tr><td>Count of Distinct Users</td><td>Numero</td><td>Conteggio valori univoci degli utenti sul sito</td></tr></tbody></table>