---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 64ad078f6821bd62fd8281f8715f6cfbc7f262aa68da2686c5eabf181e1d08d9
title: Utilizzare gli intervalli di assi dinamici
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/dynamic_axis_ranges.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/dynamic_axis_ranges.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9176306c9957d5bec0128513ed2bc94c96cfed2c7d479504331aaf12c4c5ec82
description: Use dynamic axis ranges to update a view's axis based on a parameter or user selection.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Utilizzare gli intervalli di assi dinamici

È fondamentale che gli utenti comprendano l’intervallo rappresentato in una visualizzazione perché possano analizzare correttamente i dati. Soprattutto quando analizzano più visualizzazioni in una dashboard o in più fogli di lavoro contemporaneamente, gli utenti possono essere indotti a interpretare erroneamente i dati quando l’intervallo degli assi è diverso tra le visualizzazioni. Ad esempio, quando due grafici a barre vengono visualizzati uno accanto all’altro, le barre in entrambi i grafici potrebbero sembrare di dimensioni equivalenti. Tuttavia, gli assi potrebbero avere intervalli molto diversi, rendendo i grafici fuorvianti.

Per aiutare gli utenti a comprendere l’intervallo dell’asse, nella versione 2023.3 e successive, gli autori possono utilizzare gli intervalli di assi dinamici per impostare i valori minimo e massimo di un intervallo di assi utilizzando parametri numerici o parametri di data. Di conseguenza, quando gli utenti esplorano le visualizzazioni, gli assi vengono aggiornati in modo sincrono. Ciò consente agli utenti di analizzare i dati tra le visualizzazioni in modo semplice e accurato. Inoltre, limitando l’intervallo dei dati, puoi visualizzare un sottoinsieme di dati senza filtrare i dati sottostanti o influire sulla media mobile dei dati.

Gli intervalli di assi dinamici possono essere utilizzati anche per estendere o ridurre l’intervallo di un asse senza filtrare i dati sottostanti. Questa soluzione è l’ideale per mostrare i progressi rispetto a un obiettivo o visualizzare una media mobile.

## Tipi di campi supportati

Gli intervalli di assi dinamici supportano qualsiasi parametro compatibile con l’asse continuo selezionato, ad esempio:

- Parametri numerici
- Parametri temporali (data o dateTime)

## Configurare un intervallo di assi dinamico in base alla selezione

A partire da Tableau 2025.3, puoi aggiornare automaticamente l’intervallo di assi in base alla selezione dell’area, eliminando la necessità di flussi di lavoro separati per i parametri e le azioni dei parametri.

1. Da un foglio di lavoro fai clic con il pulsante destro del mouse sull’asse e seleziona Modifica asse.
2. Per Intervallo scegli Personalizzato.
3. Espandi i menu a discesa, scegli Aggiornamento sull’interazione per i punti iniziale e finale dell’intervallo.
4. Chiudi la finestra di dialogo.
5. Torna alla visualizzazione e seleziona un’area nella visualizzazione per impostare il valore corrispondente per il punto dell’intervallo scelto.  
      
    ![Finestra di dialogo Modifica asse con l’opzione per impostare l’intervallo personalizzato per inizio e fine in base all’interazione.](/tableau/current/it-it/public/desktop/it-it/Img/dynamic_axis_selection.png)

## Configurare un intervallo di assi dinamico con un parametro esistente

Puoi anche configurare l’intervallo di assi dinamico legandolo a un parametro esistente.

1. Da un foglio di lavoro [crea un parametro](https://help.tableau.com/current/pro/desktop/it-it/parameters_create.htm) per l’asse.
2. Fai clic con il pulsante destro del mouse sull’asse e seleziona Modifica asse.
3. Per Intervallo scegli Personalizzato. Seleziona quindi il parametro che hai creato per l’estensione dell’asse iniziale o finale.
4. Chiudi la finestra di dialogo.
5. Se utilizzi più fogli in una dashboard, ripeti queste operazioni per gli assi dei diversi fogli.

![Un’animazione che mostra un parametro utilizzato per creare un intervallo di assi dinamico. L’animazione mostra quindi come il filtro viene influenzato dagli intervalli dinamici.](/tableau/current/it-it/public/desktop/it-it/Img/dynamic_axis_ranges.gif)

## Comprendere le limitazioni e i casi limite

Gli intervalli di assi dinamici non vengono aggiornati all’interno delle [storie](https://help.tableau.com/current/pro/desktop/it-it/stories.htm). Se il parametro utilizzato per l’asse viene eliminato, il valore del parametro più recente viene mantenuto come estensione dell’asse. La prossima volta che modificherai l’asse, un messaggio di errore ti chiederà di scegliere un nuovo parametro da utilizzare.