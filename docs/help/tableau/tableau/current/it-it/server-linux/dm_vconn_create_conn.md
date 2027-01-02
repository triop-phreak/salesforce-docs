---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8360ba7429669979e732398c3eddb80fe616cf19f6a13dc8345688f4ee8cd474
title: Creare una connessione virtuale
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/dm_vconn_create_conn.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/dm_vconn_create_conn.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6c11c4fb7ce46db6328d1e1b0efe439462e0398eab4a71086721444252ddfe6d
description: Create a virtual connection to provide a shared, central access point to data with row-level security.
products:
  - Tableau Data Management
---
[Passa al contenuto principale](#main-content)

# Creare una connessione virtuale

Una connessione virtuale è un tipo di contenuto di Tableau che fornisce un punto di accesso centrale condivisibile ai dati e supporta la sicurezza a livello di riga a livello di connessione. La creazione di una connessione virtuale è un processo in più fasi. Questo argomento tratta la connessione ai dati da condividere e l’utilizzo della scheda Tabelle dell’editor delle connessioni virtuali.

## Connettersi ai dati

Per creare una connessione virtuale in Tableau Cloud o Tableau Server:

1. Nella pagina Home o Esplora fai clic su Nuovo > Connessione virtuale.
2. Nella finestra di dialogo Connetti ai dati, seleziona il connettore per i dati. Per un elenco dei connettori supportati per le connessioni virtuali, consulta [Creator: connettersi ai dati](https://help.tableau.com/current/pro/desktop/it-it/creator_connect.htm#connector_list) nella Guida di Tableau Desktop e Web Authoring.
3. Immetti le informazioni richieste. Le credenziali immesse vengono salvate nella connessione virtuale, quindi gli utenti della connessione non devono immettere le credenziali per connettersi ai dati.
4. Fai clic su Accedi se richiesto. Per aggiungere un’altra connessione, fai clic su ![Il segno più Aggiungi una connessione nell’editor di connessione virtuale](/tableau/current/it-it/server-linux/it-it/Img/ipa_vconns_add_connection_plus.png) e seleziona un connettore, inserisci le credenziali e accedi.

Una connessione virtuale può avere più connessioni. Ogni connessione accede a un database o file.

**Nota:** per Tableau Cloud, le connessioni virtuali che si connettono ai dati in una rete privata utilizzano Tableau Bridge per mantenere aggiornati i dati. Per informazioni sulla configurazione di Tableau Bridge, consulta [Configurare e gestire il pool di client Bridge](https://help.tableau.com/current/online/it-it/to_enable_bridge_live_connections.htm). Per informazioni sulle connessioni supportate, consulta [Connettività con Bridge](https://help.tableau.com/current/online/it-it/to_sync_local_data.htm).

## Aggiungi un’altra connessione

Se necessario, aggiungi un’altra connessione a una connessione virtuale e connettiti a più di un database facendo clic su ![Il segno più Aggiungi una connessione nell’editor di connessione virtuale](/tableau/current/it-it/server-linux/it-it/Img/ipa_vconns_add_connection_plus.png) accanto a **Connessioni** . È possibile aggiungere una connessione a un server o database diverso oppure allo stesso server o database.

Con più connessioni, è possibile:

- Utilizzare una tabella da qualsiasi connessione o database come tabella dei diritti in un criterio dati che protegge le tabelle da altre connessioni e database.
- Aggiungere o sostituire tabelle in una connessione virtuale con tabelle di un altro database. Ad esempio, supponi di eseguire la migrazione dei dati da un database a un altro. Nell’editor di connessione virtuale è possibile aggiungere una connessione al secondo database e sostituire le tabelle esistenti del primo database con le tabelle del secondo.
- Aggiungere più connessioni allo stesso server o database. Ciò può essere utile quando, ad esempio, è necessario accedere ai dati dallo stesso database ma con credenziali diverse.
- Condividere un gruppo di tabelle correlate o pensate per essere utilizzate insieme, indipendentemente da dove si trovino fisicamente. Ad esempio, da più database è possibile raggruppare tabelle correlate alle informazioni sui dipendenti.

Quando si apre una connessione virtuale per modificarla, se richiesto è necessario autenticare le connessioni in sequenza. Se l’autenticazione di una connessione ha esito negativo, non è possibile modificare la connessione virtuale.

## Selezionare le tabelle da includere nella connessione

Se necessario, seleziona un database per visualizzarne le tabelle.

1. A sinistra, in Tabelle, seleziona le tabelle e fai clic o trascinale nella scheda Tabelle a destra. È possibile includere tabelle di connessioni diverse. Includi una tabella dei diritti, se ne stai utilizzando una.
2. (Facoltativo) Fai clic su Nuovo SQL personalizzato per creare uno schema di tabella personalizzato.

**Nota:** le connessioni virtuali non supportano le tabelle con un tipo di dati spaziali.

## Selezionare la modalità Live o Estrazione per le tabelle

Puoi impostare singole tabelle, indipendentemente dal fatto che provengano da più connessioni o meno, in modalità Live o Estrazione nella stessa connessione virtuale.

- Live: le query sulle tabelle vengono eseguite direttamente dal database (impostazione predefinita).
- Estrazioni: le tabelle vengono estratte e salvate in Tableau.

Ad esempio, puoi impostare alcune tabelle in modalità Estrazione in modo che non siano interessate dalla generazione di report o dal traffico intenso dei clienti.

In Tabelle seleziona la tabella o le tabelle per cui cambiare la modalità e seleziona Azioni e Cambia in Live o Cambia in Estrazione. In alternativa, seleziona il menu azioni (...) nella riga della tabella e seleziona Live o Estrazione.

### Estrazioni incrementali

A partire da Tableau Cloud di giugno 2024 e Tableau Server 2024.2, puoi configurare le estrazioni di tabella per l’aggiornamento incrementale.

Quando configuri un’estrazione incrementale, devi specificare una colonna chiave utilizzata per identificare le nuove righe. Quando l’estrazione incrementale viene aggiornata, solo le righe in cui la colonna chiave è aumentata verranno aggiunte all’estrazione. L’elaborazione di un minor numero di righe consente di velocizzare il processo di aggiornamento delle estrazioni e di ridurre il carico sul database.

Ad esempio, supponiamo di disporre di un’estrazione per la tabella **Batters** e che i dati dell’estrazione siano:

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><strong>Year</strong></td><td><strong>Team</strong></td></tr><tr><td>1978</td><td>Lions</td></tr><tr><td>1979</td><td>Tigers</td></tr></tbody></table>

La tabella **Batters** è configurata per l’aggiornamento incrementale dell’estrazione e la colonna chiave è **Year**.

La tabella live viene aggiornata con una nuova riga per **1980**:

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><strong>Year</strong></td><td><strong>Team</strong></td></tr><tr><td>1978</td><td>Lions</td></tr><tr><td>1979</td><td>Tigers</td></tr><tr><td>1980</td><td>Bears</td></tr></tbody></table>

Quando l’estrazione della tabella **Batters** viene aggiornata in modo incrementale, vengono aggiunte solo le righe che superano il valore massimo nella colonna chiave dell’estrazione. In questo caso, ciò significa che la riga **1980** viene aggiunta all’estrazione. Invece di aggiornare l’intero file dell’estrazione, viene elaborata e aggiunta solo una riga.

Puoi comunque eseguire un aggiornamento completo su un’estrazione configurata per l’aggiornamento incrementale se desideri aggiornare l’intera estrazione.

Per configurare l’aggiornamento incrementale per un’estrazione di tabella:

1. Cambia il tipo di tabella da Live a Estrazione.
2. Seleziona il menu azioni (...) nella riga della tabella e seleziona Impostazioni estrazione.
3. Seleziona Abilita aggiornamento incrementale.
4. Seleziona una colonna incrementale da utilizzare per determinare le righe da aggiungere.
5. Seleziona Salva impostazioni.  
    ![Finestra di dialogo Impostazioni estrazione con l’aggiornamento incrementale abilitato](/tableau/current/it-it/server-linux/it-it/Img/vconn-extract-settings.png)

### Convertire in SQL personalizzato

A partire da Tableau Cloud di giugno 2024 e Tableau Server 2024.2, puoi approssimare l’SQL utilizzato per connetterti a una tabella e utilizzarlo come punto di partenza per il tuo SQL personalizzato. L’SQL personalizzato consente di filtrare o apportare alla query modifiche per cambiare l’insieme di risultati. La creazione di SQL personalizzato in questo modo anziché tramite Nuovo SQL personalizzato nel riquadro Dati ha un minore impatto sulle connessioni virtuali esistenti. Le risorse a valle considerano la tabella come la stessa tabella e non come nuova.

Per convertire una tabella in SQL personalizzato:

1. Seleziona il menu azioni (...) nella riga della tabella.
2. Seleziona Converti in SQL personalizzato.
3. Nella finestra di dialogo Modifica SQL personalizzato modifica l’SQL secondo necessità.
4. Seleziona Genera tabella.

Nota: l’SQL visualizzato per primo nella finestra di dialogo deve essere considerato come un punto di partenza e potrebbe non funzionare senza modifiche. L’editor delle connessioni virtuali non dispone di informazioni dettagliate sulla sintassi SQL specifica utilizzata nella connessione. Se riscontri errori quando selezioni il pulsante Genera tabella, prova a rimuovere o sostituire virgolette singole, doppie, accenti gravi e parentesi quadre per rendere l’SQL compatibile con il database utilizzato.

Per modificare l’SQL personalizzato:

1. Seleziona il menu azioni (...) nella riga della tabella.
2. Seleziona Modifica SQL personalizzato.
3. Nella finestra di dialogo Modifica SQL personalizzato modifica l’SQL.
4. Seleziona Genera tabella.

Per ripristinare lo stato predefinito della tabella, senza SQL personalizzato:

1. Seleziona il menu azioni (...) nella riga della tabella.
2. Seleziona Sostituisci.
3. Nella finestra di dialogo Sostituisci tabella seleziona il nome della tabella originale.
4. Seleziona OK.

### Estrarre i dati delle tabelle

Dopo aver impostato la modalità di una o più tabelle da Live a Estrazione ma prima di procedere con l’estrazione, fai clic su Crea estrazioni in sospeso (o Esegui estrazioni in sospeso in Tableau Server 2023.3 e versioni precedenti) per eseguire le estrazioni in sospeso. Dopo aver eseguito tutte le estrazioni in sospeso, fai clic su Aggiorna tutte le estrazioni (o Esegui tutte le estrazioni in Tableau Server 2023.3 e versioni precedenti) per estrarre tutti i dati delle tabelle in quel momento.

In alternativa, in Tableau Cloud di giugno 2024 o Tableau Server 2024.2 e versioni successive, seleziona il menu delle azioni (...) nella riga della tabella e seleziona Aggiorna estrazione. Se l’aggiornamento incrementale non è configurato per la tabella, puoi selezionare solo Aggiornamento (completo). Se è configurato l’aggiornamento incrementale, puoi scegliere tra Aggiornamento (completo) per aggiornare completamente l’estrazione oppure Aggiornamento (incrementale) per aggiornare in modo incrementale l’estrazione.

Devi eseguire tutte le estrazioni in sospeso prima di pubblicare la connessione virtuale. Non puoi modificare la connessione durante la generazione delle estrazioni.

Pianifica gli aggiornamenti dell’estrazione delle tabelle nella connessione virtuale nella pagina della connessione virtuale dopo aver pubblicato la connessione. Consulta [Pianificare gli aggiornamenti delle estrazioni per una connessione virtuale](https://help.tableau.com/current/server-linux/it-it/dm_vconn_extract.htm).

## Impostare lo stato di visibilità della tabella

Utilizza l’interruttore Visibilità nella scheda Tabelle per mostrare o nascondere le tabelle e i relativi dati agli utenti.

![Il segno di spunta indica che i dati sono mostrati](/tableau/current/it-it/server-linux/it-it/Img/ipa_vconn_check_mark_show.png) Gli utenti possono visualizzare i dati della tabella. Puoi creare un criterio dati per stabilire quali dati possono essere visualizzati dagli utenti. Per impostazione predefinita, i dati sono visibili.

![X indica che i dati sono nascosti](/tableau/current/it-it/server-linux/it-it/Img/ipa_vconn_x_hide.png) Gli utenti non possono visualizzare i dati della tabella. Puoi utilizzare le tabelle nascoste in un criterio dati e come tabella dei diritti.

## Visualizzare i dettagli delle tabelle

Fai clic su una tabella nella parte superiore della scheda Tabelle per visualizzarne i dettagli. Puoi apportare semplici modifiche nella sezione Dettagli tabella, come modificare il nome di una tabella, nascondere o rinominare una colonna o modificare un tipo di dati.

Cambia le informazioni della tabella visualizzate utilizzando queste icone:

<table style="width: 100%;"><colgroup><col style="width: 30px;"><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/server-linux/it-it/Img/ipa_Tag_16px_medium.png" alt="L’icona del tag rappresenta il tipo di dati della colonna."></td><td>Un elenco di colonne nella tabella e il tipo di dati di ogni colonna.</td></tr><tr><td><img src="https://help.tableau.com/current/server-linux/it-it/Img/ipa_Table_16px_medium.png" alt="L’icona della tabella rappresenta i dati di esempio della colonna."></td><td>Dati di esempio per ogni colonna e chiavi collegate, se disponibili. Le chiavi collegate mostrano quali colonne sono collegate ad altre tabelle. Sono visibili solo quando i database contengono informazioni sulla chiave primaria ed esterna.</td></tr><tr><td><img src="https://help.tableau.com/current/server-linux/it-it/Img/ipa_Panes_show_16px_medium.png" alt="L’icona del profilo rappresenta l’intervallo di valori della colonna."></td><td>L’intervallo di valori in un istogramma per ogni colonna selezionata.</td></tr></tbody></table>

Your browser does not support the video tag.

## Aggiornare i dati dal database

Fare clic sull’icona di aggiornamento ![L’icona di aggiornamento sulla barra degli strumenti dell’editor della connessione virtuale](/tableau/current/it-it/server-linux/it-it/Img/ipa_vconns_refresh_icon.png) nella barra degli strumenti per ottenere i dati più recenti dal database per tutte le connessioni in una connessione virtuale, tra cui:

- Gli elenchi di database, tabelle e colonne. Vengono aggiornate sia le tabelle incluse in una connessione virtuale che quelle non incluse.
- Dati della tabella e dell’istogramma.

Per le tabelle in modalità live, l’aggiornamento recupera l’elenco più recente di database, tabelle e colonne e i dati della tabella e dell’istogramma più recenti. Per le tabelle in modalità estrazione, l’aggiornamento recupera l’elenco aggiornato di tabelle e colonne. Tuttavia, per visualizzare i dati della tabella e dell’istogramma più recenti, è necessario avviare una nuova estrazione. Ad esempio, quando è presente una nuova colonna in una tabella di database e si fa clic sull’icona di aggiornamento, la nuova colonna appare nell’editor ma i suoi dati no. Per visualizzare i dati più aggiornati, è necessario avviare una nuova estrazione.

L’aggiornamento dei dati invalida tutti i dati attualmente memorizzati nella cache. Anche operazioni come la chiusura e la riapertura dell’editor, il passaggio delle tabelle dalla modalità di estrazione alla modalità live e la modifica di una credenziale di connessione come nome utente o password aggiornano i dati.

## Chi può farlo

Per creare una connessione virtuale, devi

- avere le credenziali per il database a cui si connette la connessione virtuale e
- essere un amministratore del server o del sito oppure un utente Creator.

## Fasi successive

Dopo che le tabelle sono state aggiunte e configurate nella scheda Tabelle, puoi scegliere di [Creare un criterio dati per la sicurezza a livello di riga](https://help.tableau.com/current/server-linux/it-it/dm_vconn_create_rlspolicy.htm) o [Pubblicare una connessione virtuale e impostare le autorizzazioni](https://help.tableau.com/current/server-linux/it-it/dm_vconn_publish_save.htm).

## Vedi anche

[Utilizzare un file .properties per personalizzare una connessione JDBC](https://help.tableau.com/current/pro/desktop/it-it/connect_customize.htm): se stai personalizzando una connessione basata su JDBC, puoi anche apportare personalizzazioni in un file .properties.