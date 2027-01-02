---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f1157ffbc0a8d0dc6069d25e7368c952825d6251578c47aeb8b4a83f526bb4b
title: Evidenziazione legenda
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/actions_highlight_colorlegend.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/actions_highlight_colorlegend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7db78d3730829fe597c3e185c9d03fb8c058c996f027d48b5eab7ea5dc6edbe9
description: Turn on legend highlighting to emphasize marks tied to a color legend item and dim the rest.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Evidenziazione legenda

È possibile utilizzare l’evidenziazione della legenda per concentrare l’attenzione degli utenti su indicatori specifici in una vista. Quando l’evidenziazione della legenda è attiva, gli indicatori associati all’elemento della legenda vengono evidenziati, mentre gli altri indicatori sono meno visibili.

Attiva l’evidenziazione singola ![Icona Evidenziatore.](/tableau/current/it-it/public/desktop/it-it/Img/oneway_highlight_icon.png) o doppia ![Icona di evidenziazione bidirezionale, una penna con una linea disegnata al di sotto.](/tableau/current/it-it/public/desktop/it-it/Img/twoway_highlight_icon.png) per evidenziare gli indicatori nella vista. L’icona nella parte superiore della legenda indica la modalità in uso.

- L’evidenziazione singola ti consente di evidenziare gli indicatori utilizzando i valori della legenda.
- L’evidenziazione doppia ti consente di evidenziare gli indicatori utilizzando la legenda o la vista. Questa è la modalità predefinita. Quando evidenzi gli indicatori nella vista, si evidenzia anche il membro corrispondente nella legenda.

Puoi anche disattivare l’evidenziazione per il foglio o la cartella di lavoro dalla barra degli strumenti. Questa azione nasconde l’icona di evidenziazione sulla legenda. Per ulteriori informazioni sull’utilizzo dell’opzione di evidenziazione della barra degli strumenti, consulta la sezione [Pulsante Evidenzia della barra degli strumenti](https://help.tableau.com/current/public/desktop/it-it/actions_highlight_toolbar.htm).

In questo esempio, le viste sottostanti illustrano la relazione tra la quantità di ordini e il profitto per diversi prodotti. La vista a sinistra utilizza la funzionalità standard per la legenda dei colori, dove tutti gli indicatori sono colorati in base alla modalità di spedizione. La vista a destra utilizza l’evidenziazione della legenda per mettere in risalto i prodotti che sono stati consegnati tramite una spedizione di seconda classe.

<table><tbody><tr><td style="text-align: left;"><b>Legenda dei colori normale</b></td><td style="text-align: left;">&nbsp;</td><td style="text-align: left;"><b>Evidenziazione legenda dei colori abilitata</b></td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/public/desktop/it-it/Img/legend_highlight3.png" alt="Legenda dei colori standard in una visualizzazione con tutti gli indicatori colorati in base alla modalità di spedizione."></td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/public/desktop/it-it/Img/legend_highlight4.png" alt="Evidenziazione della legenda a colori abilitata in una visualizzazione che richiama l'attenzione sui prodotti consegnati tramite spedizione di seconda classe."></td></tr></tbody></table>

Passa facilmente tra l’evidenziazione legenda e le modalità normali, utilizzando il menu della scheda della legenda. Per le legende dei colori, se desideri evidenziare una vista, assegna i colori di evidenziazione alla tavolozza dei colori. I colori di evidenziazione sostituiscono i colori precedenti.

## Attivare l’evidenziazione della legenda

1. Fai clic sul pulsante Evidenzia ![Icona Evidenziatore.](/tableau/current/it-it/public/desktop/it-it/Img/symbol_highlight.png)nella parte superiore della legenda.
    
    Se stai utilizzando Tableau Desktop, puoi attivare l’evidenziazione della legenda anche selezionando Evidenzia elementi selezionati nel menu della scheda della legenda.
    
    Questo esempio mostra l’evidenziazione utilizzando la legenda dei colori. L’evidenziazione della legenda dei colori è attivata per impostazione predefinita.
    
    ![Icona Evidenziatore su una legenda dei colori.](/tableau/current/it-it/public/desktop/it-it/Img/highlight8.png)
2. Seleziona un elemento nella legenda dei colori.
    
    Una volta attivata l’evidenziazione della legenda, puoi concentrarti in modo rapido su dati specifici nella vista selezionando elementi diversi nella legenda dei colori. Quando attivi l’evidenziazione della legenda, viene creata un’azione di evidenziazione che puoi modificare nella finestra di dialogo Azioni.

## Disattivare l’evidenziazione della legenda

Fai clic sul pulsante Evidenzia ![Icona Evidenziatore.](/tableau/current/it-it/public/desktop/it-it/Img/symbol_highlight.png)nella parte superiore della legenda. In questo modo passi all’evidenziazione singola, per cui puoi utilizzare la legenda per evidenziare gli indicatori corrispondenti nella vista.

### Evidenziazione della legenda in Tableau Desktop

Se stai utilizzando Tableau Desktop, puoi disattivare l’evidenziazione della legenda anche selezionando Evidenzia elementi selezionati nel menu della scheda della legenda. Quando disattivi l’evidenziazione della legenda, l’azione scompare dalla finestra di dialogo Azioni.

Se ti piace l’evidenziazione della vista e desideri mantenere evidenziato un membro specifico anche dopo aver disattivato la modalità di evidenziazione della legenda, puoi assegnare i colori di evidenziazione alla tavolozza dei colori esistente. La legenda dei colori originale viene eliminata e i colori di evidenziazione diventano la nuova tavolozza di colori per la legenda.

Per assegnare i colori di evidenziazione alla tavolozza dei colori, seleziona Assegna colori di evidenziazione alla tavolozza nel menu della scheda della legenda dei colori.

![Menu di scelta rapida con opzione per assegnare colori di evidenziazione alla tavolozza.](/tableau/current/it-it/public/desktop/it-it/Img/highlight6.png)