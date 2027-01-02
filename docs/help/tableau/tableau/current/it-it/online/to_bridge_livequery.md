---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 37cf714a865fc2c4220cc7e7727a1f859712be9498bbf0ffe6a50cc9e487525d
title: Pubblicare un’origine dati in una rete privata con una connessioni live
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/to_bridge_livequery.md
canonical_url: https://help.tableau.com/current/online/it-it/to_bridge_livequery.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6ae4408cfb0297d2c73aa3357bc5e54f4b71d63a7c37102e08cd0084eb9f7f3d
description: Publish a private network data source with a live connection using Bridge.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Pubblicare un’origine dati in una rete privata con una connessioni live

In questo argomento viene descritto come il proprietario di un’origine dati può pubblicare un’origine dati che usa una connessione live a dati in una rete privata. Le origini dati che si connettono a una rete privata (incluso un cloud privato) si basano su Tableau Bridge. Le attività descritte in questo argomento presuppongono che Bridge sia già stato configurato e venga gestito dall’amministratore del sito.

- Bridge supporta l’aggiornamento dei dati per le origini dati incorporate nelle cartelle di lavoro. Per pubblicare una cartella di lavoro con origini dati incorporate, consulta [Utilizzare origini dati incorporate](https://help.tableau.com/current/online/it-it/to_bridge_eds.htm).
- Per pubblicare un’origine dati basata su cloud privato che utilizza una connessione live, consulta [Connettersi ai dati in cloud privato](https://help.tableau.com/current/online/it-it/to_bridge_vpc.htm).
- Per pubblicare una connessione virtuale con una connessione live, consulta [Creare una connessione virtuale](https://help.tableau.com/current/online/it-it/dm_vconn_create_conn.htm##select-table-mode-live-or-extract).

## Pubblicare un’origine dati

La procedura seguente descrive come pubblicare un’origine dati che utilizza una connessione live. Per supportare le connessioni live alle origini dati che si connettono a dati in una rete privata, Bridge utilizza una funzionalità denominata query live. Per mantenere aggiornata l’origine dati, Bridge esegue una query direttamente sul database e restituisce i risultati della query da utilizzare nell’origine dati.

1. In Tableau Desktop crea l’origine dati.
2. Seleziona Server > Pubblica origine dati per avviare il processo di pubblicazione. Se non hai ancora effettuato l’accesso a Tableau Cloud, ti verrà richiesto di farlo.
3. Nella finestra di dialogo Pubblica origine dati in Tableau Cloud configura le varie opzioni per l’origine dati e assicurati di effettuare le seguenti operazioni:
    
    - In Autenticazione fai clic su Modifica e seleziona Password incorporata o Account Esegui come del server, a seconda dell’opzione visualizzata.
    - A seconda dei dati a cui è connessa l’origine dati o della configurazione dell’origine dati, la finestra di dialogo può pubblicare una connessione live per impostazione predefinita o fornire la possibilità di pubblicare una connessione live o un’estrazione. Se sono disponibili opzioni, seleziona Mantieni la connessione a un’origine dati live.
4. Fai clic sul pulsante Pubblica. Verrà aperta una finestra del browser in Tableau Cloud.
5. Nella finestra di dialogo Pubblicazione completata, fai clic sul pulsante Fine.