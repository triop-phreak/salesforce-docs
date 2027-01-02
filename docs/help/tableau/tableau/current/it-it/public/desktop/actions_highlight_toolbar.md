---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3feb862bbb0f30e8e34188a46e47adc8a12981f570b47a069faaca1cd917b382
title: Pulsante Evidenzia della barra degli strumenti
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/actions_highlight_toolbar.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/actions_highlight_toolbar.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8a59e4a3fc7ed08d8828e9106be9dc741086fff9e0add841e80cf228d47142ef
description: Use the toolbar highlight button to emphasize related marks across a view by selected fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Pulsante Evidenzia della barra degli strumenti

Un altro modo per aggiungere un’azione di evidenziazione è quello di utilizzare il pulsante di evidenziazione nella barra degli strumenti. Analogamente all’evidenziazione delle legende, il pulsante della barra degli strumenti consente di evidenziare un insieme di indicatori correlati nella vista e funziona allo stesso modo dell’evidenziazione bidirezionale. Per attivare l’evidenziatore, seleziona i campi che desideri utilizzare per evidenziare nel menu della barra degli strumenti. L’elenco a discesa mostra i campi attivi nella vista. Quindi seleziona un indicatore nella vista per visualizzare i dati relativi.

![Evidenzia il menu a cui si accede dalla barra degli strumenti.](/tableau/current/it-it/public/desktop/it-it/Img/highlightaction10.png)

Ad esempio, la vista sottostante mostra le Vendite rispetto al Profitto per Regione. Se attivi l’evidenziazione per la Modalità di spedizione, quando viene selezionato un indicatore, vengono evidenziati tutti gli altri indicatori che sono stati consegnati tramite la modalità di spedizione di quell’indicatore. In questo esempio puoi vedere rapidamente tutti i prodotti provenienti dagli Stati Uniti che sono stati spediti tramite la seconda classe.

![Evidenziatore utilizzato per visualizzare tutti i prodotti in una visualizzazione spediti tramite posta di seconda classe.](/tableau/current/it-it/public/desktop/it-it/Img/highlightaction11.png)

Anche il menu della barra degli strumenti consente di evidenziare Tutti i campi o Date e orari. Tutti i campi considera tutti i campi nella vista quando si identificano i record corrispondenti; Date e orari considera tutti i campi di data e ora nella vista.

Quando si usa il pulsante Evidenzia della barra degli strumenti in Tableau Desktop, viene creata un’azione nella finestra di dialogo Azioni. Puoi modificare l’azione per creare un comportamento di evidenziazione più avanzato. Per ulteriori informazioni sulla modifica delle azioni, consulta [Creare azioni di evidenziazione avanzate](https://help.tableau.com/current/public/desktop/it-it/actions_highlight_advanced.htm).

Infine, puoi usare il pulsante della barra degli strumenti per disabilitare l’evidenziazione sull’intera cartella di lavoro o solo per il foglio attivo. Queste opzioni disabilitano l’evidenziazione solo per le legende. Non disattivano la possibilità di evidenziare manualmente gli indicatori o di utilizzare il controllo Evidenziatore.

Quando si disattiva l’evidenziazione dal pulsante della barra degli strumenti, l’icona di evidenziazione viene nascosta sulla legenda e l’opzione di menu Evidenzia elementi selezionati è disattivata nel menu di scelta rapida per la legenda.

![Opzione per disattivare l'evidenziazione dalla barra degli strumenti.](/tableau/current/it-it/public/desktop/it-it/Img/highlightaction12.png)