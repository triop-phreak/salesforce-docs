---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bcfaff97b8c0f064a9d7a7828bd724c9245b0b380918ec833017e47b3a681976
title: Formattare gli oggetti dashboard
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/Formatting_Dashboard_Objects.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/Formatting_Dashboard_Objects.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 723fb32219d507589ae48001fe8c06876304128647472507a8cec30a04e2ad0f
description: Format dashboard objects with padding, borders, background shading, and rounded corners.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Formattare gli oggetti dashboard

Puoi formattare gli oggetti dashboard per conferire un aspetto moderno e curato alle tue dashboard.Utilizza la spaziatura per aggiungere spazio bianco all’interno degli oggetti dashboard e intorno ad essi.Utilizza i bordi e l’ombreggiatura dello sfondo per distinguere e raggruppare gli elementi correlati, semplificando la navigazione nella dashboard.A partire da Tableau 2026.1 puoi utilizzare l’impostazione del raggio dell’angolo per applicare angoli arrotondati a singoli elementi come fogli di lavoro, caselle di testo e immagini.

![Oggetto dashboard con angoli arrotondati applicati.A: raggio dell’angolo superiore sinistro e dell’angolo superiore destro impostato su 12 e raggio dell’angolo inferiore sinistro e dell’angolo inferiore destro impostato su 0.B: angoli tutti uguali e impostati su 12.C: angoli tutti uguali e impostati su 300.](/tableau/current/it-it/public/desktop/it-it/Img/formatting_roundedcorners.png)  
Oggetto dashboard con angoli arrotondati applicati.  
**A:** raggio dell’angolo superiore sinistro e dell’angolo superiore destro impostato su 12 e raggio dell’angolo inferiore sinistro e dell’angolo inferiore destro impostato su 0.**B**: angoli tutti uguali e impostati su 12.**C**: angoli tutti uguali e impostati su 300.

![Spaziatura, bordi e colori di sfondo attorno ai contenitori della dashboard.](/tableau/current/it-it/public/desktop/it-it/Img/dashboard_spacing_concepts.png)  
Oggetto dashboard con stile dei bordi e della spaziatura.  
**A**: Spaziatura esterna **B**: Bordo blu e **C**: Spaziatura interna con uno sfondo azzurro (ombreggiatura) applicato.  

## Arrotondare gli angoli di un elemento della dashboard

1. Apri una dashboard in Tableau.Se utilizzi Tableau Desktop, assicurati di utilizzare Tableau versione 2026.1 o successiva.
2. Seleziona l’oggetto dashboard da formattare.
3. Nel riquadro Layout, individua le impostazioni di Raggio dell’angolo.

Espandi il menu a discesa e immetti un valore per il raggio dell’angolo oppure utilizza le frecce per aumentare o diminuire i valori.

- Per arrotondare allo stesso modo tutti gli angoli, seleziona Tutti gli angoli uguali.
- Per specificare valori diversi per ogni angolo, deseleziona Tutti gli angoli uguali e immetti singoli valori per gli angoli in alto a sinistra, in alto a destra, in basso a sinistra e in basso a destra.  
      
    ![Menu a discesa Raggio dell’angolo con opzioni per modificare i valori in alto a sinistra, in alto a destra, in basso a sinistra, in basso a destra o per mantenere tutti gli angoli uguali.](/tableau/current/it-it/public/desktop/it-it/Img/formatting_cornerradiusmenu.png)
    
    Tableau ritaglia il contenuto dell’oggetto in modo che rimanga all’interno degli angoli arrotondati, garantendo un aspetto pulito.

### Suggerimenti di progettazione per gli angoli arrotondati

- **Resta sul semplice:** per la maggior parte delle dashboard, è preferibile utilizzare lo stesso raggio moderato dell’angolo per tutti gli oggetti.
- **Controlla i contenitori**: gli elementi all’interno di contenitori verticali o orizzontali non ritagliano gli angoli arrotondati del contenitore.Applica l’arrotondamento direttamente ai singoli elementi all’interno del contenitore.
- **Aggiungi la spaziatura interna al contenuto ritagliato:** se con gli angoli arrotondati il contenuto tagliato è eccessivo, puoi aggiungere una spaziatura interna per ripristinare un po’ di spazio.
- **Assegna priorità allo stile a livello di dashboard:** utilizza il menu di formattazione della dashboard anziché lo stile a livello di oggetto.Ciò garantisce un aspetto più pulito e unificato in tutto il layout.
- **Verifica le tue esportazioni**: quando esporti la dashboard in un PDF o in un’immagine, assicurati che gli angoli arrotondati corrispondano a ciò che visualizzi nel browser o sul desktop.

