---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 63bbbc3787c1db4b8ac6c0c4b1274f99c8c38c5d1dbd4a7640d7a5d6c7a55964
title: Modificare i livelli di data
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/dates_levels.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/dates_levels.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7104c82ab6ad57f17e0328b6feca07a7676078651df066a279fe33548f94549e
description: Change the date level of a field-such as year, quarter, or month-on shelves in a view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Modificare i livelli di data

Per modificare il livello di data di un campo, trascinalo su Righe o Colonne (o un altro spazio), fai clic sul menu contestuale, quindi seleziona un livello.

Ogni livello ha un’anteprima per indicare l’effetto dell’impostazione.

![Seleziona i livelli data.](/tableau/current/it-it/public/desktop/it-it/Img/date_level_selection.gif)

**Per saperne di più**: per i concetti relativi alle date, consulta il post [Dates in Tableau make me want to tear my hair out!](https://vizpainter.com/dates-in-tableau-make-me-want-to-tear-my-hair-out/) nel blog [VizPainter](https://vizpainter.com/) di Josh Milligan, Tableau Visionary. Per una dimostrazione approfondita di come funzionano i valori e le parti della data, guarda il video gratuito di presentazione [Greatest of All Time Analytics: Conquering Date Calculations](https://tc19.tableau.com/learn/sessions/greatest-all-time-analytics-conquering-date-calculations) (58 minuti).

In Tableau Desktop, le origini dati cubo (multidimensionali) sono supportate solo per Windows. Per le date del cubo (multidimensionali), i livelli disponibili nel menu contestuale vengono forniti dai livelli definiti nella gerarchia di date.

## Impostazioni del livello di data

Le impostazioni del livello di data sono organizzate per sezioni per le parti e i valori della data.

Le parti di data forniscono dati aggregati al livello di una parte specifica di una data. Ad esempio, il mese di maggio di qualsiasi anno o l’ottavo giorno di qualsiasi mese.

![Menu a discesa con evidenziate le seguenti opzioni per la data: anno, trimestre, mese, giorno e altro.](/tableau/current/it-it/public/desktop/it-it/Img/date_level_date_part.png)

_Parti della data_

I valori di data forniscono la data effettiva troncata a un livello specifico, ad esempio "maggio 2015" o "8 maggio 2015".

![Menu a discesa con evidenziati i seguenti valori per la data: anno, trimestre, mese, numero di settimana, giorno e altro.](/tableau/current/it-it/public/desktop/it-it/Img/date_level_date_value.png)

Valori di data (detti anche date troncate o Date Truncs)

Per ottenere il livello di dettaglio più granulare, noto anche come dati a livello di riga o a livello di record, seleziona Data esatta.

![Menu a discesa con l'opzione Data esatta evidenziata.](/tableau/current/it-it/public/desktop/it-it/Img/date_level_exact.png)

Data esatta

Quando selezioni un livello particolare, Tableau esegue un calcolo nel campo Data. Ad esempio, una determinata riga dell’origine dati ha una voce data di 23/01/16. L’anno è 2016, il trimestre è 1 perché gennaio rientra nel primo trimestre, mentre il numero della settimana è 4 perché il 23 di gennaio rientra nella quarta settimana.

La modalità di calcolo del livello di data dipende dalla configurazione delle proprietà della data per l’origine dati. Per ulteriori informazioni, consulta [Proprietà data per un’origine dati](https://help.tableau.com/current/public/desktop/it-it/date_properties.htm).

**Nota:** non tutti i livelli di data sono sempre rilevanti. Ad esempio, se il formato di data non include informazioni sul tempo, ad esempio l’ora, il minuto o il secondo, queste opzioni non consentiranno di aggiungere dati alla vista.

## Utilizzare più livelli di data nella stessa vista

Puoi utilizzare le date in vari livelli di dettaglio simultaneamente. A tale scopo, fai clic sul comando ![Simbolo più.](/tableau/current/it-it/public/desktop/it-it/Img/symbol_plusminus.png) in un campo data della vista. Questa operazione è nota come drill-down di una data. Ad esempio, se si effettua il drill-down in un campo data distinto YEAR(Data ordine), Tableau aggiunge un secondo campo a destra della data iniziale, QUARTER(Data ordine). Puoi continuare a eseguire il drill-down fino a raggiungere la granularità più particolareggiata disponibile per quel campo data.

Puoi inoltre trascinare più volte i campi data nello spazio Righe o Colonne più volte per annidarli e per eseguire il drill-down in base ai vari livelli di dettaglio.

Ad esempio, questa vista esegue il drill-down dal livello dell’anno per visualizzare anche il livello del trimestre.

![Grafico a linee che mostra profitti e vendite per trimestre dal 2012 al 2015.](/tableau/current/it-it/public/desktop/it-it/Img/dates_3.png)

Rimuovendo uno dei campi data e selezionando Mese dal menu di scelta rapida del campo data rimanente, puoi visualizzare i dati per ogni mese in tutti gli anni.

![Grafico a linee che mostra profitti e vendite per mese.](/tableau/current/it-it/public/desktop/it-it/Img/dates_4.png)

Per visualizzare anche una granularità più particolareggiata, seleziona Mese dalla sezione inferiore del menu contestuale.

![Un menu di scelta rapida del campo con opzioni per filtrare i dati per mese, trimestre, anno e altro ancora.](/tableau/current/it-it/public/desktop/it-it/Img/dates_4point5.png)

Tableau visualizza quindi le date nell’intervallo di anni disponibili, a livello mensile di granularità.

![Grafico a linee che mostra l'andamento dei profitti e delle vendite.](/tableau/current/it-it/public/desktop/it-it/Img/dates_5.png)