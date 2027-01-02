---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f51e02590c0ec1759af91f8a89ba5f605f71511487f9556742a4a79d6236ebc1
title: Aggiornare i dati in base a una pianificazione
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/schedule_add.md
canonical_url: https://help.tableau.com/current/server/it-it/schedule_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b437d36de6d3b5d692ba319f58ba7660a1f37f586e19f29672d55ea680de468f
description: Schedule extract refresh tasks for cloud-hosted data on Tableau Cloud.
---
[Passa al contenuto principale](#main-content)

# Aggiornare i dati in base a una pianificazione

Puoi pianificare le attività di aggiornamento per le origini dati di estrazione pubblicate e le cartelle di lavoro pubblicate che si connettono alle estrazioni.Gli amministratori di Tableau Server possono creare nuove pianificazioni nella pagina Pianificazioni.Per maggiori informazioni, consulta [Creare o modificare una pianificazione](https://help.tableau.com/current/server/it-it/schedule_manage_create.htm).

Per informazioni su come aggiornare gli output del flusso, consulta [](https://help.tableau.com/current/server/it-it/prep_conductor_schedule_flow_task.htm)[Pianificare attività di flusso](https://help.tableau.com/current/server/it-it/prep_conductor_schedule_flow_task.htm).

Per evitare aggiornamenti pianificati non necessari, consigliamo di concedere agli utenti l'autorizzazione per aggiornare un'estrazione su richiesta.Per maggiori informazioni, consulta [Aggiornare le estrazioni](https://help.tableau.com/current/server/it-it/permissions_capabilities.htm) per cartelle di lavoro o origini dati.

1. Dopo aver effettuato l’accesso a Tableau Server, seleziona Esplora nel riquadro di navigazione a sinistra. Successivamente, a seconda del tipo di contenuto che desideri aggiornare, seleziona Tutte le cartelle di lavoro o Tutte le origini dati nel menu a discesa.
2. Seleziona la casella di controllo relativa alla cartella di lavoro o all’origine dati che desideri aggiornare, quindi Azioni > Aggiorna estrazioni.
3. Nella finestra di dialogo Crea estrazione seleziona la scheda Consigliato e completa le seguenti fasi:
    
    1. Seleziona la pianificazione desiderata.
    2. Se disponibile, specifica se desideri un aggiornamento completo o incrementale.
        
        Per impostazione predefinita, viene eseguito un aggiornamento completo.L’aggiornamento incrementale è disponibile solo se è stato configurato in Tableau Desktop o in Web authoring in Tableau Server prima di pubblicare l’estrazione.Per maggiori informazioni, consulta [Aggiornare le estrazioni](https://help.tableau.com/current/pro/desktop/it-it/extracting_refresh.htm) nella Guida di Tableau.
    3. Fai clic sul pulsante Pianifica aggiornamento.
        
        ![Finestra di dialogo per pianificare gli aggiornamenti delle estrazioni.](/tableau/current/it-it/server/it-it/Img/schedule_add1.png)