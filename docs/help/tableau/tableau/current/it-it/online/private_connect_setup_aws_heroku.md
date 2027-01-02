---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fe6742c9db5ccc4eb5ebcb9faed220518952873e8c0387f2a5fd88f2a24ed367
title: Private Connect in uscita per Heroku Postgres
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/private_connect_setup_aws_heroku.md
canonical_url: https://help.tableau.com/current/online/it-it/private_connect_setup_aws_heroku.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 287668afc023f97ec994bfcc67e696ed1304619a12695cb06b616ce5f581d2f0
description: Set up a private connection for Heroku Postgres in Tableau Cloud.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Private Connect in uscita per Heroku Postgres

In questo argomento sono trattate informazioni di configurazione specifiche del provider di dati. Per informazioni generali sulla configurazione di una connessione privata, consulta [Private Connect in uscita](https://help.tableau.com/current/online/it-it/private_connect_setup_overview.htm), mentre le informazioni sulla configurazione dell'endpoint di Tableau Cloud sono disponibili in [Configurazione di una connessione privata in uscita: Tableau Cloud](https://help.tableau.com/current/online/it-it/private_connect_setup_tableau_cloud.htm).

Nota: non esiste un connettore per Web authoring dedicato per Heroku Postgres. Per connettersi a Heroku Postgres, gli utenti finali devono utilizzare il connettore Postgres standard con l’indirizzo di connessione della connessione privata.

## Prerequisiti

1. Un’app Heroku in esecuzione in uno spazio privato o uno spazio privato Shield con un database Heroku Postgres collegato.
2. Il sito Tableau Cloud e il database Heroku Postgres devono trovarsi nella stessa regione AWS. Per una tabella che include i pod Tableau Cloud e le regioni associate, consulta [Indirizzi IP per Tableau Cloud](https://help.tableau.com/current/online/it-it/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).
3. È stato eseguito il provisioning dell’endpoint Heroku Postgres. Consulta le fasi 1-3 di [Provisioning dell’endpoint Heroku Postgres](https://devcenter.heroku.com/articles/heroku-postgres-via-privatelink#provisioning-the-heroku-endpoint) (in inglese).

## Informazioni di Tableau Cloud per il provider dei dati

Per ottenere il numero di account necessario per effettuare il provisioning dell’endpoint Heroku Postgres:

1. Accedi a Tableau Cloud Manager (TCM).
2. Vai a Impostazioni.
3. Seleziona la scheda Private Connect.
4. Espandi le regioni IAM e ARN.
5. Individua la regione per il tuo sito Tableau Cloud.
6. Dalla colonna ARN IAM, copia _solo_ il numero di account e le informazioni sulla risorsa presenti nell’ARN. Ad esempio, se l’ARN completo è `arn:aws:iam::012345678910:role/tab-private-connect`, copia `012345678910:role/tab-private-connect`.

## Informazioni del provider dei dati per Tableau Cloud

Consulta [Fase 4: Ottenere il nome del servizio dell’endpoint](https://devcenter.heroku.com/articles/heroku-postgres-via-privatelink#step-4-obtain-your-endpoint-s-service-name) (nell’argomento della Guida di Heroku “Connessione a Heroku Postgres in uno spazio privato o Shield tramite PrivateLink”) (in inglese) per ottenere il nome del servizio endpoint necessario per la finestra di dialogo Crea connessione privata di Tableau Cloud.