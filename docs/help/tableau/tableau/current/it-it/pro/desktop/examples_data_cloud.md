---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c204a73c16747d77d1f5817568a3986063d65b7f9fd76b8fbbac8419df3d9481
title: Salesforce Data 360
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_data_cloud.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f51a954cc5ce9eff3b001ad7aa35cbe3a4c1e517fd97de1cdbc0d4047856052a
description: Connect Tableau to Salesforce Data 360 (formerly Data Cloud) and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Data Cloud
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Salesforce Data 360

> [!WARNING]
> 
> A partire dal 14 ottobre 2025, Data Cloud è stato ribattezzato Data 360. Durante la transizione potresti riscontrare ancora riferimenti a Data Cloud nell’applicazione e nella documentazione. Anche se il nome è cambiato, la funzionalità e i contenuti rimangono invariati.

Il connettore Salesforce Data Cloud è stato rilasciato con Tableau Desktop 2023.2.Questo connettore collega in modo semplice e rapido Tableau a Data Cloud ed è disponibile per Tableau Desktop, Tableau Cloud, Tableau Server e Tableau Prep.Rispetto al precedente connettore CDP, il connettore Salesforce Data Cloud è più facile da usare, mostra le etichette degli oggetti anziché i nomi API ed è basato su query accelerate.

**Nota:** Data Cloud era precedentemente denominato Customer Data Platform (CDP).Il connettore Customer Data Platform è stato deprecato nell'ottobre 2023, non è più disponibile per le nuove connessioni in Tableau Desktop 2024.2 ed è stato rimosso completamente da Tableau Desktop 2024.3 e successive.Le risorse esistenti che utilizzano il connettore CDP devono essere ricreate utilizzando il connettore Salesforce Data Cloud.

