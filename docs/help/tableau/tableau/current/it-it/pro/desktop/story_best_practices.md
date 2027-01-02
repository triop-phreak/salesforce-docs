---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8759a2208518bbc63c9c18713eb4d8eedbfaea6b267ddf32e8e122de4092d124
title: Best practice per raccontare grandi storie
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/story_best_practices.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/story_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 471e847c98f0d536a7ee9f4aea992a0a831743b1b8ee63f1798fa7dac60182f2
description: Best practices for telling great data stories in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Best practice per raccontare grandi storie

Una buona storia basata sui dati dà alla luce dati e fatti. Utilizza questo articolo per ottenere dei suggerimenti sulle procedure consigliate per l’utilizzo della funzionalità Punto della storia di Tableau.

## Lo scopo della storia

Prima di iniziare a creare la tua storia, dedica un po' di tempo a pensare allo scopo della storia e a cosa desideri far provare allo spettatore. È una chiamata all’azione, una narrazione o la presentazione di un caso?

Se presenti un caso, decidi se vuoi presentare i punti dei dati per poi arrivare alla conclusione o, viceversa, se vuoi partire dalla conclusione per poi mostrare i punti da dati a sostegno della tesi. Il secondo approccio funziona molto bene con un pubblico occupato.

Infine, fare uno schizzo della tua storia su un foglio di carta o su una lavagna può aiutarti a identificare rapidamente eventuali problemi presenti nella tua sequenza.

## I sette tipi di storie dei dati

Quando utilizzi la funzione Storia, costruisci una sequenza di punti. Ogni punto può contenere una vista, un dashboard o persino del testo. Alcune storie si basano sulla stessa vista per tutta la storia, con annotazioni di testo e filtri diversi applicati a punti diversi per supportare la narrazione.

