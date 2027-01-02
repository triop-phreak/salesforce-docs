---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 265c3bc3c9a0994dcbfbdb2000f0d342ede515b3cb20d16c598717c160772f3c
title: "Fase 3: creare pianificazioni per le attività di flusso"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/prep_conductor_create_schedule_definitions.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/prep_conductor_create_schedule_definitions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8a744d1581772943601fce8d45739793894df62fb9e48f82e6c21274dec929c3
description: Create schedules for flow tasks on Tableau Server.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Passa al contenuto principale](#main-content)

# Fase 3: creare pianificazioni per le attività di flusso

## Creare una nuova pianificazione:

1. Nella scheda **Pianificazione** fai clic su **Nuova pianificazione**.
    
    ![Scheda Pianificazioni in Tableau Server o Tableau Cloud che visualizza il pulsante Nuova pianificazione.](/tableau/current/it-it/server-linux/it-it/Img/prep_conductor_schedules.png)
2. Inserisci le seguenti informazioni nella finestra di dialogo **Nuova pianificazione** e fai clic su **Crea**.
    
    - **Nome:** inserisci un nome descrittivo per la pianificazione. Questo include solitamente la descrizione della frequenza di programmazione.
    - **Tipo:** seleziona Flusso come tipo di attività.
    - **Priorità:** puoi definire una priorità predefinita da 1 a 100, dove 1 è la priorità più alta. Questo valore verrà assegnato alle attività per impostazione predefinita. Se due attività sono in sospeso e in coda, quella con priorità più alta viene eseguita per prima. Se non è stata assegnata alcuna priorità dell’attività, il valore predefinito è 0, che rappresenta la priorità massima. Solo gli amministratori possono modificare la priorità dell’attività. Per maggiori informazioni, consulta [Come viene assegnata una priorità ai processi pianificati del server](https://help.tableau.com/current/server/it-it/task_prioritization.htm).
    - **Esecuzione:** scegli se una pianificazione verrà eseguito in parallelo o in sequenza. Le pianificazioni che vengono eseguite in parallelo, vengono eseguite su tutti i processi di selezione background disponibili, in modo da completarsi più rapidamente.
    - Attività collegate (versione 2021.3 e successive): seleziona la casella di controllo se è possibile utilizzare la pianificazione per pianificare l’esecuzione dei flussi uno dopo l’altro. Le attività collegate richiedono un metodo di esecuzione Parallelo.
        
        A partire dalla versione 2022.1, l’opzione è abilitata per impostazione predefinita. Nelle versioni precedenti, l’amministratore del server deve prima abilitare le attività collegate per il server prima di poter configurare le pianificazioni per supportare le attività collegate. Per maggiori informazioni, consulta [Fase 2. Configurare le impostazioni di flusso per Tableau Server](https://help.tableau.com/current/server-linux/it-it/prep_conductor_configure_server_site_settings.htm).
    - **Frequenza:** puoi definire una pianificazione oraria, giornaliera, settimanale o mensile.
        
        ![Finestra di dialogo Crea pianificazione in Tableau Server.](/tableau/current/it-it/server-linux/it-it/Img/prep_conductor_new_schedule.png)

## Fase successiva

[Fase 4. Inserire i percorsi di input e output in un elenco di indirizzi attendibili](https://help.tableau.com/current/server-linux/it-it/prep_conductor_configure_network_shares.htm)

### Chi può farlo

Gli amministratori Tableau Server possono creare e modificare le pianificazioni. Le pianificazioni vengono create a livello di server e vengono applicate in tutti i siti di un server.