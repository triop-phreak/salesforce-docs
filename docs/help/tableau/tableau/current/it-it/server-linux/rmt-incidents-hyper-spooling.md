---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bfcf5e84a27aefc0bfc13d44022797af98b51095db20c6e102b284cfe2fd63ba
title: Eventi imprevisti di spooling Hyper
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 97877911316f59eae769346dc87abd22666403adc5dd201eac060e509ff7fe1b
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Eventi imprevisti di spooling Hyper

Gli eventi imprevisti di _spooling Hyper_ verranno registrati come avviso quando le query Hyper vengono inviate nello spooling su disco. In genere, ciò si verifica quando la memoria disponibile non è sufficiente e il processo Motore dati di Tableau Server passa allo spooling scrivendo temporaneamente su disco. L’argomento [Motore dati di Tableau Server](https://help.tableau.com/current/server-linux/it-it/data_engine2_intro.htm) descrive il problema in modo più dettagliato nella sezione sull’utilizzo della memoria.

## Chi può farlo

Amministratore di Resource Monitoring Tool o un utente di Resource Monitoring Tool con ruolo **Gestione server/ambiente.**