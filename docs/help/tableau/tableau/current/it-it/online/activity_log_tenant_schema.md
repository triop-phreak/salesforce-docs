---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0a954aaa1c6523a6f67d9ded09aa7a541fccec185a42d74796e80c845e8d8a66
title: Informazioni di riferimento sui tipi di eventi tenant del log attività
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/activity_log_tenant_schema.md
canonical_url: https://help.tableau.com/current/online/it-it/activity_log_tenant_schema.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9e02542e420e5959cbc569edc2dbf7828d396261dbba0341fdd87903b561f706
description: Reference of Activity Log tenant event types and attributes for auditing activity in Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Informazioni di riferimento sui tipi di eventi tenant del log attività

Questo argomento descrive i tipi e gli attributi dei tipi di eventi tenant del log attività. Per informazioni sugli eventi sito, consulta [Informazioni di riferimento sui tipi di eventi sito del log attività](https://help.tableau.com/current/online/it-it/activity_log_schema.htm).

## Dettagli sui tipi di eventi

Di seguito vengono descritti i tipi e gli attributi dei tipi di evento tenant presenti nel log attività. Utilizza l’elenco alfabetico dei tipi di eventi sulla destra oppure premi **CTRL/Command+F** per cercare direttamente le parole chiave desiderate.

**Nota:** i timestamp degli eventi vengono registrati in ISO 8601 UTC.

## Attributi comuni

La tabella contiene gli attributi comuni per tutti gli eventi tenant del log attività. Per gli attributi specifici degli eventi, consulta le tabelle dei singoli eventi in questo argomento.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>eventId</td><td>stringa</td><td>Identificatore unico per l’evento</td></tr><tr><td>eventOutcome</td><td>stringa</td><td>Rappresenta il risultato finale dell’operazione. I valori possibili includono:<ul><li><b>success:</b> l’operazione che si è provato a eseguire è stata completata correttamente.</li><li><b>unauthorized:</b> l’utente che ha avviato l’operazione non era autorizzato a eseguirla.</li><li><b>client_error:</b> l’operazione non è riuscita per una causa imputabile al client/chiamante, ad esempio, parametri di richiesta API non validi, timeout della connessione client o limitazione elaborazione richieste.</li><li><b>internal_error:</b> l’operazione non è riuscita a causa di un errore interno imprevisto.</li></ul></td></tr><tr><td>eventOutcomeReason</td><td>stringa</td><td>Fornisce ulteriori dettagli sull’esito dell’evento</td></tr><tr><td>eventProcessedTime</td><td>stringa</td><td>Timestamp del momento in cui l’evento è risultato disponibile nel log attività. Per visualizzare il timestamp del momento in cui si è verificato l’evento, utilizza l’attributo <code>eventTime</code>.</td></tr><tr><td>eventTime</td><td>stringa</td><td>Timestamp del momento in cui si è verificato l’evento</td></tr><tr><td>eventType</td><td>stringa</td><td>Tipo dell’evento</td></tr><tr><td>eventVersion</td><td>stringa</td><td>Versione dello schema dell’evento</td></tr><tr><td>initiatingSessionId</td><td>stringa</td><td>ID della sessione dell’utente che ha avviato l’operazione</td></tr><tr><td>initiatingUrl</td><td>stringa</td><td>URL associato alla richiesta che ha avviato l’operazione, ad esempio URL di un endpoint dell’API REST che è stato richiamato.</td></tr><tr><td>initiatingUserAgent</td><td>stringa</td><td>Intestazione HTTP User-Agent associata alla richiesta che ha avviato l’operazione</td></tr><tr><td>initiatingUserDisplayName</td><td>stringa</td><td>Nome visualizzato dell’utente che ha avviato l’operazione</td></tr><tr><td>initiatingUserEmail</td><td>stringa</td><td>Indirizzo e-mail dell’utente che ha avviato l’operazione</td></tr><tr><td>initiatingUserId</td><td>stringa</td><td>ID dell’utente che ha avviato l’operazione</td></tr><tr><td>initiatingUserIpAddress</td><td>stringa</td><td>Indirizzo IP del client remoto della richiesta che ha avviato l’operazione. Un indirizzo IPv4 o IPv6 valido.</td></tr><tr><td>initiatingUserRole</td><td>stringa</td><td>Ruolo o livello di privilegio che ha consentito all’utente che ha avviato l’operazione di eseguirla</td></tr><tr><td>podUri</td><td>stringa</td><td>URI (Uniform Resource Identifier) del pod in cui è avvenuta l’operazione</td></tr><tr><td>siteId</td><td>stringa</td><td>ID del sito in cui è avvenuta l’operazione</td></tr><tr><td>siteName</td><td>stringa</td><td>Nome del sito in cui è avvenuta l’operazione</td></tr><tr><td>siteUri</td><td>stringa</td><td>URI (Uniform Resource Identifier) del sito in cui è avvenuta l’operazione</td></tr><tr><td>tenantId</td><td>stringa</td><td>ID del tenant in cui è avvenuta l’operazione</td></tr><tr><td>tenantName</td><td>stringa</td><td>Nome del tenant in cui è avvenuta l’operazione</td></tr><tr><td>tenantUri</td><td>stringa</td><td>URI (Uniform Resource Identifier) del tenant in cui è avvenuta l’operazione</td></tr><tr><td>traceUuid</td><td>stringa</td><td>UUID generato automaticamente identico per tutti gli eventi in un batch, ad esempio autorizzazioni multiple modificate da una singola azione dell’utente.</td></tr></tbody></table>

## batch\_revoke\_personal\_access\_token

L’evento `batch_revoke_personal_access_token` si verifica quando un tenant viene sospeso o eliminato, oppure quando un utente viene rimosso.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>patUserId</td><td>stringa</td><td>ID dell’utente di cui sono stati revocati i token di accesso personale. Non incluso se i token di accesso personale sono stati revocati per l’intero tenant.</td></tr></tbody></table>

## batch\_revoke\_session

L’evento `batch_revoke_sessions` si verifica quando vengono revocate tutte le sessioni associate a un tenant o a un utente.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>sessionUserId</td><td>stringa</td><td>ID dell’utente di cui sono state revocate le sessioni. Non incluso se le sessioni sono state revocate per l’intero tenant.</td></tr></tbody></table>

## create\_or\_update\_oidc\_config

L’evento `create_or_update_oidc_config` si verifica quando viene cambiata la configurazione OIDC.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>isSecretUpdated</td><td>bool</td><td>Indica se il segreto è stato aggiornato. Il valore effettivo del segreto non viene registrato. Questo attributo consente agli amministratori di tenere traccia delle modifiche apportate alla propria organizzazione, ad esempio quelle che incidono sulla funzionalità del sistema o che garantiscono la corretta esecuzione delle rotazioni dei segreti pianificate.</td></tr><tr><td>newSettingsValue</td><td>stringa</td><td>Nuove impostazioni della configurazione OIDC</td></tr><tr><td>oldSettingsValue</td><td>stringa</td><td>Impostazioni precedenti della configurazione OIDC</td></tr><tr><td>resourceId</td><td>stringa</td><td>ID risorsa di una configurazione OIDC</td></tr></tbody></table>

## create\_or\_update\_saml\_config

L’evento `create_or_update_saml_config` si verifica quando viene cambiata la configurazione SAML.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>newSettingsValue</td><td>stringa</td><td>Nuove impostazioni della configurazione SAML</td></tr><tr><td>oldSettingsValue</td><td>stringa</td><td>Impostazioni precedenti della configurazione SAML</td></tr><tr><td>resourceId</td><td>stringa</td><td>ID risorsa di una configurazione SAML</td></tr></tbody></table>

## create\_or\_update\_uat\_configuration

L'evento `create_or_update_uat_configuration` si verifica quando vengono apportate modifiche alla configurazione del token Web JSON (JWT) del token di accesso unificato (UAT). Questo evento viene utilizzato per tenere traccia delle modifiche per il rispetto delle norme di sicurezza e la risoluzione dei problemi.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>configId</td><td>stringa</td><td>Identificatore univoco (UUID) della configurazione JWT UAT</td></tr><tr><td>isSecretUpdated</td><td>bool</td><td>Indica se il segreto è stato aggiornato. Il valore effettivo del segreto non viene registrato. Questo attributo aiuta gli amministratori a tenere traccia delle modifiche apportate ai valori di chiave pubblica o jwks_uri.</td></tr><tr><td>issuer</td><td>stringa</td><td>Valore di attestazione dell'emittente JWT. Utilizzato per identificare l'IdP interessato dalla modifica della configurazione.</td></tr><tr><td>newSettingsValue</td><td>stringa</td><td>Nuove impostazioni della configurazione UAT JWT. I valori sono serializzati in JSON ed escludono le chiavi sensibili, ad esempio publicKey e publicKeyActive.</td></tr><tr><td>oldSettingsValue</td><td>stringa</td><td>Impostazioni precedenti della configurazione UAT JWT. I valori sono serializzati in JSON ed escludono le chiavi sensibili, ad esempio publicKey e publicKeyActive.</td></tr></tbody></table>

## create\_personal\_access\_token

L’evento `create_personal_access_token` si verifica quando viene generato un token di accesso personale.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>expiresAt</td><td>stringa</td><td>Timestamp della scadenza del token di accesso personale. Non incluso se il tentativo di creazione non è riuscito.</td></tr><tr><td>tokenId</td><td>stringa</td><td>ID del token di accesso personale creato. Non incluso se il tentativo di creazione non è riuscito.</td></tr><tr><td>tokenName</td><td>stringa</td><td>Nome del token di accesso personale</td></tr></tbody></table>

## create\_private\_connection

L’evento `create_private_connection` si verifica quando una connessione privata viene creata.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>description</td><td>stringa</td><td>Descrizione della connessione privata</td></tr><tr><td>endpointServiceName</td><td>stringa</td><td>Nome del servizio endpoint AWS della connessione privata</td></tr><tr><td>name</td><td>stringa</td><td>Nome della connessione privata</td></tr><tr><td>privateConnectionId</td><td>stringa</td><td>ID della connessione privata creata</td></tr><tr><td>region</td><td>stringa</td><td>Regione AWS in cui viene creata la connessione privata</td></tr></tbody></table>

## create\_site

L’evento `create_site` si verifica quando viene creato un sito in un tenant.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td colspan="3">Questo evento utilizza solo attributi comuni. Per maggiori informazioni, consulta la sezione <a href="#common-attributes">Attributi comuni</a> in questo argomento.</td></tr></tbody></table>

## create\_tenant

L’evento `create_tenant` si verifica quando viene creato un tenant.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td colspan="3">Questo evento utilizza solo attributi comuni. Per maggiori informazioni, consulta la sezione <a href="#common-attributes">Attributi comuni</a> in questo argomento.</td></tr></tbody></table>

## create\_user

L’evento `create_user` si verifica quando viene creato un nuovo utente in un tenant.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>e-mail</td><td>stringa</td><td>Indirizzo e-mail dell’utente aggiunto al tenant</td></tr><tr><td>language</td><td>stringa</td><td>Codice della lingua dell’utente aggiunto al tenant</td></tr><tr><td>locale</td><td>stringa</td><td>Codice delle impostazioni locali dell’utente aggiunto al tenant</td></tr><tr><td>userId</td><td>stringa</td><td>Identificatore univoco dell’utente aggiunto al tenant</td></tr><tr><td>userName</td><td>stringa</td><td>Nome utente dell’utente aggiunto al tenant</td></tr></tbody></table>

## create\_uat\_revocation

L'evento `create_uat_revocation` si verifica quando un token Web JSON (JWT) viene aggiunto all'elenco bloccati. Questo evento viene utilizzato per tenere traccia delle modifiche per il rispetto delle norme di sicurezza e il controllo degli accessi.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>revokedJwtRecords</td><td>stringa</td><td>Matrice JSON di record JWT aggiunti all'elenco bloccati. Ogni record contiene "jti" (ID JWT) ed "exp" (timestamp di scadenza in secondi dell'epoca Unix).</td></tr></tbody></table>