## Aggiungere la spaziatura a un elemento della dashboard

La spaziatura esterna consente di creare spazio tra gli oggetti dashboard per separare visivamente le visualizzazioni e conferire alla dashboard un aspetto più ordinato.

La spaziatura interna consente di creare spazio tra il bordo del contenitore e la visualizzazione.In questo modo gli indicatori non verranno tagliati o oscurati dal bordo.

1. Apri una dashboard in Tableau.
2. Seleziona l’oggetto dashboard da modificare.
3. Nel riquadro Layout, individua le impostazioni Spaziatura esterna e Spaziatura interna.
4. Immetti un valore per la spaziatura interna oppure utilizza le frecce per aumentare o diminuire i valori.

- Per assegnare la stessa spaziatura a tutti i lati, espandi il menu a discesa e seleziona Tutti i lati uguali.
- Per specificare valori diversi per ogni lato, deseleziona Tutti i lati uguali e immetti singoli valori per il lato superiore, inferiore, sinistro e destro.  
    ![Menu Spaziatura esterna con una casella di controllo Tutti i lati uguali e campi di input numerici per la spaziatura in alto, in basso, a sinistra e a destra.](/tableau/current/it-it/public/desktop/it-it/Img/formatting_paddingsettings.png)

### Suggerimenti di progettazione per la spaziatura degli elementi della dashboard

- **Personalizza la spaziatura laterale per una maggiore precisione:** deseleziona Tutti i lati uguali per regolare la spaziatura per un singolo lato, in modo da allineare gli oggetti con una precisione perfetta al pixel.
- **Elimina gli spazi vuoti per i design senza soluzione di continuità**: imposta la spaziatura esterna su zero per gli elementi adiacenti in modo da creare un aspetto unificato e continuo tra gli elementi del layout.

![](/tableau/current/it-it/public/desktop/it-it/Img/formatting_innerpadding0.png)  
Spaziatura interna impostata su 0.  

![Oggetto dashboard con spaziatura interna impostata su 50.](/tableau/current/it-it/public/desktop/it-it/Img/formatting_innerpadding20_299x390.png)  
Spaziatura interna impostata su 50.

![Oggetti dashboard affiancati con spaziatura esterna impostata su 0 per entrambi.](/tableau/current/it-it/public/desktop/it-it/Img/formatting_outerpadding0.png)  
Spaziatura esterna con tutti i lati per entrambi gli oggetti dashboard impostati su 0.

![Spaziatura esterna con tutti i lati per entrambi gli oggetti dashboard impostati su 20.](/tableau/current/it-it/public/desktop/it-it/Img/formatting_outerpadding20_-_Copy.png)  
Spaziatura esterna con tutti i lati per entrambi gli oggetti dashboard impostati su 20.

## Aggiungere bordi e ombreggiatura di sfondo a un elemento della dashboard

Mentre la spaziatura consente di spaziare con precisione gli elementi sulla dashboard, i bordi e i colori di sfondo permettono di evidenziarli visivamente.

**Nota:** se non puoi modificare il bordo o il colore di sfondo per un elemento della dashboard specifico, modifica la sua formattazione [a livello di foglio di lavoro](https://help.tableau.com/v0.0/pro/desktop/it-it/formatting_worksheet.htm).

1. Apri una dashboard in Tableau.
2. Seleziona l’oggetto dashboard da modificare.
3. Nel riquadro Layout, individua le impostazioni Bordo e Sfondo.
    
    - Seleziona lo stile, lo spessore e il colore del bordo desiderati.
    - Seleziona il colore di sfondo e l’opacità desiderati.
    
    ![Opzione di formattazione del layout della dashboard per bordo e sfondo.](/tableau/current/it-it/public/desktop/it-it/Img/formatting_dashboard_border_background.png)
    
    Per maggiori informazioni sul dimensionamento degli oggetti dashboard e sulla creazione di una dashboard professionale ed elegante, consulta [Dimensione e layout della dashboard.](https://help.tableau.com/v0.0/pro/desktop/it-it/dashboards_organize_floatingandtiled.htm)