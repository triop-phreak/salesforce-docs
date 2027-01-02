---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c49a4e579dbaf71fe463883a9cd28e411a795d024ab50479ff02ad7a35f9d46d
title: Pubblicare con Data Connect
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/data_connect_publish.md
canonical_url: https://help.tableau.com/current/online/it-it/data_connect_publish.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3539fccfa084423a120b1f56ff7cfc98a1ecfc3b41e848e3de7dc475332d0127
description: Publish and query private data with Data Connect, including query error troubleshooting.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Pubblicare con Data Connect

A partire da settembre 2025, Tableau Data Connect non è più disponibile per le nuove distribuzioni. Per i clienti esistenti è consigliabile eseguire la migrazione della distribuzione di Data Connect a [Private Connect](https://help.tableau.com/current/online/it-it/private_connect_migrate_from_bridge.htm) o [Tableau Bridge](https://help.tableau.com/current/online/it-it/data_fresh_sync_section.htm). Data Connect verrà ritirato in futuro.

Data Connect è un prodotto gestito dagli amministratori dei siti. Può tuttavia gestire le query di tutti gli utenti di un sito Tableau Cloud. Gli utenti Creator che pubblicano contenuti dovranno tenere presenti alcuni aspetti quando si connettono ai dati di una rete privata tramite Data Connect. Tali aspetti sono descritti di seguito. Gli utenti Explorer e Viewer utilizzeranno Data Connect, ma in buona parte non sapranno se è in uso o meno.

## Connettività del database

Data Connect distribuisce il client Bridge che gestisce le query del database. I client Bridge utilizzati in Data Connect sono singole distribuzioni di Tableau Bridge per Linux per contenitori. Data Connect supporta quindi tutti i connettori di database e i modelli di autenticazione di database supportati da Tableau Bridge per Linux per contenitori. Per maggiori informazioni, consulta [Connettività con Bridge](https://help.tableau.com/current/online/it-it/to_sync_local_data.htm).

Data Connect supporta sia origini dati sia live che di estrazione.

Data Connect supporta solo driver di database creati per Linux. I driver devono essere inclusi nell’immagine di base configurata dagli amministratori dei siti durante la configurazione di Data Connect.

## Utilizzo di Data Connect per eseguire una query su dati privati

Per connettersi ai dati della rete privata con Data Connect, gli utenti Creator devono [seguire lo stesso processo di connessione ai dati](https://help.tableau.com/current/pro/desktop/it-it/basicconnectoverview.htm) con Tableau Desktop e di pubblicazione su Tableau Cloud. Per mantenere aggiornati i dati con Data Connect, è necessario eseguire altre due operazioni:

- Durante la configurazione di Data Connect, gli amministratori del sito creano dei pool. I pool definiscono i domini di database che utilizzeranno Data Connect. Le query eseguite su tale dominio di database vengono inviate al client Bridge di Data Connect.
- (Solo origini dati pubblicate) Per utilizzare Data Connect, i proprietari delle origini dati devono eseguire un’ulteriore azione per ciascuna origine dati dopo averla pubblicata su Tableau Cloud.

Dopo la pubblicazione di un’origine dati, è possibile ruotare le credenziali di tale origine dati e aggiornare altri aspetti delle informazioni di connessione. Consulta [Aggiornare le informazioni sulla connessione di Bridge](https://help.tableau.com/current/online/it-it/to_sync_client_settings.htm).

- **Utilizzo di origini dati incorporate**: Data Connect supporta l’esecuzione di query su origini dati incorporate. Sono numerosi i vantaggi derivanti dall’utilizzo di origini dati pubblicate per adattare origini dati centralizzate. Per ulteriori informazioni, consulta [Utilizzo di origini dati incorporate](https://help.tableau.com/current/online/it-it/to_bridge_eds.htm).
- **Impostazione delle pianificazioni degli aggiornamenti**: Data Connect consente di pianificare aggiornamenti regolari dei dati delle estrazioni. Consulta [Impostare una pianificazione di aggiornamento di una rete privata](https://help.tableau.com/current/online/it-it/to_sync_schedule.htm).
- **Gestione degli avvisi e-mail**: se la funzionalità è abilitata dall’amministratore del sito, riceverai avvisi tramite e-mail sugli errori di aggiornamento per tutte le origini dati di cui sei il proprietario. Quando gli aggiornamenti per le origini dati sono gestiti da Data Connect, il tipo degli avvisi ricevuti, il momento in cui vengono ricevuti e gli avvisi che è possibile configurare saranno diversi dagli avvisi di Tableau Cloud. Consulta [Gestire gli avvisi e-mail per Bridge](https://help.tableau.com/current/online/it-it/to_bridge_eds.htm).

## Risoluzione dei problemi relativi a errori correlati a singole query

I singoli processi vengono gestiti dal client Bridge di Data Connect. Per determinare la causa sottostante, i passaggi necessari per la risoluzione dei problemi dipenderanno dallo scenario utente.

Gli amministratori dei siti hanno accesso ai dati relativi a tutti i processi di aggiornamento gestiti da Data Connect. Per maggiori informazioni sull’accesso a questi dati, consulta [Monitoraggio dello stato di integrità delle query di Data Connect](https://help.tableau.com/current/online/it-it/data_connect_admin.htm#Monitori).

L’origine dati Prestazioni di processo di Admin Insights è particolarmente utile per identificare se si verificano problemi frequenti relativi allo stesso database o allo stesso agente Data Connect.

Nel caso in cui un nodo non sia più integro, i client Bridge e le query da essi eseguite potrebbero non funzionare. Per risolvere i problemi relativi all’integrità del nodo, consulta [Risoluzione dei problemi relativi all’inizializzazione e all’integrità dei servizi](https://help.tableau.com/current/online/it-it/data_connect_admin.htm#Troubles).

### Errori relativi a query live

Gli errori relativi a query live si verificano quando un utente apre una dashboard con un’origine dati live configurata per l’uso di Data Connect. Questi errori indicano la presenza di un problema relativo alla connessione al database. Per i passaggi comuni per la risoluzione dei problemi, consulta [Identificare le cause per problemi relativi alle query live](https://help.tableau.com/current/online/it-it/to_bridge_troubleshoot.htm#livequery).

### Errori relativi all’aggiornamento delle estrazioni

I proprietari delle origini dati ricevono notifiche via e-mail se un aggiornamento delle estrazioni non riesce. Queste notifiche e-mail conterranno messaggi di errore utili per risolvere il problema. Per maggiori informazioni su come i proprietari di origini dati possono risolvere i problemi relativi ai propri processi, consulta [Identificare le cause per problemi di aggiornamento pianificati](https://help.tableau.com/current/online/it-it/to_bridge_troubleshoot.htm#refresh).