## delete\_oidc\_config

L’evento `delete_oidc_config` si verifica quando la configurazione OIDC viene eliminata.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>idpConfigurationId</td><td>stringa</td><td>ID della configurazione IdP</td></tr><tr><td>idpConfigurationName</td><td>stringa</td><td>Nome della configurazione IdP</td></tr><tr><td>resourceId</td><td>stringa</td><td>ID risorsa della configurazione OIDC</td></tr></tbody></table>

## delete\_private\_connection

L’evento `delete_private_connection` si verifica quando viene eliminata una connessione privata in un tenant.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>privateConnectionId</td><td>stringa</td><td>ID della connessione privata eliminata</td></tr></tbody></table>

## delete\_saml\_config

L’evento `delete_saml_config` si verifica quando la configurazione SAML viene eliminata.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>idpConfigurationId</td><td>stringa</td><td>ID della configurazione IdP</td></tr><tr><td>idpConfigurationName</td><td>stringa</td><td>Nome della configurazione IdP</td></tr><tr><td>resourceId</td><td>stringa</td><td>ID risorsa della configurazione SAML</td></tr></tbody></table>

## delete\_site

L’evento `delete_site` si verifica quando un sito viene eliminato da un tenant.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td colspan="3">Questo evento utilizza solo attributi comuni. Per maggiori informazioni, consulta la sezione <a href="#common-attributes">Attributi comuni</a> in questo argomento.</td></tr></tbody></table>

