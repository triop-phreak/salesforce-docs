---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0fcc49380f4d95587a254cf5999ab1b006f23a0a798905d4cab03cbfbfba1603
title: Eventi imprevisti di spooling Hyper
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/current/server/it-it/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 48e573fdd63e4e5ce0bed69ecf8e6d5e2ade4818c4c78c558cd709a50172aa9d
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Eventi imprevisti di spooling Hyper

Gli eventi imprevisti di _spooling Hyper_ verranno registrati come avviso quando le query Hyper vengono inviate nello spooling su disco. In genere, ciò si verifica quando la memoria disponibile non è sufficiente e il processo Motore dati di Tableau Server passa allo spooling scrivendo temporaneamente su disco. L’argomento [Motore dati di Tableau Server](https://help.tableau.com/current/server/it-it/data_engine2_intro.htm) descrive il problema in modo più dettagliato nella sezione sull’utilizzo della memoria.

## Chi può farlo

Amministratore di Resource Monitoring Tool o un utente di Resource Monitoring Tool con ruolo **Gestione server/ambiente.**