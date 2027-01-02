---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1a56126dc14833369d3bfa16297a661f52393d4a6effcea303b0062b0e7bf097
title: Eventi imprevisti di Resource Monitoring Tool
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/blueprint/bp_monitoring_incidents.md
canonical_url: https://help.tableau.com/current/blueprint/it-it/bp_monitoring_incidents.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 168bdb33b80fd5ccdfc1e8964ed7d0d0e7d467d7ec61faef12edffb44827baef
description: Blueprint overview of the Resource Monitoring Tool for tracking Tableau Server health and incidents.
---
[Passa al contenuto principale](#main-content)

# Eventi imprevisti di Resource Monitoring Tool

> [!TIP]
> 
> Questo contenuto fa parte di Tableau Blueprint, un framework di valutazione della maturità che ti consente di approfondire e migliorare l’utilizzo dei dati nella tua organizzazione per aumentarne un impatto. Per iniziare il tuo percorso, esegui la [valutazione](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment) (in inglese).

Nota: questo argomento si riferisce solo a Tableau Server.

Dalla versione 2019.3, compreso nella stessa licenza di [Tableau Advanced Management](https://help.tableau.com/current/server/it-it/itm_intro.htm), [Resource Monitoring Tool](https://help.tableau.com/current/server/it-it/rmt-intro.htm) offre una panoramica completa dell’integrità di Tableau Server in un’interfaccia utente basata sul Web per tutte le funzionalità. [Resource Monitoring Tool Agent](https://help.tableau.com/current/server/it-it/rmt-concepts.htm#agent-service) è attivo su ciascuno dei nodi del cluster di Tableau per monitorarne le prestazioni e l’attività; le informazioni vengono riunite dal [Resource Monitoring Tool Master Server](https://help.tableau.com/current/server/it-it/rmt-concepts.htm#master-service).

Le segnalazioni degli eventi imprevisti devono essere configurate e utilizzate per rilevare eventuali situazioni inconsuete, tra cui diversi possibili eventi per Tableau Server e per il server su cui è in esecuzione. Gli eventi imprevisti globali si possono configurare, ma possono essere esclusi per ogni singolo ambiente. Esistono tre livelli di eventi imprevisti: informazioni, avviso e critico. Per maggiori dettagli, consulta la sezione [Resource Monitoring Tool di Tableau - Eventi imprevisti](https://help.tableau.com/v2019.3/server/it-it/rmt-incidents-index-incidents.htm).

Oltre ai casi di hardware e ambiente non accessibile descritti nella sezione [Monitoraggio dell’hardware](https://help.tableau.com/current/blueprint/it-it/bp_hardware_monitoring.htm), gli eventi imprevisti verranno registrati per i seguenti motivi:

- [Errori delle estrazioni](https://help.tableau.com/current/server/it-it/rmt-incidents-extract-failure.htm): registrati come avvisi in caso di errore durante l’estrazione in Tableau.
- [Query rallentate](https://help.tableau.com/current/server/it-it/rmt-incidents-slow-query.htm): eventi registrati se una query supera la soglia. Per impostazione predefinita, un evento imprevisto di tipo query rallentata attiva un avviso se per l’esecuzione di una query sui dati vengono impiegati almeno 30 secondi.
- [Vista rallentata](https://help.tableau.com/current/server/it-it/rmt-incidents-slow-view.htm): eventi registrati se una richiesta di visualizzazione supera la soglia. Per impostazione predefinita, un evento imprevisto relativo a una vista rallentata attiverà un avviso se una richiesta di visualizzazione impiega almeno un secondo a caricarsi.
- [Agenti senza licenza](https://help.tableau.com/current/server/it-it/rmt-incidents-agents-unlicensed.htm): eventi registrati come critici se Tableau Server non è concesso in licenza per l’utilizzo di Resource Monitoring Tool di Tableau.