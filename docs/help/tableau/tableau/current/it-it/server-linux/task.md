---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 212c4a70edc35bf58d6f06eecd18f7ddde398ec8ace37393d9ce58e7db49c9dd
title: Gestire le attività
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/task.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 286cf831a294d2c7d6f5a1d704e41f69fe27bb547361ad67912446070c12a36f
description: Manage scheduled extract refreshes and flow tasks on a site.
---
[Passa al contenuto principale](#main-content)

# Gestire le attività

Gli amministratori possono modificare la priorità degli aggiornamenti delle estrazioni pianificati rispetto ad altre attività del server, aggiornare manualmente le estrazioni o eliminare le pianificazioni. Possono anche modificare la priorità per le pianificazioni dei flussi.

## Gestire le attività di aggiornamento

1. Accedi al sito con le pianificazioni che desideri gestire e quindi fai clic su Attività.
2. Seleziona uno o più aggiornamenti di estrazioni pianificati.
3. Dal menu Azioni esegui una di queste operazioni:
    
    - Seleziona Modifica pianificazione e scegli una nuova pianificazione dall’elenco.
    - Seleziona Esegui ora per aggiornare manualmente.
        
        **Nota:** se un’estrazione non ha un aggiornamento pianificato, puoi aggiornarla su richiesta dalla pagina Connessioni dati.
    - Seleziona Modifica priorità e immetti un numero compreso tra 1 e 100 per spostare l’estrazione verso l’alto o verso il basso nell’elenco delle priorità.
        
        ![Finestra di dialogo per modificare la priorità di un aggiornamento dell’estrazione selezionato.](/tableau/current/it-it/server-linux/it-it/Img/sched5.png)
    - Seleziona Elimina per rimuovere completamente la pianificazione per le origini dati selezionate.

## Pianificare attività di flusso

Gli amministratori possono modificare la frequenza di una pianificazione di flusso e modificare la priorità, nonché modificare una pianificazione per un flusso o eseguire manualmente il flusso, tutto dalla pagina Attività.

1. Accedi al sito con le pianificazioni che desideri gestire e quindi fai clic su Attività.
2. Nella scheda Flusso seleziona uno o più flussi che desideri gestire.
3. Dal menu Azioni esegui una di queste operazioni:
    
    - Seleziona Esegui ora per eseguire il flusso manualmente.
    - Seleziona Modifica attività per modificare l’attività del flusso.
    - Seleziona Modifica pianificazione, scegli una nuova pianificazione dall’elenco, quindi seleziona Modifica frequenza.
    - Seleziona Modifica priorità e immetti un numero compreso tra 1 e 100 per spostare il flusso verso l’alto o verso il basso nell’elenco delle priorità.
        
        ![Finestra di dialogo Modifica priorità.](/tableau/current/it-it/server-linux/it-it/Img/prep_schedule_tasks_change_priority.png)
    - Seleziona Elimina per rimuovere completamente la pianificazione per i flussi selezionati.

## Vedi anche

[Abilitare le pianificazioni degli aggiornamenti delle estrazioni e la notifica degli errori](https://help.tableau.com/current/server-linux/it-it/schedule_enable.htm)