Nella tabella seguente vengono descritti sette approcci diversi relativi alla creazione di storie basate sui dati che puoi adottare. Viene inoltre fornito un esempio per ogni singolo approccio. Ogni tipo di storia basata sui dati viene inoltre illustrato in Tableau Public alla voce [Storia basata sui dati: esempi di cartella di lavoro](http://public.tableau.com/profile/ben.jones#!/vizhome/WorldPopulationDay/1_ChangeOverTime?:embed=y&amp;:display_count=yes). Un’unica storia può inoltre utilizzare più di un approccio: vedi l’[Esempio: una storia che esamina una tendenza](https://help.tableau.com/current/pro/desktop/it-it/story_example.htm).

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>Tipo di storia basata sui dati</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Descrizione</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/story_best_practices_changeovertime.png" alt="Un tipo di storia basata sui dati che cambia nel tempo."></p><p style="text-align: center;">Modifiche nel tempo</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Funzione</b>: usa una cronologia per illustrare una tendenza.</p><p><b>Discussioni aperte</b>: perché si è verificato questo evento, oppure perché continua a verificarsi questo evento? Cosa possiamo fare per evitare che ciò accada?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/story_best_practices_drilldown.png" alt="Un tipo di storia basata sui dati con drill-down."></p><p style="text-align: center;">Drill-down</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Funzione</b>: imposta il contesto in modo che il pubblico capisca meglio cosa sta succedendo in una particolare categoria.</p><p><b>Discussioni aperte</b>: perché questa persona, luogo o cosa è diverso? In che modo è possibile confrontare le prestazioni di questa persona, luogo o cosa?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/story_best_practices_zoomout.png" alt="Un tipo di storia basata sui dati con zoom indietro."></p><p style="text-align: center;">Zoom all’indietro</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Funzione</b>: descrive come qualcosa che sta a cuore al pubblico faccia parte di un contesto più ampio.</p><p><b>Discussioni aperte</b>: in che modo è possibile confrontare qualcosa che ti sta cuore con un contesto più ampio? Quale effetto ha un’area in questo contesto più ampio?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/story_best_practices_contrast.png" alt="Storia basata sui dati che mostra il contrasto tra due argomenti."></p><p style="text-align: center;">Contrasto</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Funzione</b>: mostra le differenze tra due o più argomenti.</p><p><b>Discussioni aperte</b>: perché questi elementi sono diversi? In che modo è possibile far sì che le prestazioni di A coincidano con quelle di B? Su quale area dovremmo concentrarsi e quale area invece va bene?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/story_best_practices_intersections.png" alt="Tipo di storia basata sui dati di intersezioni."></p><p style="text-align: center;">Intersezioni</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Funzione</b>: evidenzia i cambiamenti importanti nel momento in cui una categoria supera un’altra.</p><p><b>Discussioni aperte</b>: qual è la causa di questi cambiamenti? Questi cambiamenti sono positivi o negativi? In che modo questi cambiamenti influiscono sugli altri aspetti del nostro piano?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/story_best_practices_factors.png" alt="Un tipo di storia basata sui dati di fattori."></p><p style="text-align: center;">Fattori</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Funzione</b>: spiega una tematica suddividendola in tipologie o categorie.</p><p><b>Discussioni aperte</b>: c’è una particolare categoria sulla quale dovremmo porre maggiormente attenzione? Quanto incidono queste categorie sulla metrica che ci interessa?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/story_best_practices_outliers.png" alt="Un tipo di storia basata sui dati di anomalie."></p><p style="text-align: center;">Anomalie</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><b>Funzione</b>: mostra le anomalie o il punto in cui le cose sono diverse.</p><p><b>Discussioni aperte</b>: perché questo elemento è diverso?</p></td></tr></tbody></table>

## Resta sul semplice

Un errore comune sta nel cercare di inserire troppe viste e dashboard in un’unica storia, inserendo un numero eccessivo di punti che gli utenti devono cogliere.

Anche la chiarezza di ciascun punto della storia è un aspetto importante. Ecco perché devi fare un passo indietro e considerare la storia dalla prospettiva di qualcuno che non l’ha mai vista. Ogni elemento deve avere uno scopo. Se le didascalie, i titoli, le legende o le linee della griglia non sono necessarie, eliminale.

<table class="table--plain"><tbody><tr><th style="text-align: center;">Prima</th><th style="text-align: center;">Dopo</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/story_best_practices_declutter_before.png" alt="Storia basata sui dati confusa."></td><td><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/story_best_practices_declutter_after.png" alt="Storia basata sui dati ordinata."></td></tr></tbody></table>

## Utilizzare la funzione "Adatta a" nei dashboard

I dashboard sono un ingrediente comune delle storie di Tableau. Per i dashboard che hai intenzione di includere nella storia, puoi utilizzare l’opzione Adatta a sotto la voce Dimensioni nel riquadro Dashboard. Il dashboard verrà ridimensionato in modo da avere la dimensione appropriata per la storia che stai creando.

![Menu a discesa che elenca dimensioni fisse per la visualizzazione della dashboard.](/tableau/current/it-it/pro/desktop/it-it/Img/story_fit_to_story.png)

## Pianificare tempi di caricamento rapidi

La storia più bella del mondo non avrà un impatto significativo se il tempo necessario per il caricamento è troppo lungo. Alle persone non piace aspettare a lungo.

I filtri sono una causa comune dei tempi di caricamento lenti. Anche se i filtri sono efficaci per limitare la quantità di dati analizzati, influiscono sulle prestazioni delle query. Ad esempio, i filtri Escludi tendono a essere più lenti rispetto ai filtri Mantieni solo. Ciò è dovuto al fatto che i filtri Escludi caricano tutti i dati di una dimensione anziché solo quelli che desideri mantenere. Conoscere l’[Ordine delle operazioni di Tableau](https://help.tableau.com/current/pro/desktop/it-it/order_of_operations.htm) può aiutarti a ridurre i tempi di caricamento.

Devi prendere alcune delle decisioni più importanti relative alle prestazioni prima di creare la prima vista o storia, nella fase di preparazione dei dati. Prenditi del tempo per conoscere i dati su cui stai lavorando. Consulta [Conoscere i propri dati a livello di database](https://help.tableau.com/current/pro/desktop/it-it/perf_data.htm) e [Testare i dati e utilizzare le estrazioni](https://help.tableau.com/current/pro/desktop/it-it/perf_extracts.htm) nella guida in linea di Tableau Desktop per ottenere dei suggerimenti su cosa cercare e sulle modalità di utilizzo dei dati.