---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 307861f4b0b15b9eaf47ba0db9ee8dd475f6c9401e2f2dc8b61c24bf3823b416
title: Pianificare gli aggiornamenti delle estrazioni per una connessione virtuale
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/dm_vconn_extract.md
canonical_url: https://help.tableau.com/current/online/it-it/dm_vconn_extract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 02f978ff69a2bf602955168df502e30b38ca725e5dfdca32d83ffd09f5450946
description: Schedule extract refreshes for the tables in a virtual connection to keep data fresh.
products:
  - Tableau Data Management
---
[Passa al contenuto principale](#main-content)

# Pianificare gli aggiornamenti delle estrazioni per una connessione virtuale

Uno dei vantaggi delle connessioni virtuali è che puoi riutilizzare la stessa estrazione più volte, riducendo la proliferazione dei dati e rimuovendo i processi di aggiornamento delle estrazioni ridondanti. Per garantire che i dati dell’estrazione siano aggiornati per qualsiasi contenuto che utilizza una connessione virtuale, puoi creare nella connessione una pianificazione di aggiornamento dell’estrazione per le tabelle dopo aver pubblicato la connessione.

Puoi anche pianificare gli aggiornamenti delle estrazioni di origini dati e cartelle di lavoro che utilizzano connessioni virtuali. Consulta [Pianificare aggiornamenti su Tableau Cloud](https://help.tableau.com/current/online/it-it/schedule_add.htm) e [Aggiornare i dati in base a una pianificazione](https://help.tableau.com/current/server/it-it/schedule_add.htm) (Tableau Server).

## Estrarre le tabelle

Consulta [Estrarre i dati delle tabelle](https://help.tableau.com/current/online/it-it/dm_vconn_create_conn.htm#vconn_extract_table_data).

## Pianificare aggiornamenti delle estrazioni su Tableau Cloud

1. Passa alla pagina della connessione virtuale. Dalla pagina Home o Esplora fai clic su Connessioni virtuali dal menu a discesa, quindi seleziona la connessione virtuale.
2. Nella parte superiore della pagina dovrebbe essere visualizzata un’intestazione simile a Dati estratti. Se l’intestazione visualizzata è simile a Dati live, aggiorna il browser.
3. Seleziona la scheda Attività pianificate e fai clic su +Nuova attività.
4. Viene aperta la finestra di dialogo Crea attività pianificata. L’aspetto della finestra di dialogo Crea attività pianificata è diverso in Tableau Server e Tableau Cloud. Se utilizzi Tableau Server, consulta [Pianificare gli aggiornamenti delle estrazioni per una connessione virtuale](https://help.tableau.com/current/server/it-it/dm_vconn_extract.htm#schedule-extract-refreshes-on-tableau-server) nella Guida del prodotto Tableau Server.
5. Seleziona la frequenza di aggiornamento utilizzando gli elenchi a discesa per Ripetizione, Ogni e Alle. Utilizza i pulsanti sotto Di per selezionare i giorni della settimana.
6. Nei casi in cui più tabelle utilizzano le estrazioni, seleziona Dipendente o Indipendente.
    - Dipendente significa che non verrà aggiornata nessuna delle estrazioni se i processi di aggiornamento delle estrazioni di una o più tabelle non riescono.
    - Indipendente significa che la riuscita o la mancata riuscita del processo di estrazione di una tabella non influisce sull’aggiornamento delle estrazioni di altre tabelle.
7. Seleziona Tipo di aggiornamento. È possibile configurare il tipo di estrazione nell’editor delle connessioni virtuali. Per maggiori informazioni, consulta la sezione Estrazioni incrementali della pagina [Creare una connessione virtuale](https://help.tableau.com/current/online/it-it/dm_vconn_create_conn.htm#incremental-extract).
    - Completo significa che i processi di aggiornamento completo delle estrazioni verranno eseguiti su tutte le estrazioni nella connessione virtuale, indipendentemente dal fatto che siano configurati per l’aggiornamento completo o per l’aggiornamento incrementale delle estrazioni.
    - Incrementale significa che i processi di aggiornamento incrementale delle estrazioni verranno eseguiti su tutte le estrazioni incrementali nella connessione virtuale. Per tutte le altre estrazioni nella connessione virtuale, verranno eseguiti processi di aggiornamento completo delle estrazioni.
8. Seleziona Aggiungi o modifica tabelle e seleziona le tabelle che desideri aggiornare.
9. Seleziona OK.
10. Seleziona Applica.
![](/tableau/current/it-it/online/it-it/Img/dm_vconn_online_extract_sched.png)

Le connessioni virtuali che si connettono ai dati in una rete privata utilizzano Tableau Bridge per mantenere aggiornati i dati. Per maggiori informazioni, consulta [Configurare e gestire il pool di client Bridge](https://help.tableau.com/current/online/it-it/to_enable_bridge_live_connections.htm).

## Ora limite per gli aggiornamenti estrazioni

Per garantire che le attività di aggiornamento di lunga durata non occupino tutte le risorse di sistema e non impediscano gli aggiornamenti di altre estrazioni nel sito, gli aggiornamenti delle estrazioni per una connessione virtuale sono soggetti a un limite di tempo di due ore. Per maggiori informazioni sul limite di timeout per le attività di aggiornamento e suggerimenti per risolvere questi errori, consulta [Ora limite per gli aggiornamenti estrazioni](https://help.tableau.com/current/online/it-it/schedule_add.htm#timeout). Nota: a partire da Tableau Cloud di giugno 2024 e Tableau Server 2024.2, le connessioni virtuali supportano l’aggiornamento incrementale per le estrazioni di tabelle. Prima di tale versione, le connessioni virtuali supportavano solo aggiornamenti completi.

## Chi può farlo

Per pubblicare una connessione virtuale o impostare le autorizzazioni, devi

- avere le credenziali per il database a cui si connette la connessione virtuale e
- essere un amministratore del server o del sito oppure un utente Creator.

## Fase successiva

Dopo aver pianificato gli aggiornamenti delle estrazioni per una connessione virtuale, puoi [Utilizzare una connessione virtuale](https://help.tableau.com/current/online/it-it/dm_vconn_use.htm)