---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d1f04b283dcc29ad60fd9e024f3ffbc5871946bbccfdf8b00c540536b3e43ee4
title: Bilanciamento del carico delle query di estrazione
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/load_balancing_eq.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/load_balancing_eq.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dc8c3e78a5d7b93c2a584d65903b4cdcd0aac564e245ee3daf6a7eb584e9c716
description: Understand extract query load balancing improvements in Tableau Server.
products:
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Bilanciamento del carico delle query di estrazione

In Tableau Server versione 2020.2 e successive, il bilanciamento del carico per le query basate su estrazioni è stato migliorato e può comportare tempi di caricamento più rapidi per le dashboard basate su estrazioni. Le distribuzioni di grandi dimensioni che fanno largo uso di estrazioni e hanno un volume elevato di caricamenti di dashboard probabilmente faranno registrare il maggiore miglioramento, in particolare se Hyper è in esecuzione su nodi autonomi. Sarà possibile osservare miglioramenti delle prestazioni anche nelle distribuzioni più piccole in cui Hyper è in esecuzione su nodi condivisi con altri processi server.

Hyper registra una metrica di integrità del server relativa alla quantità di risorse che Hyper sta utilizzando e prende in considerazione anche il carico da altri processi Tableau che potrebbero essere in esecuzione sullo stesso nodo del server. In base a queste informazioni, le query di estrazione verranno inviate a un nodo con risorse disponibili per elaborarle. Oltre a valutare le risorse di sistema, il servizio di bilanciamento del carico migliora la possibilità che il nodo a cui vieni indirizzato disponga dell’estrazione già memorizzata nella cache. In questo modo, è possibile ridurre il numero di estrazioni duplicate tra i nodi e migliorare l’utilizzo della memoria e dell’I/O.

Per utilizzare questa funzionalità, il processo Server cache deve essere attivo. Per maggiori informazioni, consulta [Cache Server di Tableau Server](https://help.tableau.com/current/server-linux/it-it/server_process_cache-server.htm) . Se il processo Server cache non è abilitato, il bilanciamento del carico tornerà automaticamente alla funzionalità precedente.

Questa funzionalità è attivata per impostazione predefinita. Per disattivarla, utilizza i seguenti comandi tsm:

`tsm configuration set -k hyper_standalone.consistent_hashing.enabled -v false`

`tsm configuration set -k hyper_standalone.health.enabled -v false`

Applica le modifiche utilizzando il seguente comando tsm: `tsm pending-changes apply`

Per maggiori informazioni, consulta [Opzioni di tsm configuration set](https://help.tableau.com/current/server-linux/it-it/cli_configuration-set_tsm.htm).