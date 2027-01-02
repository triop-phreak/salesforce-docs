---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cb37ea0e6fcdc355d5fae28030b635089cfafb7be41075e29039e31946693338
title: Azioni e dashboard
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/actions_dashboards.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/actions_dashboards.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1b0274259aca22b9e0a75df740edc4f959c398728c2cb6fd618dbb322fcf934e
description: Configure dashboard actions to filter views, navigate sheets, and embed web pages from user interactions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Azioni e dashboard

Poiché una dashboard può contenere più viste, un singolo filtro o un’azione di evidenziazione può avere un grande impatto.Le dashboard possono contenere anche oggetti di pagine Web, che si possono indirizzare con azioni URL interattive.

## Usare una vista singola per filtrare altre viste in una dashboard

Immagina di avere una dashboard che contiene tre viste sulla redditività: una mappa, un grafico a barre e una tabella dei nomi dei clienti.Puoi utilizzare un’azione di filtro per fare in modo che una delle viste nella dashboard, ad esempio la mappa, controlli l’azione.Quando gli utenti selezionano una regione nella mappa, i dati nelle altre viste vengono filtrati in modo che si riferiscano solo a quella regione.

1. Nella dashboard seleziona la vista che desideri usare come filtro.
2. Nel menu di scelta rapida della vista, seleziona Usa come filtro.Puoi eseguire la stessa azione facendo clic sull’icona Usa come filtro ![Icona Filtro.](/tableau/current/it-it/public/desktop/it-it/Img/action_dashboards3.png).

![Mappa del nord-est degli Stati Uniti in Tableau con gli stati codificati con i colori blu e arancione, con l’opzione per utilizzarli come filtro.](/tableau/current/it-it/public/desktop/it-it/Img/action_dashboards4.png)