## delete\_tenant

L’evento `delete_tenant` si verifica quando un tenant viene eliminato.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td colspan="3">Questo evento utilizza solo attributi comuni. Per maggiori informazioni, consulta la sezione <a href="#common-attributes">Attributi comuni</a> in questo argomento.</td></tr></tbody></table>

## delete\_user

L’evento `delete_user` si verifica quando un utente viene eliminato da un tenant.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>e-mail</td><td>stringa</td><td>Indirizzo e-mail dell’utente rimosso</td></tr><tr><td>userId</td><td>stringa</td><td>ID dell’utente rimosso</td></tr><tr><td>userName</td><td>stringa</td><td>Nome utente dell’utente rimosso</td></tr></tbody></table>

## delete\_uat\_configuration

L'evento `delete_uat_configuration` si verifica quando viene rimossa una configurazione di token Web JSON (JWT) per un provider di identità (IdP). Questo evento viene utilizzato per tenere traccia delle modifiche per il rispetto delle norme di sicurezza e il monitoraggio degli accessi.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>configId</td><td>stringa</td><td>Identificatore univoco (UUID) della configurazione JWT UAT eliminata</td></tr><tr><td>issuer</td><td>stringa</td><td>Valore di attestazione dell'emittente JWT della configurazione eliminata. Utilizzato per identificare l'IdP interessato.</td></tr></tbody></table>

