---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0a8241f100083ef1c6691a7b1cdae056bf1d991023314b4d75d693aa92a19db1
title: Aggiornare i dati in base a una pianificazione
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/schedule_add.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/schedule_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e23968050bc51cd163b42e77f05d8e9dc19397844e0c8c32a9099d0f934ada01
description: Schedule extract refresh tasks for cloud-hosted data on Tableau Cloud.
---
[Passa al contenuto principale](#main-content)

# Aggiornare i dati in base a una pianificazione

Puoi pianificare le attività di aggiornamento per le origini dati di estrazione pubblicate e le cartelle di lavoro pubblicate che si connettono alle estrazioni.Gli amministratori di Tableau Server possono creare nuove pianificazioni nella pagina Pianificazioni.Per maggiori informazioni, consulta [Creare o modificare una pianificazione](https://help.tableau.com/current/server-linux/it-it/schedule_manage_create.htm).

Per informazioni su come aggiornare gli output del flusso, consulta [](https://help.tableau.com/current/server/it-it/prep_conductor_schedule_flow_task.htm)[Pianificare attività di flusso](https://help.tableau.com/current/server-linux/it-it/prep_conductor_schedule_flow_task.htm).

Per evitare aggiornamenti pianificati non necessari, consigliamo di concedere agli utenti l'autorizzazione per aggiornare un'estrazione su richiesta.Per maggiori informazioni, consulta [Aggiornare le estrazioni](https://help.tableau.com/current/server/it-it/permissions_capabilities.htm) per cartelle di lavoro o origini dati.

1. Dopo aver effettuato l’accesso a Tableau Server, seleziona Esplora nel riquadro di navigazione a sinistra. Successivamente, a seconda del tipo di contenuto che desideri aggiornare, seleziona Tutte le cartelle di lavoro o Tutte le origini dati nel menu a discesa.
2. Seleziona la casella di controllo relativa alla cartella di lavoro o all’origine dati che desideri aggiornare, quindi Azioni > Aggiorna estrazioni.
3. Nella finestra di dialogo Crea estrazione seleziona la scheda Consigliato e completa le seguenti fasi:
    
    1. Seleziona la pianificazione desiderata.
    2. Se disponibile, specifica se desideri un aggiornamento completo o incrementale.
        
        Per impostazione predefinita, viene eseguito un aggiornamento completo.L’aggiornamento incrementale è disponibile solo se è stato configurato in Tableau Desktop o in Web authoring in Tableau Server prima di pubblicare l’estrazione.Per maggiori informazioni, consulta [Aggiornare le estrazioni](https://help.tableau.com/current/pro/desktop/it-it/extracting_refresh.htm) nella Guida di Tableau.
    3. Fai clic sul pulsante Pianifica aggiornamento.
        
        ![Finestra di dialogo per pianificare gli aggiornamenti delle estrazioni.](/tableau/current/it-it/server-linux/it-it/Img/schedule_add1.png)