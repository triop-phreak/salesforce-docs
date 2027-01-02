---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5e664ab73d2ed18400aeb5f2a1ebe88c3104c54cea2799d6543453c9e86106ed
title: Azioni in esecuzione
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/actions_running.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/actions_running.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 375453bb506d29702a9d511052b09f3ade0560f79d1216a8bcd5bf396e7be357
description: Choose how users trigger actions in Tableau using Hover, Select, or Menu interaction methods.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Azioni in esecuzione

A seconda di come viene creata l’azione, puoi eseguire un’azione utilizzando uno dei seguenti tre metodi:

- Passaggio del puntatore - Posiziona il puntatore su un indicatore nella vista per eseguire l’azione. Questa opzione è ideale per le azioni di evidenziazione e di filtro all’interno di una dashboard.
- Seleziona - Fai clic su un indicatore nella vista per eseguire l’azione. Questa opzione funziona correttamente per tutti i tipi di azioni.
- Menu - In Tableau Desktop, fai clic con il pulsante destro del mouse (Control-clic su Mac) su un indicatore selezionato nella vista e seleziona un’opzione nel menu di scelta rapida. In Tableau Server o Tableau Cloud, fai clic con il pulsante sinistro del mouse (fai clic su Mac) su un indicatore selezionato nella vista per visualizzare il menu di scelta rapida. Questa opzione funziona correttamente per le azioni di filtro e URL.

<table class="TableStyle-Basic-NoBorder" style="text-align: left;border-top: none;border-bottom: none;border-left: none;border-right: none;mc-table-style: url('Resources/TableStyles/Basic-NoBorder.css');" cellspacing="0"><colgroup><col title="1" style="width: 26;" class="Column-Column1"><col title="2" style="width: 26;" class="Column-Column1"><col title="3" style="width: 49;" class="Column-Column1"></colgroup><tbody style="vertical-align: top;"><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><span class="uicontrol">Passa il puntatore</span></td><td class="BodyE-Column1-Body1"><span class="uicontrol">Seleziona</span></td><td class="BodyD-Column1-Body1"><span class="uicontrol">Menu</span></td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/it-it/Img/actions2.png" style="text-align: center;" alt="Grafico a dispersione con due cluster di punti."></td><td class="BodyB-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/it-it/Img/actions4.png" style="text-align: center;" alt="Grafico a dispersione con due cluster di punti e un cursore che seleziona un indicatore."></td><td class="BodyA-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/it-it/Img/actions1.png" style="text-align: center;" alt="Informazioni con nome del prodotto, modalità di spedizione, profitto e qualità."></td></tr></tbody></table>

I collegamenti non sono sempre visibili per ogni foglio di lavoro e indicatore. Poiché i collegamenti vengono associati a campi specifici nell’origine dati, i collegamenti saranno disponibili solo per i fogli di lavoro che utilizzano i campi associati. Ad esempio, se aggiungi un collegamento ipertestuale che utilizza sia Latitudine che Longitudine come parametri nel collegamento, tale collegamento sarà disponibile solo per i fogli di lavoro che utilizzano Latitudine e Longitudine nella vista. Inoltre, il collegamento è disponibile solo su indicatori e intestazioni contenenti valori pertinenti.