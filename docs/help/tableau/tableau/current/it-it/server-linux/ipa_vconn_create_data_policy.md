---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 80cd40aac7704dc2dd4331b5e1e4450ca8d219ba0276d3975626150ab69d2608
title: Creare e testare i criteri dati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/ipa_vconn_create_data_policy.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/ipa_vconn_create_data_policy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 608993b14728a336f0fcca5eef5c8d53342d19ef2995e2686e4bfb4e12736b16
description: Quick help on creating and testing data policies in a virtual connection.
products:
  - Tableau Data Management
---
[Passa al contenuto principale](#main-content)

# Creare e testare i criteri dati

Utilizza un criterio dati per filtrare i dati in qualsiasi vista, origine dati o flusso che utilizza la connessione virtuale. Utilizza una colonna in una tabella dei criteri o una tabella dei diritti per filtrare solo i dati che un utente è autorizzato a visualizzare.

- **Tabella dei criteri**: le tabelle che vengono filtrate.
- **Colonna del criterio**: colonna utilizzata per filtrare i dati.
- **Tabella dei diritti**: una tabella che include una colonna che è possibile utilizzare per filtrare i dati. Utilizzabile quando le tabelle dei criteri non includono una colonna del criterio.

Aggiungere tabelle al criterio

Per creare un criterio dati:

1. Clic ![Pulsante Crea nuovo criterio](/tableau/current/it-it/server-linux/it-it/Img/ipa_Create_New_Policy_btn.png)
2. Fai clic sul nome predefinito nella scheda per rinominare il criterio.
3. Fai doppio clic sul nome della tabella nel riquadro sinistro per aggiungere le tabelle al criterio dati.

[Leggi l’intero argomento](https://help.tableau.com/current/server-linux/it-it/dm_vconn_create_conn.htm#select-tables-to-include-in-the-connection)

Eseguire il mapping delle colonne delle tabelle

Per ogni tabella dei criteri, mappa una colonna nella tabella dei criteri a una colonna del criterio o a una tabella dei diritti.

### Eseguire il mapping a una colonna del criterio

1. Fai clic su ![Pulsante Aggiungi colonna alla mappa.](/tableau/current/it-it/server-linux/it-it/Img/ipa_vconn_add_col_map_btn.png) per aggiungere una o più colonne da utilizzare per filtrare i dati.
2. Assegna un nome alla colonna del criterio. Utilizzerai questo nome nella condizione del criterio.
3. Per ogni tabella dei criteri, utilizza il menu a discesa per selezionare la colonna della tabella che corrisponde alla colonna del criterio.
4. Ripeti questo processo per tutte le colonne del criterio che desideri utilizzare nella condizione del criterio.

**Clip rapida:** mappa una colonna di una tabella a una colonna del criterio e scrivi una condizione del criterio per un criterio dati che filtra le fatture per addetto alle vendite.

Your browser does not support the video tag.

[Leggi l’intero argomento](https://help.tableau.com/current/server-linux/it-it/dm_vconn_create_rlspolicy.htm#filter-with-a-policy-column-from-a-policy-table)

### Eseguire il mapping a una tabella dei diritti

1. Seleziona la tabella dei diritti, trascinala a destra e rilasciala su Aggiungi come tabella dei diritti. Puoi utilizzare una tabella da qualsiasi connessione o database come tabella dei diritti centrale che protegge le tabelle in molti altri database.
2. Per ogni tabella dei criteri, fai clic sul menu a discesa e seleziona le colonne per mappare la tabella del criterio alla tabella dei diritti.

**Clip rapida:** mappa una tabella dei diritti (con le colonne EmployeeId e Full Name) alle colonne della tabella dei criteri e scrivi una condizione del criterio per il criterio dati.

Your browser does not support the video tag.

[Leggi l’intero argomento](https://help.tableau.com/current/server-linux/it-it/dm_vconn_create_rlspolicy.htm#filter-with-policy-column-from-an-entitlement-table)

Scrivere una condizione del criterio

Una condizione del criterio è un calcolo che spesso utilizza una funzione utente per definire l’accesso a livello di riga. Maggiori informazioni sulle [funzioni utente](https://help.tableau.com/current/pro/desktop/it-it/functions_functions_user.htm) nella Guida online.

Una condizione del criterio:

- È necessaria in un criterio dati.
- Deve essere valutata come True o False.
- Mostra le righe quando la condizione del criterio è True.

Esempio:

`FULLNAME() = [EmployeeName]`

[Leggi l’intero argomento](https://help.tableau.com/current/server-linux/it-it/dm_vconn_create_rlspolicy.htm#write-a-policy-condition)

Testa il criterio dati utilizzando Anteprima come utente

Testa il criterio per vedere i dati come verranno visualizzati dall’utente e assicurati che il criterio funzioni come previsto.

1. Seleziona una tabella.
2. Nella sezione Dettagli tabella seleziona ![Casella di controllo con etichetta “Con criterio applicato”.](/tableau/current/it-it/server-linux/it-it/Img/ipa_vconns_with_policy_applied.png)
3. Fai clic su Anteprima come utente, quindi seleziona un gruppo (facoltativo) e un utente.
4. Verifica che il criterio mostri i dati corretti per l’utente nei dettagli della tabella.
5. Ripeti l’operazione per altri utenti in base alle esigenze.

[Leggi l’intero argomento](https://help.tableau.com/current/server-linux/it-it/dm_vconn_test_preview.htm)

Pubblica la connessione e imposta le autorizzazioni

### Salvare una bozza o pubblicare una connessione

La connessione viene salvata automaticamente come bozza mentre lavori. Puoi salvare manualmente la bozza facendo clic su ![Icona Salva](/tableau/current/it-it/server-linux/it-it/Img/ipa_Save_16px_medium.png).

Per condividere una nuova connessione virtuale con altri utenti, devi pubblicarla.

1. Fai clic su ![Pulsante Pubblica](/tableau/current/it-it/server-linux/it-it/Img/ipa_vconn_publish_btn.png) nell’angolo superiore destro dell’editor.
2. Digita un nome per la connessione nel campo Nome.
3. Seleziona un progetto in cui salvare la connessione.
4. Clic ![Pulsante Pubblica](/tableau/current/it-it/server-linux/it-it/Img/ipa_vconn_publish_btn.png)

Quando modifichi una connessione esistente, questa rimane disponibile per gli utenti nello stato di pubblicazione corrente.

- Per salvare gli aggiornamenti in una bozza, fai clic su ![Icona Salva](/tableau/current/it-it/server-linux/it-it/Img/ipa_Save_16px_medium.png).
- Per rendere disponibile agli utenti la connessione aggiornata, fai clic su ![Pulsante Pubblica](/tableau/current/it-it/server-linux/it-it/Img/ipa_vconn_publish_btn.png)

### Impostare le autorizzazioni in modo che altri utenti possano utilizzare la connessione

Hai pubblicato la connessione e sei pronto per consentire ad altri utenti di utilizzarla. A tale scopo, imposta la funzionalità Connetti su Consentito.

1. Passa alla connessione virtuale.
2. Apri il menu Azioni (...) e fai clic su Autorizzazioni.
3. Seleziona la casella sotto l’icona Connetti in modo che la connessione sia consentita per tutti gli utenti.
    
    ![Casella di controllo della funzionalità Connetti in Regole di autorizzazione](/tableau/current/it-it/server-linux/it-it/Img/ipa_vconn_connect_capability.png)
4. Fai clic su Salva.

[Leggi l’argomento su pubblicazione e autorizzazioni](https://help.tableau.com/current/server-linux/it-it/dm_vconn_publish_save.htm)

## Attività correlate

[Informazioni sull’editor delle connessioni virtuali](https://help.tableau.com/current/server-linux/it-it/ipa_vconn_about_editor.htm)

[Aggiungere tabelle alla connessione](https://help.tableau.com/current/server-linux/it-it/ipa_vconn_add_tables.htm)

[Informazioni sui criteri dati](https://help.tableau.com/current/server-linux/it-it/ipa_vconn_about_data_policy.htm)

Non trovi quello che ti serve?

Consulta [tutta la Guida di Tableau](https://www.tableau.com/it-it/support/help) online