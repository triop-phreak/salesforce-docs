---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c20ab3afe30e7951eed4a88069990819ce6ee21baaaaae838cf1e0ad552f3da8
title: Etichette con categorie personalizzate
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/dm_labels_custom_categories.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/dm_labels_custom_categories.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 436dc9474fff30c737f17eeac0e4dcdb23ef83cf8a84a14b7a5812c31843999f
description: Create custom categories for data labels.
products:
  - Data Cloud
  - Tableau Server
  - Tableau Data Management
---
[Passa al contenuto principale](#main-content)

# Etichette con categorie personalizzate

> [!WARNING]
> 
> A partire dal 14 ottobre 2025, Data Cloud è stato ribattezzato Data 360. Durante la transizione potresti riscontrare ancora riferimenti a Data Cloud nell’applicazione e nella documentazione. Anche se il nome è cambiato, la funzionalità e i contenuti rimangono invariati.

Tableau offre diverse etichette dei dati (certificazione, avvisi di qualità ed etichette della sensibilità) che coprono un’ampia varietà di modalità di classificazione dei dati. Tuttavia, talvolta gli utenti potrebbero avere l’esigenza di differenti etichette e categorie che corrispondano ad altri casi di utilizzo. A partire da Tableau Cloud di ottobre 2023 e Tableau Server 2023.3, gli utenti possono classificare le risorse utilizzando etichette con categorie personalizzate definite da un amministratore. Ad esempio, un amministratore può creare una categoria denominata “Reparto” con etichette per i reparti vendite, assistenza e operazioni, pronte per essere applicate alle risorse.

Le etichette con categorie personalizzate richiedono una licenza Data Management con Tableau Catalog abilitato e possono essere associate agli stessi tipi di risorse di altre etichette dei dati. Tuttavia, le etichette con categorie personalizzate non vengono visualizzate sulle risorse a valle come gli avvisi sulla qualità dei dati e le etichette della sensibilità.

Nota: se sei un amministratore e desideri creare categorie ed etichette personalizzate, consulta [Gestire le etichette dei dati](https://help.tableau.com/current/server-linux/it-it/dm_labels_manage.htm).

## Associare etichette con categorie personalizzate a una risorsa

Nota: a partire da Tableau Cloud di febbraio 2024 e Tableau Server 2024.2, puoi aggiungere e rimuovere le etichette con categorie personalizzate utilizzando la finestra di dialogo Etichette dei dati consolidata anziché finestre di dialogo separate per ciascun tipo di etichetta. Per informazioni sulla finestra di dialogo Etichette dei dati, consulta [Finestra di dialogo Etichette dei dati](https://help.tableau.com/current/server-linux/it-it/dm_labels.htm#data-labels-dialog).

Per associare un’etichetta con una categoria personalizzata a una risorsa:

### In Tableau Cloud e Tableau Server 2024.2 e versioni successive

1. Cerca o passa alla risorsa. Le fasi per passare alla risorsa dipendono dal tipo di risorsa a cui vuoi aggiungere l’etichetta:
    - Origine dati o connessione virtuale: nella pagina Esplora seleziona Tutte le origini dati o Tutte le connessioni virtuali.
    - Tabella di connessione virtuale: nella pagina Esplora seleziona Tutte le connessioni virtuali e seleziona la connessione virtuale che contiene la tabella di connessione virtuale che desideri certificare. Seleziona quindi la tabella di connessione virtuale.
    - Database o tabella: nella pagina Esplora passa al database o alla tabella. In alternativa, nella pagina Risorse esterne seleziona Database e file o Tabelle e oggetti.
    - Colonna: nella pagina Esplora passa al database o alla tabella. In alternativa, nella pagina Risorse esterne seleziona Tabelle e oggetti e passa alla tabella. Individua la colonna nell’elenco.
2. Seleziona il menu azioni (...) accanto alla risorsa, quindi seleziona Etichette dei dati > Tutte le etichette dei dati.
3. Seleziona la scheda verticale sul lato sinistro della finestra di dialogo che corrisponde alla categoria di etichette personalizzata. Facoltativamente, se conosci il nome di un’etichetta, puoi cercarla nella parte superiore della finestra di dialogo.
4. Seleziona la casella di controllo accanto alle etichette che desideri associare alla risorsa.
5. Se lo desideri, inserisci un messaggio da mostrare agli utenti. Puoi applicare al testo in un messaggio il formato grassetto, sottolineato e corsivo, nonché includere un collegamento o un’immagine. Per visualizzare i suggerimenti per la formattazione del testo, passa il puntatore del mouse sull’icona delle informazioni (i) sopra il pulsante Salva.
6. Ripeti le fasi da 3 a 5 per ogni etichetta da aggiungere.
7. Seleziona Salva.  
    ![Finestra di dialogo Etichette dei dati con la scheda di una categoria personalizzata](/tableau/current/it-it/server-linux/it-it/Img/dm_label_data_labels_dialog_custom_category.png)

### In Tableau Server 2023.3

1. Seleziona il menu azioni (...) accanto alla risorsa, quindi seleziona Etichette dei dati > Altre etichette dei dati.
2. Seleziona il menu a discesa Etichette. I nomi delle etichette sono organizzati per categoria di etichette ed è possibile scorrerli.  
    ![Selezione di un’etichetta nella finestra di dialogo Altre etichette dei dati](/tableau/current/it-it/server-linux/it-it/Img/dm_label_custom_category_add_1_246.png)
3. Seleziona l’etichetta da associare, quindi seleziona Aggiungi accanto al menu a discesa Etichette. L’etichetta appare nell’elenco Etichette applicate sul lato destro della finestra di dialogo.
4. Per aggiungere un messaggio facoltativo per l’etichetta su questa risorsa specifica, seleziona la matita nella colonna Messaggi (facoltativo), quindi seleziona Salva.  
    ![Aggiunta di un messaggio nella finestra di dialogo Altre etichette dei dati](/tableau/current/it-it/server-linux/it-it/Img/dm_label_custom_category_add_2_246.png)
5. Ripeti le fasi da 2 a 5 per ogni etichetta da aggiungere.
6. Una volta completata l’aggiunta delle etichette, chiudi la finestra di dialogo. Seleziona la X nell’angolo superiore destro della finestra di dialogo oppure un punto all’esterno della finestra di dialogo per chiuderla.

## Rimuovere etichette con categorie personalizzate da una risorsa

Nota: a partire da Tableau Cloud di febbraio 2024 e Tableau Server 2024.2, puoi aggiungere e rimuovere le etichette con categorie personalizzate utilizzando la finestra di dialogo Etichette dei dati consolidata anziché finestre di dialogo separate per ciascun tipo di etichetta. Per informazioni sulla finestra di dialogo Etichette dei dati, consulta [Finestra di dialogo Etichette dei dati](https://help.tableau.com/current/server-linux/it-it/dm_labels.htm#data-labels-dialog).

Per rimuovere un’etichetta con una categoria personalizzata da una risorsa:

### In Tableau Cloud e Tableau Server 2024.2 e versioni successive

1. Cerca o passa alla risorsa. Le fasi per passare alla risorsa dipendono dal tipo di risorsa a cui vuoi aggiungere l’etichetta:
    - Origine dati o connessione virtuale: nella pagina Esplora seleziona Tutte le origini dati o Tutte le connessioni virtuali.
    - Tabella di connessione virtuale: nella pagina Esplora seleziona Tutte le connessioni virtuali e seleziona la connessione virtuale che contiene la tabella di connessione virtuale che desideri certificare. Seleziona quindi la tabella di connessione virtuale.
    - Database o tabella: nella pagina Esplora passa al database o alla tabella. In alternativa, nella pagina Risorse esterne seleziona Database e file o Tabelle e oggetti.
    - Colonna: nella pagina Esplora passa al database o alla tabella. In alternativa, nella pagina Risorse esterne seleziona Tabelle e oggetti e passa alla tabella. Individua la colonna nell’elenco.
2. Seleziona il menu azioni (...) accanto alla risorsa, quindi seleziona Etichette dei dati > Tutte le etichette dei dati.
3. Seleziona la scheda verticale sul lato sinistro della finestra di dialogo che corrisponde alla categoria di etichette personalizzata. Facoltativamente, utilizza la scheda verticale Etichette selezionate per visualizzare tutte le etichette associate alla risorsa. In alternativa, se conosci il nome di un’etichetta, puoi cercarla nella parte superiore della finestra di dialogo.
4. Deseleziona la casella di controllo accanto alle etichette che desideri rimuovere dalla risorsa.
5. Ripeti le fasi 3 e 4 per ogni etichetta da rimuovere.
6. Seleziona Salva.

### In Tableau Server 2023.3

1. Seleziona il menu azioni (...) accanto alla risorsa, quindi seleziona Etichette dei dati > Altre etichette dei dati.
2. Nella sezione Etichette applicate della finestra di dialogo seleziona l’icona del cestino nella riga relativa all’etichetta da rimuovere.  
    ![Rimozione di un’etichetta nella finestra di dialogo Altre etichette dei dati](/tableau/current/it-it/server-linux/it-it/Img/dm_label_custom_category_remove_246.png)
3. Ripeti la fase 2 per ogni etichetta da rimuovere.
4. Una volta terminata la rimozione delle etichette, chiudi la finestra di dialogo. Seleziona la X nell’angolo superiore destro della finestra di dialogo oppure un punto all’esterno della finestra di dialogo per chiuderla.

## Dove vengono visualizzate le etichette con categorie personalizzate

Le etichette personalizzate vengono visualizzate sulle risorse durante l’esplorazione in Tableau Cloud e Tableau Server.

![Etichetta con categoria personalizzata visualizzata nella pagina della tabella](/tableau/current/it-it/server-linux/it-it/Img/dm_label_custom_category_masthead.png)

Nel Web authoring puoi selezionare un’origine dati o una colonna, quindi selezionare Dettagli catalogo per visualizzare tutte le relative etichette.

A differenza degli avvisi sulla qualità e delle etichette della sensibilità, le etichette con categorie personalizzate non vengono visualizzate a valle delle risorse a cui sono associate. Supponiamo, ad esempio, che la tua organizzazione disponga di una categoria di etichette personalizzate denominata “Reparto” a cui appartiene un’etichetta personalizzata denominata “Vendite”. Se associ l’etichetta “Vendite” a una tabella denominata “Ordini”, l’etichetta verrà visualizzata solo nella tabella “Ordini” e non nelle cartelle di lavoro a valle di essa.

## Chi può aggiungere etichette con categorie personalizzate

Per aggiungere un’etichetta con una categoria personalizzata a una risorsa (o rimuoverne una da una risorsa), è necessario

- essere un amministratore del server o del sito oppure
- disporre della funzionalità Sovrascrivi per la risorsa.

## Personalizzare un’etichetta con una categoria personalizzata

Per informazioni su come gli amministratori possono creare o modificare categorie ed etichette personalizzate visualizzate nella finestra di dialogo Altre etichette dei dati, consulta [Gestire le etichette dei dati](https://help.tableau.com/current/server-linux/it-it/dm_labels_manage.htm).