---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 149b2e8b880fe2b2cba177b720cca5c18deb8e4a6384deb217a4978e6c7d4d3e
title: Data Connect per i dati della rete privata
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/online/data_connect_intro.md
canonical_url: https://help.tableau.com/v0.0/online/it-it/data_connect_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9bc9c16da47b77431e0b9f30eed07474dea8893d27f31f38031a2ed2186f6650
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

![Vari componenti dell’ambiente Data Connect e responsabilità della gestione di tali componenti.](/tableau/next/it-it/online/it-it/Img/data_connect-security_656x447.png)

Data Connect funge da modello di responsabilità condivisa. Con questo modello sei tu a fornire le risorse di elaborazione, che consistono in un cluster Kubernetes Data Connect ospitato nel tuo ambiente e gestito da Tableau. Tableau riduce il sovraccarico amministrativo gestendo, monitorando e manutenendo da remoto il cluster Kubernetes. Grazie alla possibilità di eseguire azioni correttive per garantire la disponibilità continua, Tableau elimina la necessità di monitorare il traffico e lo stato della connessione. Inoltre, per ridurre la latenza e la congestione della rete, Data Connect consente di determinare il data center, nonché le posizioni e gli ambienti perimetrali che meglio soddisfano i tuoi requisiti in termini di prestazioni.

## Altri articoli in questa sezione