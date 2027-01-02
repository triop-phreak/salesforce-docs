---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ea59c004930fbd6dd531db01a3dadd1f4c48a62dc19f0aedfe99adf0ce25e2e5
title: Data Connect per i dati della rete privata
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/data_connect_intro.md
canonical_url: https://help.tableau.com/current/online/it-it/data_connect_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: faa39b81d1f5452316b82a231da46a4a94882fe3def87960fd778e594904a343
description: Introduction to Data Connect for accessing private-network data, now being retired.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Data Connect per i dati della rete privata

A partire da settembre 2025, Tableau Data Connect non è più disponibile per le nuove distribuzioni. Per i clienti esistenti è consigliabile eseguire la migrazione della distribuzione di Data Connect a [Private Connect](https://help.tableau.com/current/online/it-it/private_connect_migrate_from_bridge.htm) o [Tableau Bridge](https://help.tableau.com/current/online/it-it/data_fresh_sync_section.htm). Data Connect verrà ritirato in futuro.

Data Connect è un servizio in abbonamento a pagamento disponibile per i clienti di Tableau Cloud Enterprise e Tableau+. Dopo aver acquistato Data Connect, l’amministratore del sito potrà configurare il servizio nella pagina delle impostazioni di Tableau Cloud.

Tableau Bridge consente di accedere ai dati della rete privata protetti da un firewall aziendale o bloccati all’interno di un cloud privato virtuale. Dopo aver stabilito una connessione a Tableau Cloud, Bridge esegue una query sui dati locali quando arrivano le richieste e invia i risultati privati a Tableau Cloud.

Analogamente a Tableau Bridge, Data Connect consente di accedere ai dati della rete privata, ma offre una soluzione gestita, monitorata e ottimizzata da remoto per la connessione ai dati locali.

![Vari componenti dell’ambiente Data Connect e responsabilità della gestione di tali componenti.](/tableau/current/it-it/online/it-it/Img/data_connect-security_656x447.png)

Data Connect funge da modello di responsabilità condivisa. Con questo modello sei tu a fornire le risorse di elaborazione, che consistono in un cluster Kubernetes Data Connect ospitato nel tuo ambiente e gestito da Tableau. Tableau riduce il sovraccarico amministrativo gestendo, monitorando e manutenendo da remoto il cluster Kubernetes. Grazie alla possibilità di eseguire azioni correttive per garantire la disponibilità continua, Tableau elimina la necessità di monitorare il traffico e lo stato della connessione. Inoltre, per ridurre la latenza e la congestione della rete, Data Connect consente di determinare il data center, nonché le posizioni e gli ambienti perimetrali che meglio soddisfano i tuoi requisiti in termini di prestazioni.

## Altri articoli in questa sezione