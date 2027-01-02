---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: af2ef38d9a04806470440b889f54e23504a57f4a82b81f65348765ecc438cd30
title: Ottimizzazione delle prestazioni
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/perf_tuning.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/perf_tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a6bee76e7097f39d7ef757f873cd0bcc46b0c6e9aa0294dffce345550c22578
description: Use collected performance data to identify ways to tune Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Ottimizzazione delle prestazioni

In questa sezione viene descritto come utilizzare i dati sulle prestazioni raccolti allo scopo di migliorare le prestazioni di Tableau Server. Poiché non esistono due ambienti server identici, non possiamo fornire regole specifiche per la messa a punto delle prestazioni del server. Tuttavia, puoi trarre le tue conclusioni sulle prestazioni sulla base dei modelli nei dati che hai raccolto.

Ad esempio, ci sono picchi ricorrenti? I modelli che noti nelle viste amministrative corrispondono a modelli simili in , uno strumento di monitoraggio? L’osservazione di modelli simili può guidarti nel testing e nell’ottimizzazione incrementale.

La maggior parte dell’ottimizzazione delle prestazioni per Tableau Server è caratterizzata da questi approcci generali:

- [Eseguire l’ottimizzazione per il traffico utenti](https://help.tableau.com/current/server-linux/it-it/perf_optimize_user_traffic.htm): questa soluzione ottimizza il server affinché risponda alle richieste degli utenti e mostri rapidamente le viste.
- **[Eseguire l’ottimizzazione per gli estratti](https://help.tableau.com/current/server-linux/it-it/perf_optimize_extracts.htm):** questa soluzione ottimizza il server affinché aggiorni le estrazioni per le origini dati pubblicate. È consigliabile ottimizzare l’estrazione degli aggiornamenti se la tua organizzazione dispone di molti dati e questi devono essere sempre aggiornati.
- **[Ottimizzazione per ambienti con numerose query di estrazione](https://help.tableau.com/current/server-linux/it-it/perf_tuning_long_queries_for_extracts.htm):** questa è una configurazione specializzata del server per ottimizzare le prestazioni delle cartelle di lavoro che utilizzano le estrazioni come origine dati.

Il rendering delle viste e l’aggiornamento delle estrazioni generano il carico maggior sul server, quindi dovresti ottimizzare l’attività che interessa maggiormente la tua organizzazione.

È consigliabile ottimizzare le cartelle di lavoro per le prestazioni. Per maggiori informazioni e risorse su come ottimizzare le cartelle di lavoro, consulta [Ottimizzare le prestazioni delle cartelle di lavoro](https://help.tableau.com/current/pro/desktop/it-it/performance_tips.htm).

## Altri articoli in questa sezione