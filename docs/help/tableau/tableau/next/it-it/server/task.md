---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 46f27a491bf84ee4259c8d5b0144b07fe2b3dcc60ca3b62dc600daad4c81fa2d
title: Gestire le attività
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/task.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 504f738de6fe857fc82295546544d768c9c9d49923ec14a32c1263fecc608e01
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
        
        ![Finestra di dialogo per modificare la priorità di un aggiornamento dell’estrazione selezionato.](/tableau/next/it-it/server/it-it/Img/sched5.png)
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
        
        ![Finestra di dialogo Modifica priorità.](/tableau/next/it-it/server/it-it/Img/prep_schedule_tasks_change_priority.png)
    - Seleziona Elimina per rimuovere completamente la pianificazione per i flussi selezionati.

## Vedi anche

[Abilitare le pianificazioni degli aggiornamenti delle estrazioni e la notifica degli errori](https://help.tableau.com/v0.0/server/it-it/schedule_enable.htm)