---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a731a2790b1248928a823d13cf57ebc4261e53fb54e8e9cbdd68ed316afe6800
title: Gestire i contenuti Web
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/qs_content_page.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/qs_content_page.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 754eb6373ccf648586d806dcb388105975045f4d26e4545bb18b13a112a70ede
description: Manage web content by editing descriptions and moving or renaming items.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Gestire i contenuti Web

Usa le opzioni descritte in questo argomento per modificare le descrizioni degli elementi o eseguire azioni come spostare o rinominare gli elementi sul tuo sito Tableau. Le opzioni disponibili sono basate sul ruolo e sulle autorizzazioni del sito.

**Nota:** se Tableau Catalog è abilitato sul sito, puoi aggiungere descrizioni ai campi nella pagina di un’origine dati pubblicata. Puoi anche accedere a risorse esterne (database e tabelle). Alcune delle opzioni per le risorse esterne differiscono dalle opzioni per i contenuti di Tableau (progetti, cartelle di lavoro, viste, origini dati, ruoli e flussi).

Tableau Catalog è disponibile nello Data Management per Tableau Server e Tableau Cloud. Per maggiori informazioni, consulta "Informazioni su Tableau Catalog" nella Guida di [Tableau Server](https://help.tableau.com/current/server/it-it/dm_catalog_overview.htm) o [Tableau Cloud](https://help.tableau.com/current/online/it-it/dm_catalog_overview.htm).

## Opzioni di accesso

Nella parte superiore della pagina di ogni elemento viene visualizzato il nome dell’elemento e il proprietario o contatto. Alcune pagine potrebbero contenere informazioni aggiuntive, come la descrizione dell’elemento o la data dell’ultima modifica dell’elemento.

![Opzioni per il contenuto](/tableau/current/it-it/pro/desktop/it-it/Img/mycontent_menus.png)

Puoi utilizzare le icone accanto al nome dell’elemento per:

- **A** - Aggiungere l’elemento ai [preferiti](https://help.tableau.com/current/pro/desktop/it-it/favorites.htm).
- **B** - Visualizzare i dettagli dell’elemento.
- **C** - [Eseguire azioni](#ContentActions) sull’elemento

## Aggiungere o modificare descrizioni

Le descrizioni rendono più facile trovare gli elementi giusti per tutti i membri dell’organizzazione. Se sei proprietario di un elemento o disponi delle autorizzazioni appropriate, puoi modificare la descrizione dell’elemento.

### Descrivere progetti, cartelle di lavoro e origini dati

1. Dal riquadro di navigazione, seleziona Esplora.
2. Passa al progetto, alla cartella di lavoro o all’origine dati che desideri descrivere.
3. Fai clic sull’icona dei dettagli ![icona i](/tableau/current/it-it/pro/desktop/it-it/Img/i_icon.png).
4. A destra di Informazioni, fai clic su Modifica.
5. Immetti una descrizione nel campo Informazioni. Puoi applicare al testo in un messaggio il formato grassetto, sottolineato e corsivo, nonché includere un collegamento o un’immagine. Per visualizzare i suggerimenti per la formattazione del testo, fai clic su Mostra suggerimenti per la formattazione sotto la casella di testo.
6. Fai clic su Salva.

![Descrizione del progetto](/tableau/current/it-it/pro/desktop/it-it/Img/description_project.png)

A partire da Tableau Cloud di giugno 2024, se sono attivati sia Tableau Catalog che IA in Tableau, puoi chiedere all’IA generativa di redigere una bozza delle descrizioni delle cartelle di lavoro e delle origini dati. Per maggiori informazioni, consulta [Utilizzare l’intelligenza artificiale per creare bozze di descrizioni di cartelle di lavoro, origini dati e tabelle](#gen-ai-description).

### Descrivere metriche, ruoli dati, lenti di Chiedilo ai dati e raccolte

1. Dal riquadro di navigazione, seleziona Esplora.
2. Passa ai contenuti che desideri descrivere.
3. Per le metriche e i ruoli dati, passa il puntatore del mouse sull’intestazione Descrizione e fai clic in qualsiasi punto dello sfondo grigio visualizzato. (La funzionalità legacy Metriche è stata ritirata nel febbraio 2024 per Tableau Cloud e in Tableau Server versione 2024.2. Per maggiori informazioni, consulta [Creare metriche e risolverne i problemi (ritirato)](https://help.tableau.com/current/online/it-it/metrics_create.htm).)
    
    ![Descrizione della metrica](/tableau/current/it-it/pro/desktop/it-it/Img/description_metric.png)
    
    Per le lenti e le raccolte, passa il puntatore del mouse sul testo della descrizione e fai clic in qualsiasi punto dello sfondo grigio.
    
    ![Descrizione della raccolta](/tableau/current/it-it/pro/desktop/it-it/Img/collections_description.png)
4. Immetti una descrizione, quindi fai clic su Salva.

### Descrivere i flussi

1. Dal riquadro di navigazione, seleziona Esplora.
2. Seleziona Tutti i flussi nel menu a discesa.
3. Nella colonna Nome, seleziona il flusso che desideri descrivere.
4. Nella scheda Panoramica, fai clic sull’icona di modifica accanto a Descrizione.
5. Inserisci una descrizione. Puoi applicare al testo in un messaggio il formato grassetto, sottolineato e corsivo, nonché includere un collegamento o un’immagine. Per visualizzare i suggerimenti per la formattazione del testo, fai clic su Mostra suggerimenti per la formattazione sotto la casella di testo.
6. Fai clic su Salva.

![Descrizione del flusso](/tableau/current/it-it/pro/desktop/it-it/Img/description_flow.png)

### Descrivere database e tabelle (disponibile se Tableau Catalog è abilitato)

1. Dal riquadro di navigazione seleziona Risorse esterne.
2. Seleziona Database e file o Tabelle e oggetti.
3. Nella colonna Nome, seleziona la risorsa che desideri descrivere.
4. Dal menu a discesa Azioni (…) a destra del nome della risorsa seleziona Modifica descrizione.
    
    ![Come aprire la finestra di dialogo Modifica descrizione](/tableau/current/it-it/pro/desktop/it-it/Img/description_database.png)
5. Nella finestra di dialogo Modifica descrizione immetti una descrizione. Applica al testo il formato grassetto, sottolineato e corsivo, nonché includere un collegamento o un’immagine. Per visualizzare i suggerimenti per la formattazione del testo, fai clic su Guida alla formattazione sotto la casella di testo.
6. Fai clic su Salva. Potrebbe esserci un ritardo prima che venga visualizzata la modifica.

A partire da Tableau Cloud di giugno 2024, se sono attivati sia Tableau Catalog che IA in Tableau, puoi chiedere all’IA generativa di redigere una bozza delle descrizioni delle tabelle. Per maggiori informazioni, consulta [Utilizzare l’intelligenza artificiale per creare bozze di descrizioni di cartelle di lavoro, origini dati e tabelle](#gen-ai-description).

### Descrivere le colonne della tabella (disponibile se Tableau Catalog è abilitato)

1. Dal riquadro di navigazione seleziona Risorse esterne.
2. Seleziona Database e file o Tabelle e oggetti.
3. Dall’elenco, seleziona il nome della risorsa con la colonna che desideri descrivere.
4. Nella pagina della tabella, alla voce Colonne, seleziona il nome della colonna.
5. Nella finestra di dialogo Dettagli colonna, seleziona l’icona di modifica a destra di Descrizione.
    
    ![Come aprire la finestra di dialogo della descrizione della colonna](/tableau/current/it-it/pro/desktop/it-it/Img/cat_col_description.png)
6. Immetti una descrizione nel campo Descrizione. Puoi applicare al testo in un messaggio il formato grassetto, sottolineato e corsivo, nonché includere un collegamento o un’immagine. Per visualizzare i suggerimenti per la formattazione del testo, fai clic su Guida alla formattazione sotto la casella di testo.
7. Fai clic su Salva.

Quando aggiungi la descrizione, potrebbe esserci un ritardo prima che venga visualizzata la modifica. Dopo che la descrizione è stata applicata, puoi visualizzarla nella colonna Descrizione nella scheda Derivazione della pagina della tabella.

### Descrivere i campi in un’origine dati pubblicata (disponibile se Tableau Catalog è abilitato)

1. Dal riquadro di navigazione, seleziona Esplora.
2. Seleziona Tutte le origini dati nel menu a discesa.
3. Fai clic sul nome dell’origine dati per aprire la pagina dell’origine dati.
4. Nella scheda Derivazione seleziona il campo che desideri descrivere.
5. Nella finestra di dialogo Dettagli campo, seleziona l’icona di modifica a destra di Descrizione.
6. Immetti una descrizione nel campo Descrizione. Puoi applicare al testo in un messaggio il formato grassetto, sottolineato e corsivo, nonché includere un collegamento o un’immagine. Per visualizzare i suggerimenti per la formattazione del testo, fai clic su Guida alla formattazione sotto la casella di testo.
7. Fai clic su Salva.

![Esempio di immissione di una descrizione del campo](/tableau/current/it-it/pro/desktop/it-it/Img/dm_writable_descrip_col.png)

Quando aggiungi la descrizione, potrebbe esserci un ritardo prima che venga visualizzata la modifica. Dopo che la descrizione è stata applicata, puoi visualizzarla nella colonna Descrizione nella scheda Derivazione della pagina dell’origine dati. Quando crei una visualizzazione, puoi vedere la descrizione nella scheda Dati passando il puntatore del mouse sul nome del campo.

### Come vengono ereditate le descrizioni dei campi (se Tableau Catalog è abilitato)

Quando è presente una descrizione a monte di un campo che non ha una descrizione locale, tale campo eredita la descrizione a monte più vicina. Vengono visualizzate anche le informazioni sulla posizione da cui viene ereditata la descrizione.

In web authoring su Tableau Server o Tableau Cloud, vengono sempre visualizzate le descrizioni ereditate. In Tableau Desktop, le descrizioni ereditate vengono visualizzate solo quando sei connesso a Tableau Server o Tableau Cloud.

Nota: le descrizioni ereditate non vengono visualizzate quando si utilizzano connessioni virtuali in Tableau Desktop o nel Web authoring.

![Un esempio di ereditarietà della descrizione in Tableau Desktop e Web authoring](/tableau/current/it-it/pro/desktop/it-it/Img/dm_descrip_inherit_webauthoring.png)

In Tableau Server e Tableau Cloud, le descrizioni ereditate vengono visualizzate anche nelle pagine Derivazione e nei riquadri Dettagli dei dati.

![Un esempio di ereditarietà della descrizione nelle pagine Derivazione](/tableau/current/it-it/pro/desktop/it-it/Img/dm_descrip_inherit_lineage.png)

![Un esempio di ereditarietà della descrizione nel riquadro Dettagli sui dati](/tableau/current/it-it/pro/desktop/it-it/Img/dm_descrip_inherit.png)

Per le descrizioni ereditate è necessario tenere presenti i seguenti aspetti. Tali descrizioni:

- Non sono visualizzate per i campi calcolati.
- Non sono supportate se l’origine dati o la cartella di lavoro contiene più di 500 campi.
- Non sono supportate se l’origine dati o la cartella di lavoro è così grande da causare il timeout della query di ereditarietà.

### Utilizzare l’intelligenza artificiale per creare bozze di descrizioni di cartelle di lavoro, origini dati e tabelle

A partire da Tableau Cloud di giugno 2024, se sono attivati sia Tableau Catalog che IA in Tableau, puoi chiedere all’IA generativa di redigere una bozza della cartella di lavoro, dell’origine dati e delle descrizioni delle tabelle. Questa funzionalità è disponibile solo in Tableau Cloud. Per informazioni sull’abilitazione di IA in Tableau, consulta [Attivare IA in Tableau per il tuo sito](https://help.tableau.com/current/online/it-it/setup_tabAI_site_setting.htm) nella Guida del prodotto Tableau Cloud.

**Nota:** questa funzionalità utilizza l’intelligenza artificiale generativa, basata su Einstein Trust Layer. I tuoi dati rimangono protetti e al sicuro grazie ai controlli dei dati e della privacy perfettamente integrati nell’esperienza utente. Per maggiori informazioni, consulta [Einstein Trust Layer](https://help.tableau.com/current/tableau/it-it/tableau_gai_einstein_trust_layer.htm).

**Creare una bozza della descrizione della cartella di lavoro o dell’origine dati utilizzando l'intelligenza artificiale**

1. Seleziona il menu delle azioni (...) per la risorsa, quindi scegli Modifica descrizione.
2. Nella finestra di dialogo Modifica descrizione utilizza il pulsante Bozza con IA per generare un suggerimento basato sui metadati, ad esempio i nomi dei campi. Fai clic sul pulsante Bozza con IA più di una volta per visualizzare suggerimenti alternativi.
3. Se necessario, modifica la bozza. Puoi modificare il testo o formattarlo in grassetto, sottolineato e corsivo. Puoi anche includere un collegamento o un’immagine. Per visualizzare i suggerimenti per la formattazione del testo, seleziona Guida alla formattazione sotto la casella di testo.
4. Seleziona Salva.

![Finestra di dialogo Modifica descrizione con il pulsante Bozza con Einstein](/tableau/current/it-it/pro/desktop/it-it/Img/catalog-description-draft-with-genai.png)

**Creare una bozza della descrizione di una tabella utilizzando l’intelligenza artificiale**

1. Dal riquadro di navigazione seleziona Risorse esterne.
2. Seleziona Database e file o Tabelle e oggetti.
3. Nella colonna Nome, seleziona la tabella che desideri descrivere.
4. Dal menu a discesa Azioni (…) a destra del nome della tabella seleziona Modifica descrizione.
5. Seleziona il pulsante Bozza con IA per generare un suggerimento basato sui metadati, come i nomi di tabelle e colonne. Fai clic sul pulsante Bozza con IA più di una volta per visualizzare suggerimenti alternativi.
6. Se necessario, modifica la bozza. Applica al testo il formato grassetto, sottolineato e corsivo, nonché includere un collegamento o un’immagine. Per visualizzare i suggerimenti per la formattazione del testo, fai clic su Guida alla formattazione sotto la casella di testo.
7. Fai clic su Salva.

## Accedere al contenuto

Per visualizzare il contenuto di cui sei proprietario, fai clic sulla tua immagine del profilo o sulle iniziali nella parte superiore della pagina, quindi seleziona I miei contenuti.

![Le tue opzioni](/tableau/current/it-it/pro/desktop/it-it/Img/useracct_menus_content.png)

La pagina del contenuto visualizza le tue informazioni utente e il contenuto di tua proprietà. Da questa pagina è inoltre possibile accedere ai tuoi avvisi, alle sottoscrizioni e alle impostazioni dell’account. Per saperne di più, consulta [Gestire le impostazioni dell’account](https://help.tableau.com/current/pro/desktop/it-it/useracct.htm).

![La tua pagina di contenuto](/tableau/current/it-it/pro/desktop/it-it/Img/mycontent_mypage.png)

Per le viste di cui sei proprietario, puoi scoprire quali utenti hanno visualizzato una determinata vista selezionando **Chi ha visualizzato questa vista?**.

![Immagine dell’opzione Chi ha visualizzato questa vista? selezionata nel menu Azioni](/tableau/current/it-it/pro/desktop/it-it/Img/mycontent_actions_who.png)

## Eseguire azioni

Fai clic sulle caselle di controllo per selezionare gli elementi, quindi fai clic sul menu a discesa Azioni per accedere ai comandi disponibili per tali elementi.

Se non disponi dell’autorizzazione per eseguire un’azione sull’elemento selezionato, l’azione verrà disabilitata. Se selezioni più elementi e non disponi dell’autorizzazione per eseguire un’azione su uno degli elementi selezionati, verrà visualizzato un errore quando tenti di eseguire l’azione su tale elemento.

![Menu Azioni](/tableau/current/it-it/pro/desktop/it-it/Img/navigate_select_content.png)

**Nota:** per i diversi tipi di elementi sono disponibili azioni differenti. Se selezioni più di un tipo, ad esempio una cartella di lavoro e un’origine dati, le azioni visualizzate saranno limitate a quelle in comune tra i tipi.

Accedi al menu delle azioni per l’elemento che stai visualizzando facendo clic su … nella parte superiore della pagina. Questo menu delle azioni è disattivato se hai selezionato caselle di controllo per altri elementi della pagina. Utilizza invece il menu delle azioni descritto in precedenza per modificare gli elementi selezionati.

![Accesso all’azione per il contenuto attualmente aperto](/tableau/current/it-it/pro/desktop/it-it/Img/mycontent_wkbk_actions.png)

Nella vista griglia, accedi al menu delle azioni dall’angolo inferiore destro dell’anteprima.

![Accesso alle azioni dall’anteprima](/tableau/current/it-it/pro/desktop/it-it/Img/actions_content_ellipse_thumb.png)

Nella vista elenco, accedi al menu delle azioni posto a destra del nome dell’elemento.

![Accesso alle azioni dall’elenco](/tableau/current/it-it/pro/desktop/it-it/Img/actions_content_ellipse_list.png)

### Eliminare i contenuti

Per eliminare contenuti, devi soddisfare uno dei seguenti criteri:

- Avere un ruolo del sito Explorer (autorizzato a pubblicare) o Creator E disporre della funzionalità di eliminazione per i contenuti
- Essere il proprietario dei contenuti
- Se l’elemento si trova in un progetto e non nello spazio personale: essere il proprietario del progetto o il responsabile del progetto in cui sono presenti i contenuti.

Per maggiori informazioni sull’interazione delle autorizzazioni e dei ruoli del sito, consulta [Autorizzazioni effettive](https://help.tableau.com/current/server/it-it/permission_effective.htm).

> [!TIP]
> 
> **Suggerimento:** fai attenzione quando elimini contenuti dal sito. L’eliminazione è un’operazione definitiva per tutti i tipi di contenuto ad eccezione delle viste.

Per eliminare contenuti:

1. Dal riquadro di navigazione, seleziona Esplora.
2. Passa ai contenuti che desideri eliminare.
3. Dal menu a discesa Azioni (…) seleziona Elimina.

Alcune aree del sito, come le raccolte, gli elementi consigliati e le risorse esterne, forniscono collegamenti o riferimenti a elementi. Questi collegamenti o riferimenti non influiscono sugli elementi stessi. Puoi rimuovere un elemento da una raccolta o nascondere un elemento consigliato senza preoccuparti di eliminare l’elemento originale.

#### Conseguenze dell’eliminazione dei contenuti

<table class="table--plain"><colgroup><col style="width: 33%;"><col></colgroup><thead><tr><th>Tipo di contenuto</th><th>Conseguenza</th></tr></thead><tbody><tr><td>Cartelle di lavoro, metriche, flussi e ruoli dati</td><td>Il contenuto viene eliminato definitivamente. Non è possibile annullare questa operazione.</td></tr><tr><td>Viste</td><td>La vista viene rimossa dal sito, tuttavia è ancora accessibile se si modifica o si scarica la cartella di lavoro. L’effetto è lo stesso che si avrebbe nascondendo la vista al momento della pubblicazione. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/pro/desktop/it-it/publish_workbooks_howto.htm#show-hide" class="xref">Mostrare o nascondere fogli</a>.</td></tr><tr><td>Progetti</td><td><p>Il progetto e qualsiasi contenuto di Tableau all’interno del progetto, viene eliminato in modo definitivo.</p><p>Le risorse esterne vengono spostate nel <span class="uicontrol">Progetto predefinito per risorse esterne</span>. In Tableau Server 2022.3 e versioni precedenti le risorse esterne sono irrilevanti perché non possono trovarsi in una cartella fin dall’inizio.</p></td></tr><tr><td>Raccolte</td><td>La raccolta viene eliminata in modo definitivo, ma gli elementi aggiunti alla raccolta non vengono eliminati.</td></tr></tbody></table>