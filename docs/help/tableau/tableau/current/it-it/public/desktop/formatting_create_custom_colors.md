---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b0f9a060c6475947645f281ffd8a7e4b24382d6068c453ef2b04707b000c0e15
title: Creare tavolozze personalizzate
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/formatting_create_custom_colors.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/formatting_create_custom_colors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 67f5ec03705a941354e907f47c044e8ca6d1f76df534c053fa232698765b539c
description: Create and use custom color palettes in Tableau for branding and visualization.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Creare tavolozze personalizzate

Con Tableau Desktop vengono installate numerose tavolozze predefinite che risultano efficaci per la visualizzazione dei dati.Hai anche la possibilità di creare e utilizzare tavolozze personalizzate, che possono essere utili per definire la strategia del marchio.

In Tableau 2025.3 o versioni successive puoi creare una tavolozza personalizzata direttamente nel flusso del tuo lavoro in Tableau Desktop.Nelle versioni precedenti di Tableau Desktop puoi creare una tavolozza personalizzata modificando il file preferences.tps installato con la versione di Tableau.

In Tableau versione 2026.1 o successiva, gli utenti dei siti abilitati per Tableau Agent possono generare tavolozze personalizzate utilizzando descrizioni in linguaggio naturale.Ad esempio, puoi chiedere a Tableau Agent di creare una tavolozza basata su un tema specifico, come "alba".

Tableau offre tre tipi di tavolozze:

Categorie: per i campi discreti senza ordine intrinseco, ad esempio nomi di prodotti e categorie, assegna un colore univoco a ogni elemento.

Divergenti: per i campi continui, utilizza due colori contrastanti che si irradiano da un punto medio neutro, ad esempio bianco o grigio chiaro, per visualizzare dati quantitativi con valori positivi e negativi o deviazioni da una linea di base.L’intensità del colore indica la magnitudo.

Sequenziale: per i campi continui, utilizza un singolo colore di intensità variabile per rappresentare un intervallo di valori quantitativi, ideale per i dati con una progressione naturale, ad esempio da basso ad alto, tutti positivi o tutti negativi.

## Creare una tavolozza personalizzata direttamente in una cartella di lavoro di Tableau (Tableau 2025.3 e versioni successive)

In Tableau Desktop puoi creare tavolozze personalizzate in due modi.I metodi utilizzati più di frequente sono la casella di codifica Colore nella scheda Indicatori o il menu Formato della cartella di lavoro, accessibili dalla barra degli strumenti.

### Accedere alle tavolozze personalizzate tramite Colore nella scheda Indicatori

In un foglio di lavoro di Tableau trascina e rilascia un campo su Colore nella scheda Indicatori.

Seleziona Colore nella scheda Indicatori.

Seleziona Modifica colori.  
![Opzione Modifica colori nella scheda Indicatori.](/tableau/current/it-it/public/desktop/it-it/Img/CustomColor_EditColors.png)  

Nella finestra di dialogo Modifica colori espandi il menu a discesa della tavolozza, scorri fino alla fine e seleziona Crea tavolozza personalizzata.

#### Creare una tavolozza personalizzata con Tableau Agent (Tableau 2026.1 e versioni successive)

Se il tuo sito è abilitato per Tableau Agent, puoi generare tavolozze personalizzate utilizzando i prompt in linguaggio naturale.

