---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9670dfa9ce2c97825a42084d9ea250aab5b9e9581326c15ee0754606bfb6555b
title: Impostare l’accesso al Web authoring di un sito
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/web_author_enable.md
canonical_url: https://help.tableau.com/current/online/it-it/web_author_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3f7d5bba70ac182fede0d10180242b34b617ff287bbd35f6491e5c8f7a884995
description: Set a site's web authoring access and functionality on Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Impostare funzionalità e accesso all’authoring Web di un sito

Gli amministratori di Tableau Server possono specificare a livello di sito se consentire agli utenti di modificare le viste pubblicate nell’ambiente Web e configurare altre funzionalità di Web authoring.

Per impostazione predefinita, la funzionalità di Web authoring è abilitata per tutti i siti. Gli utenti con la funzionalità Modifica Web possono modificare le cartelle di lavoro direttamente sul server. Disattiva il Web authoring se desideri che gli utenti possano visualizzare e interagire con le cartelle di lavoro pubblicate senza apportare modifiche alle informazioni di base.

Nella procedura seguente viene descritto come impostare il Web authoring e altre funzionalità associate per un intero sito. Per un controllo più granulare sugli utenti che possono effettuare la modifica Web, puoi utilizzare progetti, gruppi e autorizzazioni. Consulta [Impostare l’accesso a modifica, salvataggio e download per contenuti](https://help.tableau.com/current/server/it-it/web_author_who.htm).

Per informazioni su come abilitare l’authoring per i flussi sul Web, consulta [Creare e interagire con i flussi sul Web](https://help.tableau.com/current/server/it-it/web_author_flows.htm).

## Attivare o disattivare il Web authoring di un sito

**Nota:** questa impostazione è disponibile solo per Tableau Server. Il Web authoring è abilitato per Tableau Cloud e non può essere disattivato.

1. In un browser Web accedi al server come amministratore e passa al sito in cui desideri attivare il Web authoring. In quel sito, fai clic su Impostazioni.
2. Nella sezione **Web authoring** seleziona Cartelle di lavoro. Consenti agli utenti di modificare le cartelle di lavoro nel browser. per abilitare la funzionalità.
    
    Deseleziona la casella di controllo per disattivare il Web authoring di quel sito.
    
    ![Rendi non modificabili le viste del tuo sito](/tableau/current/it-it/online/it-it/Img/web_author_disable4.png)
3. Se il sito è già in produzione e desideri che la modifica abbia effetto immediato, riavvia il server.
    
    In caso contrario, la modifica avrà effetto dopo la scadenza della sessione server o al momento dell’accesso degli utenti dopo la disconnessione.

### Note

- Quando attivi il Web authoring, verifica che nelle cartelle di lavoro o nelle viste appropriate sia inclusa la regola di autorizzazione per un utente o un gruppo alla **Modifica Web**.
- Se disattivi il Web authoring in un sito di produzione e non completi l’ultimo passaggio per riavviare il server, gli utenti potrebbero continuare ad accedere all’authoring finché la relativa sessione non scade o non avviene la disconnessione.

## Visualizzare i siti autorizzati al Web authoring

Per verificare quali siti consentono il Web authoring, seleziona Gestisci tutti i siti nel menu di selezione del sito in alto e quindi passa alla pagina Siti.

![La pagina Siti mostra quali siti consentono il Web authoring.](/tableau/current/it-it/online/it-it/Img/web_author_disable3.png)

## Informazioni sui join tra database

Per migliorare le prestazioni per i join tra database, Tableau ora deciderà per impostazione predefinita se eseguire i join all'interno di Tableau tramite Hyper oppure spostare i dati nel database live connesso come tabella temporanea ed eseguire i join da lì.

L'opzione in Impostazioni per ciascun sito per configurare i join tra database è ancora visibile, ma non può più essere modificata rispetto all'impostazione predefinita.

![Impostazione dei join tra database con opzioni per eseguire sempre i join nel database o lasciare che Tableau decida dove creare il join.](/tableau/current/it-it/online/it-it/Img/cross_database_join_web_setting.png)

Per maggiori informazioni, consulta [Migliorare le prestazioni per i join tra database](https://help.tableau.com/current/pro/desktop/it-it/joining_tables.htm#cross_dbase_joins_perf).