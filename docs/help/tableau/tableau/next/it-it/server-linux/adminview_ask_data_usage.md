---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c99be25f46b18b83fff332867a9ae23582d599c4c7557303a4ba616ced501b0b
title: Utilizzo di Chiedilo ai dati
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/adminview_ask_data_usage.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/adminview_ask_data_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 24d0d230883e514b9ae2be4152e3c6173dc8c2b376baef3ddfd4a363bb3b8b6b
description: Understand the retired Ask Data Usage pre-built dashboard that allowed admins to review Ask Data use for a site.
---
[Passa al contenuto principale](#main-content)

# Utilizzo di Chiedilo ai dati

**Importanti modifiche relative a Chiedilo ai dati e Metriche**

Le funzionalità Chiedilo ai dati e Metriche di Tableau sono state ritirate in Tableau Cloud di febbraio 2024 e Tableau Server versione 2024.2. Con i progressi nelle tecnologie di elaborazione del linguaggio naturale, stiamo sviluppando un’interfaccia migliorata che renderà più semplice porre domande sui dati e rimanere aggiornato sulle modifiche. Per maggiori informazioni, consulta [Come Tableau AI e Tableau Pulse stanno ridefinendo l’esperienza dei dati](https://www.tableau.com/it-it/blog/tableau-pulse-and-tableau-gpt).

La vista Utilizzo di Chiedilo ai dati è una dashboard predefinita che consente agli amministratori di siti o server di visualizzare e comprendere i modelli di utilizzo e il valore di Chiedilo ai dati per un sito. Gli amministratori possono osservare l’aumento dell’interazione con Chiedilo ai dati e monitorare i risultati della formazione interna o delle implementazioni. La dashboard evidenzia i principali utenti, origini dati e proprietari di origini dati di Chiedilo ai dati, insieme alle metriche di alcuni valori.

![Una dashboard che illustra l'utilizzo e l'adozione di Chiedilo ai dati, monitorando il numero di utenti, query e origini dati nel tempo.](/tableau/next/it-it/server-linux/it-it/Img/adminview_ask_data_usage.png)

Per abilitare Chiedilo ai dati, consulta [Disabilitare o abilitare Chiedilo ai dati per un sito](https://help.tableau.com/v0.0/server-linux/it-it/ask_data_enable.htm).

## Esplorare la dashboard

La vista Utilizzo di Chiedilo ai dati fornisce informazioni su Chiedilo ai dati per l’intero sito. Puoi utilizzare le metriche seguenti per comprendere le interazioni degli utenti e contribuire a promuovere l’adozione delle analisi self-service nell’organizzazione.

![L'utilizzo di Chiedilo ai dati è dimostrato da 22 utenti, 177 query e 930 origini dati.](/tableau/next/it-it/server-linux/it-it/Img/adminview_ask_data_usage_top.png)

Nella parte superiore della dashboard tre metriche principali forniscono una panoramica dell’utilizzo di Chiedilo ai dati sul sito.

- Numero di utenti di Chiedilo ai dati: mostra il numero totale di utenti di Chiedilo ai dati sul sito.
- Numero di query in Chiedilo ai dati: indica il numero totale di query per Chiedilo ai dati eseguite sul sito.
- Numero di origini dati utilizzate con Chiedilo ai dati: indica il numero totale di origini dati utilizzate con Chiedilo ai dati.

![Due grafici a linee mostrano la crescita di diversi utenti e diversi proprietari delle origini dati nel tempo.](/tableau/next/it-it/server-linux/it-it/Img/adminview_ask_data_usage_middle.png)

Al centro della dashboard, due grafici a linee mostrano come viene utilizzato Chiedilo ai dati nel tempo.

- Utenti univoci nel tempo: mostra il numero di utenti univoci di Chiedilo ai dati nel tempo.
- Proprietari univoci di origini dati nel tempo: mostra il numero di proprietari univoci di origini dati nel tempo.

![Tre grafici a barre elencano gli utenti, le origini dati e i proprietari di origini dati principali.](/tableau/next/it-it/server-linux/it-it/Img/adminview_ask_data_usage_bottom.png)

Nella parte inferiore della dashboard tre grafici a barre elencano gli utenti, le origini dati e i proprietari di origini dati principali di Chiedilo ai dati.

- Utenti principali di Chiedilo ai dati: vengono elencati gli utenti principali di Chiedilo ai dati e il numero totale di query eseguite da ogni utente.
- Origini dati principali di Chiedilo ai dati: vengono elencate le origini dati principali di Chiedilo ai dati e il numero totale di query eseguite per ogni origine dati.
- Proprietari di origini dati principali di Chiedilo ai dati: vengono elencati i proprietari di origini dati principali di Chiedilo ai dati e il numero totale di origini dati di proprietà di ogni utente.