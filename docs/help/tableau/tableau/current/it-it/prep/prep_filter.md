---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e9ff1445269d1d49280bbf131e8e379bd490725e3105e173b4eb5fe04b8d84e7
title: Filtrare i dati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/prep/prep_filter.md
canonical_url: https://help.tableau.com/current/prep/it-it/prep_filter.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 79796dd907bc0d4993743ea2273e9aaaf6ce5ebd675f881c61060a066d835f60
description: Filter and hide fields and values in a Tableau Prep flow.
products:
  - Tableau Prep
---
[Passa al contenuto principale](#main-content)

# Filtrare i dati

**Nota:** a partire dalla versione 2020.4.1, è ora possibile creare e modificare flussi in Tableau Server e Tableau Cloud. Il contenuto di questo argomento si applica a tutte le piattaforme, a meno che non venga indicato in modo specifico. Per maggiori informazioni sulla creazione di flussi sul web, consulta **Tableau Prep sul web** nella Guida di [Tableau Server](https://help.tableau.com/current/server/it-it/prep_web_auth.htm) e [Tableau Cloud](https://help.tableau.com/current/online/it-it/prep_web_auth.htm).

Tableau Prep offre diverse opzioni che è possibile utilizzare per filtrare i dati. Ad esempio, puoi utilizzare l’opzione Mantieni solo o Escludi per eseguire il filtraggio con un solo clic su un valore specifico di un campo in una scheda di profilo, in una griglia di dati o in una scheda dei risultati oppure selezionare da una varietà di opzioni di filtro per esigenze di filtraggio più complesse. È inoltre possibile conservare o rimuovere interi campi.

Puoi filtrare i dati in qualsiasi fase del flusso. Se desideri semplicemente modificare un valore specifico, puoi selezionare Modifica valore per modificare il valore nella linea o sostituire il valore con un valore NULL. Per ulteriori informazioni sulla modifica dei valori del campo, consulta [Modificare i valori di campo](https://help.tableau.com/current/prep/it-it/prep_clean.htm#editvalues).

![Opzione del menu selezionabile con il pulsante destro del mouse su un valore di campo che mostra l’opzione di menu Escludi.](/tableau/current/it-it/prep/it-it/Img/prep_filter_values.png)

## Mantenere o rimuovere i campi

Mentre lavori con i dati nel tuo flusso, potresti voler rimuovere i campi indesiderati. Nel riquadro del profilo o nella griglia di dati in qualsiasi fase di pulizia o azione, seleziona uno o più campi e fai clic con il pulsante destro del mouse o Control-clic (MacOS) e seleziona Rimuovi per rimuovere i campi selezionati oppure seleziona Mantieni solo (Tableau Prep Builder versione 2019.2.2 e successive e sul Web) per mantenere solo i campi selezionati e rimuovere tutti i campi non selezionati.

![Tabella di dati con opzioni per ordinare in base alla data dell’ordine, alla regione e alla data di spedizione.](/tableau/current/it-it/prep/it-it/Img/prep_keep_only_fields.png)

## Nascondere i campi

_Supportato in Tableau Prep Builder versione 2021.1.4 e successive e in Tableau Server o Tableau Cloud a partire dalla versione 2021.1._

Se nel flusso sono presenti campi che non necessitano di pulizia, ma desideri comunque includerli nel flusso, puoi nascondere i campi invece di rimuoverli. I dati per tali campi non verranno caricati finché non scoprirai i campi o eseguirai il flusso per generare l’output.

Quando nascondi i campi, viene automaticamente aggiunta al riquadro Profilo una nuova scheda del profilo denominata Campi nascosti, che ti permette di scoprire facilmente i campi dall’elenco quando ne hai bisogno.

Puoi includere i campi nascosti nella maggior parte delle operazioni, ma join, aggregazioni e pivot richiedono che il campo non sia nascosto perché possa essere utilizzato in uno di questi tipi di fase. Se nascondi il campo dopo che è stato utilizzato in una di queste operazioni, il campo verrà mostrato come nascosto e l’operazione non verrà influenzata.

Tutti i campi nascosti sono contrassegnati da un’icona a forma di occhio ![Icona a forma di occhio attraversata da una linea diagonale.](/tableau/current/it-it/prep/it-it/Img/prep_hide_fields_icon.png).

![Tabella di dati con un cursore che passa sopra un campo nascosto.](/tableau/current/it-it/prep/it-it/Img/prep_hide_fields_output.png)

### Nascondere e mostrare i campi

Per nascondere o mostrare i campi, è necessario trovarsi in una fase di input o in una fase di pulizia. Nella fase di pulizia puoi nascondere o mostrare i campi dal riquadro Profilo, dalla griglia dei dati e dalla vista elenco.

**Dalla fase di input**

1. Connettiti ai dati.
2. Nella scheda Fase di input seleziona il campo che desideri nascondere o mostrare.
3. Fai clic sull’icona a forma di occhio ![Icona a forma di occhio attraversata da una linea diagonale.](/tableau/current/it-it/prep/it-it/Img/prep_hide_fields_icon.png) per nascondere o mostrare il campo.
    
    La selezione multipla dei campi nella fase di input è supportata a partire dalla versione 2023.1.
    
    ![Tabella di dati e cursore che passa sopra un’icona per nascondere un campo.](/tableau/current/it-it/prep/it-it/Img/prep_hide_fields_input.png)

**Dal riquadro Profilo**

1. Seleziona i campi che vuoi nascondere.
2. Fai clic con il pulsante destro del mouse o Control-clic (MacOS), quindi dal menu Altre opzioni![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png) o dal menu della barra degli strumenti seleziona Nascondi campo o Nascondi campi.
    
    ![Colonna della tabella di dati selezionata e opzione “Nascondi campi” selezionata.](/tableau/current/it-it/prep/it-it/Img/prep_hide_fields.png)
3. Verrà generata una nuova scheda del profilo che mostra i campi nascosti.
    
    ![Una scheda profilo in un flusso di Tableau Prep che mostra i campi nascosti, contrassegnati dall’icona di un occhio attraversato da una linea.](/tableau/current/it-it/prep/it-it/Img/prep_hide_fields_card.png)
4. Per mostrare i campi, seleziona uno o più campi nella scheda del profilo Campi nascosti, quindi fai clic sull’icona a forma di occhio ![Icona a forma di occhio attraversata da una linea diagonale.](/tableau/current/it-it/prep/it-it/Img/prep_hide_fields_icon.png), fai clic con il pulsante destro del mouse o Control-clic (MacOS) e seleziona Scopri campi dal menu.

**Dalla vista elenco**

1. In una fase di pulizia, sulla barra degli strumenti fai clic sull’icona della vista elenco ![L’icona della vista elenco consente di modificare il riquadro del profilo da schede a un elenco di campi.](/tableau/current/it-it/prep/it-it/Img/prep_list_view_icon.png) per passare alla vista elenco.
2. Seleziona uno o più campi da nascondere o mostrare.
3. Fai clic sull’icona a forma di occhio ![Icona a forma di occhio attraversata da una linea diagonale.](/tableau/current/it-it/prep/it-it/Img/prep_hide_fields_icon.png) per nascondere o mostrare i campi.
    
    ![Tabella di dati con un cursore che passa sopra l’icona per visualizzare i campi nascosti.](/tableau/current/it-it/prep/it-it/Img/prep_hide_fields_list.png)

## Filtri disponibili per ogni tipo di dati

<table class="simple-table"><tbody><tr><td><span class="uicontrol">Tipo di dati</span></td><td><span class="uicontrol">Filtri disponibili</span></td></tr><tr><td>Stringa</td><td>Calcolo, Corrispondenza caratteri jolly, Valori NULL, Valori selezionati</td></tr><tr><td>Numero</td><td>Calcolo, Intervallo di valori, Valori NULL, Valori selezionati</td></tr><tr><td>Data e Data e ora</td><td>Calcolo, Intervallo di date, Data relativa, Valori NULL, Valori selezionati</td></tr></tbody></table>

## Dove sono le opzioni di filtro?

Per visualizzare le diverse opzioni di filtro disponibili per i campi, dalla scheda di profilo, dalla griglia di dati o dal riquadro dei risultati fai clic sul menu Altre opzioni![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png). Per visualizzare il menu sulla griglia di dati, fai clic sul pulsante Nascondi riquadro di profilo![Icona raffigurante un rettangolo con due rettangoli più piccoli sopra.](/tableau/current/it-it/prep/it-it/Img/prep_hide_show_profileicon.png), quindi fai clic su Altre opzioni![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png).

<table><tbody><tr><td><img src="https://help.tableau.com/current/prep/it-it/Img/prep_filter_context2.png" alt="Menu Altre opzioni - Filtro per un campo data."></td><td><img src="https://help.tableau.com/current/prep/it-it/Img/prep_filterdatagrid2.png" alt="Menu Altre opzioni - Filtro per un campo di testo."></td></tr></tbody></table>

## Filtro di calcolo

Quando selezioni Calcolo, si apre la finestra di dialogo Aggiungi filtro. Immetti il calcolo, verifica che sia valido e fai clic su Salva. A partire dalla versione 2021.4.1, puoi anche includere parametri nei filtri di calcolo. Per maggiori informazioni, consulta [Applicare parametri utente per filtrare i calcoli](https://help.tableau.com/current/prep/it-it/prep_parameters.htm#filter_parameters).

**Nota:** nella fase di input, questo è l’unico tipo di filtro disponibile. Tutti gli altri tipi di filtro sono disponibili nelle schede di profilo, nella griglia di dati o nel riquadro dei risultati.

![Editor di calcolo che mostra come aggiungere un filtro con un campo calcolato.](/tableau/current/it-it/prep/it-it/Img/prep_filter_calc.png)

## Filtro Valori selezionati

In Tableau Prep Builder versione 2019.2.3 e successive e sul Web, puoi utilizzare il filtro Valori selezionati per selezionare e scegliere i valori che desideri mantenere o escludere per un campo, anche valori non inclusi nel tuo campione. Nel riquadro di destra, fai clic sulla scheda Mantieni solo o Escludi per selezionare l’azione, quindi immetti i termini di ricerca per cercare i valori o fai clic su Aggiungi un valore ![Pulsante con il segno più.](/tableau/current/it-it/prep/it-it/Img/prep_addicon.png) per aggiungere valori che si trovano nell’insieme di dati ma non sono inclusi nel campione. Fai clic su Fine per applicare il filtro.

**Nota**: questa opzione di filtro non è disponibile per i tipi di fase Aggregazione o Pivot.

![Valori selezionati per un filtro.](/tableau/current/it-it/prep/it-it/Img/prep_select_filter2.png)

## Filtro Intervallo di valori

Consente di filtrare i valori che rientrano in un intervallo specifico. Quando selezioni Intervallo di valori, puoi specificare un intervallo oppure impostare valori minimi o massimi.

![Finestra di dialogo Filtro per Intervallo di date, che mostra la scheda Intervallo.](/tableau/current/it-it/prep/it-it/Img/prep_filter_range.png)

## Filtro Intervallo di date

Consente di filtrare i valori che rientrano in un intervallo di date specifico. Quando selezioni Intervallo di date, puoi specificare un intervallo di date oppure impostare una data minima o massima.

![Finestra di dialogo Filtro per Intervallo di date, che mostra la scheda Minima.](/tableau/current/it-it/prep/it-it/Img/prep_filter_date_range.png)

## Filtro Data relativa

Usa il filtro Date relative per specificare l’esatto intervallo di anni, trimestri, mesi, settimane o giorni che vuoi visualizzare nei dati. Puoi configurare anche un riferimento relativo a una data specifica e includere valori NULL.

**Nota:** i periodi di date "Ultimo" includono l’unità di tempo corrente completa, anche se alcune date non sono ancora trascorse. Ad esempio, se selezioni l’ultimo mese e la data corrente è il 7 gennaio, Tableau mostrerà le date dall’1 gennaio al 31 gennaio.

![Finestra di dialogo Filtro per Date relative.](/tableau/current/it-it/prep/it-it/Img/prep_filter_date.png)

## Filtro Corrispondenza caratteri jolly

Quando selezioni Corrispondenza caratteri jolly, puoi filtrare i valori del campo in modo da mantenere o escludere solo i valori che corrispondono a un modello. Nell’editor dei filtri, seleziona la scheda Mantieni solo o Escludi, immetti un valore per la corrispondenza e quindi imposta i criteri Opzioni di corrispondenza affinché restituiscano i valori che stai cercando.

I risultati filtrati vengono visualizzati nel riquadro sinistro dell’editor dei filtri in modo da poter rivedere i risultati e sperimentare con essi. Una volta ottenuti i risultati desiderati, fai clic su Fine per applicare la modifica.

![Filtro che consente agli utenti di includere o escludere i prodotti che corrispondono a una stringa di testo con caratteri jolly.](/tableau/current/it-it/prep/it-it/Img/prep_filter_wcmatch.png)

## Filtro valori NULL

Quando si selezionano Valori NULL è possibile filtrare i valori nel campo selezionato per mostrare solo valori NULL o escludere tutti i valori NULL.

![Finestra di dialogo Filtro per valori NULL.](/tableau/current/it-it/prep/it-it/Img/prep_filter_null.png)