## delete\_uat\_revocation

L'evento `delete_uat_revocation` si verifica quando un token Web JSON (JWT) viene eliminato dall'elenco bloccati.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>jti</td><td>stringa</td><td>ID JWT eliminato dall'elenco bloccati</td></tr></tbody></table>

## get\_sites

L’evento `get_sites` si verifica quando viene richiesto un elenco di siti presenti in un tenant.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td colspan="3">Questo evento utilizza solo attributi comuni. Per maggiori informazioni, consulta la sezione <a href="#common-attributes">Attributi comuni</a> in questo argomento.</td></tr></tbody></table>

## get\_users

L’evento `get_user` si verifica quando viene richiesto un elenco di utenti presenti in un tenant o un sito.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td colspan="3">Questo evento utilizza solo attributi comuni. Per maggiori informazioni, consulta la sezione <a href="#common-attributes">Attributi comuni</a> in questo argomento.</td></tr></tbody></table>

## jwt\_login

L'evento `jwt_login` si verifica quando si accede a Tableau Cloud Manager (TCM) utilizzando un token Web JSON (JWT).

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>jti</td><td>stringa</td><td>Attestazione ID JWT. Utilizzato per tenere traccia del token quando si accede a TCM.</td></tr><tr><td>jwtType</td><td>stringa</td><td>Tipo di JWT utilizzato per la richiesta di accesso</td></tr><tr><td>newSessionId</td><td>stringa</td><td>ID della sessione creata dalla richiesta di accesso. Questo attributo non è incluso per i tentativi di accesso non riusciti.</td></tr></tbody></table>

## list\_personal\_access\_tokens