Per maggiori informazioni sulla connessione del sito con Tableau Agent, consulta [Creare viste ed esplorare i dati con Tableau Agent](https://help.tableau.com/current/pro/desktop/it-it/desktop_einstein.htm#get-started-with-tableau-agent).

1. Esegui la seguente procedura passaggi per creare una tavolozza personalizzata.

1. Nella finestra di dialogo Crea tavolozza personalizzata seleziona Genera automaticamente.
2. Descrivi la tavolozza che desideri aggiungere utilizzando il linguaggio naturale.Ad esempio, "Alba in montagna".
3. Seleziona Genera tavolozza.

Tableau genera automaticamente campioni di colore in base alla descrizione della tavolozza.Puoi riordinare i campioni trascinandoli e rilasciandoli oppure rimuovere un campione dalla tavolozza passando con il mouse sopra di esso e facendo clic sull'icona "X" visualizzata.Ripeti la procedura descritta ai punti da 2 a 4 per aggiungere nuovi campioni all'insieme esistente.

1. Al termine della generazione dei campioni, selezionate Aggiungi campioni.  
      
    ![Finestra di dialogo Genera automaticamente campioni nel flusso di lavoro Crea tavolozza personalizzata.](/tableau/current/it-it/public/desktop/it-it/Img/formatting_colorpalette_AI.png)
2. Assegna un nome alla tavolozza personalizzata.
3. Premi Salva.

##### Suggerimenti per generare tavolozze con Tableau Agent

Per ottenere risultati migliori quando richiedi a Tableau Agent di creare tavolozze personalizzate, segui queste linee guida:

- **Sii specifico e descrittivo:** invece di una singola parola, utilizza un tema o una combinazione di colori dettagliata nel prompt per fornire all'agente più contesto.
- **Concentrati sul linguaggio visivo**: assicurati che la tua richiesta utilizzi un linguaggio pertinente per il colore ed eviti descrizioni vaghe.
- **Guarda il limite di caratteri:** i prompt sono composti da un massimo di 1.024 caratteri.
- **Verifica l'accesso**: la funzionalità di Tableau Agent è disponibile solo nei siti abilitati per l’agente quando hai effettuato l'accesso. Se si verifica un errore di accesso, contatta l'amministratore per verificare che la funzionalità sia attiva per il sito e di aver eseguito correttamente l'accesso.

**Nota importante per la revisione:** esamina sempre le tavolozze generate dall'intelligenza artificiale prima di aggiungerle.Queste tavolozze potrebbero non rispettare automaticamente gli standard di accessibilità, i requisiti relativi al contrasto dei colori o le linee guida specifiche relative ai marchi.Assicurati che i campioni soddisfino le tue esigenze di branding e visibilità.

#### Creare una tavolozza personalizzata delle categorie

Una tavolozza delle categorie offre diversi colori distinti che possono essere assegnati a dimensioni discrete.Ad esempio, quando una dimensione discreta, ad esempio Regione, viene inserita nella scheda Colore, Tableau applica una legenda dei colori per le categorie.  
![Finestra di dialogo Crea tavolozza personalizzata per una tavolozza delle categorie.](/tableau/current/it-it/public/desktop/it-it/Img/CustomColor_CreateCategorical.png)  

1. Assegna un nome alla tavolozza personalizzata.
2. Scegli se desideri creare una tavolozza basata su una tavolozza precaricata o su nessuna.
3. Seleziona Incolla campioni per immettere più codici esadecimali o valori RGB oppure seleziona Aggiungi campione per aggiungere i colori singolarmente.

Nella finestra di dialogo Aggiungi campione è possibile:

- Selezionare i colori dalla tavolozza Scura o Chiara
- Inserire un codice esadecimale
- Selezionare il segno più per aggiungere colori dalla selezione colori del sistema  
      
    ![Finestra di dialogo per l’aggiunta del colore che si apre quando selezioni Aggiungi campione.](/tableau/current/it-it/public/desktop/it-it/Img/CustomColor_AddColorSwatch.png)

Dalla finestra di dialogo della selezione colori è possibile:

- Inserire un codice esadecimale
- Immettere i valori Rosso/Verde/Blu (RBG) e Tonalità/Saturazione/Valore (HSV)
- Selezionare un colore dallo spettro della selezione colori  
    ![](/tableau/current/it-it/public/desktop/it-it/Img/CustomColor_ColorPicker.png)

1. Seleziona OK.
2. Continua ad aggiungere campioni fino a creare la tua tavolozza personalizzata e salva il lavoro.

Quando passi alla casella di codifica Colore nella scheda Indicatori, puoi assegnare i colori della tavolozza personalizzata ai campi della visualizzazione.

#### Creare una tavolozza personalizzata sequenziale

Una tavolozza sequenziale mostra un colore singolo, di intensità variabile.È necessario specificare almeno i due colori finali nell’intervallo di colori sequenziali.Tableau estrapola le sfumature intermedie.  
  
![Finestra di dialogo Crea tavolozza personalizzata per una tavolozza sequenziale.](/tableau/current/it-it/public/desktop/it-it/Img/CustomColor_CreateSequential.png)

1. Assegna un nome alla tavolozza personalizzata.
2. Scegli se desideri creare una tavolozza basata su una tavolozza precaricata o su nessuna.
3. Immetti un codice esadecimale (senza il simbolo #) nel campo Codice esadecimale, seleziona un campione vuoto per utilizzare la selezione colori oppure seleziona Incolla campioni per immettere più codici esadecimali o valori RGB.

#### Creare una tavolozza personalizzata divergente

Una tavolozza divergente combina due tavolozze sequenziali, che condividono un colore centrale ma che variano agli estremi.Questo tipo di tavolozza utilizza l’intensità colore (luminosità o oscurità) per indicare la magnitudo in termini numerici, mentre la tonalità specifica (ad esempio arancione o blu) indica l’intervallo del valore.Le tavolozze divergenti vengono utilizzate frequentemente per illustrare le differenze tra valori positivi e negativi.  
  
![Finestra di dialogo Crea tavolozza personalizzata per una tavolozza divergente.](/tableau/current/it-it/public/desktop/it-it/Img/CustomColor_CreateDiverging.png)

1. Assegna un nome alla tavolozza personalizzata.
2. Scegli se desideri creare una tavolozza personalizzata basata su una tavolozza precaricata o su nessuna.
3. Immetti un codice esadecimale (senza il simbolo #) nel campo Codice esadecimale, seleziona un campione vuoto per utilizzare la selezione colori oppure seleziona Incolla campioni per immettere più codici esadecimali o valori RGB.

#### Incollare campioni

Incolla diversi codici esadecimali o valori RGB, separati da virgole, per aggiungere più campioni alla volta.  
  
![](/tableau/current/it-it/public/desktop/it-it/Img/CustomColor_ImportSwatches.png)

### Accedere alle tavolozze personalizzate tramite il menu Formato

1. Nel menu Formato, seleziona Cartella di lavoro.
2. Il riquadro Formato della cartella di lavoro sostituisce il riquadro Dati a sinistra e fornisce una serie di elenchi a discesa in cui puoi modificare i caratteri, lo stile della linea e le tavolozze in una cartella di lavoro.
3. Scorri fino a Tavolozze ed espandi il menu accanto al tipo di tavolozza da aggiungere: Categorie, Divergente o Sequenziale.  
      
    ![](/tableau/current/it-it/public/desktop/it-it/Img/CustomColor_ColorPalettes.png)
4. Scorri tutte le tavolozze disponibili fino in fondo e seleziona Crea tavolozza personalizzata.

### Eliminare o modificare una tavolozza personalizzata

1. In un foglio di lavoro Tableau seleziona Colore nella scheda Indicatori.
2. Seleziona Modifica colori.
3. Nella finestra di dialogo Modifica colori espandi l’elenco a discesa delle tavolozze e seleziona la tavolozza da eliminare o modificare.
4. Per una tavolozza delle categorie seleziona l’icona a forma di matita per modificarla oppure l’icona del cestino per eliminarla.  
    Per una tavolozza divergente o sequenziale espandi il menu a destra della tavolozza selezionata, quindi seleziona Modifica tavolozza personalizzata o Elimina tavolozza.  
      
    ![Finestra di dialogo Modifica colori ingrandita per mostrare le funzioni di modifica ed eliminazione per una tavolozza delle categorie.](/tableau/current/it-it/public/desktop/it-it/Img/CustomColor_Categorical.png)  
      
    ![Finestra di dialogo Modifica colori per una tavolozza qualitativa con opzioni per modificare o eliminare una tavolozza personalizzata.](/tableau/current/it-it/public/desktop/it-it/Img/CustomColor_quantitative.png)

> [!WARNING]
> 
> **Attenzione**: non puoi ripristinare una tavolozza personalizzata eliminata.Le tavolozze vengono memorizzate nel file delle preferenze di Tableau.Se elimini una tavolozza personalizzata in Tableau Desktop, questa verrà eliminata anche dal file delle preferenze.

1. Nella finestra di dialogo Modifica tavolozza personalizzata puoi modificare un colore selezionando un campione.Per rimuovere un colore dalla tavolozza, seleziona la X che appare quando ci passi sopra con il puntatore del mouse.  
      
    ![Possibilità di eliminare un campione da una tavolozza personalizzata.](/tableau/current/it-it/public/desktop/it-it/Img/CustomColor_AddSwatch.png)

## Creare una tavolozza personalizzata modificando il file delle preferenze (Tableau Desktop 2025.2 e versioni precedenti)

In Tableau Desktop 2025.2 e versioni precedenti, puoi creare e utilizzare tavolozze personalizzate modificando il file Preferences.tps fornito con Tableau.

Quando modifichi il file Preferences.tps per aggiungere i colori, utilizza il formato HTML standard per i nuovi colori (codice esadecimale #RRGGBB o formato RGB - Rosso Verde Blu).Quando salvi la cartella di lavoro e riavvii Tableau Desktop, i nomi delle tavolozze aggiunti a Preferences.tps verranno visualizzati nell’elenco a discesa Seleziona tavolozza di colori (finestra di dialogo Modifica colori).Puoi utilizzare la tavolozza personalizzata come qualsiasi altra tavolozza.

### Informazioni sul file delle preferenze

Puoi aggiungere tutte le tavolozze personalizzate che desideri al file Preferences.tps, ognuna con il numero di colori desiderato.Sebbene non vi sia un limite al numero di colori che possono essere aggiunti a ciascuna tavolozza personalizzata, la finestra di dialogo Modifica colori mostra solo 20 colori.Se è necessario assegnare manualmente più di 20 colori agli elementi dei dati, è possibile creare diverse tavolozze personalizzate con un massimo di 20 colori in ciascuna tavolozza.

Quando modifichi il file Preferences.tps per aggiungere i colori, utilizza il formato HTML standard per i nuovi colori (codice esadecimale #RRGGBB o formato RGB - Rosso Verde Blu).Quando salvi la cartella di lavoro e riavvii Tableau Desktop, i nomi delle tavolozze aggiunti a Preferences.tps verranno visualizzati nell’elenco a discesa Seleziona tavolozza di colori (finestra di dialogo Modifica colori).Puoi utilizzare la tavolozza personalizzata come qualsiasi altra tavolozza.

**Nota**: quando modifichi il file Preferences.tps, assicurati di utilizzare virgolette diritte (`' '` o `" "`), non virgolette tipografiche (“ ” o ‘ ’), per delimitare il nome e il tipo di tavolozza.

### Modificare il file delle preferenze

Il file Preferences.tps si trova nella cartella Repository personale di Tableau creata durante l'installazione Tableau Desktop, probabilmente situata in Documenti.Il file delle preferenze è un file XML di base che puoi aprire e modificare in un editor di testo.Un file di preferenze non modificato ha questo aspetto:

![Menu delle preferenze nel Blocco note con opzioni di navigazione di base.](/tableau/current/it-it/public/desktop/it-it/Img/custom_color4.png)

**Per modificare il file delle preferenze:**

1. Vai alla cartella Repository personale di Tableau nella directory Documenti e apri il file **Preferences.tps** con un editor di testo.
2. Tra i tag `workbook` di apertura e chiusura inserisci i tag `preferences` di apertura e chiusura in modo che il codice sia simile al seguente:
    
    <?xml version='1.0'?>  
    <workbook>  
    <preferences>  
    </preferences>  
    </workbook>
    
    **Nota**: se il tuo file **Preferences.tps** contiene già dei tag di preferenza, non è necessario aggiungerli di nuovo.

1. Esegui una delle seguenti procedure per creare una tavolozza personalizzata inserendo il tag `color-palette` tra i tag `preferences` .Ad esempio:
    
    <?xml version='1.0'?>  
    <workbook>  
    <preferences>  
    <color-palette name="MyColors" type="regular">  
    <color>#1e4c56</color>  
    <color>#cba94b</color>  
    </color-palette>  
    </preferences>  
    </workbook>
    
    Le tavolozze possono essere categoriche (`type="regular"`), sequenziali (`type="ordered-sequential"`) o divergenti (`type="ordered-diverging"`).
2. Per aggiungere altre tavolozze, inserisci un altro insieme di tag `color-palette`.
    
    <?xml version='1.0'?>  
    <workbook>  
    <preferences>  
    <color-palette name="MyColors" type="regular">  
    <color>#1e4c56</color>  
    <color>#cba94b</color>  
    </color-palette>  
    <color-palette name="MoreColors" type="regular">  
    <color>#ffe96f</color>  
    <color>#799a0d</color>  
    </color-palette>  
    </preferences>  
    </workbook>
3. Devi riavviare Tableau Desktop per visualizzare le nuove tavolozze.

### Creare una tavolozza categorica

Una tavolozza delle categorie contiene diversi colori distinti che possono essere assegnati a membri di dimensione discreta.Ad esempio, quando posizioni una dimensione distinta, ad esempio Regione, nella scheda Colore, viene utilizzata la legenda di colori categorica.

![Legenda con quattro regioni con codifica a colori.](/tableau/current/it-it/public/desktop/it-it/Img/custom_color12.png)

Nel file delle preferenze è presente una tavolozza categorica `type="regular"`.

Creare una tavolozza categorica personalizzata

L’esempio seguente mostra cosa è necessario aggiungere tra i tag `preferences` per aggiungere una tavolozza delle categorie.Nota che l’attributo `type` è specificato come normale, in modo da identificare questa tavolozza come tavolozza categorica.

**Per creare una tavolozza delle categorie personalizzata:**

1. Nel file **Preferences.tps**, tra i tag "preferences", incolla quanto segue.Assicurati di utilizzare virgolette diritte, non virgolette tipografiche, per delimitare il nome e il tipo della tavolozza.
    
    <color-palette name="My Categorical Palette" type="regular">  
    <color>#eb912b</color>  
    <color>#7099a5</color>
    <color>#c71f34</color>  
    <color>#1d437d</color>  
    <color>#e8762b</color>  
    <color>#5b6591</color>  
    <color>#59879b</color>  
    </color-palette>
2. Salva il file **Preferences.tps** e riavvia Tableau Desktop.
3. Apri un’origine dati, ad esempio Superstore - Sample.
4. Nel riquadro Dati, trascina una dimensione distinta, ad esempio **Regione**, in **Colore**.
5. Fai clic sulla freccia del menu della legenda dei colori e seleziona **Modifica colori**.
    
    ![Menu contestuale con opzioni per modificare i colori, formattare le legende, mostrare e modificare i titoli, evidenziare gli elementi selezionati, ordinare e nascondere una scheda.](/tableau/current/it-it/public/desktop/it-it/Img/custom_color9.png)
6. Nella finestra di dialogo Modifica colori, nell’elenco a discesa delle tavolozze, seleziona la nuova tavolozza personalizzata.
    
    ![Finestra di dialogo Modifica colori con opzioni per selezionare gli elementi dati e assegnare tavolozze.](/tableau/current/it-it/public/desktop/it-it/Img/custom_color13.png)
7. Fai clic sul pulsante **Assegna palette** per assegnare i colori personalizzati al rispettivo campo.
8. Fai clic su **OK**.
    
    ![Finestra di dialogo Modifica colori per i dati regionali con opzioni per assegnare e reimpostare le tavolozze.](/tableau/current/it-it/public/desktop/it-it/Img/custom_color5.png)

### Creare una tavolozza sequenziale

Un altro tipo di tavolozza è la tavolozza sequenziale.Questo tipo di tavolozza viene utilizzato per i campi continui, in genere per le misure.In genere, una tavolozza sequenziale mostra un colore singolo, di intensità variabile.

È necessario specificare almeno i due colori finali nell’intervallo di colori sequenziali.Tableau estrapolerà le sfumature intermedie.

![Finestra di dialogo per scegliere una tavolozza per i dati di vendita.](/tableau/current/it-it/public/desktop/it-it/Img/custom_color2.png)

Creare una tavolozza sequenziale personalizzata

L’esempio seguente mostra cosa è necessario aggiungere tra i tag `preferences` per aggiungere una tavolozza sequenziale.Nota che l’attributo `type` è specificato come `ordered-sequential`, in modo da identificare questa tavolozza come tavolozza sequenziale.

**Per creare una tavolozza sequenziale personalizzata:**

1. Nel file Preferences.tps, tra i tag `preferences`, incolla quanto segue.Assicurati di utilizzare virgolette diritte, non virgolette tipografiche, per delimitare il nome e il tipo della tavolozza.
    
    <color-palette name="My Sequential Palette" type="ordered-sequential">  
    <color>#eb912b</color>  
    <color>#eb9c42</color>  
    <color>#ebad67</color>  
    <color>#eabb86</color>  
    <color>#eacba8</color>  
    <color>#ebd8c2</color>  
    </color-palette>
2. Salva il file Preferences.tps e riavvia Tableau Desktop.
3. Apri un’origine dati, ad esempio Superstore - Sample.
4. Nel riquadro Dati trascina una misura (ad esempio, **Vendite**) in **Colore**.
5. Fai clic sulla freccia del menu della legenda dei colori e seleziona **Modifica colori**.
6. Nella finestra di dialogo Modifica colori, nell’elenco a discesa delle tavolozze, seleziona la tavolozza personalizzata.
7. Se desideri che ogni gradazione di colore sia definita all’interno di una casella, seleziona la casella di controllo **Colore difforme** e nella casella di testo Fasi, digita il numero di fasi di colore da visualizzare nella barra.
8. Fai clic sul pulsante **Avanzato**.
9. Seleziona la casella di controllo **Inizio** e nella casella di testo, digita il numero di estremità inferiore fine desiderato per il continuum.
10. Fai clic sul pulsante **Applica** per visualizzare il risultato e apporta le modifiche necessarie.Il colore varia da un’intensità alta a bassa (o viceversa) in base all’ordine specificato nel file Preferences.tps.Per impostazione predefinita, nelle tavolozze sequenziali in Tableau, l’estremità superiore del continuum è intensa è estremità inferiore è pallida, pertanto la selezione della casella di controllo Invertito produrrà l’effetto opposto.
    
    ![Finestra di dialogo per la modifica del colore, completa di tavolozza, dispositivo di scorrimento e impostazioni di controllo dell’intervallo, nonché l’editor di testo con le impostazioni della tavolozza personalizzata.](/tableau/current/it-it/public/desktop/it-it/Img/custom_color6_0.png)

### Creare una tavolozza divergente

Il terzo tipo di tavolozza è una tavolozza divergente.Invece di un gradiente da un estremo all'altro, una tavolozza divergente è simile a due tavolozze sequenziali che condividono un colore al centro ma hanno estremi diversi.Questo tipo di tavolozza mostra due intervalli di valori utilizzando l’intensità colore (il grado di chiaro o scuro) per mostrare la magnitudo del numero e il colore effettivo (arancione o blu) per indicare l’intervallo da cui proviene il numero.Le tavolozze divergenti vengono utilizzate più comunemente per mostrare la differenza tra numeri positivi e negativi.

![Una scala di sfumature di colore indica un profitto totale di $ 523.589](/tableau/current/it-it/public/desktop/it-it/Img/divergent_standard.png)

Creare una tavolozza divergente personalizzata

L’esempio seguente mostra cosa è necessario aggiungere tra i tag `preferences` per aggiungere una tavolozza divergente.Nota che l’attributo `type` è specificato come ordinato e divergente, in modo da identificare questa tavolozza come tavolozza divergente.

**Per creare una tavolozza divergente personalizzata:**

1. Nel file **Preferences.tps**, tra i tag `preferences`, incolla quanto segue.Assicurati di utilizzare virgolette diritte, non virgolette tipografiche, per delimitare il nome e il tipo della tavolozza.
    
    <color-palette name="My Diverging Palette" type="ordered-diverging">  
    <color>#eb912b</color>  
    <color>#59879b</color>  
    </color-palette>
2. Salva il file **Preferences.tps** e riavvia Tableau Desktop.
3. Apri un’origine dati, ad esempio Superstore - Sample.
4. Fai clic sul pulsante **Assegna palette**.I colori della tavolozza vengono utilizzati nell’ordine in cui appaiono nel file delle preferenze.

![La finestra di dialogo Modifica colori mostra una tavolozza divergente con intervalli monetari specifici e l’editor di testo con le impostazioni della tavolozza personalizzata.](/tableau/current/it-it/public/desktop/it-it/Img/custom_color7_0.png)

### Utilizzare tavolozze interrotte (classiche)  

Nella versione 10.0, Tableau ha creato nuove tavolozze di colore, aggiornato alcune tavolozze esistenti (ad esempio Tableau 10 e Tableau 20) e interrotto altre.Se desideri continuare ad utilizzare una tavolozza non più disponibile, modifica il file Preferences.tps per aggiungere i valori esadecimali della tavolozza.Puoi aggiungere tutte le tavolozze che desideri.

Valori esadecimali per tavolozze interrotte

Nella tabella seguente sono elencate le tavolozze interrotte, insieme al codice XML e ai valori esadecimali che puoi utilizzare nel file Preferences.tps per ripristinarle.Se usi il codice tale e quale, i nomi delle tavolozze inizieranno con Classic per indicare che provengono da una versione precedente alla 10.0.In molti casi, sono disponibili versioni aggiornate delle tavolozze che sono state interrotte.

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th style="text-align: left;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nome della tavolozza nella versione 9.x</th><th style="text-align: left;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valori esadecimali della versione 9.x</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: left;">Tableau 10</p><p style="text-align: left;">Ora nominato <b>Tableau Classic 10</b>.</p><p style="text-align: left;"><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-10.png" alt="Tavolozza di dieci colori."></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10" type="regular"&gt;<br>&lt;color&gt;#17becf&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#7f7f7f&lt;/color&gt;
&lt;color&gt;#e377c2&lt;/color&gt;
&lt;color&gt;#8c564b&lt;/color&gt;
&lt;color&gt;#9467bd&lt;/color&gt;
&lt;color&gt;#d62728&lt;/color&gt;
&lt;color&gt;#2ca02c&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#1f77b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tableau 10 Medium</p><p>Ora nominato <b>Tableau Classic Medium</b>.</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-10-medium.png" alt="Tavolozza di dieci colori."></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10 Medium" type="regular"&gt;<br>&lt;color&gt;#6dccda&lt;/color&gt;
&lt;color&gt;#cdcc5d&lt;/color&gt;
&lt;color&gt;#a2a2a2&lt;/color&gt;
&lt;color&gt;#ed97ca&lt;/color&gt;
&lt;color&gt;#a8786e&lt;/color&gt;
&lt;color&gt;#ad8bc9&lt;/color&gt;
&lt;color&gt;#ed665d&lt;/color&gt;
&lt;color&gt;#67bf5c&lt;/color&gt;
&lt;color&gt;#ff9e4a&lt;/color&gt;
&lt;color&gt;#729ece&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tableau 10 Light</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-10-light.png" alt="Tavolozza di dieci colori pastello."></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10 Light" type="regular"&gt;<br>&lt;color&gt;#9edae5&lt;/color&gt;
&lt;color&gt;#dbdb8d&lt;/color&gt;
&lt;color&gt;#c7c7c7&lt;/color&gt;
&lt;color&gt;#f7b6d2&lt;/color&gt;
&lt;color&gt;#c49c94&lt;/color&gt;
&lt;color&gt;#c5b0d5&lt;/color&gt;
&lt;color&gt;#ff9896&lt;/color&gt;
&lt;color&gt;#98df8a&lt;/color&gt;
&lt;color&gt;#ffbb78&lt;/color&gt;
&lt;color&gt;#aec7e8&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tableau 20</p><p>Ora nominato <b>Tableau Classic 20</b>.</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-20.png" alt="Tavolozza di venti colori."></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 20" type="regular"&gt;
&lt;color&gt;#9edae5&lt;/color&gt;
&lt;color&gt;#17becf&lt;/color&gt;
&lt;color&gt;#dbdb8d&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#c7c7c7&lt;/color&gt;
&lt;color&gt;#7f7f7f&lt;/color&gt;
&lt;color&gt;#f7b6d2&lt;/color&gt;
&lt;color&gt;#e377c2&lt;/color&gt;
&lt;color&gt;#c49c94&lt;/color&gt;
&lt;color&gt;#8c564b&lt;/color&gt;
&lt;color&gt;#c5b0d5&lt;/color&gt;
&lt;color&gt;#9467bd&lt;/color&gt;
&lt;color&gt;#ff9896&lt;/color&gt;
&lt;color&gt;#d62728&lt;/color&gt;
&lt;color&gt;#98df8a&lt;/color&gt;
&lt;color&gt;#2ca02c&lt;/color&gt;
&lt;color&gt;#ffbb78&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#aec7e8&lt;/color&gt;
&lt;color&gt;#1f77b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Grigio 5</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-gray5.png" alt="Tavolozza di sfumature di grigio"></p><p>Sostituito con <span class="uicontrol">Grigi di Seattle</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Gray 5" type="regular"&gt;
&lt;color&gt;#cfcfcf&lt;/color&gt;
&lt;color&gt;#8f8782&lt;/color&gt;
&lt;color&gt;#414451&lt;/color&gt;
&lt;color&gt;#a5acaf&lt;/color&gt;
&lt;color&gt;#60636a&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Daltonica 10</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-color-blind.png" alt="Tavolozza accessibile ai daltonici"></p><p>Aggiornato come <span class="uicontrol">Daltonici</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Color Blind" type="regular"&gt;<br>&lt;color&gt;#cfcfcf&lt;/color&gt;
&lt;color&gt;#ffbc79&lt;/color&gt;
&lt;color&gt;#a2c8ec&lt;/color&gt;
&lt;color&gt;#898989&lt;/color&gt;
&lt;color&gt;#c85200&lt;/color&gt;
&lt;color&gt;#5f9ed1&lt;/color&gt;
&lt;color&gt;#595959&lt;/color&gt;
&lt;color&gt;#ababab&lt;/color&gt;
&lt;color&gt;#ff800e&lt;/color&gt;
&lt;color&gt;#006ba4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Semaforo</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-traffic-light.png" alt="Tavolozza Tableau per Semaforo."></p><p>Aggiornato come<span class="uicontrol">Semaforo.</span></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Traffic Light" type="regular"&gt;<br>&lt;color&gt;#9fcd99&lt;/color&gt;
&lt;color&gt;#ffdd71&lt;/color&gt;
&lt;color&gt;#f26c64&lt;/color&gt;
&lt;color&gt;#69b764&lt;/color&gt;
&lt;color&gt;#ffc156&lt;/color&gt;
&lt;color&gt;#d82526&lt;/color&gt;
&lt;color&gt;#309343&lt;/color&gt;
&lt;color&gt;#dba13a&lt;/color&gt;
&lt;color&gt;#b10318&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Purple-Gray 6</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-purple_pink_gray_6.png" alt="Tavolozza di 6 tonalità di viola, rosa e grigio"></p><p>Interrotto.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Purple-Gray 6" type="regular"&gt;<br>&lt;color&gt;#d7d5c5&lt;/color&gt;
&lt;color&gt;#d098ee&lt;/color&gt;
&lt;color&gt;#995688&lt;/color&gt;
&lt;color&gt;#94917b&lt;/color&gt;
&lt;color&gt;#dc5fbd&lt;/color&gt;
&lt;color&gt;#7b66d2&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Purple-Gray 12</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-purple_pink_gray_12.png" alt="Tavolozza di 12 tonalità di viola, rosa e grigio"></p><p>Aggiornato come <span class="uicontrol">Viola-Rosa-Grigio</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Purple-Gray 12" type="regular"&gt;<br>&lt;color&gt;#dbd4c5&lt;/color&gt;
&lt;color&gt;#8b7c6e&lt;/color&gt;
&lt;color&gt;#d098ee&lt;/color&gt;
&lt;color&gt;#ab6ad5&lt;/color&gt;
&lt;color&gt;#d898ba&lt;/color&gt;
&lt;color&gt;#995688&lt;/color&gt;
&lt;color&gt;#b4b19b&lt;/color&gt;
&lt;color&gt;#5f5a41&lt;/color&gt;
&lt;color&gt;#ffc0da&lt;/color&gt;
&lt;color&gt;#dc5fbd&lt;/color&gt;
&lt;color&gt;#a699e8&lt;/color&gt;
&lt;color&gt;#7b66d2&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Green-Orange 6</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-green-orange-cyan-yellow-6.png" alt="Tavolozza di 6 tonalità di verde, arancione e giallo"></p><p>Interrotto.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Orange 6" type="regular"&gt;<br>&lt;color&gt;#b85a0d&lt;/color&gt;
&lt;color&gt;#39737c&lt;/color&gt;
&lt;color&gt;#ffd94a&lt;/color&gt;
&lt;color&gt;#3cb7cc&lt;/color&gt;
&lt;color&gt;#ff7f0f&lt;/color&gt;
&lt;color&gt;#32a251&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Green-Orange 12</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-green-orange-cyan-yellow-12.png" alt="Tavolozza di 12 tonalità di verde, arancione e giallo"></p><p>Aggiornato come <span class="uicontrol">Verde-Arancio-Verde acqua</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Orange 12" type="regular"&gt;<br>&lt;color&gt;#ccc94d&lt;/color&gt;
&lt;color&gt;#82853b&lt;/color&gt;
&lt;color&gt;#86b4a9&lt;/color&gt;
&lt;color&gt;#39737c&lt;/color&gt;
&lt;color&gt;#ffd94a&lt;/color&gt;
&lt;color&gt;#b85a0d&lt;/color&gt;
&lt;color&gt;#98d9e4&lt;/color&gt;
&lt;color&gt;#3cb7cc&lt;/color&gt;
&lt;color&gt;#ffb977&lt;/color&gt;
&lt;color&gt;#ff7f0f&lt;/color&gt;
&lt;color&gt;#acd98d&lt;/color&gt;
&lt;color&gt;#32a251&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Blue-Red 6</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-blue-red-brown-6.png" alt="Tavolozza di 5 tonalità di blu, rosso e marrone"></p><p>Interrotto.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue-Red 6" type="regular"&gt;<br>&lt;color&gt;#e9c39b&lt;/color&gt;
&lt;color&gt;#ea6b73&lt;/color&gt;
&lt;color&gt;#6ba3d6&lt;/color&gt;
&lt;color&gt;#ac613c&lt;/color&gt;
&lt;color&gt;#f02720&lt;/color&gt;
&lt;color&gt;#2c69b0&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Blue-Red 12</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-blue-red-brown-12.png" alt="Tavolozza composta da 12 tonalità di rosso, marrone e blu."></p><p>Aggiornato come <span class="uicontrol">Blu-Rosso-Marrone</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue-Red 12" type="regular"&gt;<br>&lt;color&gt;#f4737a&lt;/color&gt;
&lt;color&gt;#bd0a36&lt;/color&gt;
&lt;color&gt;#ddc9b4&lt;/color&gt;
&lt;color&gt;#ac8763&lt;/color&gt;
&lt;color&gt;#b5dffd&lt;/color&gt;
&lt;color&gt;#6ba3d6&lt;/color&gt;
&lt;color&gt;#e9c39b&lt;/color&gt;
&lt;color&gt;#ac613c&lt;/color&gt;
&lt;color&gt;#ffb6b0&lt;/color&gt;
&lt;color&gt;#f02720&lt;/color&gt;
&lt;color&gt;#b5c8e2&lt;/color&gt;
&lt;color&gt;#2c69b0&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Ciclico</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-cyclic.png" alt="Tavolozza di sfumature"></p><p>Aggiornato come <span class="uicontrol">Cerchio di tonalità</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Cyclic" type="regular"&gt;<br>&lt;color&gt;#6f63bb&lt;/color&gt;
&lt;color&gt;#8a60b0&lt;/color&gt;
&lt;color&gt;#ba43b4&lt;/color&gt;
&lt;color&gt;#c7519c&lt;/color&gt;
&lt;color&gt;#d63a3a&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#ffaa0e&lt;/color&gt;
&lt;color&gt;#ffbf50&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#78a641&lt;/color&gt;
&lt;color&gt;#2ca030&lt;/color&gt;
&lt;color&gt;#12a2a8&lt;/color&gt;
&lt;color&gt;#1f83b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Verde</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-green.png" alt="Sfumatura verde"></p><p>Aggiornato.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green" type="ordered-sequential"&gt;<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#1a7232&lt;/color&gt;
&lt;color&gt;#27823b&lt;/color&gt;
&lt;color&gt;#339444&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#94bb83&lt;/color&gt;
&lt;color&gt;#bccfb4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Grigio</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-gray.png" alt="Sfumatura grigia"></p><p>Aggiornato.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Gray" type="ordered-sequential"&gt;<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#282828&lt;/color&gt;
&lt;color&gt;#333333&lt;/color&gt;
&lt;color&gt;#3f3f3f&lt;/color&gt;
&lt;color&gt;#4b4b4b&lt;/color&gt;
&lt;color&gt;#585858&lt;/color&gt;
&lt;color&gt;#666666&lt;/color&gt;
&lt;color&gt;#747474&lt;/color&gt;
&lt;color&gt;#838383&lt;/color&gt;
&lt;color&gt;#929292&lt;/color&gt;
&lt;color&gt;#a2a2a2&lt;/color&gt;
&lt;color&gt;#b2b2b2&lt;/color&gt;
&lt;color&gt;#c3c3c3&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Blu</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-blue.png" alt="Sfumatura blu"></p><p>Aggiornato.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue" type="ordered-sequential"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#7bc8e2&lt;/color&gt;
&lt;color&gt;#b4d4da&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rosso</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-red.png" alt="Sfumatura rossa"></p><p>Aggiornato.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red" type="ordered-sequential"&gt;<br>&lt;color&gt;#9c0824&lt;/color&gt;
&lt;color&gt;#b10c1d&lt;/color&gt;
&lt;color&gt;#c21417&lt;/color&gt;
&lt;color&gt;#cf1719&lt;/color&gt;
&lt;color&gt;#d8392c&lt;/color&gt;
&lt;color&gt;#e35745&lt;/color&gt;
&lt;color&gt;#f57667&lt;/color&gt;
&lt;color&gt;#f89a90&lt;/color&gt;
&lt;color&gt;#eac0bd&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Arancione</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-orange.png" alt="Sfumatura arancione"></p><p>Aggiornato.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange" type="ordered-sequential"&gt;<br>&lt;color&gt;#7b3014&lt;/color&gt;
&lt;color&gt;#a33202&lt;/color&gt;
&lt;color&gt;#d74401&lt;/color&gt;
&lt;color&gt;#f06511&lt;/color&gt;
&lt;color&gt;#fd8938&lt;/color&gt;
&lt;color&gt;#fdab67&lt;/color&gt;
&lt;color&gt;#f0c294&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Area rosso</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-area-red.png" alt="Sfumatura rossa"></p><p>Interrotto.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Red" type="ordered-sequential"&gt;<br>&lt;color&gt;#bd1100&lt;/color&gt;
&lt;color&gt;#c92b14&lt;/color&gt;
&lt;color&gt;#d43e25&lt;/color&gt;
&lt;color&gt;#e04e35&lt;/color&gt;
&lt;color&gt;#ea5e45&lt;/color&gt;
&lt;color&gt;#f46b55&lt;/color&gt;
&lt;color&gt;#fd7864&lt;/color&gt;
&lt;color&gt;#fe8b7a&lt;/color&gt;
&lt;color&gt;#fd9c8f&lt;/color&gt;
&lt;color&gt;#fbb3ab&lt;/color&gt;
&lt;color&gt;#f5cac7&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Area verde</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-area-green.png" alt="Sfumatura verde"></p><p>Interrotto.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Green" type="ordered-sequential"&gt;<br>&lt;color&gt;#3c8200&lt;/color&gt;
&lt;color&gt;#4a8c1c&lt;/color&gt;
&lt;color&gt;#569735&lt;/color&gt;
&lt;color&gt;#60a24d&lt;/color&gt;
&lt;color&gt;#6cae59&lt;/color&gt;
&lt;color&gt;#7abc5f&lt;/color&gt;
&lt;color&gt;#8ac765&lt;/color&gt;
&lt;color&gt;#9ad26d&lt;/color&gt;
&lt;color&gt;#acdc7a&lt;/color&gt;
&lt;color&gt;#c3e394&lt;/color&gt;
&lt;color&gt;#dbe8b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Area marrone</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-area-brown.png" alt="Sfumatura marrone caldo"></p><p>Interrotto.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area-Brown" type="ordered-sequential"&gt;<br>&lt;color&gt;#bb5137&lt;/color&gt;
&lt;color&gt;#bb6348&lt;/color&gt;
&lt;color&gt;#bb7359&lt;/color&gt;
&lt;color&gt;#c08262&lt;/color&gt;
&lt;color&gt;#cc8f63&lt;/color&gt;
&lt;color&gt;#d89c63&lt;/color&gt;
&lt;color&gt;#e4aa63&lt;/color&gt;
&lt;color&gt;#f0b763&lt;/color&gt;
&lt;color&gt;#f7c577&lt;/color&gt;
&lt;color&gt;#f6d29c&lt;/color&gt;
&lt;color&gt;#f3e0c2&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rosso-verde divergenti</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-red-green.png" alt="Sfumatura dal rosso al verde."></p><p>Aggiornato.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Green" type="ordered-diverging"&gt;<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#1e7735&lt;/color&gt;
&lt;color&gt;#2f8e41&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#a2c18f&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Roso-blu divergenti</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-red-blue.png" alt="Sfumatura dal rosso al blu"></p><p>Aggiornato.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rosso-nero divergenti</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-red-black.png" alt="Sfumatura dal rosso al nero"></p><p>Aggiornato.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Black" type="ordered-diverging"&gt;<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#383838&lt;/color&gt;
&lt;color&gt;#565656&lt;/color&gt;
&lt;color&gt;#777777&lt;/color&gt;
&lt;color&gt;#9b9b9b&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Area rosso-verde divergenti</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-area-red-green.png" alt="Sfumatura dal rosso al verde."></p><p>Interrotto.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Red-Green" type="ordered-diverging"&gt;<br>&lt;color&gt;#4a8c1c&lt;/color&gt;
&lt;color&gt;#559633&lt;/color&gt;
&lt;color&gt;#5ea049&lt;/color&gt;
&lt;color&gt;#69aa56&lt;/color&gt;
&lt;color&gt;#75b65d&lt;/color&gt;
&lt;color&gt;#82c162&lt;/color&gt;
&lt;color&gt;#90cb68&lt;/color&gt;
&lt;color&gt;#a0d571&lt;/color&gt;
&lt;color&gt;#b1de7f&lt;/color&gt;
&lt;color&gt;#c7e298&lt;/color&gt;
&lt;color&gt;#e9dabe&lt;/color&gt;
&lt;color&gt;#fca294&lt;/color&gt;
&lt;color&gt;#fe8e7e&lt;/color&gt;
&lt;color&gt;#fd7e6b&lt;/color&gt;
&lt;color&gt;#f7705b&lt;/color&gt;
&lt;color&gt;#ef654d&lt;/color&gt;
&lt;color&gt;#e6583e&lt;/color&gt;
&lt;color&gt;#dc4930&lt;/color&gt;
&lt;color&gt;#d23a21&lt;/color&gt;
&lt;color&gt;#c82912&lt;/color&gt;
&lt;color&gt;#bd1100&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Arancione-blu divergenti</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-orange-blue.png" alt="Sfumatura dall’arancione al blu"></p><p>Aggiornato.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#7bc8e2&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fdab67&lt;/color&gt;
&lt;color&gt;#fd8938&lt;/color&gt;
&lt;color&gt;#f06511&lt;/color&gt;
&lt;color&gt;#d74401&lt;/color&gt;
&lt;color&gt;#a33202&lt;/color&gt;
&lt;color&gt;#7b3014&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Verde-blu divergenti</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-green-blue.png" alt="Sfumatura dal verde al blu"></p><p>Aggiornato.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#a2c18f&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#2f8e41&lt;/color&gt;
&lt;color&gt;#1e7735&lt;/color&gt;
&lt;color&gt;#09622a&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rosso-bianco-verde divergenti</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-red-white-green.png" alt="Sfumatura dal rosso al bianco al verde"></p><p>Aggiornato.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Green" type="ordered-diverging"&gt;<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#297839&lt;/color&gt;
&lt;color&gt;#428f49&lt;/color&gt;
&lt;color&gt;#74af72&lt;/color&gt;
&lt;color&gt;#b9d7b7&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fcb4a5&lt;/color&gt;
&lt;color&gt;#e86753&lt;/color&gt;
&lt;color&gt;#cc312b&lt;/color&gt;
&lt;color&gt;#b41f27&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Rosso-bianco-nero divergenti</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-red-white-black.png" alt="Sfumatura dal rosso al bianco al nero"></p><p>Aggiornato.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Black" type="ordered-diverging"&gt;<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#393939&lt;/color&gt;
&lt;color&gt;#575757&lt;/color&gt;
&lt;color&gt;#838383&lt;/color&gt;
&lt;color&gt;#bfbfbf&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fcb4a5&lt;/color&gt;
&lt;color&gt;#e86753&lt;/color&gt;
&lt;color&gt;#cc312b&lt;/color&gt;
&lt;color&gt;#b41f27&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Arancione-bianco-blu divergenti</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-orange-white-blue.png" alt="Sfumatura dall’arancione al bianco al blu"></p><p>Aggiornato.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-White-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#2e5f8a&lt;/color&gt;
&lt;color&gt;#3679a8&lt;/color&gt;
&lt;color&gt;#6a9ec5&lt;/color&gt;
&lt;color&gt;#b7cde2&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#ffc2a1&lt;/color&gt;
&lt;color&gt;#fb8547&lt;/color&gt;
&lt;color&gt;#d85a13&lt;/color&gt;
&lt;color&gt;#a84415&lt;/color&gt;
&lt;color&gt;#7b3014&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Chiaro rosso-bianco-nero</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-red-white-black-light.png" alt="Sfumatura chiara dal rosso al bianco al nero"></p><p>Interrotto.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Black Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#c6c6c6&lt;/color&gt;
&lt;color&gt;#d1d1d1&lt;/color&gt;
&lt;color&gt;#dddddd&lt;/color&gt;
&lt;color&gt;#e8e8e8&lt;/color&gt;
&lt;color&gt;#f3f3f3&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff0f0&lt;/color&gt;
&lt;color&gt;#ffe0e1&lt;/color&gt;
&lt;color&gt;#ffd1d3&lt;/color&gt;
&lt;color&gt;#ffc2c5&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Chiaro arancione-bianco-blu divergenti</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-orange-white-blue-light.png" alt="Sfumatura chiara dall’arancione al bianco al blu"></p><p>Interrotto.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-White-Blue Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#c4d8f3&lt;/color&gt;
&lt;color&gt;#d0e0f6&lt;/color&gt;
&lt;color&gt;#dce8f8&lt;/color&gt;
&lt;color&gt;#e8effa&lt;/color&gt;
&lt;color&gt;#f3f7fd&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff5eb&lt;/color&gt;
&lt;color&gt;#ffead8&lt;/color&gt;
&lt;color&gt;#ffe0c5&lt;/color&gt;
&lt;color&gt;#ffd6b1&lt;/color&gt;
&lt;color&gt;#ffcc9e&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Chiaro rosso-bianco-verde divergenti</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-red-white-green-light.png" alt="Sfumatura chiara dal rosso al bianco al verde"></p><p>Interrotto.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Green Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#b7e6a7&lt;/color&gt;
&lt;color&gt;#c6ebb8&lt;/color&gt;
&lt;color&gt;#d5f0ca&lt;/color&gt;
&lt;color&gt;#e3f5db&lt;/color&gt;
&lt;color&gt;#f1faed&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff0f0&lt;/color&gt;
&lt;color&gt;#ffe0e1&lt;/color&gt;
&lt;color&gt;#ffd1d3&lt;/color&gt;
&lt;color&gt;#ffc2c5&lt;/color&gt;
&lt;color&gt;#ffb2b6&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Chiaro rosso-verde divergenti</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/tableau-red-green-light.png" alt="Sfumatura chiara dal rosso al verde"></p><p>Interrotto.</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><code>&lt;color-palette name="Classic Red-Green Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#b7e6a7&lt;/color&gt;
&lt;color&gt;#c1e6b4&lt;/color&gt;
&lt;color&gt;#cae6c0&lt;/color&gt;
&lt;color&gt;#d4e6cc&lt;/color&gt;
&lt;color&gt;#dde6d9&lt;/color&gt;
&lt;color&gt;#e5e5e5&lt;/color&gt;
&lt;color&gt;#ecdbdc&lt;/color&gt;
&lt;color&gt;#f2d1d2&lt;/color&gt;
&lt;color&gt;#f8c7c9&lt;/color&gt;
&lt;color&gt;#fcbdc0&lt;/color&gt;
&lt;color&gt;#ffb2b6&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr></tbody></table>