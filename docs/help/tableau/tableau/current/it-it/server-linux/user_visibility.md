---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 78c39f852170a43acd5aa2e9964491ee74dadb97480ee0ea10afbf608bf62ae5
title: Gestire la visibilità degli utenti
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/user_visibility.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/user_visibility.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ccedb5001c9b824422ae0edf5863cd8531d49d405cec8fffaedf0a6216dcfd07
description: Hide user and group names for users with Viewer and Explorer site roles on Tableau Cloud and Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Gestire la visibilità degli utenti del sito

Per impostazione predefinita, tutti gli utenti del sito possono visualizzare alias, informazioni sul proprietario del progetto e commenti lasciati da altri utenti quando le autorizzazioni lo consentono. L’impostazione Visibilità utente consente agli amministratori di decidere se gli utenti con i ruoli del sito Viewer ed Explorer visualizzano altri utenti e gruppi nel sito, elemento importante per i siti utilizzati da più client. Per maggiori informazioni sui ruoli del sito, consulta [Impostare i ruoli sul sito degli utenti](https://help.tableau.com/current/server-linux/it-it/users_site_roles.htm).

## Limitare la visibilità degli utenti

L’impostazione di Visibilità utente su **Limitata** influisce su alcuni strumenti di collaborazione e nasconde le informazioni sugli utenti in Tableau Cloud e Tableau Server. La visibilità degli utenti limitata disabilita la funzionalità per gli utenti Viewer ed Explorer (esclusi gli utenti Explorer amministratori del sito) o rimuove le informazioni sugli utenti da altre aree. Tieni presente che gli utenti Creator e gli amministratori vedranno comunque le informazioni sugli utenti quando Visibilità utente è impostata su Limitata.

Per limitare la visibilità degli utenti per gli utenti Explorer e Viewer (esclusi gli utenti Explorer amministratori del sito):

- Accedi alla pagina Impostazioni del sito.
- Seleziona Limitata nell’impostazione Visibilità utenti.

Di seguito è riportato un elenco delle aree del sito che vengono influenzate quando la visibilità dell’utente è impostata su limitata. A meno che non venga indicato che la caratteristica è disabilitata per tutti gli utenti, l’impostazione ha effetto solo sugli utenti Explorer o Viewer che non sono amministratori.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Area</td><td style="font-weight: bold;">Impatto</td></tr><tr><td>Ricerca</td><td>Informazioni utente non visualizzate</td></tr><tr><td>Proprietari dei contenuti</td><td>Informazioni utente non visualizzate (gli utenti Explorer e Viewer non possono visualizzare il proprio nome, ma possono visualizzare i propri contenuti in I miei contenuti)</td></tr><tr><td>Immagini del profilo</td><td>Informazioni utente non visualizzate</td></tr><tr><td>Sottoscrizioni</td><td><p>Informazioni utente non visualizzate</p><p>&nbsp;</p></td></tr><tr><td>Suggerimenti</td><td>Utenti simili non visualizzati (tutti gli utenti)</td></tr><tr><td>Aggiungi/modifica tag</td><td>Gli utenti Explorer e Viewer possono visualizzare i tag, ma non possono eliminarli o modificarli</td></tr><tr><td>"Chi ha visualizzato questa vista?"</td><td>Disabilitato</td></tr><tr><td>Analisi di utilizzo di Chiedilo ai dati (Ask Data)</td><td>Disabilitato</td></tr><tr><td>Finestre di dialogo delle autorizzazioni</td><td>Disabilitato</td></tr><tr><td>Condivisione denominata</td><td>Disattivato (tutti gli utenti)</td></tr><tr><td>Avvisi</td><td><p>Disattivato (tutti gli utenti)</p><p>Gli avvisi esistenti sono sospesi</p></td></tr><tr><td>Commenti</td><td>Disattivato (tutti gli utenti)</td></tr><tr><td>Viste personalizzate pubbliche</td><td><p>Disattivato (tutti gli utenti)</p><p>Le viste pubbliche personalizzate esistenti appaiono come private</p></td></tr><tr><td>Richiedi accesso</td><td>Disattivato (tutti gli utenti)</td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></td><td><p>Pubblicazione delle cartelle di lavoro disattivata dal desktop</p><p>Informazioni utente non visualizzate sui filtri utente</p></td></tr><tr><td>Tableau Pulse</td><td>Il pulsante per visualizzare e gestire i follower non appare nelle metriche</td></tr><tr><td>Tableau Catalog (con <span class="mc-variable Variables.DM_sku variable">Data Management</span>)</td><td><p>Informazioni utente non visualizzate</p></td></tr></tbody></table>

Quando Visibilità utente è impostato su Limitata, le chiamate all’API REST e all’API dei metadati di Tableau Server funzionano come descritto nella tabella precedente. Rimane possibile effettuare chiamate API che fanno riferimento a un ID utente noto.

Gli utenti di un sito possono interagire con le viste e modificarle, ad esempio applicando filtri. Se l’utente condivide la vista modificata con altri utenti o se crea un elemento da tale vista modificata (ad esempio, una metrica o una vista personalizzata privata), il nome dell’utente viene visualizzato nell’URL. Assicurati che l’URL di questa vista modificata sia distribuito solo agli utenti a cui è consentito visualizzare il nome di tale persona.

**Nota**: se un utente è membro di più siti, inserendo un’e-mail nella pagina di accesso a Tableau Cloud verranno restituiti i nomi di tutti i siti di cui l’utente è membro.

### Procedure consigliate per limitare la visibilità degli utenti

Gli amministratori possono verificare che le informazioni relative a utenti e gruppi non siano visibili anche in questi modi:

- Configura le autorizzazioni per fornire contenuti solo alle parti appropriate. Per maggiori informazioni, consulta [Autorizzazioni](https://help.tableau.com/current/server-linux/it-it/permissions.htm).
    - La visibilità limitata degli utenti nasconde dalla ricerca le informazioni che consentono l’identificazione degli utenti, ma potrebbe restituire contenuti pubblicati dagli stessi, ad esempio quando si esegue una ricerca in base al nome del proprietario, se la persona che effettua la ricerca dispone delle autorizzazioni per la visualizzazione dei contenuti.
    - L’utente che pubblica una cartella di lavoro con un titolo duplicato nello stesso progetto potrebbe visualizzare un avviso indicante che già esiste una cartella di lavoro con tale titolo.
- Applica la sicurezza a livello di righe, se necessario.
- Verifica che i metadati nelle dashboard non contengano informazioni sugli utenti.
- Verifica che i calcoli accessibili agli utenti non contengano metadati sugli utenti (ad esempio filtri utente).

## Ripristinare la completa visibilità degli utenti

Quando gli amministratori impostano di nuovo Visibilità utente su Completa, le funzionalità disabilitate per tutti gli utenti dalla visibilità utente limitata (come commenti e avvisi) rimangono disattivate. Gli amministratori possono riattivare queste funzionalità attraverso la pagina Impostazioni del sito.

Le impostazioni precedenti delle funzionalità non vengono mantenute quando Visibilità utente viene impostata su Completa e le funzionalità interessate non sono attivate automaticamente.