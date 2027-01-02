---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 826be7de3d1b6b4a86097465fd70ffba924b26e7637899667410fc3c4ade32f1
title: "Guida introduttiva: Grafici bullet"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/qs_bullet_graphs.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/qs_bullet_graphs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c1b601b2855bab73164c6284c6d2bf8e6bb83c9a3a3b098d5970a9a97635a19d
description: "Quick start: build a bullet graph to compare a measure against reference lines."
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Creare un grafico bullet

Un grafico bullet è una variazione di un grafico a barre sviluppato per sostituire gli indicatori e i contatori della dashboard. Un grafico bullet è utile per confrontare le prestazioni di una misura principale rispetto a un’altra o più misure. È costituito da una misura che forma le barre e da una seconda misura rappresentata da una linea di riferimento con bande di distribuzione. Per maggiori informazioni su come realizzare o leggere un grafico bullet, consulta [Grafici bullet](https://www.tableau.com/it-it/chart/what-is-bullet-graph) sul sito web di Tableau. Di seguito è riportato un grafico bullet singolo che mostra un confronto tra il turismo in entrata e il turismo in uscita.

Gli elementi fondamentali per la creazione di un grafico bullet sono i seguenti:

- **Tipo di indicatore**: Barra (o automatico)
- **Spazio Colonne**: Prima misura
- **Spazio Righe**: Dimensioni
- **Dettaglio** e **linea di riferimento con bande di distribuzione**: Seconda misura

Segui questi passaggi per creare un grafico bullet:

1. Connettiti all’origine dati Indicatori mondiali.
2. Passa a un nuovo foglio di lavoro.
3. Nel riquadro **Dati**, nel cartella **Sviluppo**, seleziona più campi Turismo in entrata e Turismo in uscita (tieni premuto il tasto Maiusc per selezionare più campi).
4. In alto a destra nella barra degli strumenti, seleziona Mostra.
5. In Mostra, scegli **Grafico bullet**.
6. Fai di nuovo clic su Mostra per chiuderlo.
7. Nel riquadro **Dati**, trascina Regione nello spazio Righe.
    
    Il grafico viene aggiornato per apparire in questo modo:
    
    ![Visualizzazione con un grafico bullet che rappresenta il turismo in entrata per regione.](/tableau/current/it-it/public/desktop/it-it/Img/bullet_graph2.png)

### Controlla il tuo lavoro! Osserva i passaggi 3 - 7 di seguito:

![Creazione di un grafico bullet in Tableau.](/tableau/current/it-it/public/desktop/it-it/Img/bullet_graph1.gif)

Nota: in Tableau 2020.2 e versioni successive, il riquadro Dati non mostra più le dimensioni e le misure come etichette. I campi sono elencati in base alla tabella o alla cartella.

### Scambia campi linee di riferimento

Può capitare di voler scambiare i campi delle linee di riferimento. Ad esempio, il turismo in entrata viene visualizzato come una distribuzione di riferimento anziché una barra.

Per scambiare le due misure, fai clic con il pulsante destro del mouse (CTRL + clic sul Mac) sull’asse e seleziona Scambia campi linee di riferimento.

![Menu contestuale del grafico bullet con l’opzione Scambia campi linee di riferimento evidenziata](/tableau/current/it-it/public/desktop/it-it/Img/bulletgraph3_qs.png)

### Modificare la distribuzione

Fai clic con il pulsante destro del mouse (CTRL + clic sul Mac) sull’asse nella vista e seleziona Modifica linee di riferimento e quindi seleziona una delle linee di riferimento da modificare.

![Finestra di dialogo Modifica linea, banda o casella di riferimento con l’opzione del valore di calcolo selezionata per mostrare che sono impostate percentuali pari al 60% e all’80% delle vendite budget medie.](/tableau/current/it-it/public/desktop/it-it/Img/bulletgraph4_qs.png)