Puoi inoltre utilizzare le azioni di filtro per filtrare i dati in una dashboard quando i dati provengono da origini multiple.Per ulteriori informazioni, consulta [Filtrare attraverso più origini dati mediante un parametro](http://kb.tableau.com/articles/howto/filter-multiple-data-sources-using-parameter?lang=it-it) nella Knowledge Base di Tableau.

Per ulteriori informazioni sulle azioni di filtro, consulta [Azioni di filtro](https://help.tableau.com/current/public/desktop/it-it/actions_filter.htm).

## Utilizzare più viste per filtrare altre viste in una dashboard

Analogamente a come puoi utilizzare una singola vista per filtrare altre viste in una dashboard, puoi anche utilizzare più viste come filtro.Il trucco non consiste solo nell’utilizzare queste viste come filtri, ma impedire che vengano incluse nel filtro.

1. Crea o apri una dashboard con almeno tre viste.
    
    ![Una mappa degli Stati Uniti mostra il profitto totale per stato, mentre una tabella elenca i 25 principali clienti in base al profitto.](/tableau/current/it-it/public/desktop/it-it/Img/actions_dashboard_multifilter1.png)
2. Seleziona la prima vista che desideri utilizzare come filtro (ad esempio una mappa), e dal suo menu di scelta rapida, seleziona Usa come filtro.
    
    ![Un elenco di opzioni per un livello mappa in una dashboard, incluse le opzioni per l'utilizzo come filtro, per la visualizzazione del controllo della pagina e per la visualizzazione della barra degli strumenti.](/tableau/current/it-it/public/desktop/it-it/Img/actions_dashboard_multifilter2.png)
3. Apri di nuovo il menu di scelta rapida della stessa vista e seleziona Ignora azioni.Questo assicura che le altre azioni di filtro, inclusa quella che creerai in seguito, non influiranno su questa vista.
    
    ![Un elenco di opzioni per una mappa in una dashboard, incluse le opzioni per l'utilizzo come filtro, per la visualizzazione del controllo della pagina e per la visualizzazione della barra degli strumenti, con l'opzione Ignora azioni evidenziata.](/tableau/current/it-it/public/desktop/it-it/Img/actions_dashboard_multifilter3.png)
4. Ripeti i passaggi 2 e 3 per qualsiasi altra vista che desideri utilizzare come filtro.

Ora, la selezione degli indicatori in una di queste viste di controllo filtra i dati in una o più viste di dettaglio, il tutto senza influire sulle altre viste di controllo.

![Viene visualizzata una dashboard con una mappa degli Stati Uniti in cui è evidenziato l'Illinois, e una casella di callout che fornisce informazioni sui clienti filtrate in base a tale stato.](/tableau/current/it-it/public/desktop/it-it/Img/actions_dashboard_multifilter4.png)

## Passare da una vista a un’altra vista, dashboard o storia

L’azione Vai a foglio consente agli utenti di passare rapidamente a un foglio correlato selezionando un indicatore o una voce di menu delle informazioni.

**Nota:** per passare direttamente da una dashboard all’altra, senza richiedere agli utenti di interagire con i dati, è consigliabile utilizzare l’[oggetto Navigazione](https://help.tableau.com/current/public/desktop/it-it/dashboards_create.htm#Add_objects).

1. Dalla dashboard, seleziona Dashboard > Azioni.
2. Nella finestra di dialogo Azioni, fai clic su Aggiungi azione, quindi seleziona Vai al foglio.
    
    ![Finestra di dialogo Azioni con l'opzione Vai al foglio.](/tableau/current/it-it/public/desktop/it-it/Img/go-to-sheet-action-1.png)
3. Inserisci un nome per l’azione.Se scegli di eseguire l’azione utilizzando un menu delle informazioni, il nome specificato è quello visualizzato nelle informazioni.
    
    ![Finestra di dialogo Aggiungi opzione di navigazione foglio.](/tableau/current/it-it/public/desktop/it-it/Img/go-to-sheet-action.png)
4. Seleziona un foglio di origine che avvierà l’azione.
5. Specifica in che modo gli utenti che visualizzano la dashboard eseguiranno l’azione.Le scelte migliori per un’azione di navigazione sonoSeleziona o Menu
    
    Se scegli Seleziona, è consigliabile selezionare Solo singola selezione in modo che gli utenti non si spostino dalla vista quando sono selezionati più indicatori.
6. Per il foglio di destinazione, seleziona la destinazione di navigazione che appare quando gli utenti fanno clic sugli indicatori o sulle voci di menu delle informazioni nel foglio di origine.Quindi fai clic su OK.

## Mostrare una pagina Web in modo interattivo in una dashboard (Crea in Tableau Desktop)

Per mostrare informazioni interattive dal Web all’interno di una dashboard, puoi utilizzare un’azione URL con un oggetto di pagina Web.Ad esempio, hai una dashboard che mostra i profitti per paese.Nella dashboard, oltre a mostrare i dati dei profitti, dovrai anche mostrare informazioni supplementari sui paesi da un sito Web.

**Suggerimento:** per organizzare e assegnare più oggetti di pagina Web in una dashboard, [rinominali](https://help.tableau.com/current/public/desktop/it-it/dashboards_organize_floatingandtiled.htm#Rename).

1. Trascina un oggetto Pagina Web sulla dashboard e inserisci un URL.
    
    ![Menu degli oggetti della dashboard con Pagina Web evidenziata.](/tableau/current/it-it/public/desktop/it-it/Img/actions_dashboard_urlaction4.png)
2. Dalla dashboard, seleziona Dashboard > Azioni.
3. Nella finestra di dialogo Azioni, fai clic su Aggiungi azione e seleziona Vai a URL.
4. Specifica un nome per il link.Se scegli di eseguire l’azione utilizzando un menu, ad esempio un’opzione di menu in un riquadro delle informazioni, il nome specificato sarà quello visualizzato.
    
    ![Dashboard Aggiungi azione URL con casella di immissione testo per assegnare un nome all'azione.](/tableau/current/it-it/public/desktop/it-it/Img/actions_dashboard_urlaction1.png)
5. In Fogli di origine, seleziona la vista o l’origine dati che avvierà l’azione.Ad esempio, se desideri che l’azione venga avviata quando un utente fa clic su un collegamento nelle informazioni di una mappa, seleziona la vista mappa.
6. Specifica se gli utenti che visualizzano la dashboard eseguiranno l’azione al passaggio del mouse, effettuando una selezione o dal menu.Per ulteriori informazioni, consulta [Azioni in esecuzione](https://help.tableau.com/current/public/desktop/it-it/actions_running.htm).
7. Inserisci L’URL, iniziando con il prefisso http:// o https://, ad esempio `http://www.example.com`.
    
    Puoi utilizzare i valori dei campi come parametri nell’URL.Ad esempio, se Paese è un campo utilizzato da una vista nella dashboard, puoi utilizzare `<Country>` come parametro dell’URL.Per ulteriori informazioni, consulta [Azioni URL](https://help.tableau.com/current/public/desktop/it-it/actions_url.htm).
    
    ![Dashboard Aggiungi azione URL con casella di immissione testo per immettere l'URL.](/tableau/current/it-it/public/desktop/it-it/Img/actions_dashboard_urlaction3.png)
8. Per Destinazione URL, seleziona Oggetto pagina Web, quindi seleziona l’oggetto creato al passaggio 1.
    
    Quando attivi l’azione, una pagina Web viene caricata automaticamente all’interno della dashboard anziché aprire una finestra separata del browser.
    
    ![Dashboard con un collegamento a una pagina Web che indirizza alla voce di Wikipedia sul Brasile.](/tableau/current/it-it/public/desktop/it-it/Img/dashboard2.png)