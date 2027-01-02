---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c02420e16106906beaa7df7c39df665648a58a363b412173e8c75245cb0c8d2
title: Vista rallentata
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/rmt-incidents-slow-view.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/rmt-incidents-slow-view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 985f99ee2fd8f42d7a3f69733bcbbd18c89e4fe08e7d572addf2ad2064b20b0b
description: Understand and configure slow view incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Eventi imprevisti sulle viste rallentate

Gli eventi imprevisti _vista rallentata_ vengono attivati quando una qualsiasi richiesta di visualizzazione richiede troppo tempo per il caricamento.

Per impostazione predefinita, un evento imprevisto di tipo vista rallentata attiva un avviso se il caricamento della richiesta di una vista impiega almeno 1 minuto.

## Configurare le soglie per gli eventi imprevisti sulle viste rallentate

Per impostare le soglie per gli eventi imprevisti relativi alle viste rallentate, dal menu **Admin** seleziona **Configuration**, quindi passa alla scheda **Incidents**.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Chiave</th><th>Obbligatorio?</th><th>Descrizione</th></tr></thead><tbody><tr><td><b>Severity</b></td><td>Obbligatorio</td><td><p>Vedi <a href="https://help.tableau.com/current/server-linux/it-it/rmt-incidents-index-incidents.htm#incident-severity-levels">Livello di gravità dell’evento imprevisto</a>.</p></td></tr><tr><td><b>Duration</b></td><td>Obbligatorio</td><td>La durata minima per considerare una query rallentata. I valori sono espressi in secondi.</td></tr><tr><td><b>Tableau Users</b></td><td>Obbligatorio</td><td><p>Questa soglia può essere applicata a specifici utenti quando effettuano richieste di viste oppure a tutti gli utenti. L’impostazione predefinita è <b>All Users</b>.</p></td></tr><tr><td><b>Contenuto</b></td><td>Obbligatorio</td><td><p>Il contenuto include cartelle di lavoro e viste. Questa soglia può essere applicata a una singola vista o a tutte le viste. Se viene specificata una cartella di lavoro, la soglia verrà applicata a tutte le viste in tale cartella di lavoro. Per specificare una vista, utilizza l’URL di condivisione. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/pro/desktop/it-it/embed_structure.htm">Struttura degli URL delle viste</a>.<br>Puoi anche escludere determinate viste o cartelle di lavoro specificando eccezioni.</p><p>L’impostazione predefinita è <b>All Views╡</b>.</p></td></tr></tbody></table>

Per ogni richiesta di una vista viene creato un solo evento imprevisto. Resource Monitoring Tool valuta tutti i trigger di eventi imprevisti e se più trigger corrispondono a una richiesta di una vista specifica, i trigger vengono classificati in ordine di priorità e specificità. Il trigger di livello più alto viene utilizzato per creare l’evento imprevisto.

Ad esempio, un trigger con un livello di gravità critico è classificato più in alto di un livello di gravità di avviso.