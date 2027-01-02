---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5d90e2f4f6a86ab4cb96e34c92f3b308b754dd9392dc7c1aef03f3c579c9b8e3
title: Private Connect in uscita per Athena
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/private_connect_setup_aws_athena.md
canonical_url: https://help.tableau.com/current/online/it-it/private_connect_setup_aws_athena.htm
source_site: help.tableau.com
content_type: documentation
content_hash: af6242118ef4dd7ee9e00582ae58e7999f653ed46375655c1463bde84a42e4f7
description: Set up a private connection for Amazon Athena in Tableau Cloud.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Private Connect in uscita per Athena

In questo argomento sono trattate informazioni di configurazione specifiche del provider di dati. Per informazioni generali sulla configurazione di una connessione privata, consulta [Private Connect in uscita](https://help.tableau.com/current/online/it-it/private_connect_setup_overview.htm), mentre le informazioni sulla configurazione dell'endpoint di Tableau Cloud sono disponibili in [Configurazione di una connessione privata in uscita: Tableau Cloud](https://help.tableau.com/current/online/it-it/private_connect_setup_tableau_cloud.htm).

## Prerequisiti

- Il sito di Tableau Cloud e il provider di dati ospitato da AWS devono trovarsi nella stessa regione di AWS. Per una tabella che include i pod Tableau Cloud e le regioni associate, consulta [Indirizzi IP per Tableau Cloud](https://help.tableau.com/current/online/it-it/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).

## Informazioni di Tableau Cloud per il provider dei dati

Non applicabile. Amazon Athena non richiede la configurazione del servizio endpoint. Ciò significa che non è necessario ottenere l’ARN (Amazon Resource Name) IAM (Identity and Access Management) da Tableau Cloud e aggiungerlo al servizio endpoint.

## Informazioni del provider dei dati per Tableau Cloud

Tableau Cloud richiede il nome del servizio endpoint da Amazon Athena. Scegli un nome per il servizio endpoint per la regione del tuo sito dall’elenco in [Endpoint e quote di Amazon Athena](https://docs.aws.amazon.com/general/latest/gr/athena.html) (in inglese). Utilizza la colonna “endpoint”.

Nota: inverti gli elementi del nome di dominio per adattarli al formato del Nome del servizio endpoint previsto nella finestra di dialogo Crea connessione privata di Tableau Cloud.

**Esempio**

- **Dalla pagina [Endpoint e quote di Amazon Athena](https://docs.aws.amazon.com/general/latest/gr/athena.html) (in inglese):**  
    Endpoint: athena.us-east-2.amazonaws.com
- **Nella finestra di dialogo Crea connessione privata:**  
    Nome del servizio endpoint: com.amazonaws.us-east-2.athena