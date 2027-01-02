---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c12a9a00285f5f4afdb67b09d3a9795cd752d71e9f477389be22038b557f446e
title: Espressioni Level of Detail INCLUDE
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/calculations_calculatedfields_lod_include.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/calculations_calculatedfields_lod_include.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 133dd65765891d5727a1643d04327c9fb30ec7ad590e613e1011377a58255ee3
description: Use INCLUDE LOD expressions to compute at a finer level and re-aggregate in the view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[Passa al contenuto principale](#main-content)

# Espressioni Level of Detail INCLUDE

Le espressioni Level of Detail INCLUDE calcolano un valore utilizzando le dimensioni specificate, senza riferimento alle dimensioni nella vista.

Le espressioni Level of Detail INCLUDE possono essere utili quando desideri calcolare a un livello di dettaglio più preciso nel database per poi riaggregare e mostrare a un livello di dettaglio più grossolano nella tua vista. I campi basati sulle espressioni Level of Detail INCLUDE cambieranno man mano che aggiungi o rimuovi le dimensioni dalla vista.

## Esempio 1

La seguente espressione Level of Detail INCLUDE calcola le vendite totali per cliente:

`{ INCLUDE [Customer Name] : SUM([Sales]) }`

Quando il calcolo viene posizionato sullo spazio Righe, aggregato come AVG, e la dimensione \[Regione\] viene posizionata sullo spazio Colonne, la vista mostra l’importo medio delle vendite dei clienti per regione:

![Grafico a barre che mostra le vendite medie per cliente per regione.](/tableau/current/it-it/public/desktop/it-it/Img/calculations_lod_include_ex1.png)

Se la misura \[Vendite\] viene trascinata nello spazio Righe, il risultato mostra la differenza tra la somma delle vendite (compresa tra i 390.000 $ e i 700.000 $ per regione) e le vendite medie per cliente (tra 750 $ e 1100 $ per regione):

![Grafico a barre delle vendite medie per cliente e delle vendite totali per regione.](/tableau/current/it-it/public/desktop/it-it/Img/calculations_lod_include_ex1part2.png)

## Esempio 2

La seguente espressione Level of Detail INCLUDE calcola la somma delle vendite per stato:

`{ INCLUDE [State] : SUM(Sales)}`

Digita il calcolo direttamente sullo spazio Righe e quindi modifica l’aggregazione su AVG utilizzando il menu contestuale del campo. La vista risultante fa la media della somma delle vendite per stato attraverso le categorie.

![Grafico a barre che mostra le vendite medie per categoria.](/tableau/current/it-it/public/desktop/it-it/Img/calculations_lod_include_ex2a.png)

La vista può essere ulteriormente migliorata aggiungendo \[Segmento\] a Colonne e quindi copiando il calcolo ad hoc da Righe a Etichetta (utilizzando Ctrl+trascinamento). Nella seguente immagine abbiamo trascinato anche Segmento a Colore e quindi modificato i colori per un effetto estetico. Ora possiamo vedere come la somma media delle vendite per stato varia in base alle categorie e ai segmenti.

![Grafico a barre che mostra le vendite medie per segmento e categoria.](/tableau/current/it-it/public/desktop/it-it/Img/calculations_lod_include_ex2.png)