---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d1bfd8e7fca7ff8c6fcd8e3531eb74fc7607a7a91191df2faf9c9497b5430001
title: Area di lavoro delle mappe in Tableau
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/maps_workspace.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/maps_workspace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 35ac73d09c63199c65cd894a3190e2b466b9a605c235e630b81255807170a856
description: Understand the elements of the Tableau mapping workspace.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Area di lavoro delle mappe in Tableau

L’area di lavoro delle mappe in Tableau è costituita dai seguenti elementi.

  

![Area di lavoro delle mappe denominata con 6 punti.](/tableau/current/it-it/public/desktop/it-it/Img/maps_workspace1.png)

## ![Icona numero 1.](/tableau/current/it-it/public/desktop/it-it/Img/maps_workspace_number1.png) Riquadro Dati

Il riquadro Dati organizza i dati delle località in dimensioni e misurazioni. In genere i campi delle località (nomi di Paese, Stato e città) devono essere dimensioni, mentre i campi latitudine e longitudine devono essere misurazioni. Vi sono tuttavia alcuni scenari in cui i campi di latitudine e longitudine possono essere dimensioni.

Nel riquadro Dati, la presenza di un’icona a forma di mondo a fianco di un campo della località indica che a tale campo è assegnato un ruolo geografico. Per maggiori informazioni, consulta [Assegnare ruoli geografici](https://help.tableau.com/current/public/desktop/it-it/maps_geographicroles.htm).

![Riquadro Dati con callout che puntano ai campi a cui sono applicati ruoli geografici.](/tableau/current/it-it/public/desktop/it-it/Img/maps_workspace2.png)

**A**: icona a forma di mondo - indica che un campo è un campo geografico che può essere automaticamente mappato da Tableau.

**B**: campi località - questi campi categorici, spesso nomi delle località, sono disponibili in Dimensioni. Spesso vengono riconosciuti da Tableau.

**C**: campi generati di latitudine e longitudine - quando nell’origine dati sono presenti campi geografici, in Tableau vengono spesso generati campi latitudine e longitudine. Puoi utilizzarli per creare mappe o indicare dei campi di latitudine e longitudine personalizzati.

## ![Icona numero 2.](/tableau/current/it-it/public/desktop/it-it/Img/maps_workspace_number2.png) Scheda Indicatori

La scheda Indicatori è il punto da cui si controllano la granularità e i dettagli visivi della vista mappa. Nella scheda Indicatori puoi trascinare le località su Dettaglio per aggiungere maggiore granularità, trascinare i campi su Colore, Dimensione o Etichetta per aggiungere dettagli visivi o modificare il tipo di mappa in una mappa a punti o una mappa a poligoni.

![La scheda Indicatori con callout che indicano le aree della scheda Indicatori in cui è possibile modificare il tipo di Indicatore, aggiungere un'etichetta o aggiungere dettagli.](/tableau/current/it-it/public/desktop/it-it/Img/maps_workspace3.png)

**A**: aggiungi i campi delle località a Dettaglio per creare una mappa e aggiungere granularità alla vista.

**B**: seleziona il tipo di marcatore Automatico per una mappa a punti e il tipo di indicatore Mappa per una mappa a poligoni (colorata).

**C**: aggiungi i campi a Colore, Dimensione ed Etichetta per modificare i dettagli visivi degli indicatori (punti dati) nella vista.

## ![Icona numero 3.](/tableau/current/it-it/public/desktop/it-it/Img/maps_workspace_number3.png) Barra degli strumenti della vista

La barra degli strumenti della vista offre molti degli strumenti necessari per esplorare i dati della mappa.

![Barra degli strumenti dell’area di lavoro Mappe.](/tableau/current/it-it/public/desktop/it-it/Img/maps_workspace4.png)

**A**: utilizza l’icona della ricerca su mappa per cercare le località nella mappa.

**B**: utilizza le icone più e meno per ingrandire e rimpicciolire la mappa.

**D**: utilizza l’icona dell’area zoom per ingrandire un’area specifica della mappa.

**E**: utilizza l’icona della panoramica per spostarti nella mappa.

**F**: utilizza gli strumenti di selezione per selezionare i punti dati all’interno di un rettangolo, un cerchio o un’area disegnata. Puoi inoltre misurare le distanze con lo strumento di selezione cerchio. Per maggiori informazioni, consulta [Misurare le distanze tra i punti dati e le posizioni in una mappa](https://help.tableau.com/current/public/desktop/it-it/maps_measure_distance.htm).

## ![Icona numero 4.](/tableau/current/it-it/public/desktop/it-it/Img/maps_workspace_number4.png) Menu della mappa

Il menu della mappa contiene diverse opzioni specifiche per le mappe:

- Seleziona **Mappa**\> **Mappe di sfondo** per aggiungere un servizio mappa (ad esempio Mapbox o un server WMS) o per passare da una mappa di sfondo all’altra tra quelle disponibili nella cartella di lavoro. Per maggiori informazioni, consulta [Importare una mappa di sfondo personalizzata](https://help.tableau.com/current/public/desktop/it-it/maps_options.htm#Import).
- Seleziona**Mappe** > **Immagini di sfondo** per aggiungere un’immagine statica anziché una mappa di sfondo alla vista.
- Seleziona **Mappe** > **Geocodifica** per importare le posizioni non riconosciute da Tableau nella cartella di lavoro. Per maggiori informazioni, consulta [Collocazione su una mappa delle posizioni Geocode non riconosciute da Tableau](https://help.tableau.com/current/public/desktop/it-it/custom_geocoding.htm).
- Seleziona **Mappa** > **Modifica posizioni** per modificare i dati delle posizioni in modo da farli corrispondere ai dati della mappa Tableau. Per maggiori informazioni, consulta [Modificare le posizioni sconosciute o ambigue](https://help.tableau.com/current/public/desktop/it-it/maps_editlocation.htm).
- Seleziona **Mappa** > **Livelli mappa** per personalizzare lo stile della mappa di sfondo, aggiungere o rimuovere livelli mappa oppure aggiungere livelli di dati per gli Stati Uniti. Per maggiori informazioni, consulta [Personalizzare l’aspetto della mappa](https://help.tableau.com/current/public/desktop/it-it/maps_options.htm).
- Seleziona **Mappa** > **Opzioni mappa** per decidere se consentire agli utenti di eseguire la panoramica e lo zoom, cercare località o utilizzare la barra degli strumenti della vista. Per maggiori informazioni, consulta [Personalizzare la modalità di interazione degli utenti con la mappa](https://help.tableau.com/current/public/desktop/it-it/maps_customize_interaction.htm).

## ![Icona numero 5.](/tableau/current/it-it/public/desktop/it-it/Img/maps_workspace_number5.png) Spazio Colonne e spazio Righe

Gli spazi Colonne e Righe sono gli spazi dove si inseriscono i campi latitudine e longitudine. La longitudine viene inserita nello spazio Colonne e la latitudine nello spazio Righe, indipendentemente dal fatto che si tratti di campi di latitudine e longitudine personalizzati o di quelli generati da Tableau.

![Spazi Righe e Colonne in un foglio di lavoro di Tableau.](/tableau/current/it-it/public/desktop/it-it/Img/maps_workspace5.png)

## ![Icona numero 6.](/tableau/current/it-it/public/desktop/it-it/Img/maps_workspace_number6.png) Visualizzazione della mappa

Questa è la tua mappa. Man mano che apporti modifiche alla mappa, la visualizzazione viene aggiornata. Questo tipo di visualizzazione è dinamico e consente l’interazione. Passa il puntatore del mouse sugli indicatori per maggiori informazioni su ogni località. Puoi modificare ciò che viene visualizzato nelle informazioni utilizzando il pulsante Informazioni nella scheda Indicatori. Per maggiori informazioni, consulta le sezioni [Aggiungere informazioni agli indicatori](https://help.tableau.com/current/public/desktop/it-it/viewparts_marks_markproperties.htm#TooltipProp) e [Creare viste nelle informazioni (Vista in Informazioni)](https://help.tableau.com/current/public/desktop/it-it/viz_in_tooltip.htm).

  

Oltre alle opzioni disponibili nell’area di lavoro delle mappe, in Tableau vi sono molte altre opzioni per l’analisi dei dati. Puoi [creare territori personalizzati](https://help.tableau.com/current/public/desktop/it-it/maps_custom_territories.htm), [filtrare i dati dalla vista](https://help.tableau.com/current/public/desktop/it-it/filtering.htm), [configurare i parametri](https://help.tableau.com/current/public/desktop/it-it/parameters_create.htm), [creare insiemi](https://help.tableau.com/current/public/desktop/it-it/sortgroup_sets_create.htm) e molto altro ancora.

## Vedi anche

[Introduzione alle mappe con Tableau](https://help.tableau.com/current/public/desktop/it-it/buildexamples_maps.htm)