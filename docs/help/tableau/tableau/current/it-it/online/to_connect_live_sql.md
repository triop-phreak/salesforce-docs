---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f71b477628b1f8c67f710ca7ae9b624d94dc41bd9d475f19a014cd75e7aa3af9
title: "Tableau Cloud: consentire connessioni live ai dati basati su SQL nel cloud"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/to_connect_live_sql.md
canonical_url: https://help.tableau.com/current/online/it-it/to_connect_live_sql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: caf14679de39d80cc737a9f12a1ae1bd6ec1eb5d81d1ac2b31f34535b8bf9995
description: Allow live connections to SQL-based cloud data on Tableau Cloud.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Consentire connessioni live ai dati in hosting in una piattaforma cloud

Sono disponibili numerose opzioni per gestire i dati sottostanti alle cartelle di lavoro di Tableau Cloud. Puoi scegliere come mantenere aggiornati i dati in base alle esigenze della tua azienda. A seconda dell'origine dati, è possibile sfruttare una connessione live oppure creare un'estrazione e definire una pianificazione delle estrazioni per mantenere i dati aggiornati. Puoi anche incorporare credenziali o richiedere agli utenti di fornire le credenziali per l’accesso ai dati quando aprono le viste che si collegano al contenuto.

Se gestisci dati relazionali su una piattaforma cloud, puoi utilizzare le connessioni live a tali dati quando pubblichi cartelle di lavoro e origini dati su Tableau Cloud. Quando utilizzi una connessione live, non è necessario pubblicare un’estrazione statica dei dati.

## Abilitare le connessioni crittografate

Per le origini dati sottostanti è possibile scegliere la crittografia delle connessioni tramite SSL. Puoi abilitare la crittografia SSL per le connessioni ai dati SQL ospitati quando crei la connessione in Tableau Desktop. Completa i seguenti passaggi per abilitare le connessioni crittografate.

> [!TIP]
> 
> **Suggerimento**: verifica che Tableau Cloud sia incluso nell’elenco autorizzato dei provider di dati.

1. In Tableau Desktop, connettersi ai dati.
2. Nella finestra di dialogo Connessione al server seleziona la casella di controllo Richiedi SSL .
3. Per PostgreSQL, le connessioni compatibili con SQL Server e altre connessioni che non dispongono di un’opzione per incorporare certificati nell’origine dati, fai clic su OK per terminare.
    
    Per alcune connessioni compatibili, il testo collegato viene visualizzato sotto la casella di controllo Richiedi SSL. Ciò indica che puoi specificare un file di certificato alternativo da utilizzare, ad esempio un certificato autofirmato.
4. (Facoltativo) Utilizza un certificato autofirmato o personalizzato di altro tipo per connetterti a questi dati tramite SSL.
    
    1. Seleziona il testo del collegamento visualizzato.
        
        ![](/tableau/current/it-it/online/it-it/Img/to_connect_live_sql1.png)
    2. Nella finestra di dialogo Configura e usa il certificato SSL, specificare il file **.pem** del certificato.
        
        Ad esempio, per le connessioni MySQL ai dati in hosting su Amazon RDS, puoi fare riferimento al file di certificato autofirmato di Amazon presente a [questo indirizzo](https://rds.amazonaws.com/doc/mysql-ssl-ca-cert.pem).

### Certificati non attendibili

Se utilizzi certificati non considerati attendibili da Tableau Cloud, ad esempio certificati autofirmati o certificati firmati dalla CA interna della tua azienda, potresti riscontrare problemi di connessione da Tableau Cloud. Prova una di queste soluzioni.

- Se il connettore consente di incorporare certificati personalizzati, utilizza questa funzionalità. (Questo è il metodo utilizzato nella sezione precedente)
- Ottieni nuovi certificati per il database che sono firmati da una CA pubblica attendibile.
- Usa [Tableau Bridge](https://help.tableau.com/current/online/it-it/to_sync_local_data.htm), che è il proxy di connessione di Tableau. Puoi configurare i certificati come attendibili sul computer che esegue Bridge utilizzando file TDC, file delle proprietà o installando i certificati nell’archivio attendibilità del sistema Windows.

### Connettori supportati

Fai riferimento alla scheda "Tableau Cloud" nell’argomento [Creator: connettersi ai dati sul web](https://help.tableau.com/current/online/it-it/creator_connect.htm#connector_list) per l’elenco dei connettori supportati.

Per maggiori informazioni sulle funzioni supportate tramite connettore, fai riferimento all’argomento relativo al connettore specifico nella sezione [Connettori supportati](https://help.tableau.com/current/pro/desktop/it-it/exampleconnections_overview.htm) della Guida per l’utente di Tableau.

**Nota**: non tutti i connettori di questo elenco sono supportati da Tableau Prep Conductor. Per visualizzare l’elenco dei connettori supportati, apri Tableau Prep Builder ed espandi il riquadro Connetti .

## Vedi anche

- [Esempi di connettori](https://help.tableau.com/current/pro/desktop/it-it/help.htm#exampleconnections_overview.htm) nella Guida di Tableau