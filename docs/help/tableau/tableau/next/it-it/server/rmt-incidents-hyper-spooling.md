---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 48b5736ed5c1e98904f3d780ba56d281f95ac119ecea1fa33fa10104bf2521d1
title: Eventi imprevisti di spooling Hyper
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 69e9d4946e758707bf38d68c16c137e9033a66f96da10634733961e04a93819f
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Eventi imprevisti di spooling Hyper

Gli eventi imprevisti di _spooling Hyper_ verranno registrati come avviso quando le query Hyper vengono inviate nello spooling su disco. In genere, ciò si verifica quando la memoria disponibile non è sufficiente e il processo Motore dati di Tableau Server passa allo spooling scrivendo temporaneamente su disco. L’argomento [Motore dati di Tableau Server](https://help.tableau.com/v0.0/server/it-it/data_engine2_intro.htm) descrive il problema in modo più dettagliato nella sezione sull’utilizzo della memoria.

## Chi può farlo

Amministratore di Resource Monitoring Tool o un utente di Resource Monitoring Tool con ruolo **Gestione server/ambiente.**