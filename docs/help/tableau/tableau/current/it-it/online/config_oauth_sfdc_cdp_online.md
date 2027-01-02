---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 364138438cc538c6fb7d3bc88765adf9e546e19b91edc712953b1248d21bcd7b
title: Connettere il Web authoring di Tableau Cloud a Salesforce Data Cloud
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/config_oauth_sfdc_cdp_online.md
canonical_url: https://help.tableau.com/current/online/it-it/config_oauth_sfdc_cdp_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 18a4483db30ae5508ef3177cbcf0c88fe98191fb2d00fd89354d0c349dea8fcf
description: Connect Tableau Cloud web authoring to Salesforce Data Cloud (Data 360) using the connector.
products:
  - Tableau Cloud
  - Data Cloud
---
[Passa al contenuto principale](#main-content)

# Connettere il Web authoring di Tableau Cloud a Salesforce Data Cloud

> [!WARNING]
> 
> A partire dal 14 ottobre 2025, Data Cloud è stato ribattezzato Data 360. Durante la transizione potresti riscontrare ancora riferimenti a Data Cloud nell’applicazione e nella documentazione. Anche se il nome è cambiato, la funzionalità e i contenuti rimangono invariati.

Il connettore Salesforce Data Cloud è stato rilasciato in Tableau Cloud a ottobre 2023. Questo connettore collega in modo semplice e rapido Tableau a Data Cloud ed è disponibile per Tableau Desktop, Tableau Cloud, Tableau Server e Tableau Prep. Rispetto al precedente connettore CDP, il connettore Salesforce Data Cloud è più facile da usare, mostra le etichette degli oggetti anziché i nomi API ed è basato su query accelerate.

**Nota:** Data Cloud era precedentemente denominato Customer Data Platform (CDP). Il connettore Customer Data Platform è stato deprecato nell'ottobre 2023, è stato reso non disponibile per nuove connessioni in Tableau Cloud a giugno 2024 ed è stato rimosso completamente da Tableau Cloud a partire da ottobre 2024. Le risorse esistenti che utilizzano il connettore CDP devono essere ricreate utilizzando il connettore Salesforce Data Cloud.

Connetti il Web authoring di Tableau Cloud a Customer Data Platform completando la seguente procedura.

1. Da una pagina Esplora seleziona Nuovo, quindi Cartella di lavoro. In alternativa, seleziona il menu Dati, quindi Nuova origine dati.
2. Nella finestra Connetti ai dati seleziona la scheda Connettori.
3. Seleziona Salesforce Data Cloud.
4. Accedi e consenti l’accesso quando richiesto.
5. Seleziona lo spazio dati. Gli spazi dati rappresentano una segregazione logica dei dati in Data Cloud. Gli spazi dati non esistevano prima della versione di Salesforce di giugno 2023.
6. Utilizza Oggetto per filtrare in base al tipo di oggetto Data Cloud oppure seleziona Tutti gli oggetti.