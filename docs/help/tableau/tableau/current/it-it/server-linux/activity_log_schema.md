---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c84ecb73092306bfc5eb42cd5561fea8ce1a46e7d79bfb3cd83fe6196552130
title: Informazioni di riferimento sui tipi di eventi sito del log attività
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/activity_log_schema.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/activity_log_schema.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9cd6ba1468f324b62eb963902e82de66f6bb65658cddfdfa6d1e484069eb0f8f
description: Reference of Activity Log site event types and attributes for auditing activity in Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Informazioni di riferimento sui tipi di eventi sito del log attività

Questo argomento descrive i tipi e gli attributi dei tipi di eventi sito del log attività.

## Dettagli sui tipi di eventi

Di seguito vengono descritti i tipi e gli attributi dei tipi di evento sito presenti nel log attività.Utilizza l’elenco alfabetico dei tipi di eventi sulla destra oppure premi **CTRL/Command+F** per cercare direttamente le parole chiave desiderate.

**Nota:** i timestamp degli eventi vengono registrati in ISO 8601 UTC.

## Attributi comuni

La tabella contiene gli attributi comuni per tutti gli eventi sito del log attività.Per gli attributi specifici degli eventi, consulta le tabelle dei singoli eventi in questo argomento.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>actorUserId</td><td>intero</td><td>ID dell’utente che ha eseguito l’azione che ha avviato l’evento</td></tr><tr><td>actorUserLuid</td><td>stringa</td><td>LUID dell’utente che ha eseguito l’azione che ha avviato l’evento</td></tr><tr><td>eventOutcome</td><td>stringa</td><td>Rappresenta il risultato finale dell’operazione.I valori possibili includono:<ul><li><b>success:</b> l’operazione che si è provato a eseguire è stata completata correttamente.</li><li><b>unauthorized:</b> l’utente che ha avviato l’operazione non era autorizzato a eseguirla.</li><li><b>client_error:</b> l’operazione non è riuscita per una causa imputabile al client/chiamante,ad esempio, parametri di richiesta API non validi, timeout della connessione client o limitazione elaborazione richieste.</li><li><b>internal_error:</b> l’operazione non è riuscita a causa di un errore interno imprevisto.</li></ul></td></tr><tr><td>eventOutcomeReason</td><td>stringa</td><td>Fornisce ulteriori dettagli sull’esito dell’evento</td></tr><tr><td>eventProcessedTime</td><td>stringa</td><td>Timestamp del momento in cui l’evento è risultato disponibile nel log attività.Questo attributo si applica agli eventi scritti dopo la migrazione a Hyperforce nel mese di marzo 2026.Per visualizzare il timestamp del momento in cui si è verificato l’evento, utilizza l’attributo <code>eventTime</code>.</td></tr><tr><td>eventTime</td><td>stringa</td><td>Timestamp del momento in cui si è verificato l’evento</td></tr><tr><td>initiatingUserId</td><td>intero</td><td>ID dell’utente che ha avviato l’evento.Questo valore è in genere uguale a quello di <code>actorUserId</code> e differisce solo per l’autenticazione delegata, ad esempio ticket attendibili o rappresentazione.Durante la rappresentazione, è l’ID dell’utente amministrativo che ha avviato la sessione.Quando non è indicato alcun utente che ha avviato la sessione oppure non esiste alcuna sessione, <code>initiatingUserId</code> utilizza il valore di <code>actorUserId</code>.</td></tr><tr><td>initiatingUserLuid</td><td>stringa</td><td>LUID dell’utente che ha avviato l’evento.Per la rappresentazione, è il LUID dell’utente amministrativo che ha avviato la rappresentazione.Per l’accesso standard, il valore è lo stesso di <code>actorUserLuid</code>.</td></tr><tr><td>licensingRoleName</td><td>stringa</td><td>Nome del ruolo di licenza dell’utente nel momento in cui si è verificato l’evento</td></tr><tr><td>serviceName</td><td>stringa</td><td>Nome del servizio che ha avviato l’evento, ad esempio vizportal, vizqlserver o sitesaml.</td></tr><tr><td>siteLuid</td><td>stringa</td><td>LUID del sito di Tableau in cui si è verificato l’evento</td></tr><tr><td>siteRoleId</td><td>intero</td><td>ID del ruolo sul sito dell’utente.Valore 0 = SiteAdministratorExplorer, 1 = SupportUser, 2 = ExplorerCanPublish, 3 = Explorer, 7 = Guest, 8 = Unlicensed, 9 = Viewer, 10 = Creator, and 11 = SiteAdministratorCreator.</td></tr><tr><td>systemAdminLevel</td><td>intero</td><td>Indica se l’utente è un amministratore di sistema.Valore 10 = l’utente è un amministratore di sistema, 0 = l’utente non è un amministratore di sistema.</td></tr></tbody></table>