L’evento `list_personal_access_tokens` si verifica quando vengono richiesti tutti i token di accesso personale validi disponibili in Tableau Cloud Manager (TCM).

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td colspan="3">Questo evento utilizza solo attributi comuni. Per maggiori informazioni, consulta la sezione <a href="#common-attributes">Attributi comuni</a> in questo argomento.</td></tr></tbody></table>

## merge\_tenant

L’evento `merge_tenant` si verifica quando un tenant di Tableau Cloud Manager viene unito a un altro tenant. Questo consolidamento consente agli amministratori cloud di gestire tutti i siti in un unico tenant e di beneficiare di una governance unificata.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>sourceTenantId</td><td>stringa</td><td>ID del tenant di origine nell’operazione merge</td></tr><tr><td>sourceTenantName</td><td>stringa</td><td>Nome del tenant di origine nell’operazione merge</td></tr><tr><td>sourceTenantUri</td><td>stringa</td><td>URI (Uniform Resource Identifier) del tenant di origine nell’operazione merge</td></tr></tbody></table>

## migrate\_site

L’evento `migrate_site` si verifica quando si esegue la migrazione di un sito a un tenant.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td colspan="3">Questo evento utilizza solo attributi comuni. Per maggiori informazioni, consulta la sezione <a href="#common-attributes">Attributi comuni</a> in questo argomento.</td></tr></tbody></table>

## personal\_access\_token\_login

L’evento `personal_access_token_login` si verifica quando si utilizza un token di accesso personale per accedere a Tableau Cloud Manager.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>newSessionId</td><td>stringa</td><td>ID della sessione creata da questa richiesta di accesso. Non incluso se l’accesso non è riuscito.</td></tr><tr><td>tokenId</td><td>stringa</td><td>ID del token di accesso personale utilizzato per effettuare l’accesso</td></tr><tr><td>tokenName</td><td>stringa</td><td>Nome del token di accesso personale</td></tr></tbody></table>

## reactivate\_site

L’evento `reactivate_site` si verifica quando un sito in un tenant viene riattivato.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td colspan="3">Questo evento utilizza solo attributi comuni. Per maggiori informazioni, consulta la sezione <a href="#common-attributes">Attributi comuni</a> in questo argomento.</td></tr></tbody></table>

## revoke\_personal\_access\_token

L’evento `revoke_personal_access_token` si verifica quando un token di accesso personale viene revocato in Tableau Cloud Manager.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>tokenId</td><td>stringa</td><td>ID del token di accesso personale revocato</td></tr><tr><td>tokenName</td><td>stringa</td><td>Nome del token di accesso personale</td></tr></tbody></table>

## revoke\_session

L’evento `revoke_session` si verifica quando un utente viene disconnesso a causa di una sessione revocata, ad esempio quando un utente si disconnette esplicitamente o quando la sessione scade.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td colspan="3">Questo evento utilizza solo attributi comuni. Per maggiori informazioni, consulta la sezione <a href="#common-attributes">Attributi comuni</a> in questo argomento.</td></tr></tbody></table>

## site\_capacity\_change

L’evento `site_capacity_change` si verifica quando viene modificata l’allocazione della capacità per un sito specifico. Ogni evento si applica a un singolo tipo di capacità. La modifica di più capacità produce un evento distinto per ciascuna capacità.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>capacityName</td><td>stringa</td><td>Nome canonico del tipo di capacità che è stato modificato</td></tr><tr><td>newCapacityAmount</td><td>intero</td><td>Nuova capacità allocata al sito</td></tr><tr><td>oldCapacityAmount</td><td>intero</td><td>Capacità precedentemente assegnata al sito</td></tr></tbody></table>

## site\_capacity\_default\_change

L’evento `site_capacity_default_change` si verifica quando l’allocazione predefinita della capacità del sito viene modificata a livello di tenant. L’impostazione predefinita si applica ai nuovi siti aggiunti al tenant e non modifica i siti esistenti. Poiché la modifica imposta il tenant predefinito anziché modificare un sito specifico, gli attributi `siteId`, `siteName` e `siteUri` sono NULL.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>capacityName</td><td>stringa</td><td>Nome canonico del tipo di capacità che è stato modificato</td></tr><tr><td>newCapacityAmount</td><td>intero</td><td>Nuova capacità predefinita</td></tr><tr><td>oldCapacityAmount</td><td>intero</td><td>Capacità predefinita precedente</td></tr></tbody></table>

