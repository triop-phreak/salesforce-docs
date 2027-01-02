---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cb7ba18a4e880bdabca2192f0bda156b9728a1d2a0314d5e4ac0ccbe90946a49
title: Ridurre i tempi di caricamento
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/pro/desktop/perf_reduce_upload_times.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/it-it/perf_reduce_upload_times.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c78a44db1393cc6cdd304ab6b0bd9558d159e6676507b24c3c9424feab2ed859
description: Reduce upload times when publishing workbooks to Tableau Server.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Ridurre i tempi di caricamento su Tableau Server

Hai creato la tua cartella di lavoro e ne hai analizzato la registrazione delle prestazioni per assicurarti che sia stata ottimizzata per garantire la massima velocità. Ora sei pronto a pubblicare la cartella di lavoro su Tableau Server. Non è sempre possibile ridurre i tempi di caricamento su Tableau Server, ma è opportuno tenere presenti alcune considerazioni.

### Evitare la pubblicazione delle cartelle di lavoro compresse

È consigliabile pubblicare separatamente le cartelle di lavoro (file con estensione .twb) e le origini dati, anziché pubblicarle insieme come cartelle di lavoro compresse (file .twbx). Questo potrebbe non rendere più veloci i caricamenti iniziali delle cartelle di lavoro e delle origini dati rispetto alla pubblicazione contemporanea, ma accelera la ripubblicazione delle cartelle di lavoro (se devi ripubblicare anche le origini dati) e rende disponibili online le origini dati per le nuove cartelle di lavoro. Per le origini dati che sono estrazioni, è inoltre possibile pianificare gli aggiornamenti automatici.

### Rendere più piccole le estrazioni

Per le estrazioni di Tableau, puoi accelerare i caricamenti rendendo le estrazioni più piccole. Durante la creazione, tieni presente quanto segue:

- Rimuovi dalle estrazioni i campi inutilizzati.
- Rendi più piccole le estrazioni con il campionamento e il filtraggio.
- Aggrega i dati per le dimensioni visibili.

### Vedi anche

[Estrarre i dati](https://help.tableau.com/v0.0/pro/desktop/it-it/extracting_data.htm)

[Pubblicare un’origine dati](https://help.tableau.com/v0.0/pro/desktop/it-it/publish_datasources.htm)