---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5fe2f67ac9dd155321eba17b112b8a9fc7c3eb8ca5e69ecc95ff9a64f12726ef
title: Private Connect
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/private_connect.md
canonical_url: https://help.tableau.com/current/online/it-it/private_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4ae361f7af07f08c546f2238b6a699a0d8cde6118fb2715295a5bf669aa3c289
description: Understand Private Connect for AWS, providing secure private connections to data.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Private Connect

Private Connect utilizza AWS PrivateLink per offrire connessioni sicure, private e dedicate tra gli ambienti di rete e Tableau Cloud. Instradando il traffico interamente verso uno spazio di indirizzi privato, i dati non attraversano mai la rete Internet pubblica. Questo isolamento della rete consente di soddisfare rigorosi criteri di sicurezza e normative di conformità come GDPR, HIPAA e CCPA.

## Private Connect in uscita

Private Connect in uscita consente agli utenti di connettersi in modo sicuro da Tableau Cloud ai provider di dati ospitati nel cloud. Limita il traffico dati alle reti private e può semplificare l’architettura eliminando la necessità di utilizzare altri strumenti come Tableau Bridge. Una volta definito, gli utenti Creator utilizzano semplicemente uno speciale indirizzo di connessione esattamente come farebbero con una connessione standard a un database.

Per maggiori informazioni, consulta [Private Connect in uscita](https://help.tableau.com/current/online/it-it/private_connect_setup_overview.htm).

## Private Connect in entrata

Private Connect in entrata protegge il traffico tra la rete dell’organizzazione e Tableau Cloud. Supporta le interazioni standard attraverso una connessione privata, inclusi l’accesso tramite browser Web, la pubblicazione Tableau Desktop, le connessioni a Tableau Bridge e le chiamate API. In questo modo i dati analitici, le sessioni utente e le pagine di accesso risultano completamente isolati dal Web pubblico.

Per maggiori informazioni, consulta [Private Connect in entrata](https://help.tableau.com/current/online/it-it/private_connect_inbound.htm).

## Altri articoli in questa sezione