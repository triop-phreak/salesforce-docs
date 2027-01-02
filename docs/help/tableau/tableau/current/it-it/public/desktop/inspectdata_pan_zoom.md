---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4fe2c7253058feca32a2127ddf4f4ff0a3e51d6be4cb2a4a7ce1f5147ed70eb6
title: Eseguire lo zoom e la panoramica delle viste e selezionare gli indicatori
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/inspectdata_pan_zoom.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/inspectdata_pan_zoom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3322a72b81cbe44c6c87e2a9439dc164690f7867d6dff409797ea8b155c4456d
description: Zoom, pan, and select marks in a view using the view toolbar.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Eseguire lo zoom e la panoramica delle viste e selezionare gli indicatori

Nell’angolo superiore sinistro di una vista, la barra degli strumenti della vista consente di eseguire lo zoom avanti e indietro, eseguire una panoramica della vista e selezionare gli indicatori.

![Barra degli strumenti della vista.](/tableau/current/it-it/public/desktop/it-it/Img/viewtools_main.png)

## Mostrare o nascondere la barra degli strumenti della vista

**Suggerimento:** se la barra degli strumenti della vista non è visualizzata in Tableau Cloud o Tableau Server, chiedi al proprietario del contenuto di visualizzarla seguendo queste istruzioni. In alternativa, [utilizza i tasti di scelta rapida](https://help.tableau.com/current/public/desktop/it-it/shortcut.htm#Shortcuts_marks) per eseguire lo zoom o la panoramica e selezionare gli indicatori.

Quando passi il puntatore su una vista mappa, la barra degli strumenti della vista viene visualizzata per impostazione predefinita, ma è possibile modificare tale comportamento. Per maggiori informazioni, consulta [Personalizzare la modalità di interazione degli utenti con la mappa](https://help.tableau.com/current/public/desktop/it-it/maps_customize_interaction.htm). Puoi anche visualizzare la barra degli strumenti in altri tipi di viste, ad esempio i grafici a dispersione o i diagrammi a scatola.

1. Se utilizzi una dashboard, seleziona l’area in cui vuoi mostrare o nascondere la barra degli strumenti.
2. Dal menu superiore, seleziona Foglio di lavoro > Mostra barra degli strumenti della vista. Seleziona quindi una delle seguenti opzioni:
    
    - Automatico visualizza la barra degli strumenti solo quando passi il puntatore del mouse su una vista mappa.
    - Mostra al passaggio del mouse: visualizza la barra degli strumenti quando passi il puntatore del mouse su qualsiasi tipo di vista.
    - Nascondi non visualizza la barra degli strumenti sulla vista selezionata. Tuttavia, per una maggiore facilità di utilizzo sui dispositivi mobili, la barra degli strumenti verrà visualizzata quando gli utenti interagiscono con viste scorrevoli o selezioni multiple.

**Suggerimento:** in Tableau Desktop puoi attivare o disattivare rapidamente la barra degli strumenti. Fai clic con il pulsante destro del mouse in qualsiasi punto di una vista e seleziona Mostra la barra degli strumenti della vista o Nascondi la barra degli strumenti della vista.

## Eseguire lo zoom e la panoramica

La barra degli strumenti della vista fornisce i controlli di zoom e uno strumento di panoramica che consente di visualizzare diverse aree di una vista ingrandita.

### Zoom avanti e indietro

Sulla barra degli strumenti della vista, fai clic sul pulsante Zoom avanti ![Pulsante per ingrandire.](/tableau/current/it-it/public/desktop/it-it/Img/viewtools_zoomin.png) per ingrandire e sul pulsante Zoom indietro ![Pulsante per ridurre.](/tableau/current/it-it/public/desktop/it-it/Img/viewtools_zoomout.png) per ridurre.

Se la barra degli strumenti della vista è nascosta, fai doppio clic sulla vista per eseguire lo zoom avanti, tieni premuto il tasto MAIUSC e quindi fai doppio clic sulla vista per eseguire lo zoom indietro.

### Zoom di un’area specifica

Per ingrandire un’area specifica della vista, fai clic sul pulsante dello strumento Area zoom ![Pulsante dello strumento Area zoom.](/tableau/current/it-it/public/desktop/it-it/Img/viewtools_zoomarea.png) sulla barra degli strumenti della vista, quindi trascina nella vista.

Se la barra degli strumenti della vista è nascosta, tieni premuto CTRL+MAIUSC (Windows) oppure Comando+Maiusc (macOS) per usare lo strumento Area zoom.

### Ripristino della vista

Dopo aver eseguito lo zoom avanti o indietro, gli assi della vista sono fissi a un intervallo specifico. Per reimpostare rapidamente gli assi in modo che eseguano automaticamente lo zoom della vista a tutti i dati, esegui una delle operazioni seguenti:

- In Tableau Desktop, fai clic sul pulsante Reimposta ![Pulsante Reimposta.](/tableau/current/it-it/public/desktop/it-it/Img/viewtools_reset.png) sulla barra degli strumenti della vista.
- In Tableau Server o Tableau Cloud, fai clic sul pulsante Ripristina zoom ![Pulsante Ripristina zoom.](/tableau/current/it-it/public/desktop/it-it/Img/viewtools_reset_web.png) nella barra degli strumenti della vista.

### Eseguire una panoramica di una vista

Per la panoramica, esegui una delle seguenti operazioni:

- Tieni premuto MAIUSC, quindi trascina nella vista.
- Nella barra degli strumenti della vista, passa il puntatore del mouse sulla freccia, seleziona lo strumento Panoramica ![Pulsante dello strumento Panoramica.](/tableau/current/it-it/public/desktop/it-it/Img/viewtools_pan2.png), quindi trascina nella vista.

## Selezionare gli indicatori

Seleziona gli indicatori per visualizzare le relative informazioni nei riquadri delle informazioni visualizzati. Puoi anche visualizzare rapidamente i dati sottostanti o filtrare gli indicatori selezionati da una vista. Per maggiori informazioni, consulta [Informazioni](https://help.tableau.com/current/public/desktop/it-it/view_parts.htm#Tooltips).

Quando selezioni gli indicatori nella vista, tutti gli altri indicatori vengono disattivati per attirare l’attenzione sulla selezione. La selezione viene salvata con la cartella di lavoro.

![Indicatori in una vista selezionati con altri indicatori in grigio nella visualizzazione.](/tableau/current/it-it/public/desktop/it-it/Img/highlightaction3.png)

### Selezionare indicatori singoli o più indicatori

Per selezionare un singolo indicatore, fai clic su di esso. Per aggiungere altri indicatori singoli a una selezione, tieni premuto il tasto CTRL (Windows) o Comando (macOS).

Per selezionare più indicatori contemporaneamente, trascina sulla vista utilizzando gli strumenti Selezione rettangolare, Selezione radiale e Lazo nella barra degli strumenti della vista.

### Effettuare selezioni rettangolari

Lo strumento Selezione rettangolare seleziona gli indicatori all’interno di una forma rettangolare. Per usare lo strumento Selezione rettangolare, passa il puntatore del mouse sulla freccia nella barra degli strumenti della vista, fai clic sul pulsante dello strumento Selezione rettangolare ![Pulsante dello strumento Selezione rettangolare.](/tableau/current/it-it/public/desktop/it-it/Img/viewtools_rectanglebutton.png), quindi trascina nella vista.

**Nota:** lo strumento Selezione rettangolare è lo strumento predefinito nella maggior parte delle viste e potrebbe non essere visualizzato nella barra degli strumenti della vista. In questo caso, è sufficiente trascinare nella vista per usare lo strumento Selezione rettangolare.

![La barra degli strumenti della vista evidenzia il pulsante dello strumento Selezione rettangolare.](/tableau/current/it-it/public/desktop/it-it/Img/viewtools_rectangle.png)

### Effettuare selezioni radiali

Lo strumento Selezione radiale seleziona gli indicatori all’interno di un’area circolare. Per usare lo strumento Selezione radiale, passa il puntatore del mouse sulla freccia nella barra degli strumenti della vista, fai clic sul pulsante dello strumento Selezione radiale ![Pulsante dello strumento Selezione radiale.](/tableau/current/it-it/public/desktop/it-it/Img/viewtools_radialbutton.png), quindi trascina nella vista.

![La barra degli strumenti della vista evidenzia il pulsante dello strumento Selezione radiale.](/tableau/current/it-it/public/desktop/it-it/Img/viewtools_radial.png)

Puoi anche misurare la distanza in una vista mappa con lo strumento Selezione radiale. Per maggiori informazioni, consulta [Misurare le distanze tra i punti dati e le posizioni in una mappa](https://help.tableau.com/current/public/desktop/it-it/maps_measure_distance.htm).

### Effettuare selezioni lazo

Con lo strumento Lazo puoi selezionare più indicatori disegnando una forma a mano libera. Questo strumento è utile quando vuoi includere solo alcuni indicatori ed escluderne altri.

Per usare lo strumento Lazo, passa il puntatore del mouse sulla freccia sulla barra degli strumenti della vista, fai clic sul pulsante dello strumento Lazo ![La barra degli strumenti della vista evidenzia il pulsante dello strumento Lazo.](/tableau/current/it-it/public/desktop/it-it/Img/viewtools_lassobutton.png), quindi disegna una forma a mano libera intorno agli indicatori da selezionare.

![Pulsante dello strumento Lazo.](/tableau/current/it-it/public/desktop/it-it/Img/viewtools_lasso.png)