## add\_delete\_user\_to\_group

Viene registrato l’evento `add_delete_user_to_group` quando un utente viene aggiunto o rimosso da un gruppo.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>groupId</td><td>intero</td><td>ID del gruppo</td></tr><tr><td>groupLuid</td><td>stringa</td><td>LUID del gruppo</td></tr><tr><td>groupOperation</td><td>stringa</td><td>Operazione su un gruppo, ovvero aggiunta o eliminazione dell’utente da un gruppo</td></tr><tr><td>isError</td><td>booleano</td><td>Indica se lo scenario di audit è stato completato correttamente oppure non è riuscito ed è stato restituito un errore</td></tr><tr><td>userId</td><td>intero</td><td>ID dell’utente</td></tr><tr><td>userLuid</td><td>stringa</td><td>LUID dell’utente</td></tr></tbody></table>

## content\_owner\_change

Viene registrato l’evento `content_owner_change` quando cambia il proprietario del contenuto.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>contentId</td><td>intero</td><td>ID del contenuto di cui è stato cambiato il proprietario</td></tr><tr><td>contentLuid</td><td>stringa</td><td>LUID del contenuto di cui è stato cambiato il proprietario</td></tr><tr><td>contentName</td><td>stringa</td><td>Nome del contenuto di cui è stato cambiato il proprietario</td></tr><tr><td>contentType</td><td>stringa</td><td>Tipo di contenuto, ad esempio origine dati, cartella di lavoro o vista</td></tr><tr><td>isError</td><td>booleano</td><td>Indica se lo scenario di audit è stato completato correttamente oppure non è riuscito ed è stato restituito un errore</td></tr><tr><td>newOwnerId</td><td>intero</td><td>ID del nuovo proprietario del contenuto</td></tr><tr><td>newOwnerLuid</td><td>stringa</td><td>LUID del nuovo proprietario del contenuto</td></tr><tr><td>oldOwnerId</td><td>intero</td><td>ID del vecchio proprietario del contenuto</td></tr><tr><td>oldOwnerLuid</td><td>stringa</td><td>LUID del vecchio proprietario del contenuto</td></tr></tbody></table>

## create\_delete\_group

Viene registrato l’evento `create_delete_group` quando un gruppo viene creato o eliminato.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>groupDomain</td><td>stringa</td><td>Dominio del gruppo, ad esempio local</td></tr><tr><td>groupId</td><td>intero</td><td>ID del gruppo</td></tr><tr><td>groupLuid</td><td>stringa</td><td>LUID del gruppo</td></tr><tr><td>groupName</td><td>stringa</td><td>Nome del gruppo di cui sono state modificate le autorizzazioni</td></tr><tr><td>groupOperation</td><td>stringa</td><td>Operazione su un gruppo, ovvero creazione o eliminazione</td></tr><tr><td>isError</td><td>booleano</td><td>Indica se lo scenario di audit è stato completato correttamente oppure non è riuscito ed è stato restituito un errore</td></tr></tbody></table>

## create\_permissions

Viene registrato l’evento `create_permissions` quando viene creata una nuova regola di autorizzazione esplicita.

