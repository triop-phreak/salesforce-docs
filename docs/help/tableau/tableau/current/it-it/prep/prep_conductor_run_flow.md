---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1f4fa4dba1940afce884397716e1c32480718b393987de3cf1bdf5280ee942f7
title: Eseguire il flusso
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/prep/prep_conductor_run_flow.md
canonical_url: https://help.tableau.com/current/prep/it-it/prep_conductor_run_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3cec230fcd02a835011d3bca99403e47cab6add53f3b6ff816a6d1f574fa5c50
description: Run a Tableau Prep flow manually to generate its output.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Passa al contenuto principale](#main-content)

# Eseguire il flusso

> [!IMPORTANT]
> 
> **Importante**: a partire dalla versione 2020.4.1, Data Management non è più necessario per eseguire i flussi manualmente sul web. È necessario (con Tableau Prep Conductor abilitato) solo se prevedi di eseguire i flussi in base a una pianificazione.

Per generare l’output del flusso, è necessario eseguire il flusso. Quando esegui il flusso, tutti i tuoi dati (non solo il campione di dati con cui potresti lavorare) vengono eseguiti attraverso i passaggi del flusso. Tutte le operazioni di pulizia vengono applicate all’insieme di dati completo, producendo in un insieme di dati ordinato e pulito che ora puoi utilizzare per analizzare i tuoi dati.

**Nota**: a partire dalla versione 2021.4.1, quando esegui flussi che includono parametri, ti verrà richiesto di inserire i valori dei parametri. È necessario immettere i valori dei parametri richiesti. Puoi anche immettere qualsiasi valore di parametro facoltativo o accettare il valore corrente (predefinito) per il parametro. Per maggiori informazioni sull’utilizzo dei parametri nei flussi, consulta [Eseguire i flussi con parametri](https://help.tableau.com/current/prep/it-it/prep_parameters.htm#run_flows).

## Opzioni di esecuzione del flusso

Esegui i flussi manualmente, dalla riga di comando, utilizzando i metodi per i flussi dell’API REST di Tableau Server o utilizzando una pianificazione.

- **Manuale**: esegui i flussi manualmente in qualsiasi momento in Tableau Prep Builder e sul Web. Data Management non è richiesto. I flussi sul Web devono essere pubblicati prima di poter essere eseguiti. Per maggiori informazioni, consulta **Pubblicazione dei flussi** nella Guida di [Tableau Server](https://help.tableau.com/current/server/it-it/prep_web_auth.htm#publishing-flows) o [Tableau Cloud](https://help.tableau.com/current/online/it-it/prep_web_auth.htm#publishing-flows).
- **Interfaccia della riga di comando**: se non disponi di Data Management, puoi eseguire i flussi uno alla volta utilizzando l’interfaccia della riga di comando. Per maggiori informazioni, consulta [Aggiornare i file di output del flusso dalla riga di comando](https://help.tableau.com/current/prep/it-it/prep_run_commandline.htm).
- **API REST**: utilizza i metodi dell’API REST Flusso e Attività flusso in Tableau Server per eseguire i flussi. Data Management è obbligatorio. Per ulteriori informazioni, consulta [Metodi di flusso](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_flow.htm) nella Guida dell’API REST di Tableau.
- **Utilizzo di una pianificazione**: in Tableau Server e Tableau Cloud puoi pianificare singoli flussi per l’esecuzione o eseguire più flussi uno dopo l’altro utilizzando attività collegate. Il tuo server deve includere Data Management con Tableau Prep Conductor abilitato.
    
    Per maggiori informazioni, consulta **Tableau Prep Conductor** nella Guida di [Tableau Server](https://help.tableau.com/current/server/it-it/prep_publishserver_overview.htm) o [Tableau Cloud](https://help.tableau.com/current/online/it-it/prep_conductor_online_intro.htm). Per informazioni sulla pianificazione dell’esecuzione automatica del flusso, consulta [Pianificare un’attività di flusso](https://help.tableau.com/current/server/it-it/prep_conductor_online_schedule_flow_task.htm) nella Guida di Tableau Server.

## Eseguire i flussi manualmente

Quando esegui i flussi manualmente, puoi eseguire un flusso alla volta. È possibile eseguire l’intero flusso o eseguire il flusso per un output selezionato.

Se esegui flussi in Web authoring (versione 2020.4 e successive), il flusso deve essere pubblicato sul server per l’esecuzione e non è possibile eseguire un altro flusso fino al termine del primo, anche da una scheda separata. Per maggiori informazioni, consulta [Pubblicare un flusso in Tableau Server o Tableau Cloud](https://help.tableau.com/current/prep/it-it/prep_conductor_publish_flow.htm).

In Tableau Cloud, anche il numero di esecuzioni di flussi che è possibile eseguire in un giorno è limitato dall’amministratore del sito. Per maggiori informazioni, consulta [Capacità del sito Tableau Cloud](https://help.tableau.com/current/online/it-it/to_site_capacity.htm) nella Guida di Tableau Cloud.

1. In Tableau Prep Builder o sul tuo server, apri il flusso.
2. Esegui una di queste operazioni:
    - Dal menu in alto, fai clic su Esegui ![Il pulsante Esegui flusso è rappresentato da una freccia rivolta verso destra.](/tableau/current/it-it/prep/it-it/Img/prep_run_flow.png) per eseguire l’intero flusso oppure fai clic sulla freccia a discesa per selezionare un output del flusso nell’elenco.
        
        ![Menu con le opzioni per creare ‘Prestazioni regionali annuali...’ e ‘Vendite Superstore.hyper’.](/tableau/current/it-it/prep/it-it/Img/prep_run_flow2.png)
    - Sul server, dalla pagina Esplora fai clic con il pulsante destro del mouse o fai clic tenendo premuto Cmd (MacOS) su ![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png) Altre azioni e seleziona Esegui ora dal menu. Verrà eseguito l’intero flusso.
        
        ![Menu a discesa di un’anteprima flusso con l’opzione Esegui ora per eseguire il flusso.](/tableau/current/it-it/prep/it-it/Img/prep_pwa_explore_runflow.png)
    - Fai clic su una fase di output, quindi nel riquadro Output, fai clic su Esegui flusso.
        
        Se il flusso non è aperto sul Web, dovrai fare clic su Modifica flusso per aprire il flusso in modalità di modifica, quindi fare clic su Pubblica per pubblicare il flusso o accettare la richiesta di pubblicare il flusso, quindi fare clic su Esegui flusso.
        
        ![Pulsante per eseguire il flusso.](/tableau/current/it-it/prep/it-it/Img/prep_run_flow3.png)