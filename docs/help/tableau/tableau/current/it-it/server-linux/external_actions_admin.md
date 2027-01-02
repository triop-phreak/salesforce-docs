---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da3fe4f4c131930fda5c5d82efcd3a768aae321e508ab4a010d65807068bb6c4
title: Configurare l’integrazione del workflow azioni esterne
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/external_actions_admin.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/external_actions_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ba7dfaa116127ee82482cfc284a317b6bd9bd596f62397f979845ddeecb89ac0
description: Configure external action workflow integrations and site-level settings on Tableau Server.
products:
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Configurare l’integrazione del workflow Azioni esterne

**Nota:** le azioni esterne in Tableau si basano sulla funzionalità fornita da Salesforce Flow.La funzione invia i dati selezionati a Salesforce Flow, che viene eseguito su un’infrastruttura Salesforce separata.L’utilizzo di Salesforce Flow e di altri prodotti e servizi Salesforce è soggetto all’accordo con Salesforce.

Per ulteriori informazioni su come usare Azioni esterne, consulta [Integrare Azioni esterne](https://help.tableau.com/current/pro/desktop/it-it/external_actions.htm).

## Requisiti per edizioni, ruoli del sito e autorizzazioni

Per configurare e utilizzare i workflow Azioni esterne, tu e chiunque utilizzerà i workflow dovete disporre di determinati ruoli del sito e autorizzazioni nelle edizioni di Salesforce e Tableau che supportano Azioni esterne.

<table style="width: 100%;border-left-style: none;border-right-style: none;border-top-style: none;border-bottom-style: none;margin-left: 0;margin-right: auto;" class="table--plain"><colgroup><col><col><col></colgroup><thead><tr><th>Prodotto</th><th>Edizioni</th><th>Ruoli del sito e autorizzazioni</th></tr></thead><tbody><tr><td>Tableau</td><td><a href="https://www.tableau.com/it-it/products/cloud-bi" target="_blank">Tableau Cloud</a>, <a href="https://www.tableau.com/it-it/products/desktop" target="_blank"><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></a> o <a href="https://www.tableau.com/it-it/products/server" target="_blank">Tableau Server</a> 2022.3 o versioni successive</td><td><p><b>Per creare o modificare un workflow:</b> ruolo del sito <a href="https://help.tableau.com/current/blueprint/it-it/bp_license_types.htm#tableau-creator" target="_blank">Creator</a> o <a href="https://help.tableau.com/current/blueprint/it-it/bp_license_types.htm#tableau-explorer" target="_blank">Explorer</a> (autorizzato a pubblicare) e autorizzazioni per modificare e salvare le cartelle di lavoro (<a href="https://help.tableau.com/current/server-linux/it-it/web_author_who.htm" target="_blank">Linux</a> | <a href="https://help.tableau.com/current/server/it-it/web_author_who.htm" target="_blank">Windows</a>)</p><p><b>Per inviare dati</b>: funzionalità di autorizzazione Scarica dati di riepilogo <img src="https://help.tableau.com/current/server-linux/it-it/Img/perms_downloadsumdata_icon.png" alt=""></p><p><b>Per utilizzare un workflow:</b> qualsiasi ruolo del sito</p></td></tr><tr><td>Salesforce</td><td>Edizione Essentials, Professional, Enterprise, Performance, Unlimited o Developer (vedi <a href="https://help.salesforce.com/s/articleView?id=sf.overview_edition.htm&amp;type=5" target="_blank">Edizioni Salesforce</a>)</td><td><p><b>Per creare o modificare un flusso:</b><a href="https://help.salesforce.com/s/articleView?id=sf.retail_task_admin_permission_flow.htm&amp;type=5" target="_blank">autorizzazione Gestisci flussi</a></p><p><b>Per utilizzare un flusso:</b><a href="https://help.salesforce.com/s/articleView?id=sf.retail_task_admin_permission_flow.htm&amp;type=5" target="_blank">autorizzazione Esegui flussi</a> o <a href="https://help.salesforce.com/s/articleView?id=sf.user_fields.htm&amp;type=5" target="_blank">l’impostazione Utente flusso nella pagina dei dettagli utente</a> o <i>Sostituisci il comportamento predefinito e limita l’accesso ai profili abilitati o all’impostazione della serie di autorizzazioni</i> nel nodo Flusso (consulta <a href="https://help.salesforce.com/s/articleView?id=sf.flow_distribute_security.htm&amp;type=5" target="_blank">Come funziona la sicurezza del flusso?</a>)</p></td></tr></tbody></table>

## Requisiti di distribuzione per Azioni esterne

Per usare l'Azioni esterne estensione workflow, l’amministratore di Salesforce deve [creare un’app connessa](https://help.salesforce.com/s/articleView?id=sf.connected_app_create.htm) in Salesforce per Tableau Server.

Inoltre, il dominio per il sito Tableau Server o Tableau Cloud in cui verrà distribuita l’estensione deve essere aggiunto all’[elenco consentiti CORS (Cross-Origin Resource Sharing) di Salesforce](https://help.salesforce.com/s/articleView?id=sf.extend_code_cors.htm).

## Attivare o disattivare Azioni esterne

In Tableau 2022.3 e versioni successive, la funzione Tableau Azioni esterne è attivata per impostazione predefinita.Per disattivare la funzione, puoi utilizzare l’interfaccia a riga di comando (CLI) di Tableau Services Manager (TSM) oppure configurare le impostazioni a livello di sito.

### Utilizzare la CLI di TSM

[Utilizza l’interfaccia a riga di comando di TSM](https://help.tableau.com/current/server/it-it/tsm.htm) per impostare il valore per la chiave di configurazione `vizqlserver.workflow_objects_enabled` in `tsm configuration set -k vizqlserver.workflow_objects_enabled -v false`.

Dopo aver modificato il valore della chiave di configurazione, assicurati di applicare la modifica utilizzando il comando `tsm pending-changes apply`.Se le modifiche in sospeso richiedono il riavvio del server, il comando `pending-changes apply` visualizzerà un messaggio per segnalare che verrà eseguito un riavvio.Questo messaggio viene visualizzato anche se il server è stato arrestato, ma in questo caso il riavvio non viene eseguito.Puoi eliminare la richiesta usando l’opzione `--ignore-prompt`, ma questo non modifica il comportamento del riavvio.Se le modifiche non richiedono un riavvio, vengono applicate senza visualizzare alcun messaggio.Per maggiori informazioni, consulta [tsm pending-changes apply](https://help.tableau.com/current/server/it-it/cli_pending-changes.htm#pending-changes-apply).

### Modificare le impostazioni a livello di sito

Per ulteriori informazioni su come personalizzare le impostazioni a livello di sito in Tableau Server, consulta [Riferimento per le impostazioni del sito](https://help.tableau.com/current/server/it-it/sites_add.htm).