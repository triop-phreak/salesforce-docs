---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 91fbe6645fad4682240c180c23b64fb7506ccf1c890668dd20da23236b150dd6
title: Driver del database
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/dbdriver.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/dbdriver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4acf07133577ff7078d11bf291f2097fb514ac6934a518d673fffb5a811157a7
description: Install database drivers required for Tableau Server connectors, including in multi-node setups.
---
[Passa al contenuto principale](#main-content)

# Driver del database

I connettori di Tableau richiedono un driver per comunicare con il database. Prima di connetterti alle origini dati da Tableau Server, devi installare i rispettivi driver. Puoi trovare le informazioni sulle origini dati supportate per Tableau Server su Linux nella [pagina delle specifiche tecniche di Tableau Server](https://www.tableau.com/it-it/products/techspecs#server). È possibile trovare collegamenti e istruzioni di installazione dei driver per tutti i connettori supportati alla [pagina di download dei driver](https://www.tableau.com/it-it/support/drivers).

**Importante:** se desideri utilizzare le [viste amministrative](https://help.tableau.com/current/server-linux/it-it/adminview.htm) integrate, è necessario installare il driver PostgreSQL. Puoi trovarlo nella [pagina di download dei driver](https://www.tableau.com/it-it/support/drivers).

## Installazione dei driver in un server multi-nodo

Devi installare i driver per le origini dati nel nodo iniziale di un cluster di Tableau Server. Se installi Tableau Server su più nodi, devi installare i driver anche in ogni nodo che esegua uno dei processi seguenti:

- Server applicazioni (Vizportal)
- Gestione componenti in background
- Data Server
- VizQL Server

## Arrestare Tableau Server prima di aggiornare i driver

Quando aggiorni un driver, ti consigliamo di arrestare Tableau Server prima di installare la nuova versione del driver e disinstallare quella precedente. Questa operazione potrebbe non essere necessaria per tutti i driver, ma l’arresto del server garantisce che tutte le connessioni utilizzino il driver aggiornato senza conflitti.