---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c739b244cb700cab7d8b7b9334467ce8a29c4a211e9f1da0adcd5f57f29e24d1
title: Disabilitare o abilitare Chiedilo ai dati per un sito
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/ask_data_enable.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/ask_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c8922cd50ae051fd5ec4051c0b26520cd5c03bb8817144f015f5689fad2f18cf
description: Importanti modifiche relative a Chiedilo ai dati e Metriche
products:
  - Tableau Server
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Disabilitare o abilitare Chiedilo ai dati per un sito

**Importanti modifiche relative a Chiedilo ai dati e Metriche**

Le funzionalità Chiedilo ai dati e Metriche di Tableau sono state ritirate in Tableau Cloud di febbraio 2024 e Tableau Server versione 2024.2. Con i progressi nelle tecnologie di elaborazione del linguaggio naturale, stiamo sviluppando un’interfaccia migliorata che renderà più semplice porre domande sui dati e rimanere aggiornato sulle modifiche. Per maggiori informazioni, consulta [Come Tableau AI e Tableau Pulse stanno ridefinendo l’esperienza dei dati](https://www.tableau.com/it-it/blog/tableau-pulse-and-tableau-gpt).

Chiedilo ai dati è abilitato per i siti per impostazione predefinita, ma gli amministratori di Tableau possono disabilitarlo.

1. Vai alle impostazioni del sito Generale.
2. (Solo Tableau Server) Nella sezione Web authoring seleziona Consenti agli utenti di modificare le cartelle di lavoro dal proprio browser.
3. Nella sezione Disponibilità di Chiedilo ai dati scegli una delle seguenti opzioni:
    
    - Abilitato consente la creazione di lenti di Chiedilo ai dati per tutte le origini dati pubblicate.
    - Disabilitato nasconde Chiedilo ai dati in tutto il sito, preservando le informazioni sulle lenti create in precedenza in modo che possano essere ripristinate se Chiedilo ai dati viene nuovamente abilitato.

**Nota:** a partire dalla versione 2019.4.5, gli amministratori di Tableau Server possono configurare se l’opzione Chiedilo ai dati è abilitata o meno per impostazione predefinita.