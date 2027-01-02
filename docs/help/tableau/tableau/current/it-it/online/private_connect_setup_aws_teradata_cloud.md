---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d75b9dfc212888434483e623b27b4726a3100477be70add0d933ba8673e4ca87
title: Private Connect in uscita per Teradata Vantage Cloud
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/private_connect_setup_aws_teradata_cloud.md
canonical_url: https://help.tableau.com/current/online/it-it/private_connect_setup_aws_teradata_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b27fec9584ed87fcd9f0142175a5fe844e7bfdfab6c8472a0eb61a2da1d792c
description: Set up a private connection for Teradata Vantage Cloud in Tableau Cloud.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Private Connect in uscita per Teradata Vantage Cloud

> [!WARNING]
> 
> A partire dal 14 ottobre 2025, Data Cloud è stato ribattezzato Data 360. Durante la transizione potresti riscontrare ancora riferimenti a Data Cloud nell’applicazione e nella documentazione. Anche se il nome è cambiato, la funzionalità e i contenuti rimangono invariati.

In questo argomento sono trattate informazioni di configurazione specifiche del provider di dati. Per informazioni generali sulla configurazione di una connessione privata, consulta [Private Connect in uscita](https://help.tableau.com/current/online/it-it/private_connect_setup_overview.htm), mentre le informazioni sulla configurazione dell'endpoint di Tableau Cloud sono disponibili in [Configurazione di una connessione privata in uscita: Tableau Cloud](https://help.tableau.com/current/online/it-it/private_connect_setup_tableau_cloud.htm).

## Prerequisiti

1. Devi avere accesso a un database Teradata Vantage Cloud.
2. Devi poter contattare un amministratore Teradata.
3. Il sito Tableau Cloud e il database Teradata Vantage Cloud devono trovarsi nella stessa regione AWS. Per una tabella che include i pod Tableau Cloud e le regioni associate, consulta [Indirizzi IP per Tableau Cloud](https://help.tableau.com/current/online/it-it/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).
4. L’amministratore Teradata Cloud deve avere eseguito le fasi descritte nelle sezioni seguenti della documentazione di Teradata:

- [Configurare PrivateLink per AWS](https://docs.teradata.com/r/Lake-Getting-Started-with-VantageCloud-Lake/First-Sign-On-by-Organization-Admin-Create-an-Environment/Step-2-Set-the-Environment-Connection-Type/Set-Up-PrivateLink-for-AWS) (in inglese). Per ottenere il numero di account da aggiungere agli account nell’elenco consentiti, consulta [Informazioni di Tableau Cloud per il provider dei dati](#Tableau).
- [Creare endpoint per AWS (in inglese)](https://docs.teradata.com/r/Lake-Getting-Started-with-VantageCloud-Lake/First-Sign-On-by-Organization-Admin-Create-an-Environment/Step-2-Set-the-Environment-Connection-Type/Set-Up-PrivateLink-for-AWS/Create-Endpoints-for-AWS)

## Informazioni di Tableau Cloud per il provider dei dati

L’IAM ARN deve essere aggiunto come entità consentita nel servizio endpoint in AWS. L’amministratore di Teradata avrà inoltre bisogno del numero di account di Tableau per la regione AWS.

Per ottenere l’IAM ARN:

1. Accedi a Tableau Cloud Manager (TCM).
2. Vai a Impostazioni.
3. Seleziona la scheda Private Connect.
4. Espandi le regioni IAM e ARN.
5. Individua la regione per il tuo sito Tableau Cloud.
6. Nel menu Azioni (...), seleziona Copia IAM ARN.

Dopo aver copiato l’IAM ARN di Tableau Cloud, abilitalo come entità consentita per il servizio endpoint in base alle istruzioni fornite in [Configurare un servizio endpoint](https://docs.aws.amazon.com/vpc/latest/privatelink/configure-endpoint-service.html#add-remove-permissions) (in inglese).

Per ottenere il numero di account:

1. Incolla l’IAM ARN in un punto in cui puoi vederlo tutto (ad esempio in un editor di testo).
2. Trova il numero di account nell’IAM ARN. È la stringa di numeri al centro. Ad esempio:

- ARN: `arn:aws:iam::012345678910:role/tab-private-connect`
- Numero di account: `012345678910`

Fornisci il numero di account all’amministratore Teradata.

## Informazioni del provider dei dati per Tableau Cloud

Dopo che l’amministratore Teradata Cloud avrà eseguito le fasi nella sezione Prerequisiti, potrà fornirti l’indirizzo dell’endpoint. Utilizza l’indirizzo dell’endpoint come nome del servizio endpoint nella finestra di dialogo Crea connessione privata di Tableau Cloud.