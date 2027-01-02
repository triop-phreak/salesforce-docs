---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d646a71688cd5a5a0ab998091358e493144523cb21801aeb36e5522812a47a78
title: Etichette dei dati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/dm_labels.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/dm_labels.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b6943d9df9d38d7f00612a571c89754239b59bac580c995a24aec6ee378c66a7
description: Use data labels to classify data assets and pass information like certification to users.
products:
  - Tableau Cloud
  - Tableau Data Management
---
[Passa al contenuto principale](#main-content)

# Etichette dei dati

Le etichette dei dati sono metadati che puoi associare alle risorse dati. Le etichette dei dati aiutano a classificare i dati e a trasmettere le informazioni agli utenti. Ad esempio:

- Un’origine dati pubblicata è considerata più autorevole di altre con nomi simili. L’etichetta dei dati di certificazione può aiutarti a informare gli utenti su quale origine dati è consigliata.
- Una colonna in un database contiene informazioni obsolete. Un’etichetta dei dati di avviso può aiutarti a comunicare agli autori e agli utenti Viewer della cartella di lavoro che i dati non sono aggiornati.
- Una tabella sul reddito dei dipendenti contiene informazioni sensibili che non dovrebbero essere condivise. Un’etichetta dei dati sulla sensibilità può segnalare agli utenti che devono prestare attenzione quando usano i dati della tabella.
- Alcune origini dati pubblicate possono essere raggruppate in base al reparto che le ha pubblicate. Una categoria di etichette personalizzata con etichette personalizzate può essere utile per specificare i reparti responsabili delle origini dati.

Nota: le etichette dei dati sono una soluzione più recente ed estendibile per gestire la classificazione dei metadati. Le certificazioni e gli avvisi sulla qualità dei dati, che facevano parte della licenza Data Management molto prima dell’introduzione del termine “etichette dei dati”, ora sono considerate categorie nel concetto più ampio di etichetta dei dati, insieme alle etichette della sensibilità rilasciate in Tableau Cloud di giugno 2023 e Tableau Server 2023.3.

È richiesta una licenza Data Management per tutte le operazioni con le etichette dei dati, ad eccezione di quelle relative alla certificazione delle origini dati pubblicate.

## Risorse a cui è possibile aggiungere etichette

È possibile aggiungere etichette ai contenuti di Tableau e alle risorse esterne seguenti:

- Database
- Tabelle
- Colonne (ad eccezione della certificazione) _(etichette di colonna introdotte in Tableau Cloud di ottobre 2022/Server 2022.3)_
- Origini dati
- Flussi
- Connessioni virtuali
- Tabelle di connessioni virtuali

## Nomi e categorie di etichette

Ogni etichetta ha un nome e una categoria. I nomi e le categorie integrati in Tableau sono:

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><strong>Nome</strong></td><td><strong>Categoria</strong></td></tr><tr><td>Certificato</td><td>Certificazione</td></tr><tr><td>Deprecato</td><td>Avviso sulla qualità dei dati</td></tr><tr><td>Dati non aggiornati</td><td>Avviso sulla qualità dei dati</td></tr><tr><td>In manutenzione</td><td>Avviso sulla qualità dei dati</td></tr><tr><td>Avviso</td><td>Avviso sulla qualità dei dati</td></tr><tr><td>Aggiornamento dell’estrazione non riuscito</td><td>Avviso sulla qualità dei dati</td></tr><tr><td>Esecuzione del flusso non riuscita</td><td>Avviso sulla qualità dei dati</td></tr><tr><td>Dati sensibili<sup>1</sup></td><td>Sensibilità</td></tr></tbody></table>

1_In Tableau Cloud di marzo 2023/Tableau Server 2023.1 e versioni precedenti, l’etichetta Dati sensibili utilizza la categoria Avviso sulla qualità dei dati._

A partire da Tableau Cloud di ottobre 2023 e Tableau Server 2023.3, utilizzando il gestore delle etichette nella pagina Etichette dei dati o l’API REST, un amministratore può personalizzare le etichette integrate o creare nomi e categorie di etichette nuovi. Utilizzando l’API REST, gli amministratori di Tableau Cloud sono stati in grado di modificare alcune etichette integrate e aggiungerne altre in determinate categorie da giugno 2023. Per maggiori informazioni, consulta [Gestire le etichette dei dati](https://help.tableau.com/current/server-linux/it-it/dm_labels_manage.htm).

## Categorie di etichette

La categoria di un’etichetta influisce, tra le altre cose, su dove e come viene visualizzata l’etichetta, se viene mostrata per le risorse a valle e quali parti sono personalizzabili.

### Certificazione

In un ambiente self-service con più Publisher e numerose risorse, può essere difficile trovare i contenuti consigliati. Utilizzando la certificazione, puoi contrassegnare alcune risorse come attendibili: per tali risorse verranno visualizzati badge in varie aree di Tableau. Per informazioni complete, consulta [Utilizzare la certificazione per aiutare gli utenti a trovare dati attendibili](https://help.tableau.com/current/server-linux/it-it/datasource_certified.htm).

### Avvisi sulla qualità dei dati

Identificare i dati problematici è importante per aumentare la fiducia degli utenti. Gli avvisi sulla qualità dei dati consentono di contrassegnare le risorse di dati con problemi noti. Quando associ un avviso sulla qualità dei dati a una risorsa, viene visualizzato un avviso su di essa e su tutte le risorse a valle che la utilizzano, segnalando agli utenti i problemi relativi ai dati di origine. Ad esempio, se contrassegni una tabella di database come deprecata, gli utenti che visualizzano le cartelle di lavoro basate su tale tabella potrebbero visualizzare un avviso.

Inoltre, gli avvisi sulla qualità dei dati possono essere impostati automaticamente quando l’aggiornamento di un’estrazione o l’esecuzione di un flusso non riesce ed essere rimossi nuovamente quando ha esito positivo. Inoltre, utilizzando la pagina Etichette dei dati o l’API REST, gli amministratori possono creare nuove etichette personalizzate per gli avvisi sulla qualità dei dati, aggiungendo dettagli e specificità agli avvisi tra cui gli utenti possono scegliere. Per informazioni complete, consulta [Impostare un avviso sulla qualità dei dati](https://help.tableau.com/current/server-linux/it-it/dm_dqw.htm).

### Etichette della sensibilità

Alcuni dati devono essere gestiti in modo diverso. Utilizzando le etichette della sensibilità, puoi comunicare agli utenti informazioni sulla sensibilità dei dati. Quando contrassegni una risorsa come sensibile, gli utenti di Tableau Cloud visualizzano badge su di essa e su tutte le risorse a valle che la utilizzano. Ad esempio, se contrassegni una colonna di una tabella come sensibile, un utente che crea una nuova cartella di lavoro basata su tale tabella potrebbe visualizzare un avviso. Inoltre, utilizzando la pagina Etichette dei dati o l’API REST, gli amministratori possono creare etichette personalizzate per la sensibilità, aggiungendo dettagli e specificità alla gamma di classificazioni tra cui gli utenti possono scegliere quando utilizzano le etichette della sensibilità.

Nota: le etichette della sensibilità sono state introdotte in Tableau Cloud di giugno 2023 e Tableau Server 2023.3. Nelle versioni precedenti di Tableau Cloud e Tableau Server le informazioni sulla sensibilità dei dati vengono comunicate tramite l’avviso sulla qualità dei dati “Dati sensibili” invece di una categoria della sensibilità dedicata.

Per informazioni complete, consulta [Etichette della sensibilità](https://help.tableau.com/current/server-linux/it-it/dm_labels_sensitivity.htm).

### Categorie di etichette personalizzate

A volte è necessario classificare i dati in un modo diverso da quelli consentiti da certificazione, avvisi sulla qualità dei dati o etichette della sensibilità. Utilizzando le categorie personalizzate definite dagli amministratori, puoi utilizzare le etichette per classificare le risorse nel modo più opportuno per la tua organizzazione. Ad esempio, un amministratore della tua organizzazione potrebbe creare una categoria denominata “Reparto” con etichette per vendite, marketing e altri reparti, pronte per essere applicate alle risorse sul sito. Per informazioni complete, consulta [Etichette con categorie personalizzate](https://help.tableau.com/current/server-linux/it-it/dm_labels_custom_categories.htm).

Nota: la possibilità per gli amministratori di creare nomi e categorie di etichette tramite il gestore delle etichette è stata resa disponibile con Tableau Cloud di ottobre 2023 e Tableau Server 2023.3. A partire da giugno 2023, gli amministratori di Tableau Cloud potranno utilizzare l’API REST in modo più limitato per creare nomi di etichette personalizzate con categorie integrate.

## Dove vengono visualizzate le etichette dei dati

Le etichette dei dati vengono visualizzate in varie posizioni, ad esempio

- la parte superiore delle pagine delle risorse (cartelle di lavoro, origini dati, tabelle e così via)  
    ![Etichette nella pagina delle risorse](/tableau/current/it-it/server-linux/it-it/Img/dm_label_labels_masthead.png)
- elenchi di risorse (pagine Esplora, pagina Risorse esterne e così via)  
    ![Etichette nella pagina delle risorse](/tableau/current/it-it/server-linux/it-it/Img/dm_label_labels_list_view.png)
- il riquadro Dati in Tableau Desktop  
    ![Etichetta nel riquadro Dati in Tableau Desktop](/tableau/current/it-it/server-linux/it-it/Img/dm_label_labels_desktop_data_pane.png)
- la finestra Dettagli catalogo nel Web authoring  
    ![Etichette in Dettagli catalogo nel Web authoring](/tableau/current/it-it/server-linux/it-it/Img/dm_label_labels_web_authoring_catalog_details.png)
- il riquadro Dettagli sui dati  
    ![Etichette nel riquadro Dettagli sui dati](/tableau/current/it-it/server-linux/it-it/Img/dm_label_labels_data_details_pane.png)

Il colore indica la categoria e il livello di visibilità di un’etichetta:

- **Verde** indica che la risorsa è certificata
- **Blu** indica un avviso sulla qualità con visibilità standard
- **Giallo** indica un avviso sulla qualità con visibilità elevata
- **Grigio** indica un’etichetta della sensibilità con visibilità standard o un’etichetta con una categoria personalizzata
- **Viola** indica un’etichetta della sensibilità con visibilità elevata

Seleziona il badge di un’etichetta per visualizzare i dettagli delle etichette di tale categoria sulla risorsa. Nel caso delle etichette degli avvisi sulla qualità e della sensibilità, i dettagli includeranno le etichette ereditate dalle risorse a monte. Se stai esaminando le etichette degli avvisi sulla qualità o le etichette della sensibilità su una tabella, i dettagli includeranno le etichette sulle colonne a valle. Per passare alla pagina della risorsa correlata, selezionala. Le etichette sulla certificazione e con categorie personalizzate non vengono ereditate dalle risorse a monte.

Esiste un unico indicatore per ciascuna categoria di etichette, indipendentemente dal numero di etichette della categoria presenti per la risorsa o ereditate da essa. L’indicatore è colorato per la visibilità elevata se una o più etichette che rappresenta sono etichette con visibilità elevata. Supponi ad esempio che per una tabella sia presente un avviso sulla qualità con visibilità standard e che il database a monte della tabella abbia un avviso sulla qualità con visibilità elevata. Vedrai un indicatore Avviso sulla qualità (2) di colore giallo perché l’indicatore rappresenta due avvisi sulla qualità, uno dei quali è con visibilità elevata.

![Risorsa con un’etichetta su di essa e una ereditata](/tableau/current/it-it/server-linux/it-it/Img/dm_label_labels_on_asset_and_inherited.png)

Gli avvisi sulla qualità con visibilità elevata e le etichette sulla sensibilità con visibilità elevata che influiscono sulle viste e sulle sessioni di Web authoring provocano la visualizzazione degli avvisi.

![Avviso di un’etichetta della sensibilità con visibilità elevata](/tableau/current/it-it/server-linux/it-it/Img/dm_label_sensitivity_hv_alert.png)

Questi avvisi segnalano agli utenti che i dati che visualizzano devono essere trattati con attenzione. Selezionando il collegamento Apri i dettagli sui dati, vengono visualizzate ulteriori informazioni sulle etichette che influiscono sui dati.

## Finestra di dialogo Etichette dei dati

A partire da Tableau Cloud di febbraio 2024 e Tableau Server 2024.2, puoi aggiungere, rimuovere e modificare le etichette dei dati sulle risorse utilizzando la finestra di dialogo Etichette dei dati consolidata. Il monitoraggio dell’aggiornamento dell’estrazione e il monitoraggio dell’aggiornamento del flusso sono ancora controllati tramite finestre di dialogo separate.

Per aprire la finestra di dialogo Etichette dei dati per una risorsa, seleziona il menu Azioni (...) accanto alla risorsa, quindi seleziona Etichette dei dati. Scegli Certificazione, Avviso sulla qualità dei dati, Etichetta di sensibilità o Tutte le etichette per aprire la finestra di dialogo Etichette dei dati con la scheda appropriata visualizzata.

![Finestra di dialogo Etichette dei dati](/tableau/current/it-it/server-linux/it-it/Img/dm_label_data_labels_dialog.png)

Le schede verticali sul lato sinistro della finestra di dialogo corrispondono alle categorie delle etichette dei dati, ad eccezione delle schede Tutte le etichette ed Etichette selezionate nella parte superiore dell’elenco.

- La scheda Tutte le etichette elenca tutte le etichette dei dati del sito in tutte le categorie. È visualizzato un segno di spunta accanto a tutte le etichette selezionate per la risorsa. Sono incluse le etichette dei dati selezionate per la risorsa quando è stata aperta la finestra di dialogo, nonché tutte le etichette selezionate successivamente.
- La scheda Etichette selezionate elenca tutte le etichette dei dati selezionate per la risorsa. Sono incluse le etichette dei dati selezionate per la risorsa quando è stata aperta la finestra di dialogo, nonché tutte le etichette selezionate successivamente.
- Le altre schede corrispondono alle categorie di etichette dei dati. Queste schede elencano tutte le etichette dei dati associate alla categoria. È visualizzato un segno di spunta accanto a tutte le etichette selezionate per la risorsa. Sono incluse le etichette dei dati selezionate per la risorsa quando è stata aperta la finestra di dialogo, nonché tutte le etichette selezionate successivamente.

La barra di ricerca nella parte superiore della finestra di dialogo restituisce le etichette dei dati che corrispondono al termine di ricerca specificato. Puoi selezionare o deselezionare qualsiasi etichetta dai risultati.

Per modificare le etichette dei dati per una risorsa:

1. Passa all’etichetta utilizzando la barra di ricerca o le schede verticali per individuarla.
2. Per aggiungere un’etichetta dei dati alla risorsa, seleziona la casella accanto ad essa.
3. Seleziona un livello di visibilità (se applicabile) e un messaggio, se lo desideri.
4. Per rimuovere un’etichetta dei dati da una risorsa, deseleziona la casella accanto ad essa.
5. Puoi aggiungere, rimuovere o modificare più etichette per la risorsa ripetendo queste fasi.
6. Per confermare le modifiche alle etichette dei dati per la risorsa e chiudere la finestra di dialogo, fai clic su Salva. In alternativa, se desideri ignorare tutte le modifiche apportate dall’apertura della finestra di dialogo, fai clic su Annulla e conferma di voler ignorare le modifiche.

Nota: selezionando l’etichetta dei dati anziché la casella di controllo accanto ad essa, verranno visualizzati i dettagli sull’etichetta senza modificare lo stato della casella di controllo. Questa operazione è utile per visualizzare la descrizione dell’etichetta o apportare modifiche al messaggio senza modificare lo stato dell’etichetta per la risorsa.

La finestra di dialogo Etichette dei dati consolidata non è disponibile in Tableau Server.

Per informazioni dettagliate sulle etichette di categorie specifiche, consulta l’argomento appropriato:

- [Utilizzare la certificazione per aiutare gli utenti a trovare dati attendibili](https://help.tableau.com/current/server-linux/it-it/datasource_certified.htm)
- [Impostare un avviso sulla qualità dei dati](https://help.tableau.com/current/server-linux/it-it/dm_dqw.htm#dm_dqw)
- [Etichette della sensibilità](https://help.tableau.com/current/server-linux/it-it/dm_labels_sensitivity.htm)
- [Etichette con categorie personalizzate](https://help.tableau.com/current/server-linux/it-it/dm_labels_custom_categories.htm)

## Autorizzazioni necessarie per interagire con le etichette dei dati nelle risorse

Di seguito sono elencate le autorizzazioni necessarie per visualizzare, aggiungere, aggiornare ed eliminare le etichette nelle risorse:

- Per visualizzare un’etichetta dei dati, è necessario disporre dell’autorizzazione di lettura per la risorsa associata.
- Per aggiungere, aggiornare o eliminare un’etichetta dei dati diversa da un’etichetta di certificazione, è necessario disporre dell’autorizzazione di scrittura per la risorsa associata.
- Per aggiungere, aggiornare o eliminare un’etichetta di certificazione, devi essere un amministratore oppure devi essere un responsabile di progetto o un proprietario del prodotto per il progetto in cui si trova la risorsa.
- Per aggiungere, aggiornare o eliminare un’etichetta di certificazione per una risorsa esterna _non_ inclusa in un progetto, è necessario disporre dell’autorizzazione per la modifica delle autorizzazioni per la risorsa associata.

## Confronto di etichette dei dati e tag

Tableau Cloud e Tableau Server offrono anche un’altra soluzione per la classificazione delle risorse: i tag. Le etichette dei dati e i tag presentano alcune differenze significative:

<table class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><td><strong>Area</strong></td><td><strong>Etichette dei dati</strong></td><td><strong>Tag</strong></td></tr><tr><td>Struttura e controllo</td><td>Gli amministratori controllano l’intervallo delle etichette dei dati</td><td>Nessun controllo amministrativo sulla gamma di tag aggiunti dagli utenti</td></tr><tr><td>Autorizzazioni</td><td>La possibilità di aggiungere/aggiornare/rimuovere le etichette dei dati è controllata tramite le autorizzazioni delle risorse</td><td>Gli utenti Explorer e Creator possono assegnare tag a qualsiasi risorsa che sono autorizzati a visualizzare</td></tr><tr><td>Aspetto</td><td>L’iconografia delle etichette dei dati è facilmente visibile e utilizza diversi colori per categoria e livello di visibilità</td><td>I tag sono visualizzati in meno posizioni delle etichette dei dati e non hanno un’iconografia</td></tr><tr><td>Ereditarietà</td><td>Alcune etichette dei dati (come gli avvisi e le etichette della sensibilità) vengono visualizzate sulle risorse a valle</td><td>Nessuna ereditarietà</td></tr><tr><td>Ricerca/filtro</td><td>Gli avvisi sulle certificazioni e sulla qualità possono essere utilizzati come filtri in alcuni elenchi di risorse</td><td>I risultati di ricerca restituiscono le risorse con i tag corrispondenti e i tag possono essere utilizzati come filtri in alcuni elenchi di risorse</td></tr><tr><td>API accessibile</td><td>È possibile l’accesso tramite API REST e API dei metadati</td><td>È possibile l’accesso tramite API REST e API dei metadati</td></tr><tr><td>Requisiti per la licenza</td><td>Richiede una licenza <span class="mc-variable Variables.DM_sku variable">Data Management</span> (ad eccezione della certificazione delle origini dati pubblicate)</td><td>Nessun requisito per la licenza</td></tr><tr><td>Usa</td><td>Categorizzazione strutturata incentrata sulla presentazione di informazioni importanti che possono influenzare l’utilizzo dei dati da parte degli utenti</td><td>Metodo aperto per classificare le risorse</td></tr></tbody></table>

Per maggiori informazioni sui tag, consulta [Utilizzare i tag](https://help.tableau.com/current/pro/desktop/it-it/tags.htm) nella Guida di Tableau Desktop e Web authoring.

## Altri articoli in questa sezione