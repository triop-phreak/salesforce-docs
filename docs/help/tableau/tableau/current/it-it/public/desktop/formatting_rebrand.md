---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 554ae3e40afed188b00978acb8388b5a91aaf1bd32e2cd986f4b92f714628210
title: Ristrutturare una dashboard
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/formatting_rebrand.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/formatting_rebrand.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d264cc08bf9a0fba33ae5a1aceeaae9e7c6bf2e0a62fcfbd1512c9f6853da10f
description: Rebrand a dashboard by changing fonts, mark colors, tooltips, and adding a logo.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Ristrutturare una dashboard

Tableau Desktop integra le procedure consigliate visive nelle sue impostazioni di formattazione predefinite, in modo che le tue visualizzazioni abbiano un aspetto fantastico fin dall’inizio.Tuttavia, puoi modificare le impostazioni di formattazione per una dashboard, ad esempio per adattarle al marchio della tua organizzazione.

Questo articolo descrive i passaggi del processo di ristrutturazione di una dashboard per un’organizzazione fittizia denominata Citywide Bike Share.Il suo marchio comprende i colori turchese, arancione e grigio e il carattere Century Gothic.L’aspetto complessivo è chiaro e ordinato e, naturalmente, il tema principale sono le biciclette.

<table style="width: 100%;"><tbody><tr><th style="text-align: left;">Prima</th><th style="text-align: left;">Dopo</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/formatting_rebrand_before.png" alt="Mappa, grafici a barre e un grafico a linee che illustrano il comportamento degli utenti del bike sharing di Chicago."></td><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/formatting_rebrand_after.png" alt="Finestra di dialogo per modificare i segni di graduazione maggiori e minori."></td></tr></tbody></table>

## Modificare i caratteri e il colore del carattere dei titoli

Caratteri e colori rappresentano in genere una parte importante del marchio di un’organizzazione.Il modo più rapido per apportare una modifica su larga scala a tutti i titoli della dashboard consiste nel modificarli a livello di cartella di lavoro.Una cartella di lavoro è il contenitore più grande possibile per le impostazioni di formattazione.

