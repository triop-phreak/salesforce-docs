---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 443196cd3ac1e0a802fbc35e39e3dff3fd4999815afe9bf28172bdc0874a764b
title: Private Connect in uscita per Palantir
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/private_connect_setup_aws_palantir.md
canonical_url: https://help.tableau.com/current/online/it-it/private_connect_setup_aws_palantir.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f448b18fbafcfa52db68a630fbc3d4e9560d51d6f575e06094090779d3c56917
description: Set up a private connection for Palantir in Tableau Cloud.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Private Connect in uscita per Palantir

In questo argomento sono trattate informazioni di configurazione specifiche del provider di dati. Per informazioni generali sulla configurazione di una connessione privata, consulta [Private Connect in uscita](https://help.tableau.com/current/online/it-it/private_connect_setup_overview.htm), mentre le informazioni sulla configurazione dell'endpoint di Tableau Cloud sono disponibili in [Configurazione di una connessione privata in uscita: Tableau Cloud](https://help.tableau.com/current/online/it-it/private_connect_setup_tableau_cloud.htm).

## Prerequisiti

- **Hai accesso a un rappresentante Palantir** per le attività di configurazione di Palantir.
- **Disponi di un dominio personalizzato con Palantir.** Per ulteriori informazioni, chiedi al tuo rappresentante Palantir come ottenere un dominio personalizzato e consulta la documentazione di Palantir su come [configurare domini e certificati](https://www.palantir.com/docs/foundry/administration/configure-domains-and-certificates).
- **Il routing del dominio personalizzato è configurato in Tableau Cloud.** Per avviare il routing del dominio personalizzato, fornisci il dominio personalizzato del prerequisito precedente al responsabile Customer Success di Tableau. La configurazione lato Tableau dipende dalla pianificazione di rilascio del prodotto e richiede da 2 a 8 settimane, a seconda del tempo che manca alla versione successiva.

## Informazioni di Tableau Cloud per il provider dei dati

Il tuo rappresentante Palantir gestisce la configurazione della connessione privata per conto di Palantir. Devi conoscere l’IAM ARN e il numero di account AWS per Tableau che Palantir deve aggiungere all’elenco consentiti. È inoltre necessario il dominio personalizzato definito nei prerequisiti.

### IAM ARN

Per ottenere l’IAM ARN:

1. Accedi a Tableau Cloud Manager (TCM).
2. Vai a Impostazioni.
3. Seleziona la scheda Private Connect.
4. Espandi le regioni IAM e ARN.
5. Individua la regione per il tuo sito Tableau Cloud.
6. Nel menu Azioni (...), seleziona Copia IAM ARN.

### Numero di account

Palantir deve consentire la connessione di uno specifico numero di account AWS. Non si tratta del numero di account nell’IAM ARN. Rivolgiti al Customer Success Manager di Tableau per ottenere questo numero di account.

## Informazioni del provider dei dati per Tableau Cloud

Una volta completata la configurazione da parte di Palantir, il tuo rappresentante Palantir ti fornirà l’indirizzo dell’endpoint. Utilizza l’indirizzo dell’endpoint come nome del servizio endpoint nella finestra di dialogo Crea connessione privata di Tableau Cloud. Per maggiori informazioni, consulta [Configurazione di una connessione privata in uscita: Tableau Cloud](https://help.tableau.com/current/online/it-it/private_connect_setup_tableau_cloud.htm).