---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eca71cb8e611a07b64e512b1ba0b842c3dada2ac72915d588cf9238d88a598d0
title: Installare Bridge
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/to_bridge_install.md
canonical_url: https://help.tableau.com/current/online/it-it/to_bridge_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 658c4a1523d763161cb224e29038c9cc5ac8ab5ee780717ea25d616adedffc1f
description: Install Tableau Bridge for use with Tableau Cloud.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Installare Bridge

Tableau Bridge è un software che è possibile installare e utilizzare in combinazione con Tableau Cloud. Installa sempre la versione più recente di Bridge per sfruttare gli aggiornamenti più recenti per la sicurezza e le funzionalità.

Tableau Bridge è disponibile per installazioni Windows e contenitori Linux per Docker.

**Nota**: il supporto per i token di aggiornamento monouso (talvolta chiamati token di aggiornamento graduale o rotazione dei token di aggiornamento) per le connessioni OAuth è stato aggiunto in Tableau Cloud con la versione 2025.2 (estate 2025) e in Tableau Server con la versione 2025.3 se supportato dall’IdP del provider dell’origine dati. Questi non sono ancora supportati per le connessioni Tableau Bridge a Tableau Cloud. Se utilizzi la configurazione OAuth esterna per la connessione, consulta la documentazione relativa alla [configurazione e all’utilizzo di OAuth](https://tableau.github.io/connector-plugin-sdk/docs/oauth "Documentazione sulla configurazione di OAuth") in GitHub per maggiori informazioni.

## Prima di installare Bridge

Non è necessario un codice prodotto per utilizzare Bridge. L’uso di Bridge è soggetto al Contratto di licenza con l’utente finale (EULA). Gli utenti di Bridge devono essere utenti autorizzati di Tableau Cloud.

Trovi tutte le versioni disponibili nella pagina Download dei prodotti e note sulle versioni di [Tableau Bridge](https://www.tableau.com/it-it/support/releases/bridge).

### Accesso alla rete

Poiché Bridge facilita le connessioni tra i dati in una rete privata e Tableau Cloud, richiede la possibilità di effettuare connessioni in uscita tramite Internet. Dopo la connessione in uscita iniziale, la comunicazione è bidirezionale.

#### Porte richieste

Tableau Bridge utilizza la porta 443 per effettuare richieste Internet in uscita a Tableau Cloud e la porta 80 per la convalida del certificato.

### Tableau con MFA

Bridge supporta l’autenticazione a più fattori (MFA). Per maggiori informazioni su Tableau con MFA, consulta [Informazioni sull’autenticazione a più fattori e Tableau Cloud](https://help.tableau.com/current/online/it-it/security_auth.htm#mfa_requirement).

### Driver del database

Bridge utilizza i connettori Tableau per connettersi a database diversi al fine di mantenere l’aggiornamento dei dati. Alcuni di questi connettori richiedono driver per comunicare con i database.

Per ottenere i driver per i connettori supportati dal client, visita la pagina di [download dei driver](http://www.tableau.com/it-it/support/drivers) sul sito Web di Tableau. Assicurati di filtrare l’elenco in base al sistema operativo e di utilizzare le istruzioni elencate per l’origine dati.

## Altri articoli in questa sezione