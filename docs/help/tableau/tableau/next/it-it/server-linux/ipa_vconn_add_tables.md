---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 565aac850044163e552c22f8ee07b0f922f981c1b47d1bbd1705ae31bce3a05a
title: Aggiungere tabelle alla connessione
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/ipa_vconn_add_tables.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/ipa_vconn_add_tables.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dad5dc1bb5e887c4c13ac6f534a8249fbb3b7946b23850ed155ee371400cd8d8
description: Quick help on adding tables to a virtual connection and setting table mode.
products:
  - Tableau Data Management
---
[Passa al contenuto principale](#main-content)

# Aggiungere tabelle alla connessione

Nella scheda Tabelle:

Aggiungere tabelle alla connessione

**Aggiungere tabelle**

Scegli un’opzione:

- A sinistra, in **Tabelle**, fai doppio clic sui nomi di tabella o selezionale e trascinale nel riquadro **Tabelle** a destra. Includi una tabella dei diritti, se ne stai utilizzando una.
- Seleziona ![Nuovo pulsante SQL personalizzato](/tableau/next/it-it/server-linux/it-it/Img/ipa_New_Custom_SQL_btn.png) per creare uno schema di tabella personalizzato oppure seleziona Converti in SQL personalizzato in una tabella esistente e utilizzalo come punto di partenza per SQL personalizzato.

Seleziona ![Icona di aggiornamento dei dati nella barra degli strumenti dell’editor delle connessioni virtuali](/tableau/next/it-it/server-linux/it-it/Img/ipa_vconns_refresh_icon.png)per ottenere i dati più recenti dal database per tutte le connessioni.

**Visualizzare e modificare i dettagli delle tabelle**

1. Seleziona una tabella nella scheda Tabelle.
2. Nella sezione Dettagli tabella seleziona un valore di colonna per apportare modifiche come nascondere o rinominare una colonna o modificare il tipo di dati.

Selezionare la modalità Live o Estrazione per le tabelle

Imposta le singole tabelle sulla modalità Live o Estrazione:

- Solo live: le query vengono eseguite direttamente dal database (impostazione predefinita).
- Solo estrazione: le tabelle vengono estratte e salvate in Tableau.

In Tabelle seleziona la tabella o le tabelle per cui cambiare la modalità e seleziona Azioni e Cambia in Live o Cambia in Estrazione.

- Seleziona Crea estrazioni in sospeso per creare estrazioni o Aggiorna tutte le estrazioni per aggiornarle dopo la creazione.
- Seleziona il menu delle azioni (...) della tabella > Impostazioni estrazione per configurare l’estrazione per l’aggiornamento incrementale.
- Pianifica gli aggiornamenti dell’estrazione nella pagina della connessione virtuale dopo aver pubblicato la connessione.  
    [Leggi l’argomento sulla pianificazione dell’estrazione](https://help.tableau.com/current/server-linux/it-it/dm_vconn_extract.htm)

Impostare lo stato di visibilità della tabella

Utilizza l’interruttore Visibilità per mostrare o nascondere le tabelle agli utenti.

![Il segno di spunta indica che i dati sono mostrati](/tableau/next/it-it/server-linux/it-it/Img/ipa_vconn_check_mark_show.png) Gli utenti possono visualizzare i dati della tabella. Crea un criterio per stabilire quali dati possono essere visualizzati dagli utenti. Per impostazione predefinita, i dati sono visibili.

![X indica che i dati sono nascosti](/tableau/next/it-it/server-linux/it-it/Img/ipa_vconn_x_hide.png) Gli utenti non possono visualizzare i dati della tabella. Puoi utilizzare le tabelle nascoste in un criterio dati e come tabella dei diritti.

Visualizzare i dettagli delle tabelle

Seleziona una tabella nella parte superiore della scheda Tabelle per visualizzarne i dettagli di seguito.

Cambia le informazioni della tabella visualizzate utilizzando queste icone:

![L’icona del tag rappresenta il tipo di dati della colonna.](/tableau/next/it-it/server-linux/it-it/Img/ipa_Tag_16px_medium.png) Tipo di dati per ogni colonna.

![L’icona della tabella rappresenta i dati di esempio della colonna.](/tableau/next/it-it/server-linux/it-it/Img/ipa_Table_16px_medium.png) Dati di esempio per ogni colonna.

![L’icona del profilo rappresenta l’intervallo di valori della colonna.](/tableau/next/it-it/server-linux/it-it/Img/ipa_Panes_show_16px_medium.png) Intervallo di valori in un istogramma per ogni colonna selezionata.

**Clip rapida**: visualizza i dettagli delle tabelle.

Your browser does not support the video tag.

Visualizza le chiavi collegate selezionando ![icona della tabella](/tableau/next/it-it/server-linux/it-it/Img/ipa_Table_16px_medium.png) per vedere quali colonne sono collegate ad altre tabelle. Le chiavi collegate sono visualizzate solo quando i database contengono informazioni sulla chiave primaria ed esterna.

Pubblica la connessione e imposta le autorizzazioni

### Salvare una bozza o pubblicare una connessione

La connessione viene salvata automaticamente come bozza mentre lavori. Puoi salvare manualmente la bozza facendo clic su ![Icona Salva](/tableau/next/it-it/server-linux/it-it/Img/ipa_Save_16px_medium.png).

Per condividere una nuova connessione virtuale con altri utenti, devi pubblicarla.

1. Fai clic su ![Pulsante Pubblica](/tableau/next/it-it/server-linux/it-it/Img/ipa_vconn_publish_btn.png) nell’angolo superiore destro dell’editor.
2. Digita un nome per la connessione nel campo Nome.
3. Seleziona un progetto in cui salvare la connessione.
4. Clic ![Pulsante Pubblica](/tableau/next/it-it/server-linux/it-it/Img/ipa_vconn_publish_btn.png)

Quando modifichi una connessione esistente, questa rimane disponibile per gli utenti nello stato di pubblicazione corrente.

- Per salvare gli aggiornamenti in una bozza, fai clic su ![Icona Salva](/tableau/next/it-it/server-linux/it-it/Img/ipa_Save_16px_medium.png).
- Per rendere disponibile agli utenti la connessione aggiornata, fai clic su ![Pulsante Pubblica](/tableau/next/it-it/server-linux/it-it/Img/ipa_vconn_publish_btn.png)

### Impostare le autorizzazioni in modo che altri utenti possano utilizzare la connessione

Hai pubblicato la connessione e sei pronto per consentire ad altri utenti di utilizzarla. A tale scopo, imposta la funzionalità Connetti su Consentito.

1. Passa alla connessione virtuale.
2. Apri il menu Azioni (...) e fai clic su Autorizzazioni.
3. Seleziona la casella sotto l’icona Connetti in modo che la connessione sia consentita per tutti gli utenti.
    
    ![Casella di controllo della funzionalità Connetti in Regole di autorizzazione](/tableau/next/it-it/server-linux/it-it/Img/ipa_vconn_connect_capability.png)
4. Fai clic su Salva.

[Leggi l’argomento su pubblicazione e autorizzazioni](https://help.tableau.com/current/server-linux/it-it/dm_vconn_publish_save.htm)

[Leggi l’argomento sulle connessioni virtuali](https://help.tableau.com/current/server-linux/it-it/dm_vconn_create_conn.htm)

## Attività correlate

[Informazioni sull’editor delle connessioni virtuali](https://help.tableau.com/v0.0/server-linux/it-it/ipa_vconn_about_editor.htm)

[Informazioni sui criteri dati](https://help.tableau.com/v0.0/server-linux/it-it/ipa_vconn_about_data_policy.htm)

[Creare e testare i criteri dati](https://help.tableau.com/v0.0/server-linux/it-it/ipa_vconn_create_data_policy.htm)

Non trovi quello che ti serve?

Consulta [tutta la Guida di Tableau](https://www.tableau.com/it-it/support/help) online