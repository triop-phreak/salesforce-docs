---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d3d615ee1d476451b765e3c433bb199663ed9116104e48704e1e062c833ef66f
title: Riquadro Analisi
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/environ_workspace_analytics_pane.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/environ_workspace_analytics_pane.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b519572918baf3b262531aafb320e7a9b25bfbf66de7f1862860921c21c44e7
description: Use the Analytics pane to add reference lines, trend lines, forecasts, and box plots to a view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Applicare l’analisi avanzata a una vista (riquadro Analisi)

Trascina linee di riferimento, diagrammi a scatola, linee di tendenza, previsioni e altri elementi nella vista dal riquadro Analisi.Passa dal riquadro Dati al riquadro Analisi facendo clic sulle schede nella parte superiore della barra laterale sinistra.

![Riquadro Analisi che mostra le opzioni per aggiungere oggetti Analisi alla vista.](/tableau/current/it-it/public/desktop/it-it/Img/environ_analytics_pane.png)

Riquadro Analisi di Tableau Desktop

In Tableau Desktop, le opzioni per l’aggiunta di oggetti di analisi alla vista sono disponibili nel riquadro o menu Analisi oppure nel contesto della vista.Quando ad esempio si modifica un asse sono disponibili righe di riferimento e bande, mentre dal menu Analisi è possibile selezionare le linee di tendenza e le previsioni.

Il riquadro Analisi fornisce accesso alle varie opzioni con la funzione trascina e rilascia.

Sul Web, la maggior parte degli oggetti di analisi sono disponibili nel riquadro Analisi.

## Aggiungere un oggetto di analisi alla vista

Per aggiungere un elemento dal riquadro Analisi, trascinalo nella vista.Quando trascini un elemento dal riquadro Analisi, Tableau mostra le possibili destinazioni per tale elemento.La gamma delle scelte varia a seconda del tipo di voce e della vista corrente.

In un caso semplice, l’area di destinazione di rilascio offre queste tre opzioni:

![Visualizzazione con un campo Mediana con quartili trascinato sul foglio.](/tableau/current/it-it/public/desktop/it-it/Img/analytics_drop_options_simple.png)

I termini Tabella, Riquadro e Cella definiscono lo scopo dell’elemento:

![Tre grafici a barre che confrontano le vendite per tre regioni nel 2009 e nel 2010, mostrando le vendite medie per l'intera tabella, per riquadro e per cella.](/tableau/current/it-it/public/desktop/it-it/Img/reflines_scope1.png)

Per una vista più complicata, ad esempio una vista con assi doppi, Tableau mostra un’area di destinazione di rilascio simile alla seguente:

![Opzioni Aggiungi una Mediana con quartili visualizzate per Tabella, Riquadro e Cella.](/tableau/current/it-it/public/desktop/it-it/Img/analytics_drop_options.png)

Se rilasciassi l’elemento in una delle tre caselle più grandi dell’intestazione nella parte superiore dell’area di rilascio di destinazione, ad esempio la casella Tabella, verrebbe aggiunta una mediana con quartili separata per ogni asse:

![Un grafico a linee rappresenta visivamente la correlazione tra profitti e vendite nel tempo.](/tableau/current/it-it/public/desktop/it-it/Img/analytics_drop_table_result_497x310.png)

Ma se rilasci l’elemento in una delle sei caselle inferiori allineate a una misura specifica, la mediana con quartili verrebbe aggiunta solo sull’asse corrispondente, nell’ambito specificato.

## Eliminare un oggetto di analisi dalla vista

Puoi eliminare un oggetto di analisi dalla vista facendo clic su Annulla oppure trascinandolo via dalla vista per eliminarlo.

Puoi anche fare clic su un elemento e selezionare Rimuovi dalle informazioni.

**Nota**: alcuni elementi del riquadro Analisi (Mediana con quartili e Media con IC del 95%) possono aggiungere sia una riga di riferimento che una distribuzione di riferimento.A meno che non ricorri al comando Annulla, dovrai eliminare questi elementi separatamente.

## Modificare un oggetto di analisi nella vista

Per modificare un elemento aggiunto dal riquadro Analisi, fai clic sull’elemento e seleziona Modifica dalle informazioni.Per ulteriori opzioni di modifica, consulta di seguito la sezione relativa a un particolare tipo di elemento nelle definizioni dell’oggetto di Analisi.

## Definizioni di oggetti di analisi

Gli elementi seguenti possono essere trascinati dal riquadro Analisi e rilasciati nella vista.Se non è possibile applicare un oggetto di analisi alla configurazione corrente dei campi nella vista, l’oggetto non è disponibile.

### Linea costante

Aggiunge una o più linee costanti alla vista.È possibile aggiungere una linea costante per una misura specifica, per tutte le misure o per le dimensioni di data.Quando aggiungi una linea costante, Tableau mostra un prompt Valore in cui specificare il valore della costante:

![Campo Valore con una data inserita manualmente nel campo.](/tableau/current/it-it/public/desktop/it-it/Img/analytics_drop_constant.png)

In Tableau Desktop, il prompt Valore per un valore data è un controllo calendario:

![Campo Valore con un calendario per la selezione di un valore data costante.](/tableau/current/it-it/public/desktop/it-it/Img/analytics_drop_constant_date.png)

È possibile fare clic su una linea costante ottenuta e selezionare Modifica o Rimuovi.In Tableau Desktop esiste una terza opzione: Formato.Selezionando Modifica si apre la finestra di dialogo Modifica linea di riferimento.Per i dettagli, consulta [Modificare linee di riferimento, bande e distribuzioni esistenti](https://help.tableau.com/current/public/desktop/it-it/reference_lines.htm#Edit_Existing_Reference_Lines_and_Bands) nell’articolo **Linee di riferimento, bande, distribuzioni e caselle**.Un altro modo per modificare una linea in Tableau Desktop consiste nel fare clic con il pulsante destro del mouse (CTRL+clic su Mac) sull’asse pertinente e selezionare Modifica linea di riferimento.

### Linea media

Aggiunge una o più linee medie alla vista.Puoi aggiungere una linea media per una misura specifica o per tutte le misure.

Puoi fare clic su una riga media risultante e selezionare un’aggregazione diversa, ad esempio Totale o Somma.È inoltre possibile selezionare Modifica o Rimuovi.In Tableau Desktop esiste una terza opzione: Formato.Selezionando Modifica si apre la finestra di dialogo Modifica linea di riferimento.Per i dettagli, consulta [Modificare linee di riferimento, bande e distribuzioni esistenti](https://help.tableau.com/current/public/desktop/it-it/reference_lines.htm#Edit_Existing_Reference_Lines_and_Bands) nell’articolo **Linee di riferimento, bande, distribuzioni e caselle**.Un altro modo per modificare una linea in Tableau Desktop consiste nel fare clic con il pulsante destro del mouse (CTRL+clic su Mac) sull’asse pertinente e selezionare Modifica linea di riferimento.

### Mediana con quartili

Aggiunge uno o più insiemi di linee mediane e di fasce di distribuzione alla vista.Puoi aggiungere una mediana con quartili per una misura specifica o per tutte le misure.

Le fasce di distribuzione vengono calcolate come quartili, i due quartili centrali sono ombreggiati.

È possibile fare clic su una distribuzione o una linea mediana risultante e selezionare Modifica o Rimuovi.In Tableau Desktop esiste una terza opzione: Formato.Le linee mediane e le distribuzioni devono essere modificate, formattate o rimosse separatamente.Selezionando Modifica si apre la finestra di dialogo Modifica linea di riferimento.Per visualizzare le opzioni, devi fare clic sul bordo esterno di una banda di distribuzione. Facendo clic al centro della banda non otterrai alcun effetto.Per i dettagli, consulta [Modificare linee di riferimento, bande e distribuzioni esistenti](https://help.tableau.com/current/public/desktop/it-it/reference_lines.htm#Edit_Existing_Reference_Lines_and_Bands) nell’articolo **Linee di riferimento, bande, distribuzioni e caselle**.Un altro modo per modificare una linea o una distribuzione in Tableau Desktop consiste nel fare clic con il pulsante destro del mouse (CTRL+clic su Mac) sull’asse pertinente e selezionare Modifica linea di riferimento.Un sottomenu offre due possibilità di scelta: Quartili e Valore mediano.

Per maggiori informazioni sui tipi di distribuzione, inclusi i quartili, consulta [Aggiungere distribuzioni di riferimento](https://help.tableau.com/current/public/desktop/it-it/reference_lines.htm#Add_Reference_Distributions) nell’articolo **Linee di riferimento, bande, distribuzioni e riquadri**.

### Diagramma a scatola

Aggiunge uno o più diagrammi a scatola alla vista.Puoi aggiungere i diagrammi a scatola per una misura specifica o per tutte le misure.L’ambito di un diagramma a scatola è sempre Cella (e mai Tabella o Riquadro).

Fai clic o posiziona il puntatore del mouse su una delle linee orizzontali nel diagramma a scatola per visualizzare informazioni statistiche relative a baffi, quartili e valori mediani.

È anche possibile selezionare Modifica o Rimuovi quando fai clic su una linea.In Tableau Desktop esiste una terza opzione: Formato.Selezionando Modifica si apre la finestra di dialogo Modifica linea di riferimento.Un altro modo per modificare un diagramma a scatola in Tableau Desktop consiste nel fare clic con il pulsante destro del mouse (CTRL+clic su Mac) sull’asse pertinente e selezionare Modifica linea di riferimento.

**Nota**: in Tableau Desktop, nel riquadro Analisi sono presenti due voci denominate Diagramma a scatola.Per l’opzione del Diagramma a scatola nella sezione Riepiloga, Tableau aggiunge automaticamente un diagramma a scatola per la destinazione specificata.Per l’opzione Diagramma a scatola nella sezione Personalizza, Tableau apre la finestra di dialogo dopo aver specificato una destinazione.

### Totali

Aggiunge i totali alla vista.Quando aggiungi i totali, le opzioni di rilascio sono Totali parziali, Totali complessivi colonna e Totali complessivi riga.

Per informazioni dettagliate, consulta [Mostra totali in una visualizzazione](https://help.tableau.com/current/public/desktop/it-it/calculations_totals_grandtotal_turnon.htm).

Per rimuovere i totali, fai clic sull’intestazione riga o colonna pertinente e seleziona Rimuovi.

In Tableau Desktop, puoi anche fare clic su un’intestazione riga o colonna dei totali dopo aver aggiunto i totali e impostare l’aggregazione dalle informazioni:

![Menu a discesa espanso per mostrare le opzioni Automatico, Somma, Media, Minimo e Massimo.](/tableau/current/it-it/public/desktop/it-it/Img/analytics_pane_configure_totals.png)

### Media con IC del 95%

Aggiunge uno o più insiemi di linee medie con bande di distribuzione; queste ultime vengono configurate in un intervallo di confidenza del 95%.Puoi aggiungere queste voci per una misura specifica o per tutte le misure.

Le bande di distribuzione dell’intervallo di confidenza coprono la regione in cui rientra la media della popolazione nel 95% dei casi.

È possibile fare clic su una distribuzione o una linea media risultante e selezionare Modifica o Rimuovi.In Tableau Desktop esiste una terza opzione: Formato.Selezionando Modifica si apre la finestra di dialogo Modifica linea di riferimento.Le linee e le distribuzioni medie devono essere modificate, formattate o rimosse separatamente.Per visualizzare le opzioni, devi fare clic sul bordo esterno di una banda di distribuzione. Facendo clic al centro della banda non otterrai alcun effetto.Un altro modo per modificare una linea o una distribuzione in Tableau Desktop consiste nel fare clic con il pulsante destro del mouse (CTRL+clic su Mac) sull’asse pertinente e selezionare Modifica linea di riferimento.Un sottomenu offre due possibilità di scelta: Media e Intervallo di confidenza del 95%.

Puoi anche rimuovere le linee e le bande trascinandole via dalla vista.

### Mediana con IC del 95%

Aggiunge uno o più insiemi di linee mediane con fasce di distribuzione; queste ultime vengono configurate in un intervallo di confidenza del 95%.Puoi aggiungere queste voci per una misura specifica o per tutte le misure.

Le bande di distribuzione dell’intervallo di confidenza coprono la regione in cui rientra la mediana della popolazione nel 95% dei casi.

È possibile fare clic su una distribuzione o una linea mediana risultante e selezionare Modifica, Formato o Rimuovi.In Tableau Desktop esiste una terza opzione: Formato.Selezionando Modifica si apre la finestra di dialogo Modifica linea di riferimento.Le linee e le distribuzioni mediane essere modificate, formattate o rimosse separatamente.Per visualizzare le opzioni, devi fare clic sul bordo esterno di una banda di distribuzione. Facendo clic al centro della banda non otterrai alcun effetto.Un altro modo per modificare una linea o una distribuzione in Tableau Desktop consiste nel fare clic con il pulsante destro del mouse (CTRL+clic su Mac) sull’asse pertinente e selezionare Modifica linea di riferimento.Un sottomenu offre due possibilità di scelta: Valore medianoe Intervallo di confidenza del 95%.

Puoi anche rimuovere le linee e le bande trascinandole via dalla vista.

### Linea di tendenza

Aggiunge una o più linee di tendenza alla vista.Quando aggiungi linee di tendenza, le opzioni di rilascio identificano i tipi di modello delle linee di tendenza disponibili in Tableau: Lineare, Logaritmica, Esponenzialee Polinomiale.Per alcune viste, è disponibile solo un sottoinsieme di queste opzioni.

Per informazioni dettagliate, consulta [Tipi di modello di linea di tendenza](https://help.tableau.com/current/public/desktop/it-it/trendlines_add.htm#modeltype).

Fai clic su una linea di tendenza per rimuoverla o modificarla o per visualizzare una definizione statistica.Puoi anche rimuovere una linea di tendenza trascinandola via dalla vista.

### Previsione

Aggiunge una previsione alla vista.Questa opzione è disponibile solo in Tableau Desktop, non quando modifichi una vista sul Web.La previsione è possibile solo se nella vista è presente almeno una misura.

La previsione non è supportata per le viste basate su origini dati multidimensionali.Inoltre, la vista non può contenere i seguenti elementi:

- Calcoli tabella
- Misure disaggregate
- Calcoli percentuali
- Totali o Totali parziali
- Valori data con aggregazione impostata su Data esatta

Una serie temporale contenente valori nulli impone anche vincoli.

Per maggiori informazioni, consulta [Previsioni](https://help.tableau.com/current/public/desktop/it-it/forecasting.htm).

Per rimuovere, modificare o leggere una descrizione della previsione corrente, vai al menu Analisi e seleziona Previsione.

### Linea di riferimento personalizzata

Puoi aggiungere linee di riferimento per una misura specifica o per tutte le misure.

Dopo aver trascinato una linea di riferimento dal riquadro Analisi e averla rilasciata in una destinazione, Tableau apre automaticamente una finestra di dialogo di modifica.Per informazioni sulle opzioni disponibili, consulta [Aggiungere una linea di riferimento](https://help.tableau.com/current/public/desktop/it-it/reference_lines.htm#Add_a_Reference_Line) nell’articolo **Linee di riferimento, bande, distribuzioni e riquadri**.Per tornare in seguito a questa finestra di dialogo, fai clic sulla linea e seleziona Modifica.

### Banda di riferimento personalizzata

Puoi aggiungere bande di riferimento per una misura specifica o per tutte le misure nella vista.

Dopo aver trascinato una banda di riferimento dal riquadro Analisi e averla rilasciata in una destinazione, Tableau apre automaticamente la finestra di dialogo.Per informazioni sulle opzioni disponibili, consulta [Aggiungere bande di riferimento](https://help.tableau.com/current/public/desktop/it-it/reference_lines.htm#Add_Reference_Bands) nell’articolo **Linee di riferimento, bande, distribuzioni e riquadri**.Per tornare in seguito a questa finestra di dialogo, fai clic sulla banda e seleziona Modifica.Per visualizzare le opzioni, fai clic sul bordo esterno di una banda di riferimento. Facendo clic al centro della banda non otterrai alcun effetto.

### Banda di distribuzione personalizzata

Puoi aggiungere distribuzioni di riferimento per una misura specifica o per tutte le misure nella vista.

Dopo aver trascinato una distribuzione di riferimento dal riquadro Analisi e averla rilasciata in una destinazione, Tableau apre automaticamente la finestra di dialogo.Per informazioni sulle opzioni disponibili, consulta [Aggiungere distribuzioni di riferimento](https://help.tableau.com/current/public/desktop/it-it/reference_lines.htm#Add_Reference_Distributions) nell’articolo **Linee di riferimento, bande, distribuzioni e riquadri**.Per tornare in seguito a questa finestra di dialogo, fai clic sulla banda e seleziona Modifica.Per visualizzare le opzioni, fai clic sul bordo esterno di una banda di distribuzione. Facendo clic al centro della banda non otterrai alcun effetto.

### Diagramma a scatola personalizzato

In Tableau Desktop (ma non quando modifichi una vista sul Web), puoi trascinare un diagramma a scatola dal riquadro Analisi e rilasciarlo su una destinazione.Tieni tuttavia presente che sul Web è possibile aggiungere un diagramma a scatola dalla sezione Riepiloga del riquadro Analisi.Quando trascini il Diagramma a scatola dalla sezione Personalizza, Tableau apre automaticamente la finestra di dialogo Modifica linea di riferimento, banda o riquadro.Per informazioni sulle opzioni disponibili, consulta [Aggiungere un diagramma a scatola](https://help.tableau.com/current/public/desktop/it-it/reference_lines.htm#Add_a_Box_Plot) nell’articolo **Linee di riferimento, bande, distribuzioni e riquadri**.L’ambito di un diagramma a scatola è sempre Cella (e mai Tabella o Riquadro).

Fai clic su una delle linee orizzontali nel diagramma a scatola per visualizzare informazioni statistiche relative a baffi, quartili e valori mediani.

Per tornare in seguito a questa finestra di dialogo, fai clic sulla banda e seleziona Modifica.