## site\_limits\_change

L’evento `site_limits_change` si verifica quando vengono modificati i limiti di capacità della licenza a livello di sito per i ruoli sul sito (Creator, Explorer o Viewer).

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>newCreatorCapacity</td><td>intero</td><td>Nuovo valore per il limite del ruolo sul sito Creator. Non incluso se il nuovo limite è quello cloud predefinito.</td></tr><tr><td>newCreatorCapacityIsDefaultCloudLimit</td><td>bool</td><td>Il nuovo limite di Creator è stato impostato sul limite cloud predefinito</td></tr><tr><td>newExplorerCapacity</td><td>intero</td><td>Nuovo valore per il limite del ruolo sul sito Explorer. Non incluso se il nuovo limite è quello cloud predefinito.</td></tr><tr><td>newExplorerCapacityIsDefaultCloudLimit</td><td>bool</td><td>Il nuovo limite di Explorer è stato impostato sul limite cloud predefinito</td></tr><tr><td>newViewerCapacity</td><td>intero</td><td>Nuovo valore per il limite del ruolo sul sito Viewer. Non incluso se il nuovo limite è quello cloud predefinito.</td></tr><tr><td>newViewerCapacityIsDefaultCloudLimit</td><td>bool</td><td>Il nuovo limite di Viewer è stato impostato sul limite cloud predefinito</td></tr><tr><td>oldCreatorCapacity</td><td>intero</td><td>Valore precedente per il limite del ruolo sul sito Creator. Non incluso se il limite precedente era quello cloud predefinito.</td></tr><tr><td>oldCreatorCapacityIsDefaultCloudLimit</td><td>bool</td><td>Il limite precedente di Creator è stato impostato sul limite cloud predefinito</td></tr><tr><td>oldExplorerCapacity</td><td>intero</td><td>Valore precedente per il limite del ruolo sul sito Explorer. Non incluso se il limite precedente era quello cloud predefinito.</td></tr><tr><td>oldExplorerCapacityIsDefaultCloudLimit</td><td>bool</td><td>Il limite precedente di Explorer è stato impostato sul limite cloud predefinito</td></tr><tr><td>oldViewerCapacity</td><td>intero</td><td>Valore precedente per il limite del ruolo sul sito Viewer. Non incluso se il limite precedente era quello cloud predefinito.</td></tr><tr><td>oldViewerCapacityIsDefaultCloudLimit</td><td>bool</td><td>Il limite precedente di Viewer è stato impostato sul limite cloud predefinito</td></tr></tbody></table>

## suspend\_site

L’evento `suspend_site` si verifica quando un sito in un tenant viene sospeso.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>suspensionSource</td><td>stringa</td><td>Origine per la sospensione del sito</td></tr></tbody></table>

## tcm\_activity\_log\_access

L’evento `tcm_activity_log_access` si verifica quando si accede ai dati del log attività di Tableau Cloud Manager (TCM).

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>eventProcessedTimeEnd</td><td>stringa</td><td>Ora di fine (basata sul timestamp di elaborazione degli eventi) dei dati a cui è stato effettuato l’accesso. Se non sono inclusi, si presume che sia stato effettuato l’accesso a tutti i dati disponibili.</td></tr><tr><td>eventProcessedTimeStart</td><td>stringa</td><td>Ora di inizio (basata sul timestamp di elaborazione degli eventi) dei dati a cui è stato effettuato l’accesso. Se non sono inclusi, si presume che sia stato effettuato l’accesso a tutti i dati disponibili.</td></tr><tr><td>eventTypeAccessed</td><td>stringa</td><td>Tipo di eventi a cui è stato effettuato l’accesso. Se non sono inclusi, si presume che sia stato effettuato l’accesso a tutti i dati disponibili.</td></tr></tbody></table>

## track\_private\_connection\_usage

