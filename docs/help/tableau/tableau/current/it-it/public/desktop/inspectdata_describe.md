---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 06290dcc0df34fd222666d61324180037530d321fc4ad98c859ea4b4cfbfa98c
title: Ottenere i dettagli sui campi e i fogli in una cartella di lavoro
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/inspectdata_describe.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/inspectdata_describe.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8b472f317ef75da7d0ee5fe33579b362adb1331e02ece0a78faf656edbcc5846
description: Get details about fields and sheets in a workbook using Describe Sheet and Describe.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Ottenere i dettagli sui campi e i fogli in una cartella di lavoro

Per visualizzare i dettagli degli elementi in uso in una visualizzazione, seleziona il menu **Foglio di lavoro** e quindi fai clic su **Descrivi foglio**.

Per informazioni dettagliate su un campo (ad esempio, ruolo dati, tipo di dati, dominio, aggregazione, formula di calcolo), fai clic su **Descrivi** nel menu di scelta rapida di un campo nel riquadro **Dati**. Puoi condividere tali dettagli con altri utenti copiando il testo di riepilogo.

**Nota**: per informazioni correlate, consulta questi post di blog dei Tableau Visionary Ryan Sleeper (PlayfairData) e Bridget Cogley (TableauFit): [3 Ways the Describe Feature Can Help You Use Tableau](https://playfairdata.com/3-ways-describe-feature-can-help-use-tableau/) e [10 Intro Tips to Tableau When You’re Handed Someone Else’s Workbooks](https://www.tableaufit.com/10-intro-tips-tableau-youre-handed-someone-elses-workbooks/).

## Visualizzare i dettagli del foglio

Fai clic su Foglio di lavoro > Descrivi foglio per visualizzare una descrizione della cartella di lavoro, dell’origine dati, dei campi e del layout del foglio di lavoro corrente. Questo riepilogo include la didascalia nella prima riga, ma fornisce altre importanti informazioni di riepilogo. Puoi copiare e incollare queste informazioni in altre applicazioni.

![Descrivere un foglio di lavoro tramite la scheda Descrizione foglio.](/tableau/current/it-it/public/desktop/it-it/Img/describesheet.gif)

**Nota:** se le linee di tendenza sono attive, nella finestra di dialogo Descrivi foglio sono incluse informazioni sul modello della linea di tendenza. Per maggiori informazioni, consulta [Valutare la significatività delle linee di tendenza](https://help.tableau.com/current/public/desktop/it-it/trendlines_add.htm#significance). Se la funzione Previsione è attiva, la finestra di dialogo Descrivi foglio include informazioni sui dati stimati. Per maggiori informazioni, consulta [Descrizioni delle previsioni](https://help.tableau.com/current/public/desktop/it-it/forecast_describe.htm).

## Visualizzare i dettagli dei campi

Facendo clic su Descrivi nel menu di scelta rapida di un campo nel riquadro Dati, puoi visualizzare una descrizione della cartella di lavoro, dell’origine dati, dei campi e del layout del foglio di lavoro corrente. Questo riepilogo include la didascalia nella prima riga, ma fornisce altre importanti informazioni di riepilogo. Puoi copiare e incollare queste informazioni in altre applicazioni.

![Descrivere un campo nel riquadro Dati.](/tableau/current/it-it/public/desktop/it-it/Img/describefield.gif)

## Trovare un campo nel riquadro Dati

Da un campo nella vista, puoi facilmente individuare lo stesso campo nel riquadro Dati. Può risultare utile quando devi lavorare su un campo specifico in un lungo elenco di campi o quando i campi hanno nomi simili.

Per trovare un campo nel riquadro Dati:

1. Fai clic con il pulsante destro del mouse sul campo nella vista per aprire il menu a discesa
2. Seleziona **Trova nel riquadro Dati**

Il campo nel riquadro Dati viene evidenziato così com'è quando si fa clic su di esso.

![Il menu a discesa per il campo Genere e lo stesso campo evidenziato nel riquadro Dati](/tableau/current/it-it/public/desktop/it-it/Img/inspectdata_find-in-data-pane.png)