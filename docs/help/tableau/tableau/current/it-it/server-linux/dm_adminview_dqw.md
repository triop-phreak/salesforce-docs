---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 777cec8baacec725bfb60072317d6a750713edb36971e53531e89c53af6e2662
title: Cronologia avvisi sulla qualità dei dati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/dm_adminview_dqw.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/dm_adminview_dqw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b4cef02598346844964b308cf8baa303443ff3bb93f106610052a9f2bb0e9b28
description: Use the Data Quality Warning History admin view to see how warnings are used on a site.
products:
  - Tableau Data Management
---
[Passa al contenuto principale](#main-content)

# Cronologia avvisi sulla qualità dei dati

Quando Tableau Catalog è abilitato nell’ambiente, gli amministratori del sito possono sapere come vengono utilizzati gli avvisi sulla qualità dei dati nel sito utilizzando la vista amministratore predefinita Cronologia avvisi sulla qualità dei dati.

Per maggiori informazioni su Tableau Catalog, che fa parte di Data Management, consulta "Informazioni su Tableau Catalog" nella Guida di [Tableau Server](https://help.tableau.com/current/server/it-it/dm_catalog_overview.htm) o [Tableau Cloud](https://help.tableau.com/current/online/it-it/dm_catalog_overview.htm).

Nella pagina Stato del sito seleziona la dashboard Cronologia avvisi sulla qualità dei dati:

![Vista amministratore Cronologia avvisi sulla qualità dei dati](/tableau/current/it-it/server-linux/it-it/Img/dm_dqw_admin_view0.png)

La dashboard mostra quanti avvisi sulla qualità dei dati sono attivi in un determinato periodo di tempo. Mostra anche quanti avvisi sono stati modificati (creati, aggiornati ed eliminati) nello stesso periodo di tempo.

## Visualizzare i dettagli degli avvisi

Sotto i grafici a linee sono disponibili i dettagli sugli avvisi sulla qualità dei dati, tra cui:

- **Data e ora** - Quando l’avviso è stato creato o modificato per l’ultima volta.
- **Tipo di contenuto** - Tipo di risorsa per cui è impostato l’avviso, ad esempio un database, una tabella o un’origine dati.
- **Nome del contenuto** \- Nome della risorsa per cui è impostato l’avviso.
- **Modificato da** \- Nome della persona che ha creato o modificato per l’ultima volta l’avviso.
- **Stato** \- Se l’avviso è attivo o inattivo.
- **Tipo** \- Il tipo di avviso può essere Dati non aggiornati, Avviso, Deprecato, Dati sensibili o In manutenzione.
- **Visibilità** \- L’avviso può essere configurato in modo da avere una visibilità normale (impostazione predefinita) o elevata.
- **Messaggio -** Il messaggio scritto dal creatore dell’avviso per essere mostrato agli utenti quando visualizzano i dettagli dell’avviso.

## Filtrare la cronologia degli avvisi

Quando esamini la cronologia degli avvisi sulla qualità dei dati, puoi fare clic su un indicatore nella vista per filtrare i dettagli visualizzati sotto la vista.

![Dashboard Cronologia avvisi sulla qualità dei dati che visualizza la quantità di avvisi sulla qualità dei dati attivi e modificati nel tempo](/tableau/current/it-it/server-linux/it-it/Img/dm_dqw_admin_view.png)

I numeri sull’asse del giorno rappresentano la data all’interno dell’intervallo di tempo. Ad esempio, se oggi è il 18 novembre e applichi un filtro per gli ultimi 7 giorni, l’asse del giorno mostra 12-18.

Altri filtri sono disponibili quando fai clic sull’icona del filtro nell’angolo superiore destro: puoi filtrare in base all’intervallo di tempo e al tipo di contenuto.

### Filtrare in base a un intervallo di tempo

Puoi configurare l’intervallo di tempo da anni a minuti.

![Menu di filtro che consente di selezionare un intervallo di tempo](/tableau/current/it-it/server-linux/it-it/Img/dm_dqw_admin_view_filter_time.png)

### Filtrare in base al tipo di contenuto

Puoi visualizzare tutti gli avvisi sulla qualità dei dati nel sito oppure filtrare per visualizzare gli avvisi per tipi specifici di risorse, ad esempio origini dati o tabelle:

![Menu di filtro con opzioni per intervallo di tempo e tipo di contenuto](/tableau/current/it-it/server-linux/it-it/Img/dm_dqw_admin_view_filter_type.png)

## Accedere ai dati della cronologia avvisi sulla qualità dei dati

Oltre a utilizzare la vista amministratore Cronologia avvisi sulla qualità dei dati, puoi anche accedere ai dati della cronologia avvisi sulla qualità dei dati nel database PostgreSQL "gruppo di lavoro" del repository di Tableau Server. Prima di poter accedere a questi dati, devi [abilitare l’accesso al repository di Tableau Server](https://help.tableau.com/current/server/it-it/perf_collect_server_repo.htm#enable-access-to-the-tableau-server-repository).

Per impostare un collegamento in modo da aprire il dizionario dati più recente in cui è possibile cercare queste tabelle con i dati della cronologia degli avvisi sulla qualità, consulta [Informazioni sul dizionario dei dati di Tableau](https://help.tableau.com/current/server/it-it/data_dictionary.htm):

- historical\_events
- historical\_event\_types
- hist\_data\_quality\_indicators
- data\_quality\_indicators

## Chi può farlo

Per impostare un avviso sulla qualità dei dati, devi essere un amministratore del server o del sito.