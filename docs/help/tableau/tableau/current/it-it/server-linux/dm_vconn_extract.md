---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 76f5914b239e69897dbd99f8e9515f992580594b1f1c8e2d75c05f924074a6ec
title: Pianificare gli aggiornamenti delle estrazioni per una connessione virtuale
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/dm_vconn_extract.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/dm_vconn_extract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fef39b5f39b84fca3feb1ed1c857845f5f08e0a7341a5ac21a6ee5d6f7d6cd9a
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

## Pianificare aggiornamenti delle estrazioni su Tableau Server

1. Passa alla pagina della connessione virtuale. Dalla pagina Home o Esplora fai clic su Connessioni virtuali dal menu a discesa, quindi seleziona la connessione virtuale.
2. Nella parte superiore della pagina dovrebbe essere visualizzata un’intestazione simile a Dati estratti. Se l’intestazione visualizzata è simile a Dati live, aggiorna il browser.
3. Seleziona la scheda Attività pianificate e fai clic su +Nuova attività.
4. Viene aperta la finestra di dialogo Crea attività pianificata. L’aspetto della finestra di dialogo Crea attività pianificata è diverso in Tableau Server e Tableau Cloud. Se utilizzi Tableau Cloud, consulta [Pianificare gli aggiornamenti delle estrazioni per una connessione virtuale](https://help.tableau.com/current/online/it-it/dm_vconn_extract.htm#schedule-extract-refreshes-on-tableau-cloud) nella Guida del prodotto Tableau Cloud.
5. Seleziona una pianificazione nel menu a discesa.
6. Nei casi in cui più tabelle utilizzano le estrazioni, seleziona Dipendente o Indipendente. In Tableau Server 2023.3 e versioni precedenti, queste opzioni erano “Mantieni sincronizzate le tabelle” e “Aggiorna le tabelle in modo indipendente”, ma il significato sottostante è lo stesso.
    - Dipendente significa che non verrà aggiornata nessuna delle estrazioni se i processi di aggiornamento delle estrazioni di una o più tabelle non riescono.
    - Indipendente significa che la riuscita o la mancata riuscita del processo di estrazione di una tabella non influisce sull’aggiornamento delle estrazioni di altre tabelle.
7. Seleziona Tipo di aggiornamento. È possibile configurare il tipo di estrazione nell’editor delle connessioni virtuali. Per maggiori informazioni, consulta la sezione Estrazioni incrementali della pagina [Creare una connessione virtuale](https://help.tableau.com/current/server-linux/it-it/dm_vconn_create_conn.htm#incremental-extract). In Tableau Server 2023.3 e versioni precedenti, le connessioni virtuali non supportano le estrazioni incrementali, quindi queste opzioni non saranno visibili.
    - Completo significa che i processi di aggiornamento completo delle estrazioni verranno eseguiti su tutte le estrazioni nella connessione virtuale, indipendentemente dal fatto che siano configurati per l’aggiornamento completo o per l’aggiornamento incrementale delle estrazioni.
    - Incrementale significa che i processi di aggiornamento incrementale delle estrazioni verranno eseguiti su tutte le estrazioni incrementali nella connessione virtuale. Per tutte le altre estrazioni nella connessione virtuale, verranno eseguiti processi di aggiornamento completo delle estrazioni.
8. Seleziona Aggiungi o modifica tabelle e seleziona le tabelle che desideri aggiornare.
9. Seleziona OK.
10. Seleziona Applica.
![](/tableau/current/it-it/server-linux/it-it/Img/dm_vconn_server_extract_sched.png)

## Ora limite per gli aggiornamenti estrazioni

Per garantire che le attività di aggiornamento di lunga durata non occupino tutte le risorse di sistema e non impediscano gli aggiornamenti di altre estrazioni nel sito, gli aggiornamenti delle estrazioni per una connessione virtuale sono soggetti a un limite di tempo di due ore. Per maggiori informazioni sul limite di timeout per le attività di aggiornamento e suggerimenti per risolvere questi errori, consulta [Ora limite per gli aggiornamenti estrazioni](https://help.tableau.com/current/online/it-it/schedule_add.htm#timeout). Nota: a partire da Tableau Cloud di giugno 2024 e Tableau Server 2024.2, le connessioni virtuali supportano l’aggiornamento incrementale per le estrazioni di tabelle. Prima di tale versione, le connessioni virtuali supportavano solo aggiornamenti completi.

## Chi può farlo

Per pubblicare una connessione virtuale o impostare le autorizzazioni, devi

- avere le credenziali per il database a cui si connette la connessione virtuale e
- essere un amministratore del server o del sito oppure un utente Creator.

## Fase successiva

Dopo aver pianificato gli aggiornamenti delle estrazioni per una connessione virtuale, puoi [Utilizzare una connessione virtuale](https://help.tableau.com/current/server-linux/it-it/dm_vconn_use.htm)