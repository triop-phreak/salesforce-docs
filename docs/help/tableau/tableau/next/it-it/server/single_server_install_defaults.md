---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9aac93e0158905de7b3cb5240a9743f800a8695e611eb605b95f29314ceead43
title: Impostazioni predefinite per l’installazione del nodo iniziale
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/single_server_install_defaults.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/single_server_install_defaults.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 84bc0215428de5150aec130919a90989cb06fe9507a2c17403f0a705d57cd4f8
description: Understand the default process configuration for the initial Tableau Server node.
---
[Passa al contenuto principale](#main-content)

# Impostazioni predefinite per l’installazione del nodo iniziale

Per impostazione predefinita, il programma di installazione Tableau Server configura il numero di istanze del processo eseguite da Tableau Server in base all’hardware rilevato dal programma di installazione. La configurazione predefinita si applica alle installazioni a server singolo e al server iniziale di un’installazione multinodo.

Puoi calcolare la configurazione predefinita in base alle regole seguenti per ciascun processo, in cui il "numero di core" si riferisce al numero di processori fisici:

| Nome del processo | Numero di processi |
| --- | --- |
| VizQL Server | Pari al numero di core diviso per quattro, fino a un massimo di quattro istanze di processo. |
| Gestione componenti in background | Impostato a due, a meno che il numero di core non sia inferiore a otto. |
| Cache Server | Impostato a due, a meno che il numero di core non sia inferiore a otto. |
| Data Server | Impostato a due, a meno che il numero di core non sia inferiore a otto. |

Per tutti gli altri tipi di processi, il numero di istanze di processo è impostato a uno, indipendentemente dall’hardware.

Di seguito è riportata una configurazione predefinita di esempio per un computer con 16 core:

| Nome del processo | Numero di processi |
| --- | --- |
| VizQL Server | 4 |
| Server applicazioni | 1 |
| Gestione componenti in background | 2 |
| Cache Server | 2 |
| Data Server | 2 |
| Archivio file | 1 |
| Motore dati | 1 |