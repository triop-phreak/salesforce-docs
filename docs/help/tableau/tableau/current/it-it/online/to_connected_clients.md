---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c03e94b1cca85dc52557248afe731d099127c2cd025cf7d22f6c185ad748de4a
title: Accesso diretto ai siti dai client collegati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/to_connected_clients.md
canonical_url: https://help.tableau.com/current/online/it-it/to_connected_clients.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8031fc723ae3164580bf8c3c0e032a3761df33b637a8eb41c085ed61ed630f4f
description: Manage direct access to sites from connected Tableau clients.
---
[Passa al contenuto principale](#main-content)

# Accesso ai siti dai client collegati

Per impostazione predefinita, Tableau Cloud consente agli utenti di accedere ai propri siti direttamente da un _client_ Tableau. Consente l’accesso dopo che l’utente ha fornito le credenziali al primo accesso dal client. Un client in questo caso è un’applicazione o un servizio Tableau che può scambiare informazioni con Tableau Cloud. Esempi di client Tableau includono Tableau Desktop, Tableau Prep Builder, Tableau Bridge e Tableau Mobile.

Tableau Cloud stabilisce un _client connesso_ creando un token di aggiornamento sicuro che identifica in modo univoco un utente quando l’utente accede dal client.

### Requisito Client connessi per Tableau Bridge

L’opzione predefinita _Client connessi_ deve rimanere abilitata per consentire l’esecuzione automatica dei client Tableau Bridge nel sito e, se abilitata, supportare l’autenticazione a più fattori con l’autenticazione Tableau. Se i client connessi sono disabilitati per il sito, Bridge può supportare solo l’autenticazione con nome utente e password di Tableau.

**Nota:** Se l’autenticazione a più fattori (MFA) è abilitata con l’autenticazione Tableau, i client Bridge devono eseguire Tableau Bridge versione 2021.1 e successive. Per maggiori informazioni su Tableau con MFA, consulta [Informazioni sull’autenticazione a più fattori e Tableau Cloud](https://help.tableau.com/current/online/it-it/security_auth.htm#mfa_requirement).

## Informazioni sulla scadenza dei token di aggiornamento

Le sessioni client connesse sono gestite tramite token di aggiornamento. Un token di aggiornamento viene generato dopo un accesso riuscito a Tableau Cloud dal client connesso. Se il token di aggiornamento non viene utilizzato per 14 giorni, scade. Una volta che il token di aggiornamento è scaduto, è necessario un nuovo accesso a Tableau Cloud dal client connesso.

Se un token di aggiornamento viene utilizzato regolarmente, il periodo di tempo per la scadenza dipende da quando è stato attivato un sito. I token di aggiornamento generati nei siti attivati a giugno 2023 (Tableau 2023.2) o successivamente scadono dopo 180 giorni. I token di aggiornamento generati in tutti gli altri siti scadono dopo un anno.

Dopo che un token di aggiornamento è scaduto, l’utente deve accedere dal client connesso per ristabilire una connessione autenticata a Tableau Cloud.

## Disattivare il consenso ai client connessi

Gli amministratori dei siti possono disattivare questa funzionalità, per richiedere agli utenti di accedere esplicitamente ogni volta che visitano Tableau Cloud.

La disattivazione del consenso ai client connessi è consigliata se SAML è attivato nel sito e desideri assicurarti che gli utenti non abbiano accesso a Tableau Cloud quando vengono rimossi dalla directory SAML dell’IdP.

1. Accedi a Tableau Cloud tramite le tue credenziali di amministrazione per il sito.
2. Seleziona Impostazioni, quindi la scheda Autenticazione.
3. In Client connessi, deseleziona la casella di controllo Consenti ai client di connettersi automaticamente a questo sito di Tableau Cloud.

Se desideri escludere i client connessi, tieni presente quanto segue:

- Alcuni client forniscono una casella di controllo Memorizza, che gli utenti possono selezionare per ricordare il proprio nome utente. Gli utenti devono sempre fornire la propria password.
- Per i siti configurati per il Single Sign-on tramite l’autenticazione SAML, gli utenti dispongono di accesso diretto al sito dopo il primo accesso. È possibile eseguire questa operazione se non si disconnettono esplicitamente selezionando il collegamento Disconnetti.

## Rimuovere i client connessi di un utente

Gli amministratori dei siti possono rimuovere i client connessi (token di aggiornamento) associati a un determinato utente, ad esempio se l’utente non è più membro del sito o se sta visualizzando un messaggio relativo al superamento del numero massimo di client nell’account.

1. Seleziona Utenti, e nella pagina Utenti del sito, seleziona il link sul nome dell’utente.
2. Nella pagina dell’utente, seleziona la scheda Impostazioni .
3. Nella sezione Client connessi rimuovi i client appropriati.

Gli utenti possono inoltre andare alla pagina Impostazioni account per rimuovere client specifici.

## Monitorare l’utilizzo dei token di aggiornamento

Se disponi di Tableau Cloud con Advanced Management, puoi utilizzare il log attività per monitorare l’utilizzo dei token di aggiornamento. Gli eventi nel log attività che acquisiscono l’utilizzo dei token di aggiornamento includono, a titolo esemplificativo: emissione di token, riscatto di token e revoca di token. Per maggiori informazioni su questi eventi, consulta [Informazioni di riferimento sui tipi di eventi sito del log attività](https://help.tableau.com/current/online/it-it/activity_log_schema.htm).

## Vedi anche

[Accedere a Tableau Cloud](https://help.tableau.com/current/online/it-it/to_signin.htm)

[Connessioni OAuth](https://help.tableau.com/current/online/it-it/protected_auth.htm)