---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 84afb3da600cf008ac2687a9af3cd8b01d3ccae6cdb55c724dfd9da376d26e23
title: Private Connect in uscita per Oracle
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/online/private_connect_setup_aws_oracle.md
canonical_url: https://help.tableau.com/v0.0/online/it-it/private_connect_setup_aws_oracle.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9e70433768f1caf06269889ab9484a97d5cdaafc27a21c6d6d3cfdd6cd6b3760
description: Set up a private connection for Oracle in Tableau Cloud.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Private Connect in uscita per Oracle

> [!WARNING]
> 
> A partire dal 14 ottobre 2025, Data Cloud è stato ribattezzato Data 360. Durante la transizione potresti riscontrare ancora riferimenti a Data Cloud nell’applicazione e nella documentazione. Anche se il nome è cambiato, la funzionalità e i contenuti rimangono invariati.

In questo argomento sono trattate informazioni di configurazione specifiche del provider di dati. Per informazioni generali sulla configurazione di una connessione privata, consulta [Private Connect in uscita](https://help.tableau.com/v0.0/online/it-it/private_connect_setup_overview.htm), mentre le informazioni sulla configurazione dell'endpoint di Tableau Cloud sono disponibili in [Configurazione di una connessione privata in uscita: Tableau Cloud](https://help.tableau.com/v0.0/online/it-it/private_connect_setup_tableau_cloud.htm).

## Prerequisiti

1. Se il database è ospitato in RDS: [Configurazione dell’ambiente Amazon RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_SettingUp.html)
2. [Creazione e connessione a un'istanza database Oracle](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_GettingStarted.CreatingConnecting.Oracle.html)
3. [Creare un servizio di bilanciamento del carico per l’istanza](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html) (in inglese). Se il sito Tableau Cloud e l’istanza di Oracle si trovano in aree geografiche diverse, verifica che il servizio di bilanciamento del carico sia distribuito in più aree di disponibilità AWS. Se il servizio di bilanciamento del carico è distribuito in più aree di disponibilità AWS, abilita il bilanciamento del carico tra zone.
4. [Creare un endpoint VPC per il servizio di bilanciamento del carico di rete](https://docs.aws.amazon.com/vpc/latest/privatelink/create-endpoint-service.html) (in inglese). Se il sito Tableau Cloud e l’istanza di Oracle si trovano in aree geografiche diverse, assicurati che l’area geografica del tuo sito Tableau Cloud sia inclusa nella scheda delle aree geografiche supportate del servizio endpoint.

## Informazioni di Tableau Cloud per il provider dei dati

L’IAM ARN deve essere aggiunto come entità consentita nel servizio endpoint in AWS.

Per ottenere l’IAM ARN:

1. Accedi a Tableau Cloud Manager (TCM).
2. Vai a Impostazioni.
3. Seleziona la scheda Private Connect.
4. Espandi le regioni IAM e ARN.
5. Individua la regione per il tuo sito Tableau Cloud.
6. Nel menu Azioni (...), seleziona Copia IAM ARN.

Dopo aver copiato l’IAM ARN di Tableau Cloud, abilitalo come entità consentita per il servizio endpoint in base alle istruzioni fornite in [Configurare un servizio endpoint](https://docs.aws.amazon.com/vpc/latest/privatelink/configure-endpoint-service.html#add-remove-permissions) (in inglese).

## Informazioni del provider dei dati per Tableau Cloud

Utilizza la console di gestione di AWS o l’interfaccia della riga di comando di AWS per ottenere il nome del servizio endpoint necessario per la finestra di dialogo Crea connessione privata di Tableau Cloud.

## Approccio alternativo

In alternativa alle operazioni di carattere generale descritte in Prerequisiti e nelle sezioni successive, puoi utilizzare il post di blog [Migliorare la sicurezza dei dati di Agentforce con Private Connect per Salesforce Data Cloud e Amazon Redshift - Parte 3](https://aws.amazon.com/blogs/big-data/enhance-agentforce-data-security-with-private-connect-for-salesforce-data-cloud-and-amazon-redshift-part-3/) (in inglese) per informazioni sulla configurazione di una connessione privata tra Redshift e Salesforce Data Cloud. Modifica le istruzioni come descritto di seguito per utilizzare invece Oracle e Tableau Cloud.

Segui dettagliatamente le istruzioni fornite in queste sezioni del post di blog:

- Creare un gruppo di sicurezza per il servizio di bilanciamento del carico di rete (in inglese)
- Creare un gruppo di destinazione (in inglese)
- Creare un servizio di bilanciamento del carico (in inglese)

Quindi, nella sezione “Creare un servizio endpoint” (in inglese) del post di blog:

- Invece delle fasi da 9 a 12, segui le istruzioni nella sezione [Informazioni di Tableau Cloud per il provider dei dati](#private-connect-info-for-data-provider) riportata sopra per ottenere l’IAM ARN.
- Nella fase 14, quando aggiungi entità consentite al servizio endpoint, utilizza l’IAM ARN al posto dell’ID entità.
- Nella fase 15, prendi nota del nome del servizio endpoint.
- Per la fase 17 e le successive configura la connessione privata in Tableau Cloud come descritto in [Configurazione di una connessione privata: Tableau Cloud](https://help.tableau.com/v0.0/online/it-it/private_connect_setup_tableau_cloud.htm).