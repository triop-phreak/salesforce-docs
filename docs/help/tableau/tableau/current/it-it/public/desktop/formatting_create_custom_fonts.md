---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d3eb3f583c1d6545515649ec4b73e2824a48c8d0728df8a9249514cd1cf7aebc
title: Usare caratteri personalizzati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/formatting_create_custom_fonts.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/formatting_create_custom_fonts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a473763dd82dde620b2e0a12bda6cabec18192aeca3d8073644f2b0957120916
description: Use and publish custom fonts in Tableau visualizations and published workbooks.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Usare caratteri personalizzati

Tableau offre una serie di caratteri da utilizzare nelle visualizzazioni, compreso il suo carattere tipografico predefinito: Tableau. Tuttavia, puoi utilizzare anche un carattere diverso da quello fornito. Ad esempio, puoi utilizzare un tipo di carattere esclusivo per il marchio della tua azienda.

Per utilizzare un carattere personalizzato in Tableau, è innanzitutto necessario installarlo nei computer su cui Tableau è in esecuzione. Ciò comprende Tableau Desktop e, se pubblichi su Tableau Server, tutti i computer che eseguono Tableau Server.

> [!IMPORTANT]
> 
> **Importante**: se un carattere specificato in Tableau Desktop non è installato anche in tutti i nodi di Tableau Server, Tableau Server sostituirà un carattere predefinito.

Per assicurarti che Tableau Server possa eseguire correttamente il rendering del carattere, verifica che il tipo di carattere sia presente nell’elenco di caratteri in tutti i browser. Questi caratteri comunemente installati sono chiamati caratteri "web-safe", come descritto [qui](https://www.cssfontstack.com/).

**Nota:** se scarichi una cartella di lavoro da Tableau Server, i caratteri personalizzati non vengono scaricati con la cartella di lavoro.

Per maggiori informazioni sull’installazione di caratteri, vedi i collegamenti seguenti:

- [Installazione o rimozione di un tipo di carattere in Windows](https://support.microsoft.com/it-it/help/314960) (Microsoft Knowledge Base)
- [Come installare e rimuovere i font sul Mac](https://support.apple.com/it-it/HT201749) (Apple Support)

Una volta installato, il carattere viene visualizzato nel riquadro formattazione in Tableau Desktop, dove puoi utilizzarlo per modificare i caratteri a livello di cartella di lavoro o foglio di lavoro. Per maggiori informazioni, consulta [Formattare a livello di cartella di lavoro](https://help.tableau.com/current/public/desktop/it-it/formatting_workbook.htm), [Formattare a livello di foglio di lavoro](https://help.tableau.com/current/public/desktop/it-it/formatting_worksheet.htm) e [Formattare testo e numeri](https://help.tableau.com/current/public/desktop/it-it/formatting_specific.htm).

## Pubblicare caratteri personalizzati

La pubblicazione di una cartella di lavoro con un carattere personalizzato dipende dal modo in cui l’autore e la cartella di lavoro pubblicata interagiscono correttamente.

<table style="width: 100%;"><colgroup><col style="width: 50%;"><col></colgroup><tbody><tr><td><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/Font_Flow_2.png" alt="Diagramma che illustra le connessioni tra un server, un desktop, un connettore e Tableau."></p></td><td><h4>Pubblicazione di un flusso di lavoro personalizzato dei caratteri</h4><ol style="list-style-type: upper-alpha;"><li value="1"><p>La cartella di lavoro è stata creata in <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</p><p><span class="uicontrol">oppure</span></p></li><li value="2"><p>La cartella di lavoro viene creata utilizzando la progettazione Web.</p></li></ol><p><span class="uicontrol">allora</span></p><ol style="list-style-type: upper-alpha;" start="3"><li value="3"><p>La cartella di lavoro è pubblicata su Tableau Server.</p><p><span class="uicontrol">oppure</span></p></li><li value="4"><p>La cartella di lavoro è pubblicata su Tableau Cloud.</p></li></ol></td></tr></tbody></table>

<table class="table--plain"><tbody><tr><td><h4>Se</h4></td><td><h4>Allora</h4></td></tr><tr><td><p><span class="uicontrol">A</span>: la cartella di lavoro viene creata in <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</p></td><td><p>Puoi utilizzare qualsiasi carattere installato sul computer nella cartella di lavoro.</p></td></tr><tr><td><p><span class="uicontrol">B</span>: la cartella di lavoro viene creata utilizzando la progettazione Web.</p></td><td><p>Solo i caratteri installati su Tableau Server o Tableau Cloud sono funzionali alla formattazione del testo.</p></td></tr><tr><td><p><span class="uicontrol">C</span>: la cartella di lavoro è pubblicata su Tableau Server.</p></td><td><p>Qualsiasi carattere personalizzato deve essere installato su tutti i nodi del server.</p><p>Se il carattere non è installato su Tableau Server, il carattere di disinstallazione verrà sostituito da un carattere sostitutivo al momento della pubblicazione.</p></td></tr><tr><td><p><span class="uicontrol">D</span>: la cartella di lavoro è pubblicata su Tableau Cloud.</p></td><td><p>Verranno visualizzati solo i caratteri supportati da Tableau Cloud.</p><p>Tutti i caratteri non supportati nella cartella di lavoro saranno sostituiti da un carattere sostitutivo al momento della pubblicazione. Per un elenco dei caratteri supportati, consulta <a href="https://help.salesforce.com/s/articleView?id=001472975&amp;type=1" target="_blank">Knowledge Base: caratteri non visualizzati come previsto</a>.</p></td></tr></tbody></table>

### Risoluzione dei problemi relativi ai caratteri personalizzati nelle cartelle di lavoro pubblicate

Una volta pubblicato, qualsiasi Viewer della cartella di lavoro pubblicata dovrà presentare i caratteri personalizzati installati sul proprio computer. Per questo motivo è buona prassi limitare i caratteri ai caratteri di Tableau o ai caratteri web safe.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"><col class="Column-Column1"></colgroup><thead><tr class="Head-Header1"><th class="HeadE-Column1-Header1"><h3 is="heading-item" :level="3" id="problema">Problema</h3></th><th class="HeadD-Column1-Header1"><h3 is="heading-item" :level="3" id="possibile-soluzione">Possibile soluzione</h3></th></tr></thead><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><p>Alcuni caratteri sono accurati nella vista, ma altri no.</p></td><td class="BodyD-Column1-Body1">Quando una vista presenta molti indicatori, il server eseguirà il rendering degli indicatori sul lato server e li visualizzerà come immagine statica. Ciò può comportare che alcuni caratteri della vista possano apparire incoerenti con il resto della vista. Per risolvere questo problema, riduci il numero di indicatori per vista.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2"><p>La spaziatura del carattere viene visualizzata diversamente per i diversi Viewer.</p></td><td class="BodyD-Column1-Body2">Se il Viewer presenta il carattere personalizzato installato sul proprio computer, vedrà il font visualizzato con precisione. Tuttavia, ogni browser utilizza un metodo leggermente diverso per il rendering dei caratteri, per cui sono previste leggere differenze tra i browser.</td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1"><p>I Viewer visualizzano un carattere diverso.</p></td><td class="BodyA-Column1-Body1">Se il Viewer non presenta il carattere personalizzato installato sul proprio computer, qualsiasi carattere disinstallato nella cartella di lavoro sarà sostituito da un carattere sostitutivo selezionato dal browser.</td></tr></tbody></table>