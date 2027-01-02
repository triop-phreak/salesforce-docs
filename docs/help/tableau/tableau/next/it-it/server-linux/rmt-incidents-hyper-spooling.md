---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 60a2ce1d6ee2c1acd7734090ea2a8c3bc41b6979d20ba8772bf107af71eede35
title: Eventi imprevisti di spooling Hyper
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a0e7704dff105c0dacf1622e4f303071d5368e6e79f7aa9ecab5d9655794fc33
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Eventi imprevisti di spooling Hyper

Gli eventi imprevisti di _spooling Hyper_ verranno registrati come avviso quando le query Hyper vengono inviate nello spooling su disco. In genere, ciò si verifica quando la memoria disponibile non è sufficiente e il processo Motore dati di Tableau Server passa allo spooling scrivendo temporaneamente su disco. L’argomento [Motore dati di Tableau Server](https://help.tableau.com/v0.0/server-linux/it-it/data_engine2_intro.htm) descrive il problema in modo più dettagliato nella sezione sull’utilizzo della memoria.

## Chi può farlo

Amministratore di Resource Monitoring Tool o un utente di Resource Monitoring Tool con ruolo **Gestione server/ambiente.**