L’evento `track_private_connection_usage` monitora l’utilizzo della connessione privata in un tenant, registrando i dati ogni ora.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>endpointId</td><td>stringa</td><td>ID dell’endpoint del cloud privato virtuale (VPC) della connessione privata</td></tr><tr><td>endpointServiceName</td><td>stringa</td><td>Nome del servizio endpoint AWS della connessione privata</td></tr><tr><td>endpointServiceRegion</td><td>stringa</td><td>Regione del servizio endpoint AWS della connessione privata</td></tr><tr><td>usageQuantity</td><td>long</td><td>Quantità in byte di dati trasferiti tramite una connessione privata. Questo valore rispecchia l’utilizzo relativo all’ora prima della creazione della voce del log.</td></tr></tbody></table>

## update\_personal\_access\_token

L’evento `update_personal_access_token` si verifica quando un token di accesso personale viene aggiornato.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>expiresAt</td><td>stringa</td><td>Timestamp della scadenza del token di accesso personale.</td></tr><tr><td>tokenId</td><td>stringa</td><td>ID del token di accesso personale creato. Non incluso se il tentativo di creazione non è riuscito.</td></tr><tr><td>tokenName</td><td>stringa</td><td>Nome del token di accesso personale</td></tr></tbody></table>

## update\_private\_connection

L’evento `update_private_connection` si verifica quando una connessione privata viene aggiornata.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>newDescription</td><td>stringa</td><td>Nuova descrizione della connessione privata</td></tr><tr><td>newSiteIds</td><td>stringa</td><td>Elenco separato da virgole dei nuovi ID del sito della connessione privata.</td></tr><tr><td>oldDescription</td><td>stringa</td><td>Descrizione precedente della connessione privata</td></tr><tr><td>oldSiteIds</td><td>stringa</td><td>Elenco separato da virgole degli ID precedenti del sito della connessione privata.</td></tr><tr><td>privateConnectionId</td><td>stringa</td><td>ID della connessione privata aggiornata</td></tr></tbody></table>

## update\_session

L’evento `update_session` si verifica quando viene aggiornato l’ora di scadenza di una sessione.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>expiresAt</td><td>stringa</td><td>Nuova ora di scadenza della sessione</td></tr></tbody></table>

## update\_tenant

L’evento `update_tenant` si verifica quando viene aggiornato il nome o lo stato del tenant.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>newStatus</td><td>stringa</td><td>Stato del tenant dopo l’aggiornamento</td></tr><tr><td>newTenantName</td><td>stringa</td><td>Nome del tenant dopo l’aggiornamento</td></tr><tr><td>newTenantOrg62Id</td><td>stringa</td><td>ID Org62 del tenant dopo l’aggiornamento</td></tr><tr><td>newTenantUri</td><td>stringa</td><td>URI (Uniform Resource Identifier) del tenant dopo l’aggiornamento</td></tr><tr><td>oldStatus</td><td>stringa</td><td>Stato del tenant prima dell’aggiornamento</td></tr><tr><td>oldTenantOrg62Id</td><td>stringa</td><td>ID Org62 del tenant prima dell’aggiornamento</td></tr></tbody></table>

## update\_user

L’evento `update_user` si verifica quando un utente esistente nel tenant viene aggiornato.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>newEmail</td><td>stringa</td><td>Nuovo indirizzo e-mail dell’utente</td></tr><tr><td>newLanguage</td><td>stringa</td><td>Nuovo codice della lingua dell’utente</td></tr><tr><td>newLocale</td><td>stringa</td><td>Nuovo codice delle impostazioni locali dell’utente</td></tr><tr><td>oldEmail</td><td>stringa</td><td>Indirizzo e-mail precedente dell’utente</td></tr><tr><td>oldLanguage</td><td>stringa</td><td>Codice della lingua precedente dell’utente</td></tr><tr><td>oldLocale</td><td>stringa</td><td>Codice delle impostazioni locali precedente dell’utente</td></tr><tr><td>userId</td><td>stringa</td><td>ID univoco dell’utente aggiunto</td></tr><tr><td>userName</td><td>stringa</td><td>Nome utente dell’utente aggiunto al tenant</td></tr></tbody></table>

## update\_user\_site\_role

