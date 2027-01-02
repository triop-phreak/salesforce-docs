---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f4f4dc97185655ce0b2c6eb34f835a03e1b98e9bc2222888475cd4d27d6d9479
title: Raggruppare i dati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/sortgroup_groups_creating.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/sortgroup_groups_creating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5c6ba52e366c9ec16fae0979bb4347001ea8d064d3434019e035d617ebade976
description: Create groups to combine related members in a field.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Raggruppare i dati

Puoi creare un gruppo per combinare i membri correlati in un campo.Se, ad esempio, stai lavorando con una vista che mostra i punteggi medi dei test ottenuti dagli studenti, puoi raggruppare alcuni studenti per creare la categoria Studenti.Inglese e storia potrebbero essere combinati in un gruppo chiamato Corsi umanistici, mentre biologia e fisica possono essere raggruppati come Corsi scientifici.

I gruppi sono utili per correggere gli errori relativi ai dati (ad esempio: la combinazione di CA, Calif. e California in un unico punto di dati), nonché rispondere alle domande che iniziano con "E se?" (ad esempio: "E se combinassi le regioni Est e Ovest?).

## Creare un gruppo

Esistono diversi modi per creare un gruppo.Puoi creare un gruppo da un campo nel riquadro **Dati** oppure selezionando i dati nella vista e facendo clic sull’icona del gruppo.

### Creare un gruppo selezionando i dati nella vista

1. Nella vista seleziona uno o più punti di dati e quindi fai clic sull’icona del gruppo ![Icona di allegato a forma di graffetta e icona del menu contestuale.](/tableau/current/it-it/public/desktop/it-it/Img/ad-hoc1.png) presente nelle informazioni.
    
    **Nota**: puoi selezionare l’icona del gruppo anche sulla barra degli strumenti nella parte superiore dell’area di lavoro.
    
    Se nella vista sono presenti molteplici livelli di dettaglio, devi selezionare un livello per raggruppare i membri.Puoi scegliere di raggruppare tutte le dimensioni o una soltanto.

### Creare un gruppo a partire da un campo nel riquadro Dati

1. Nel riquadro **Dati** fai clic con il pulsante destro del mouse su un campo e seleziona **Crea** > **Gruppo.**
    
    ![Campo nel riquadro Dati con un menu contestuale che mostra dove raggruppare i campi o creare un campo calcolato.](/tableau/current/it-it/public/desktop/it-it/Img/ad-hoc4.png)
2. Nella finestra di dialogo Crea gruppo, seleziona i diversi membri che desideri raggruppare e quindi fai clic su Gruppo.
    
    ![Una finestra di dialogo di modifica dei gruppi con tre gruppi: stoccaggio, forniture e tabelle.](/tableau/current/it-it/public/desktop/it-it/Img/ad-hoc6.png)

I membri selezionati vengono combinati in un singolo gruppo.Viene creato un nome predefinito utilizzando i nomi dei membri combinati.

Per rinominare il gruppo, selezionalo nell’elenco e fai clic su Rinomina.

**Suggerimento**: puoi cercare i membri utilizzando l’opzione **Trova** accanto alla parte inferiore destra della finestra di dialogo.(solo Tableau Desktop)

![Finestra di dialogo di modifica del gruppo.](/tableau/current/it-it/public/desktop/it-it/Img/ad-hoc7.png)

## Includere un altro gruppo

Quando crei i gruppi in Tableau, puoi raggruppare tutti i membri restanti o non appartenenti a un gruppo all’interno del gruppo Altro.

L’opzione Includi altro è utile per evidenziare determinati gruppi o confrontare gruppi specifici.Ad esempio, se disponi di una vista che mostra la categoria delle vendite rispetto alla categoria di prodotti di profitto, puoi evidenziare le categorie ad alta e scarsa prestazione nella vista e raggruppare tutte le altre categorie in un gruppo "Altro".

<table><colgroup><col><col></colgroup><tbody><tr><th>Include Altro</th><th>Non include Altro</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/ad-hoc24.png" alt="Un grafico a dispersione viene utilizzato per illustrare la correlazione tra profitti e vendite tra tre categorie di prestazione: alta, bassa e altro."></td><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/ad-hoc25.png" alt="Un grafico a dispersione illustra la correlazione tra profitti e vendite in otto categorie di prodotti."></td></tr></tbody></table>

**Per includere un gruppo Altro:**

1. Nel riquadro **Dati**, fai clic con il tasto destro del mouse sul campo del gruppo, quindi seleziona Modifica gruppo.
2. Nella finestra di dialogo Modifica gruppo, seleziona Includi "Altro".
    
    ![Una finestra di dialogo di modifica dei gruppi con un elenco di tre gruppi: Altro, Prestazioni elevate e Prestazioni basse.](/tableau/current/it-it/public/desktop/it-it/Img/ad-hoc23.png)

## Modificare un gruppo

Dopo aver creato un campo raggruppato, puoi aggiungere e rimuovere i membri dai gruppi, creare nuovi gruppi, modificare i nomi di gruppo predefiniti e modificare il nome del campo raggruppato.Puoi apportare alcune modifiche direttamente nella vista e altre tramite la finestra di dialogo Modifica gruppo.

**Per aggiungere membri a un gruppo esistente:**

- Nel riquadro **Dati**, fai clic con il tasto destro del mouse sul campo del gruppo, quindi fai clic su Modifica gruppo.
    
    ![Un campo nel riquadro Dati con un menu di scelta rapida che mostra dove selezionare Modifica gruppo.](/tableau/current/it-it/public/desktop/it-it/Img/ad-hoc8.png)
- Nella finestra di dialogo Modifica gruppo, seleziona uno o più membri e trascinali nel gruppo desiderato.
- Fai clic su OK.

**Per rimuovere membri da un gruppo esistente:**

- Nel riquadro **Dati**, fai clic con il tasto destro del mouse sul campo del gruppo, quindi fai clic su Modifica gruppo.
- Nella finestra di dialogo Modifica gruppo, seleziona uno o più membri, quindi fai clic su Separa.
    
    I membri vengono rimossi dal gruppo corrente.Se disponi di un gruppo Altro, i membri vengono aggiunti in quest’ultimo.
- Fai clic su **OK**.

Per creare un nuovo gruppo in un campo gruppo:

- Nel riquadro **Dati**, fai clic con il tasto destro del mouse sul campo del gruppo, quindi fai clic su Modifica gruppo.
- Nella finestra di dialogo Modifica gruppo seleziona uno o più membri e quindi fai clic su Gruppo.
- Fai clic su OK.

**Nota:** per rinominare un gruppo, seleziona il gruppo nella finestra di dialogo Modifica gruppo, quindi fai clic su **Rinomina**.

## Vedi anche

[Colorare una vista usando i gruppi](https://help.tableau.com/current/public/desktop/it-it/sortgroup_groups_editing.htm)

[Correggere gli errori dei dati o combinare i membri della dimensione raggruppando i dati](https://help.tableau.com/current/public/desktop/it-it/sortgroup_groups.htm)

## Altri articoli in questa sezione