Se utilizzi Tableau Desktop 2023.1 o versioni precedenti, consulta [Tableau Desktop (versione 2023.1 e precedenti)](#Tableau).

## Tableau Desktop (versione 2023.2 e successive)

Completa le seguenti fasi per eseguire la connessione a Salesforce Data 360.

1. Seleziona il menu Dati, quindi Nuova origine dati.Se hai appena avviato Tableau Desktop, ignora questa fase.
2. Nel riquadro Connetti, sotto la sezione A un server, seleziona Salesforce Data Cloud.
3. Accedi e consenti l’accesso quando richiesto.
4. Seleziona lo spazio dati.Gli spazi dati rappresentano una segregazione logica dei dati in Data Cloud.Gli spazi dati non esistevano prima della versione di Salesforce di giugno 2023.
5. Se utilizzi Tableau Desktop 2024.1 o versione successiva, utilizza Oggetto per filtrare in base al tipo di oggetto Data Cloud oppure seleziona Tutti gli oggetti.

## Tableau Desktop (versione 2023.1 e precedenti)

> [!WARNING]
> 
> **Avviso:** il connettore Customer Data Platform (CDP) è stato deprecato nell'ottobre 2023, non è più disponibile per le nuove connessioni in Tableau Desktop 2024.2 ed è stato rimosso completamente da Tableau Desktop 2024.3 e successive.Le risorse esistenti che utilizzano il connettore CDP devono essere ricreate utilizzando il connettore Salesforce Data Cloud.

### Fase 1. Installare il driver JDBC di Salesforce Data Cloud

**Nota:** la versione 2023.1 per Tableau Desktop è compatibile solo con il driver JDBC versione 18 e successive.

1. Scarica il driver JDBC più recente (file Salesforce-CDP-jdbc-\[versione\].jar) dal sito GitHub di Salesforce CDP: [Salesforce-CDP-jdbc](https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases) .
2. Sposta il file Salesforce-CDP-jdbc-\[versione\].jar scaricato nel percorso seguente:

- Windows: `C:\Program Files\Tableau\Drivers`
- macOS: `/Users/[user]/Library/Tableau/Drivers`

**Nota:** mostra le cartelle per visualizzarle.

### Fase 2. Abilitare l’accesso da Tableau a Salesforce

Tableau sfrutta la funzionalità “App connessa” per stabilire una connessione a Salesforce.L’accesso è limitato agli utenti Salesforce assegnati a insiemi di autorizzazioni o profili specifici quando Salesforce viene configurato come descritto in [Come controllare l’accesso da Tableau in Salesforce](https://help.salesforce.com/s/articleView?id=004691758&type=1) (in inglese) nella Knowledge Base di Salesforce.

### Fase 3. Connettersi a Salesforce Data 360 in Tableau Desktop

1. Avvia Tableau Desktop (2021.1 e versioni successive).
2. Vai a Connetti,A un server e seleziona Salesforce CDP.
3. Nella finestra di dialogo Salesforce CDP, verifica che _OAuth_ sia selezionato nella sezione Autenticazione e che _https://login.salesforce.com_ sia selezionato nella sezione URL dell’istanza OAuth.
4. Seleziona Accedi per aprire un riquadro in un browser web.
5. Accedi a Salesforce con il tuo nome utente e la password.
6. Seleziona Consenti.
7. Chiudi il riquadro del browser.

Tableau Desktop è ora connesso a Salesforce Data 360 e puoi eseguire le operazioni di Tableau.

## Tableau Cloud e Tableau Server

La connessione tramite il Web authoring di Tableau Cloud è simile a quella in Tableau Desktop.

- **Tableau Cloud:**[Connettere il Web authoring di Tableau Cloud a Data Cloud](https://help.tableau.com/current/online/it-it/config_oauth_sfdc_cdp_online.htm)

Tableau Server richiede una configurazione aggiuntiva.Utilizza i seguenti collegamenti per saperne di più.

- **Tableau Server (Windows)**: [Connettere Tableau Server a Data Cloud](https://help.tableau.com/current/server/it-it/config_oauth_sfdc_cdp.htm)
- **Tableau Server (Linux)**: [Connettere Tableau Server a Data Cloud](https://help.tableau.com/current/server-linux/it-it/config_oauth_sfdc_cdp.htm)

## Fasi successive

### Utilizzare gli acceleratori per informazioni rapide sui dati

Puoi visualizzare rapidamente i tuoi dati utilizzando gli acceleratori.Gli acceleratori Tableau sono dashboard preconfigurate che ti aiutano a iniziare rapidamente l’analisi dei dati.Realizzati su misura per applicazioni di settori e aziende specifiche.Gli acceleratori sono realizzati con dati campione che è possibile sostituire con i tuoi dati, per consentirti di scoprire informazioni dettagliate con una configurazione minima.Gli acceleratori sono disponibili su [Tableau Exchange](https://exchange.tableau.com/).Per ulteriori informazioni sugli acceleratori, consulta [Utilizzare gli acceleratori per visualizzare rapidamente i dati](https://help.tableau.com/current/online/it-it/accelerators.htm).Ti consigliamo di provare alcuni dei seguenti acceleratori Salesforce Data Cloud.

#### Acceleratore di risoluzione identità di Salesforce Data Cloud

Puoi utilizzare l’acceleratore di risoluzione identità per scoprire come funziona la risoluzione dell’identità in Salesforce Data Cloud per la tua azienda.Puoi visualizzare le origini inserite, il modo in cui contribuiscono a individui unificati e la loro composizione.Per maggiori informazioni, consulta [Risoluzione identità in Salesforce Data Cloud](https://exchange.tableau.com/it-it/products/624).

#### Acceleratore Campagne di marketing e-mail Salesforce Data Cloud

Con l’acceleratore Campagne di marketing e-mail CDP puoi monitorare l’efficienza delle tue campagne e-mail in tutte le fasi.Puoi esplorare le campagne con la conversione più elevata, le tendenze delle e-mail nel tempo e altro ancora.Per maggiori informazioni, consulta [Campagne di marketing e-mail Salesforce Data Cloud](https://exchange.tableau.com/it-it/products/688).

#### Acceleratore Coinvolgimento del cliente Salesforce Data Cloud

Questo acceleratore è una dashboard esplorativa completa che fornisce ai team di marketing e delle vendite una vista olistica del livello di coinvolgimento dei clienti tra i seguenti canali.

- Vendite
- E-mail
- Messaggi (SMS)
- Sito web
- Notifiche push

L’acceleratore aiuta questi team a selezionare i canali più adatti per interagire con il cliente, sviluppare messaggistica pertinente e creare esperienze del cliente positive per aumentare la fidelizzazione.Per maggiori informazioni, consulta [Coinvolgimento del cliente Salesforce Data Cloud](https://exchange.tableau.com/it-it/products/727).

### Vedi anche:

- Guida di Salesforce: [Connessione di Tableau in Data Cloud](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=it)
- Guida di Salesforce: [Utilizzo dei dati di Data Cloud in Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=it)