---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d0f1973c324a4ade9eaf1630fd85e7dd169581b48e46cf6b1d3fa7471ca46a2c
title: Modificare le impostazioni predefinite per i campi
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/datafields_fieldproperties.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/datafields_fieldproperties.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5be50dba02d9f48233ac62c6c16c88834fb604d832d0c1847a1903202217ca3d
description: Edit default field settings like aggregation, number format, color, shape, and sort order.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Modificare le impostazioni predefinite per i campi

Quando si trascinano i campi sugli spazi, i dati vengono rappresentati come indicatori nella vista. I campi e i relativi indicatori vengono visualizzati inizialmente in base alle impostazioni predefinite. Puoi regolare queste impostazioni predefinite facendo clic sulla freccia a discesa su un campo.

Il menu Proprietà predefinite include le impostazioni predefinite per l’aggregazione, i commenti, la formattazione dei numeri, il colore, la forma e i totali (in base al tipo di campo).

## Impostare l’aggregazione predefinita per una misura

Puoi specificare un’aggregazione predefinita per qualsiasi misura. L’aggregazione predefinita verrà utilizzata automaticamente quando la misura viene sommata per la prima volta nella vista.

1. Fai clic con il pulsante destro del mouse (Control-clic su Mac) su qualsiasi misura nel riquadro Dati e seleziona Proprietà predefinite > Aggregazione.
2. Nell’elenco Aggregazione, seleziona un’aggregazione.
    
    ![Un menu a discesa mostra le opzioni di aggregazione dei dati, come Media, Somma e Conteggio.](/tableau/current/it-it/public/desktop/it-it/Img/default_aggregation1.png)
    
    Sia che specifichi l’aggregazione per un campo su uno spazio che l’aggregazione predefinita nel riquadro Dati, puoi scegliere tra numerose aggregazioni. Per informazioni su ogni tipo di aggregazione, consulta [Aggregazione di dati in Tableau](https://help.tableau.com/current/public/desktop/it-it/calculations_aggregation.htm).

## Aggiungere commenti predefiniti per campi specifici

I campi possono avere commenti che li descrivono. I commenti vengono visualizzati nelle informazioni nel riquadro Dati e nella finestra di dialogo Campi calcolati. I commenti dei campi rappresentano un ottimo modo per fornire un contesto ai dati dell’origine dati. I commenti sono particolarmente utili quando crei una cartella di lavoro che altri possono utilizzare.

### Per aggiungere un commento predefinito per un campo

1. Fai clic con il pulsante destro del mouse (Control-clic su Mac) su un campo nel riquadro Dati e seleziona Proprietà predefinite > Commento.
2. Scrivi un commento nella finestra di dialogo successiva. I commenti supportano la formattazione RTF che verrà rappresentata nelle informazioni.
    
    ![Finestra Modifica commento per il nome del cliente, con un campo di testo modificabile.](/tableau/current/it-it/public/desktop/it-it/Img/comment2.png)
3. Al termine, fai clic su OK.
    
    Ora, quando posizioni il cursore sul campo nel riquadro Dati, viene visualizzato il commento.
    
    ![Cursore sul campo Nome cliente; visualizza il commento Il nome del cliente.](/tableau/current/it-it/public/desktop/it-it/Img/comment3.png)

Sono disponibili varie funzionalità che potrebbero essere aggiunte al commento del campo, ad esempio informazioni sulla correlazione e calcoli tabella. Tutte queste informazioni vengono visualizzate in un unico riquadro informazioni.

![](/tableau/current/it-it/public/desktop/it-it/Img/unified_tooltip.png "Informazioni relative a un campo che includono informazioni sulla correlazione, calcoli tabella e un commento utente")

## Impostare il formato numero predefinito

Puoi impostare il formato numero predefinito per i campi data e numero. Ad esempio, puoi visualizzare sempre i valori delle vendite in valuta utilizzando il segno del dollaro statunitense e due posizioni decimali. In alternativa, puoi visualizzare sempre lo sconto in percentuale.

Per impostare i formati predefiniti, fai clic con il pulsante destro del mouse (Control-clic su Mac) su una data o un campo numerico e seleziona Formato data o Formato numero nel menu Proprietà predefinite. Compare una finestra di dialogo in cui puoi specificare un formato predefinito.

![Modificare le proprietà predefinite di un campo.](/tableau/current/it-it/public/desktop/it-it/Img/field_defaultnumberformat.gif)

## Impostare il colore predefinito

Quando utilizzi una dimensione per codificare la vista a livello di colore, i colori predefiniti vengono assegnati ai valori del campo. Le codifiche del colore sono condivise tra più fogli di lavoro che utilizzano la stessa origine dati per creare visualizzazioni coerenti dei dati. Ad esempio, se definisci che la regione occidentale deve essere verde, sarà automaticamente verde in tutte le altre viste della cartella di lavoro. Per impostare le codifiche del colore predefinite per un campo, fai clic con il pulsante destro del mouse (Control-clic su Mac) sul campo nel riquadro Dati e seleziona Proprietà predefinite > Colore.

Per informazioni sulle proprietà dei colori e su come configurare e personalizzare i colori in Tableau, consulta [Tavolozze di colori ed effetti](https://help.tableau.com/current/public/desktop/it-it/viewparts_marks_markproperties_color.htm).

## Impostare la forma predefinita

Quando utilizzi una dimensione per codificare la vista a livello di forma, le forme predefinite vengono assegnate ai valori del campo. Le codifiche della forma sono condivise tra più fogli di lavoro che utilizzano la stessa origine dati per creare visualizzazioni coerenti dei dati. Se, ad esempio, definisci che i prodotti di arredo sono rappresentati con un indicatore quadrato, diventerà automaticamente un indicatore quadrato in tutte le altre viste della cartella di lavoro.

Per impostare le codifiche di forma predefinite per un campo, fai clic con il pulsante destro del mouse (Control-clic su Mac) sul campo nel riquadro Dati e seleziona Proprietà predefinite > Forma.

## Impostare l’ordinamento predefinito per i valori all’interno di un campo categorico

Puoi impostare un ordinamento predefinito per i valori all’interno di un campo categorico in modo che ogni volta che si utilizza il campo nella vista, i valori saranno ordinati correttamente. Ad esempio, supponiamo di avere un campo Priorità ordine che contiene i valori Alta, Media e Bassa. Quando si inseriscono nella vista, per impostazione predefinita saranno elencati come Alta, Bassa, Media, perché sono mostrati in ordine alfabetico. Puoi impostare un ordinamento predefinito in modo che questi valori siano sempre elencati correttamente.

Per impostare l’ordinamento predefinito, fai clic con il pulsante destro del mouse (Control-clic su Mac) su una dimensione e seleziona Proprietà predefinite > Ordina. Utilizza quindi la finestra di dialogo Ordinamento per specificare un ordinamento.

**Nota:** l’ordinamento predefinito controlla anche il modo in cui i valori dei campi sono elencati in un filtro nella vista.

## Altri articoli in questa sezione