1. Fai clic su Formato > Cartella di lavoro.
2. Apporta le modifiche necessarie in Caratteri, nel riquadro Formato della cartella di lavoro.
    
    In questo caso abbiamo modificato il carattere in Century Gothic e il colore del carattere in turchese.Abbiamo scelto di modificare ogni titolo della cartella di lavoro, ma è anche possibile modificare l’aspetto dei singoli titoli.
    
    ![Mappa riformattata, grafici a barre e un grafico a linee che illustrano il comportamento degli utenti del bike sharing di Chicago.](/tableau/current/it-it/public/desktop/it-it/Img/formatting_rebrand1.png)
    
    Se il carattere che desideri utilizzare non esiste in Tableau per impostazione predefinita, puoi aggiungerlo.Per maggiori dettagli, consulta [Usare caratteri personalizzati](https://help.tableau.com/current/public/desktop/it-it/formatting_create_custom_fonts.htm).

## Modificare il colore degli indicatori

Gli indicatori rappresentano i dati in una vista.In questo scenario di ristrutturazione, gli indicatori mostrano i luoghi di bike sharing.Modificare il colore degli indicatori è un altro modo per comunicare il marchio dell’organizzazione al pubblico.Per alcuni tipi di indicatori, puoi inoltre aggiungere e formattare gli aloni, ovvero gli anelli colorati intorno a un indicatore.

1. Vai su una vista nella dashboard e fai clic su Passa al foglio dal menu di scelta rapida della vista.
2. Nella vista, fai clic su Colore nella scheda Indicatori.
3. Scegli i nuovi colori.
    
    In questo caso abbiamo modificato gli indicatori nella mappa Chicago Ride Share per utilizzare il colore grigio con un alone turchese:
    
    ![Mappa riformattata, grafici a barre e un grafico a linee che illustrano il comportamento degli utenti del bike sharing di Chicago.](/tableau/current/it-it/public/desktop/it-it/Img/formatting_rebrand2.png)
4. Ripeti i passaggi precedenti per ogni vista della dashboard.

Se uno dei colori che desideri utilizzare non è disponibile, puoi creare la tua tavolozza personalizzata.Per maggiori dettagli, consulta [Creare tavolozze personalizzate](https://help.tableau.com/current/public/desktop/it-it/formatting_create_custom_colors.htm).Ad esempio, in questo caso abbiamo modificato i colori nel grafico a barre creando una tavolozza divergente personalizzata.

![Mappa riformattata, grafici a barre e un grafico a linee che illustrano il comportamento degli utenti del bike sharing di Chicago per mostrare la finestra dialogo dei colori divergenti.](/tableau/current/it-it/public/desktop/it-it/Img/formatting_rebrand3.png)

Con poche modifiche a caratteri e colori, la personalizzazione della dashboard sta iniziando a prendere forma.

![Mappa riformattata, grafici a barre e un grafico a linee che illustrano il comportamento degli utenti del bike sharing di Chicago.](/tableau/current/it-it/public/desktop/it-it/Img/formatting_rebrand4.png)

## Personalizzare le informazioni

Le informazioni appaiono quando si passa il puntatore del mouse su un indicatore.Le informazioni appaiono per impostazione predefinita nella maggior parte delle viste.e sono un ottimo modo per rafforzare il marchio e raccontare una storia.

Per impostazione predefinita, l’aspetto delle informazioni della mappa è il seguente:

![Mappa riformattata e informazioni a cui è stato applicato uno schema dei colori diverso.](/tableau/current/it-it/public/desktop/it-it/Img/formatting_rebrand6.png)

1. Vai al foglio di lavoro della vista e fai clic su Foglio di lavoro > Informazioni.
2. Verifica che le informazioni contengano i dettagli che desideri visualizzare.Puoi modificare il carattere, l’ordine, il testo, l’allineamento e il colore.
    
    Per questo scenario di ristrutturazione, abbiamo ridotto il numero di elementi visualizzati nelle informazioni in modo che gli utenti possano vedere rapidamente ciò che interessa. Abbiamo inoltre riformulato alcuni elementi e aggiunto il colore arancione come colore di contrasto adatto al marchio:
    
    ![Due finestre di dialogo Modifica informazioni formattate in modo diverso.](/tableau/current/it-it/public/desktop/it-it/Img/formatting_rebrand5.png)
    
    Adesso l’aspetto delle informazioni della mappa è il seguente:
    
    ![Mappa riformattata e informazioni a cui è stato applicato uno schema dei colori diverso.](/tableau/current/it-it/public/desktop/it-it/Img/formatting_rebrand7.png)

## Aggiungere un’immagine o un logo

L’aggiunta di immagini personalizzate è un ottimo modo per integrare il marchio della tua organizzazione in una cartella di lavoro.Ad esempio, puoi importare un logo e utilizzarlo nella parte superiore della dashboard anziché visualizzare il titolo predefinito della dashboard.

Per rimuovere il titolo e aggiungere un’immagine:

1. Nel riquadro Dashboard, interrompi la visualizzazione del titolo della dashboard deselezionando la casella di controllo Mostra titolo dashboard nell’angolo inferiore sinistro.
    
    ![Riquadro Oggetti con l’opzione Mostra titolo dashboard deselezionata.](/tableau/current/it-it/public/desktop/it-it/Img/formatting_rebrand10.png)
2. Trascina l’oggetto Immagine nell’area in cui desideri visualizzare il logo.Potrebbe inoltre essere necessario modificare o rimuovere altri oggetti della dashboard.
    
    ![Trascina un’immagine su una dashboard.](/tableau/current/it-it/public/desktop/it-it/Img/formatting_rebrand13.gif)  
    Fai clic sull’immagine per riprodurla.
    
    Ecco l’aspetto finale della cartella di lavoro ristrutturata:
    
    ![Mappa riformattata, grafici a barre e un grafico a linee che illustrano il comportamento degli utenti del bike sharing di Chicago.](/tableau/current/it-it/public/desktop/it-it/Img/formatting_rebrand14.png)