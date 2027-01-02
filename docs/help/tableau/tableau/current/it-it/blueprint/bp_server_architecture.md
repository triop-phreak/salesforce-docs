---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 183c451d106cd3dc9caa9a8266cf3de50711f3ab99cdf3fd9569b2a45f94e914
title: Architettura della piattaforma Tableau
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/blueprint/bp_server_architecture.md
canonical_url: https://help.tableau.com/current/blueprint/it-it/bp_server_architecture.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9770a1eaa7fe9018b16dcbeae64fa62c62b1e5dbde69b2bd30455de91b9bb796
description: Blueprint overview of the Tableau platform architecture for Tableau Server and Tableau Cloud.
---
[Passa al contenuto principale](#main-content)

# Architettura della piattaforma Tableau

> [!TIP]
> 
> Questo contenuto fa parte di Tableau Blueprint, un framework di valutazione della maturità che ti consente di approfondire e migliorare l’utilizzo dei dati nella tua organizzazione per aumentarne un impatto. Per iniziare il tuo percorso, esegui la [valutazione](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment) (in inglese).

## Tableau Server

Tableau Server mette a disposizione dei tuoi utenti una piattaforma completa per l’analisi moderna. L’architettura di Tableau è flessibile e consente di far girare la piattaforma praticamente ovunque. Tableau Server si può installare in locale, nel proprio cloud o data center privato, oppure su Amazon EC2, Google Cloud Platform, MS Azure o Alibaba Cloud. Tableau Server funziona anche sulle piattaforme di virtualizzazione.

Diversi processi del server vengono eseguiti insieme per offrire servizi a vari livelli. Per informazioni sull’interazione tra i processi, consulta la sezione [Processi di Tableau Server](https://public.tableau.com/profile/technical.product.marketing#!/vizhome/TableauServerProcessScenarios/ServerArchitectureFlow?publish=yes) su Tableau Public. Tableau Server si integra con diversi componenti della tua infrastruttura IT, perciò è importante capire in che modo avviene questa integrazione. Per ulteriori informazioni sui processi, consulta la sezione dedicata ai processi di Tableau Server ([Windows](https://help.tableau.com/current/server/it-it/processes.htm) | [Linux](https://help.tableau.com/current/server-linux/it-it/processes.htm)). Per ulteriori informazioni sui processi di Tableau Server distribuiti nell’architettura di riferimento per la distribuzione minima di Tableau Server appropriata per un’organizzazione di grandi dimensioni, consulta la parte 2 della Guida alla distribuzione di Tableau Server: [Parte 2 - Informazioni sull’architettura di riferimento per la distribuzione di Tableau Server](https://help.tableau.com/current/guides/enterprise-deployment/it-it/edg_part2.htm).

## Tableau Cloud

Tableau Cloud è una distribuzione di tipo SaaS (software-as-a-service) progettata per adattarsi alle esigenze di migliaia di siti con migliaia di utenti in diversi luoghi geografici all’interno di un ambiente multi-tenant (shared computing). Tableau Cloud si avvale delle caratteristiche di alta disponibilità del prodotto e delle procedure consigliate relative all’architettura del cloud per offrire un’esperienza affidabile. Tableau Cloud supporta un’architettura dei dati ibrida con un mix di reti, come cloud locale, cloud privato e cloud pubblico. L’immagine seguente illustra a livello generale la distribuzione interna di Tableau Cloud:

![Diagramma che illustra il percorso delle richieste di dati da client, attraverso vari database e piattaforme cloud, a un server Tableau Cloud.](/tableau/current/it-it/blueprint/it-it/Img/bp_tol_architecture.png)

Tableau gestisce molte origini dati diverse tra cui SQL Server, PostgreSQL, MySQL, Redshift, Snowflake, Google Big Query e file bidimensionali in svariate reti. Le connessioni ai dati del cloud pubblico di solito vengono stabilite direttamente. Per le connessioni private, un pool di servizi di Tableau Bridge rende disponibili le funzionalità di query live sui database a livello locale o tramite VPC, oltre agli aggiornamenti pianificati delle estrazioni.

Per maggiori informazioni, consulta:

- [Whitepaper sulla scalabilità di Tableau Cloud](https://www.tableau.com/it-it/learn/whitepapers/tableau-online-scalability-overview-proof-points)
- [Connessioni dirette ai dati su cloud](https://help.tableau.com/current/online/it-it/to_connect_live_sql.htm)
- [Guida introduttiva a Tableau Bridge](https://help.tableau.com/current/online/it-it/qs_refresh_local_data.htm)
- [Pianificare la distribuzione di Bridge](https://help.tableau.com/current/online/it-it/to_bridge_scale.htm)