L’evento `update_user_site_role` si verifica quando l’accesso di un utente a un sito viene aggiornato, aggiungendone, modificandone o rimuovendone il ruolo sul sito.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>e-mail</td><td>stringa</td><td>Indirizzo e-mail dell’utente aggiunto al tenant</td></tr><tr><td>newIdp</td><td>stringa</td><td>Nuovo metodo di autenticazione assegnato all’utente del sito, oppure NULL se l’utente viene rimosso dal sito.</td></tr><tr><td>newRole</td><td>stringa</td><td>Nuovo ruolo dell’utente sul sito, oppure NULL se l’utente viene rimosso dal sito.</td></tr><tr><td>oldIdp</td><td>stringa</td><td>Metodo di autenticazione precedentemente assegnato all’utente del sito, oppure NULL se l’utente non aveva precedentemente un ruolo sul sito.</td></tr><tr><td>oldRole</td><td>stringa</td><td>Ruolo precedente dell’utente sul sito, oppure NULL se l’utente non aveva precedentemente un ruolo sul sito.</td></tr><tr><td>userId</td><td>stringa</td><td>Identificatore univoco dell’utente</td></tr><tr><td>userName</td><td>stringa</td><td>Nome utente dell’utente aggiunto al sito</td></tr></tbody></table>

## update\_user\_tenant\_role

L’evento `update_user_tenant_role` si verifica quando l’accesso di un utente a un tenant viene aggiornato, aggiungendone, modificandone o rimuovendone il ruolo di amministratore cloud.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>e-mail</td><td>stringa</td><td>Indirizzo e-mail dell’utente aggiunto al tenant</td></tr><tr><td>newIdp</td><td>stringa</td><td>Nuovo metodo di autenticazione assegnato all’utente del tenant, oppure NULL se l’utente viene rimosso dal tenant.</td></tr><tr><td>newRole</td><td>stringa</td><td>Nuovo ruolo dell’utente sul tenant, oppure NULL se l’utente viene rimosso dal tenant.</td></tr><tr><td>oldIdp</td><td>stringa</td><td>Metodo di autenticazione precedentemente assegnato all’utente del tenant, oppure NULL se l’utente non aveva precedentemente un ruolo sul tenant.</td></tr><tr><td>oldRole</td><td>stringa</td><td>Ruolo precedente dell’utente sul tenant, oppure NULL se l’utente non aveva precedentemente un ruolo sul tenant.</td></tr><tr><td>userId</td><td>stringa</td><td>Identificatore univoco dell’utente</td></tr><tr><td>userName</td><td>stringa</td><td>Nome utente dell’utente aggiunto al tenant</td></tr></tbody></table>

## user\_login\_create\_session

L’evento `user_login_create_session` si verifica quando un utente accede a Tableau Cloud Manager (TCM) tramite la pagina di accesso o altri metodi di accesso interattivi.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>expiresAt</td><td>stringa</td><td>Timestamp di scadenza della sessione. Non incluso se il tentativo di creazione non è riuscito.</td></tr><tr><td>idpId</td><td>stringa</td><td>ID dell’IdP, che indica la modalità di autenticazione dell’utente.</td></tr><tr><td>idpName</td><td>stringa</td><td>Nome dell’IdP, che indica la modalità di autenticazione dell’utente.</td></tr><tr><td>newSessionId</td><td>stringa</td><td>Nuovo ID della chiave di sessione. Non incluso se il tentativo di creazione non è riuscito.</td></tr></tbody></table>

## validate\_uat\_jwt

L'evento `validate_uat_jwt` si verifica durante la convalida di un token Web JSON (JWT).

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome attributo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td>configId</td><td>stringa</td><td>ID configurazione JWT utilizzato per la convalida</td></tr><tr><td>jti</td><td>stringa</td><td>Attestazione ID JWT. Utilizzato per tenere traccia del token all'accesso.</td></tr><tr><td>jwtIssuer</td><td>stringa</td><td>Attestazione dell’emittente (iss) JWT</td></tr><tr><td>resourceId</td><td>stringa</td><td>ID della risorsa passata all'endpoint di convalida. tenantId o siteId.</td></tr><tr><td>scope</td><td>stringa</td><td>Attestazione di ambito JWT utilizzata per l’autorizzazione</td></tr><tr><td>tokenExpirationTime</td><td>stringa</td><td>Valore di attestazione dell’ora di scadenza JWT (exp)</td></tr><tr><td>username</td><td>stringa</td><td>Nome utente incluso nel token JWT</td></tr></tbody></table>