**Nota:** deprecato nell’ottobre 2024.Utilizza invece l’evento [set\_permissions](#set-permissions).

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>authorizableType</td><td>stringa</td><td>Tipo di contenuto per cui sono state modificate le autorizzazioni, ad esempio progetto o cartella di lavoro</td></tr><tr><td>capabilityId</td><td>intero</td><td>ID della capacità.Una capacità è la capacità di eseguire azioni sul contenuto, come visualizzare, filtrare, scaricare o eliminare</td></tr><tr><td>capabilityValue</td><td>stringa</td><td>Descrizione della capacità</td></tr><tr><td>contentId</td><td>intero</td><td>ID del contenuto per cui sono state aggiornate le autorizzazioni</td></tr><tr><td>contentLuid</td><td>stringa</td><td>LUID dell’elemento di contenuto</td></tr><tr><td>contentName</td><td>stringa</td><td>Nome del contenuto per cui sono state aggiornate le autorizzazioni</td></tr><tr><td>granteeId</td><td>intero</td><td>ID del beneficiario</td></tr><tr><td>granteeLuid</td><td>stringa</td><td>LUID del beneficiario</td></tr><tr><td>granteeType</td><td>stringa</td><td>Tipo di beneficiario, ovvero utente o gruppo</td></tr><tr><td>granteeValue</td><td>stringa</td><td>Valore delle autorizzazioni aggiornate, ad esempio 'user allow' o 'group allow'.</td></tr><tr><td>isError</td><td>booleano</td><td>Indica se lo scenario di audit è stato completato correttamente oppure non è riuscito ed è stato restituito un errore</td></tr></tbody></table>

## delete\_all\_permissions

Viene registrato l’evento `delete_all_permissions` quando vengono eliminate tutte le regole di autorizzazione esplicite per il contenuto, in genere quando il contenuto viene eliminato.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>authorizableType</td><td>stringa</td><td>Tipo di contenuto per cui sono state modificate le autorizzazioni, ad esempio progetto o cartella di lavoro</td></tr><tr><td>contentId</td><td>intero</td><td>ID del contenuto per cui sono state aggiornate le autorizzazioni</td></tr><tr><td>contentLuid</td><td>stringa</td><td>LUID del contenuto</td></tr><tr><td>contentName</td><td>stringa</td><td>Nome del contenuto per cui sono state aggiornate le autorizzazioni</td></tr><tr><td>isError</td><td>booleano</td><td>Indica se lo scenario di audit è stato completato correttamente oppure non è riuscito ed è stato restituito un errore</td></tr></tbody></table>

## delete\_permissions

Viene registrato l’evento `delete_permissions` quando si rimuove una regola di autorizzazione esplicita da un elemento di contenuto tramite l’API REST.Per maggiori informazioni, consulta [Metodi di autorizzazione](https://help.tableau.com/current/api/rest_api/it-it/REST/rest_api_ref_permissions.htm) nella Guida dell’API REST di Tableau (in inglese).

Altri modi per rimuovere le autorizzazioni vengono registrati come eventi diversi:

- La rimozione di una funzionalità nella finestra di dialogo Autorizzazioni viene registrata come evento `set_permissions` con un valore di `permissionType` pari a `unspecified`, perché viene sostituito l’intero insieme di autorizzazioni del beneficiario.
- L’eliminazione del contenuto viene registrata come evento `delete_all_permissions`.
- L’eliminazione di un utente o di un gruppo viene registrata come evento `delete_permissions_grantee`.

Per acquisire tutte le rimozioni di autorizzazioni, monitora `set_permissions`, `delete_all_permissions` e `delete_permissions_grantee`.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>authorizableType</td><td>stringa</td><td>Tipo di contenuto per cui sono state modificate le autorizzazioni, ad esempio progetto o cartella di lavoro</td></tr><tr><td>capabilityId</td><td>intero</td><td>ID della capacità.Una capacità è la capacità di eseguire azioni sul contenuto, come visualizzare, filtrare, scaricare o eliminare</td></tr><tr><td>capabilityValue</td><td>stringa</td><td>Descrizione della capacità</td></tr><tr><td>contentId</td><td>intero</td><td>ID del contenuto per cui sono state aggiornate le autorizzazioni</td></tr><tr><td>contentLuid</td><td>stringa</td><td>LUID del contenuto</td></tr><tr><td>contentName</td><td>stringa</td><td>Nome del contenuto per cui sono state aggiornate le autorizzazioni</td></tr><tr><td>granteeId</td><td>intero</td><td>ID del beneficiario</td></tr><tr><td>granteeLuid</td><td>stringa</td><td>LUID del beneficiario.Questo valore può essere NULL se il beneficiario è stato eliminato di recente o se il servizio di ricerca LUID non è disponibile.L’attributo <code>granteeId</code> è sempre presente.</td></tr><tr><td>granteeType</td><td>stringa</td><td>Tipo di beneficiario, ovvero utente o gruppo</td></tr><tr><td>granteeValue</td><td>stringa</td><td>Valore delle autorizzazioni aggiornate, ad esempio 'user allow' o 'group allow'.</td></tr><tr><td>isError</td><td>booleano</td><td>Indica se lo scenario di audit è stato completato correttamente oppure non è riuscito ed è stato restituito un errore</td></tr></tbody></table>

## delete\_permissions\_grantee

Viene registrato l’evento `delete_permissions_grantee` quando vengono eliminate tutte le regole di autorizzazione esplicite per un utente o un gruppo, in genere quando l’utente o il gruppo viene eliminato.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>granteeId</td><td>intero</td><td>ID del beneficiario</td></tr><tr><td>granteeLuid</td><td>stringa</td><td>LUID del beneficiario.Questo valore può essere NULL se il beneficiario è stato eliminato di recente o se il servizio di ricerca LUID non è disponibile.L’attributo <code>granteeId</code> è sempre presente.</td></tr><tr><td>granteeType</td><td>stringa</td><td>Tipo di beneficiario, ovvero utente o gruppo</td></tr><tr><td>isError</td><td>booleano</td><td>Indica se lo scenario di audit è stato completato correttamente oppure non è riuscito ed è stato restituito un errore</td></tr></tbody></table>

## display\_sheet\_tabs

Viene registrato l’evento `display_sheet_tabs` quando viene aggiornato il valore di "Viste a schede" per una cartella di lavoro.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>displayTabs</td><td>booleano</td><td>Indica se i fogli della cartella di lavoro vengono visualizzati o meno come schede</td></tr><tr><td>isError</td><td>booleano</td><td>Indica se lo scenario di audit è stato completato correttamente oppure non è riuscito ed è stato restituito un errore</td></tr><tr><td>workbookId</td><td>intero</td><td>ID della cartella di lavoro</td></tr></tbody></table>

## move\_content

Viene registrato l’evento `move_content` quando il contenuto viene spostato, ad esempio, quando si sposta una cartella di lavoro tra progetti.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>contentId</td><td>intero</td><td>ID del contenuto di cui è stato cambiato il proprietario</td></tr><tr><td>contentLuid</td><td>stringa</td><td>LUID del contenuto di cui è stato cambiato il proprietario</td></tr><tr><td>contentName</td><td>stringa</td><td>Nome del contenuto di cui è stato cambiato il proprietario</td></tr><tr><td>contentType</td><td>stringa</td><td>Tipo di contenuto, ad esempio origine dati, cartella di lavoro o vista</td></tr><tr><td>isError</td><td>booleano</td><td>Indica se lo scenario di audit è stato completato correttamente oppure non è riuscito ed è stato restituito un errore</td></tr><tr><td>newContainerLuid</td><td>stringa</td><td>LUID del nuovo contenitore</td></tr><tr><td>newContainerType</td><td>stringa</td><td>Tipo del nuovo contenitore, ad esempio un progetto</td></tr><tr><td>oldContainerLuid</td><td>stringa</td><td>LUID del contenitore precedente</td></tr><tr><td>oldContainerType</td><td>stringa</td><td>Tipo del contenitore precedente, ad esempio un progetto</td></tr></tbody></table>

## project\_lock\_unlock

Viene registrato l’evento `project_lock_unlock` quando le autorizzazioni del progetto vengono bloccate o sbloccate.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>controllingProjectLuid</td><td>stringa</td><td>LUID del progetto che controlla le autorizzazioni per il progetto nidificato</td></tr><tr><td>isError</td><td>booleano</td><td>Indica se lo scenario di audit è stato completato correttamente oppure non è riuscito ed è stato restituito un errore</td></tr><tr><td>projectLuid</td><td>stringa</td><td>LUID del progetto</td></tr><tr><td>projectOperation</td><td>stringa</td><td>Operazione su un progetto, ovvero blocco o sblocco</td></tr></tbody></table>

## set\_permissions

Viene registrato l’evento `set_permissions` quando si crea o si aggiorna una regola di autorizzazione per un elemento di contenuto, in genere quando salvi le modifiche nella finestra di dialogo Autorizzazioni.Anche la rimozione di una regola di autorizzazione viene registrata come questo evento, con un valore di `permissionType` pari a `unspecified`.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>authorizableType</td><td>stringa</td><td><p>Il tipo di contenuto per cui sono state modificate le autorizzazioni, ad esempio progetto o cartella di lavoro.</p></td></tr><tr><td>capabilityId</td><td>intero</td><td>ID della capacità.Una capacità è la capacità di eseguire una determinata azione su un contenuto, come visualizzare, filtrare, scaricare o eliminare.</td></tr><tr><td>capabilityValue</td><td>stringa</td><td>Descrizione della capacità</td></tr><tr><td>contentId</td><td>intero</td><td>ID del contenuto per cui sono state impostate le autorizzazioni</td></tr><tr><td>contentLuid</td><td>stringa</td><td>LUID dell’elemento di contenuto</td></tr><tr><td>contentName</td><td>stringa</td><td>Nome del contenuto per cui sono state impostate le autorizzazioni</td></tr><tr><td>granteeId</td><td>intero</td><td>ID del beneficiario</td></tr><tr><td>granteeLuid</td><td>stringa</td><td>LUID del beneficiario.Questo valore può essere NULL se il beneficiario è stato eliminato di recente o se il servizio di ricerca LUID non è disponibile.L’attributo <code>granteeId</code> è sempre presente.</td></tr><tr><td>granteeType</td><td>stringa</td><td>Tipo di beneficiario, ovvero utente o gruppo</td></tr><tr><td>granteeValue</td><td>stringa</td><td>Valore delle autorizzazioni aggiornate, ad esempio ‘user allow’ o ‘group allow’.</td></tr><tr><td>isError</td><td>booleano</td><td>Indica se lo scenario di audit è stato completato correttamente oppure non è riuscito ed è stato restituito un errore</td></tr><tr><td>permissionType</td><td>stringa</td><td>Tipo di autorizzazione.Il valore <code>explicit</code> indica che è stata impostata una regola Consenti o Nega.Il valore <code>unspecified</code> indica che una regola è stata rimossa o impostata come ereditata.</td></tr></tbody></table>

## update\_permissions

Viene registrato l’evento `update_permissions` quando si aggiorna una regola di autorizzazione esplicita per un elemento del contenuto.

**Nota:** deprecato nell’ottobre 2024.Utilizza invece l’evento [set\_permissions](#set-permissions).

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>authorizableType</td><td>stringa</td><td>Tipo di contenuto per cui sono state modificate le autorizzazioni, ad esempio progetto o cartella di lavoro</td></tr><tr><td>capabilityId</td><td>intero</td><td>ID della capacità.Una capacità è la capacità di eseguire azioni sul contenuto, come visualizzare, filtrare, scaricare o eliminare</td></tr><tr><td>capabilityValue</td><td>stringa</td><td>Descrizione della capacità</td></tr><tr><td>contentId</td><td>intero</td><td>ID del contenuto per cui sono state aggiornate le autorizzazioni</td></tr><tr><td>contentLuid</td><td>stringa</td><td>LUID del contenuto</td></tr><tr><td>contentName</td><td>stringa</td><td>Nome del contenuto per cui sono state aggiornate le autorizzazioni</td></tr><tr><td>granteeId</td><td>intero</td><td>ID del beneficiario</td></tr><tr><td>granteeLuid</td><td>stringa</td><td>LUID del beneficiario</td></tr><tr><td>granteeType</td><td>stringa</td><td>Tipo di beneficiario, ovvero utente o gruppo</td></tr><tr><td>granteeValue</td><td>stringa</td><td>Valore delle autorizzazioni aggiornate, ad esempio 'user allow' o 'group allow'.</td></tr><tr><td>isError</td><td>booleano</td><td>Indica se lo scenario di audit è stato completato correttamente oppure non è riuscito ed è stato restituito un errore</td></tr><tr><td>permissionType</td><td>stringa</td><td>Tipo di autorizzazione, ovvero esplicito o non specificato</td></tr></tbody></table>

## update\_permissions\_template

Viene registrato l’evento `update_permissions_template` quando viene aggiornato un modello di autorizzazione per un progetto.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>authorizableType</td><td>stringa</td><td>Tipo di contenuto per cui sono state modificate le autorizzazioni, ad esempio progetto o cartella di lavoro</td></tr><tr><td>capabilityId</td><td>intero</td><td>ID della capacità.Una capacità è la capacità di eseguire azioni sul contenuto, come visualizzare, filtrare, scaricare o eliminare</td></tr><tr><td>capabilityValue</td><td>stringa</td><td>Descrizione della capacità</td></tr><tr><td>contentId</td><td>intero</td><td>ID del contenuto per cui sono state aggiornate le autorizzazioni</td></tr><tr><td>contentLuid</td><td>stringa</td><td>LUID del contenuto</td></tr><tr><td>contentName</td><td>stringa</td><td>Nome del contenuto per cui sono state aggiornate le autorizzazioni</td></tr><tr><td>granteeId</td><td>intero</td><td>ID del beneficiario</td></tr><tr><td>granteeLuid</td><td>stringa</td><td>LUID del beneficiario.Questo valore può essere NULL se il beneficiario è stato eliminato di recente o se il servizio di ricerca LUID non è disponibile.L’attributo <code>granteeId</code> è sempre presente.</td></tr><tr><td>granteeType</td><td>stringa</td><td>Tipo di beneficiario, ovvero utente o gruppo</td></tr><tr><td>granteeValue</td><td>stringa</td><td>Valore delle autorizzazioni aggiornate, ad esempio 'user allow' o 'group allow'.</td></tr><tr><td>isError</td><td>booleano</td><td>Indica se lo scenario di audit è stato completato correttamente oppure non è riuscito ed è stato restituito un errore</td></tr><tr><td>permissionType</td><td>stringa</td><td>Tipo di autorizzazione.Il valore <code>explicit</code> indica che è stata impostata una regola Consenti o Nega.Il valore <code>unspecified</code> indica che una regola è stata rimossa o impostata come ereditata.</td></tr><tr><td>templateType</td><td>stringa</td><td>Tipo di modello di autorizzazione utilizzato per modificare le autorizzazioni, ad esempio cartella di lavoro o origine dati</td></tr></tbody></table>

## user\_create\_delete

Viene registrato l’evento `user_create_delete` quando un utente viene creato o eliminato.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>forUserName</td><td>stringa</td><td>Nome dell’utente il cui account è stato creato, aggiornato o eliminato</td></tr><tr><td>isError</td><td>booleano</td><td>Indica se lo scenario di audit è stato completato correttamente oppure non è riuscito ed è stato restituito un errore</td></tr><tr><td>siteRole</td><td>stringa</td><td>Ruolo del sito dell’utente.Determina il livello massimo di accesso che un utente può avere nel sito</td></tr><tr><td>targetUserId</td><td>intero</td><td>ID dell’utente il cui account è stato creato, aggiornato o eliminato</td></tr><tr><td>targetUserLuid</td><td>stringa</td><td>LUID dell’utente il cui account è stato creato, aggiornato o eliminato</td></tr><tr><td>userOperation</td><td>stringa</td><td>Azione eseguita su un utente, ovvero creazione, eliminazione o modifica del ruolo del sito</td></tr></tbody></table>