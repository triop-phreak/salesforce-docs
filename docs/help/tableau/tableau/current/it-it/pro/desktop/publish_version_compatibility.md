---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: edace4c670386b9ebf8b700faf6c3ff8927bf72b55a43620a15edf4d3a1d1584
title: Rendere le cartelle di lavoro compatibili con le versioni precedenti
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/publish_version_compatibility.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/publish_version_compatibility.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dfcd548a998cf0406fcec2fbaf5f45ddc8e3f0314282909bfba07295446a1547
description: Make workbooks compatible with older versions of Tableau by downgrading them.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Rendere le cartelle di lavoro compatibili con le versioni precedenti

Puoi eseguire il downgrade delle cartelle di lavoro per condividerle con gli utenti che utilizzano versioni precedenti dei prodotti Tableau.

**Importante:** quando esegui il downgrade a una versione precedente, tutte le caratteristiche o funzionalità che non sono disponibili in tale versione vengono rimosse per compatibilità.Inoltre, eventuali campi calcolati creati nella versione più recente che utilizzano funzioni non disponibili nella versione precedente dovranno essere corretti o rimossi manualmente al momento del downgrade.

## Esportare per una versione precedente da Tableau Desktop

1. In Tableau Desktop seleziona File > Esporta come versione e seleziona la versione per la quale desideri eseguire il downgrade.La prima versione per cui è possibile esportare è Tableau Desktop 10.5.

![Menu a discesa Esporta come versione con le versioni di esportazione disponibili](/tableau/current/it-it/pro/desktop/it-it/Img/export_as.png)

3. Salva la cartella di lavoro su Repository personale di Tableau o in una cartella selezionata.

## Downgrade di una cartella di lavoro durante la pubblicazione in Tableau Server

Se utilizzi una versione più recente di Tableau Desktop con una versione precedente di Tableau Server, puoi eseguire il downgrade alla versione precedente di Tableau Server quando scegli Server > Pubblica cartella di lavoro.Viene visualizzato un messaggio di avviso che indica che verrà eseguito il downgrade della cartella di lavoro al momento della pubblicazione:

![Finestra di dialogo Pubblica cartella di lavoro su Tableau Server con l’avviso: "Il server esegue una versione precedente rispetto alla copia di Tableau Desktop in uso.Verrà eseguito il downgrade della cartella di lavoro, che potrebbe perdere alcune funzionalità.Tutte le origini dati devono essere incorporate nella cartella di lavoro."](/tableau/current/it-it/pro/desktop/it-it/Img/downgrade_workbook.png)

Se in seguito apri la cartella di lavoro sottoposta a downgrade nella versione più recente di Tableau Desktop, verrà visualizzato un messaggio come quello mostrato di seguito.Potrebbe quindi essere necessario aggiungere nuovamente le funzionalità che sono state rimosse quando la cartella di lavoro è stata sottoposta a downgrade.

![Messaggio di avviso: Verrà eseguito l’upgrade della cartella di lavoro dalla versione 10.3 alla versione 10.4 al momento del salvataggio.Il file aggiornato non può essere letto dalle versioni precedenti dell’applicazione.](/tableau/current/it-it/pro/desktop/it-it/Img/downgrade_workbook_upgrade.png)

**Nota:** non viene eseguito il downgrade delle origini dati durante la pubblicazione.

## Scaricare una versione precedente da Tableau Cloud o Tableau Server

Se stai utilizzando Tableau Cloud o Tableau Server, puoi scaricare una cartella di lavoro da aprire in una versione precedente di Tableau Desktop.

1. Per identificare la versione di Tableau Desktop in uso, seleziona Guida > Informazioni su Tableau dal menu superiore.
    
    ![Menu della Guida di Tableau Desktop con Informazioni su Tableau selezionato](/tableau/current/it-it/pro/desktop/it-it/Img/Desktop_AboutTableau.png)
2. In Tableau Server o Tableau Cloud, apri la vista che desideri scaricare.
3. Fai clic sul pulsante **Scarica** e quindi su **Cartella di lavoro Tableau**.
4. Seleziona la versione per cui vuoi eseguire l’esportazione.La prima versione per cui è possibile scaricare è Tableau Desktop 10.5.

Per maggiori informazioni, consulta [Scaricare viste e cartelle di lavoro](https://help.tableau.com/current/pro/desktop/it-it/export.htm).

## Risorse di compatibilità aggiuntive

Per maggiori informazioni sull’interazione tra le diverse versioni dei prodotti Tableau, consulta [Rendere le cartelle di lavoro compatibili tra le versioni](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_compatibility.htm) nella Guida alla distribuzione di Tableau.