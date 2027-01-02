---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c8577c0804f3d24b91d805d7bf671dc0b203f8b2e0b7aa7d948bc595b81ef18b
title: Creare flussi di Tableau Prep con Tableau Agent
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/prep/prep_einstein.md
canonical_url: https://help.tableau.com/current/prep/it-it/prep_einstein.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d1813fc8fbd470f27af054f146bba0c2511463e9bd6799ce2522d1340b290fb1
description: Build Tableau Prep flows using Tableau Agent generative AI.
---
[Passa al contenuto principale](#main-content)

# Creare flussi di Tableau Prep con Tableau Agent

> [!WARNING]
> 
> A partire dal 14 ottobre 2025, Data Cloud è stato ribattezzato Data 360. Durante la transizione potresti riscontrare ancora riferimenti a Data Cloud nell’applicazione e nella documentazione. Anche se il nome è cambiato, la funzionalità e i contenuti rimangono invariati.

_Supportato in Tableau Prep Builder e nel Web authoring di Tableau Prep in Tableau Cloud versione 2025.2 e successive, e Tableau Server versione 2025.3 e successive._

Tableau Agent in Tableau Prep è una funzionalità di intelligenza artificiale generativa che può aiutarti a pulire e trasformare i tuoi dati.Nelle versioni precedenti, era possibile utilizzare Tableau Agent per creare campi calcolati durante la creazione del flusso.A partire dalla versione 2025.2, puoi utilizzare Tableau Agent per pulire i dati e creare il flusso, nonché per ottenere assistenza nella creazione di campi calcolati.Questa funzionalità è disponibile in Tableau Prep Builder e nel Web authoring di Tableau Prep in Tableau Cloud e Tableau Server (versione 2025.3 e successive).

Per utilizzare Tableau Agent, devi solo descrivere l'operazione da eseguire utilizzando un linguaggio naturale come "Dividi il campo dei dettagli dei voli in campi separati per volo, data, classe e prezzo" o "Modifica i valori del campo Data ordine in mese".Tableau Agent restituisce un riepilogo su come svolgere l'attività e una serie di passaggi suggeriti che puoi applicare al flusso, creando anche calcoli se necessario.

![Tableau Agent in Tableau Prep che mostra un piano per pulire i dati in un flusso.](/tableau/current/it-it/prep/it-it/Img/prep_en_plan_superstore.png)

In qualità di responsabile, puoi esaminare le fasi suggerite e applicarle singolarmente oppure scegliere di applicare tutte le fasi del piano.Tableau Agent esegue i passaggi per te, creando il flusso e aggiungendo le modifiche al riquadro Modifiche.Puoi interagire manualmente con le modifiche apportate da Tableau Agent, come la modifica di un calcolo o l'utilizzo dei comandi Annulla o Ripeti, in modo da avere sempre il controllo del flusso.

![Tableau Agent in Tableau Prep che mostra le fasi applicate e le modifiche.](/tableau/current/it-it/prep/it-it/Img/prep_en_plan_superstore_applied.png)

Tableau Agent può eseguire una singola azione, ad esempio la creazione di un campo calcolato, o azioni più complesse che richiedono più passaggi.A seconda delle azioni necessarie per completare l'attività, Tableau Agent ti mostrerà la singola azione che puoi rivedere e applicare oppure ti fornirà un piano quando sono necessarie azioni più complesse e più fasi.Tableau Agent prevede un massimo di 10 fasi.Se l'azione richiede più di 10 fasi per essere completata, suddividi la richiesta in più domande.

Tableau Agent supporta l’inglese (en\_US) e un sottoinsieme di altre lingue.Quando si utilizza Tableau Agent in Tableau Cloud o Tableau Server (versione 2025.3 e successive), la lingua utilizzata nella risposta dell’intelligenza artificiale generativa si basa sulla Lingua impostata nelle tue Impostazioni account.Se nelle tue Impostazioni account la lingua è impostata su Non specificata, viene invece utilizzata l'impostazione della lingua del browser.

Quando utilizzi Tableau Agent in Tableau Desktop e Tableau Prep Builder, la lingua utilizzata nella risposta dell’IA generativa si basa sulla lingua selezionata nel menu Guida > Scegli lingua.Per ulteriori informazioni sulle lingue supportate, consulta [Lingue e impostazioni locali supportate da IA in Tableau](https://help.tableau.com/current/tableau/it-it/tableau_gai_einstein_trust.htm#supported_lingual).

## Tableau Agent e fiducia

Tableau Agent in Tableau Cloud si basa su [Einstein Trust Layer](https://help.tableau.com/current/tableau/it-it/tableau_gai_einstein_trust_layer.htm) e ne eredita tutte le funzionalità di sicurezza, governance e attendibilità.Quando interagisci con Tableau Agent, né i tuoi dati né le conversazioni inviate al modello linguistico di grandi dimensioni (LLM) vengono salvati nel LLM e nessun dato del cliente viene mai utilizzato per addestrare il modello.Quando effettui una richiesta in Tableau Prep, la richiesta viene inviata a un modello di prompt creato da Tableau.Il modello di prompt richiede al modello linguistico di grandi dimensioni di creare un piano o un insieme di fasi per svolgere l'attività, in modo da poter rivedere le fasi suggerite restituite da Tableau Agent prima di applicarle al flusso.

Tableau Agent funziona solo con le origini dati a cui è connesso il flusso e, nel caso di Tableau Prep, solo i dati della tabella per la fase selezionata vengono inviati al prompt e al modello LLM, non tutti i dati nel flusso.

Tableau Agent non è a conoscenza di altre origini dati di Tableau, quindi non può suggerire contenuti pertinenti, rispondere a domande sulla derivazione dei dati o rispondere a domande di cultura generale.Vengono rispettati i criteri definiti dall’utente per la sicurezza a livello di riga e colonna.I dati a cui un utente ha accesso durante l’utilizzo di Tableau Agent sono conformi a qualsiasi criterio di sicurezza adottato a livello di riga o colonna.

Quando ti connetti per la prima volta, Tableau Agent indicizza i tuoi dati per comprenderne il contesto.In questo modo Tableau Agent può restituire risultati pertinenti in base alle tue domande e alla tua origine dati.Le informazioni indicizzate includono nomi di colonna e tipo di dati e 5 righe di esempio della tabella a cui si fa riferimento nella fase del flusso.

Einstein Trust Layer può essere utilizzato per mascherare le informazioni di identificazione personale (PII) prima che vengano inviate al modello linguistico di grandi dimensioni (LLM) utilizzando il mascheramento dei dati basato su modello.Utilizzando tecniche di apprendimento automatico e di corrispondenza di modelli, le informazioni di identificazione personale (PII) nelle richieste vengono sostituite con token generici e poi smascherate con i valori originali nella risposta.Per maggiori informazioni su come configurare il mascheramento dei dati, consulta [Selezione dei dati da mascherare](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5) nella Guida di Salesforce.Per un ulteriore livello di protezione, Einstein Trust Layer garantisce che, una volta elaborate la richiesta e la risposta, il modello linguistico di grandi dimensioni (LLM) dimentichi sia la richiesta che la risposta.

Se utilizzi Tableau Agent in Tableau Server (versione 2025.3 e successive), Einstein Trust Layer non è disponibile.È invece possibile connettersi direttamente al provider di modelli linguistici di grandi dimensioni (LLM).Per maggiori informazioni, consulta [IA in Tableau e fiducia](https://help.tableau.com/current/tableau/it-it/tableau_gai_einstein_trust.htm).

## Considerazioni sulla fatturazione di Tableau Agent

**Nota**: a partire da ottobre 2025, IA in Tableau non utilizza più crediti per le richieste di Einstein per l’utilizzo dell’intelligenza artificiale.Altri servizi, come i servizi Data 360, possono comunque utilizzare altri tipi di crediti.I crediti Data 360 includono i crediti Data Service e i crediti Flex.Il tipo e il numero di crediti utilizzati variano in base al modello di credito scelto per la tua organizzazione Salesforce.Per maggiori informazioni, consulta [Einstein Request & Flex Credit Rate Card Updates: FAQ](https://help.salesforce.com/s/articleView?id=005197697&type=1) e [Considerazioni sulla fatturazione per controllo e feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) nel Centro assistenza di Salesforce.

L’utilizzo delle funzionalità di IA generativa quando sei connesso a Tableau Cloud può implicare il consumo di crediti Data 360 se utilizzi la funzionalità di raccolta e archiviazione dei dati di Einstein (nota anche come audit trail) durante la configurazione di IA in Tableau.Per maggiori informazioni, consulta [Utilizzo di IA in Tableau](https://help.tableau.com/current/tableau/it-it/tableau_gai_usage.htm).

Puoi visualizzare il consumo dei crediti nella tua organizzazione Salesforce utilizzando dashboard predefinite e Digital Wallet, oppure connetterti ai dati di Data 360 da Tableau e creare visualizzazioni utilizzando i dati delle tabelle di Digital Wallet. Per maggiori informazioni, consulta [Visualizzare il consumo di crediti](https://help.tableau.com/current/tableau/it-it/tableau_gai_usage_view.htm).

## Azioni supportate da Tableau Agent per Tableau Prep

Tableau Agent non ha ancora accesso a tutte le funzionalità di Tableau Prep, ma puoi comunque interagire con il flusso per eseguire queste azioni manualmente.Ad esempio, Tableau Agent attualmente è in grado di creare un flusso solo in modo lineare.Se devi ramificare il flusso, dovrai farlo manualmente.

Di seguito è riportato l'elenco delle azioni di trasformazione che Tableau Agent supporta al momento.Per informazioni sulle limitazioni di Tableau Agent, consulta [Limitazioni di Tableau Agent per Tableau Prep](#Tableau) più avanti in questo argomento.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><th>Azione di trasformazione</th><th>Supportata da Tableau Agent</th></tr><tr><td><p><a href="https://help.tableau.com/current/prep/it-it/prep_explore.htm" class="xref">Esaminare i dati</a></p></td><td><ul><li><p>Filtrare i dati</p><ul><li><p>Creare calcoli filtro (come parte di un piano di flusso)</p></li><li><p>Filtrare i valori NULL</p></li><li><p>Filtrare i valori in base a un intervallo di data/ora</p></li><li><p>Filtrare i valori in base al filtro date relative</p></li></ul></li><li><p>Rimuovi campi</p></li><li><p>Modificare i tipi di dati</p></li></ul></td></tr><tr><td><a href="https://help.tableau.com/current/prep/it-it/prep_clean.htm" class="xref">Pulire e dare forma ai dati</a></td><td><ul><li><p>Operazioni rapide di pulizia</p><ul><li><p>Trasformare in lettere maiuscole</p></li><li><p>Trasformare in lettere minuscole</p></li><li><p>Trasformare con iniziale maiuscola</p></li><li><p>Rimuovere tutti gli spazi</p></li><li><p>Rimuovere gli spazi extra</p></li><li><p>Rimuovere lettere</p></li><li><p>Rimuovere numeri</p></li><li><p>Rimuovere tutti i segni di punteggiatura</p></li><li><p>Eliminare spazi</p></li></ul></li><li><p>Creare calcoli (singolarmente o come parte di un piano di flusso)</p></li><li><p>Rinominare campi</p></li><li><p>Convertire il formato della data</p></li><li><p>Dividere i valori</p></li><li><p>Identificare le righe duplicate</p></li><li><p>Colmare i gap nei dati sequenziali</p><ul><li><p>Creare la fase <span class="uicontrol">Nuove righe</span> per generare le righe mancanti e impostare le opzioni di configurazione</p></li></ul></li></ul></td></tr><tr><td><a href="https://help.tableau.com/current/prep/it-it/prep_pivot.htm" class="xref">Trasformare dati tramite pivot</a></td><td><ul><li><p>Trasformare colonne in righe</p></li><li><p>Trasformare righe in colonne</p></li></ul></td></tr><tr><td><a href="https://help.tableau.com/current/prep/it-it/prep_combine.htm" class="xref">Aggregare, creare un join o unificare i dati</a></td><td><ul><li><p>Creare passaggi di aggregazione</p></li><li><p>Aggregare e raggruppare valori come parte della fase di aggregazione</p></li></ul></td></tr></tbody></table>

## Mettiti all’opera con Tableau Agent

Tableau Agent è disponibile tramite un riquadro della conversazione nell’ambiente di Web authoring di un sito Tableau Cloud o Tableau Server (a partire dalla versione 2025.3) o in Tableau Prep Builder quando effettui l’accesso a un sito Tableau Cloud o Tableau Server configurato per abilitare Tableau Agent.

Per accedere a Tableau Agent:

- **Tableau Cloud**: accedi a un sito Tableau Cloud che dispone di Tableau+ e di una connessione a un’organizzazione Salesforce con l’intelligenza artificiale generativa di Einstein configurata per utilizzare Tableau Agent in Tableau Prep.Devi inoltre disporre delle autorizzazioni per accedere a Tableau Agent.Per maggiori informazioni, consulta [Attivare IA in Tableau per il tuo sito](https://help.tableau.com/current/online/it-it/setup_tabAI_site_setting.htm).
    
    - Se non disponi di Tableau+ ma desideri provare Tableau Agent, puoi [registrarti](https://www.tableau.com/it-it/products/trial) per una prova gratuita di Tableau Cloud che ora include funzionalità di Tableau Agent.
- **Tableau Server** (versione 2025.3 e successive): accedi a un sito Tableau Server con IA in Tableau configurata e attivata per Tableau Prep.Per maggiori informazioni, consulta [Attivare l'intelligenza artificiale per il tuo sito Tableau Server](https://help.tableau.com/current/server/it-it/sites_gai_server.htm).
    
    **Nota**: a partire dalla versione 2026.3, se Tableau Server si connette a un provider LLM tramite un gateway personalizzato e utilizza l’autenticazione OAuth, dovrai prima aprire una cartella di lavoro di Tableau sul Web in cui è attivato Tableau Agent, avviare Tableau Agent e seguire i prompt per accedere al tuo gateway LLM.Potrai quindi tornare a Tableau Prep per utilizzare Tableau Agent.
- **Tableau Prep Builder**: accedi a un sito Tableau Cloud con Tableau+ o a un sito Tableau Server.IA in Tableau deve essere attivata anche per Tableau Prep.

Tableau Agent non può connettersi alle tue origini dati, introdurre più dati per te, ottimizzare il campionamento o creare fasi di input.Inizia quindi connettendoti ai dati e portando le tabelle con cui desideri lavorare nel canvas del flusso.

### Provare gratuitamente Tableau Agent in Tableau Prep

_Supportato in Tableau Prep Builder e nel Web authoring di Tableau Prep in Tableau Cloud versione 2026.3.1 e successive._

Se non disponi di Tableau+, ma hai un sito Tableau Cloud esistente, puoi provare gratuitamente Tableau Agent in Tableau Prep.Prova l’IA è una versione di prova gratuita di 60 giorni che ti consente di esplorare le operazioni di creazione dei flussi e trasformazione dei dati in Tableau Cloud utilizzando tutte le stesse funzionalità disponibili per gli utenti della versione a pagamento descritte in questo argomento.

Per impostazione predefinita, Tableau Agent in Tableau Prep è disponibile per tutti gli utenti del tuo sito.Se desideri che solo un sottoinsieme degli utenti possa testare Tableau Agent in Tableau Prep, puoi limitare l’accesso a gruppi di utenti specifici.

Oltre alla versione di prova, Tableau Agent in Tableau Prep richiede un’edizione in licenza di Tableau+.Alla scadenza della versione di prova, contatta il tuo addetto alle vendite per acquistare un’edizione in licenza di Tableau+ e usufruire di accesso ininterrotto.

Prova l’IA è l’unica soluzione per testare Tableau Agent in Tableau Prep su un sito Tableau esistente.Prova l’IA non offre accesso ad altre funzionalità di IA in Tableau, come Tableau Agent nel Web authoring o Tableau Agent nelle dashboard di Tableau.L’unico modo per testare queste funzionalità di IA in Tableau consiste nell’utilizzare una versione di prova di un nuovo sito Tableau Cloud.Per maggiori informazioni, consulta [Attivare IA in Tableau con una versione di prova in un nuovo sito Tableau Cloud](https://help.tableau.com/current/online/it-it/setup_tabAI_site_setting.htm#GenAI_trial).

Per maggiori informazioni sull’attivazione di Prova l’IA per Tableau Prep, consulta [Provare Tableau Agent su un sito esistente](https://help.tableau.com/current/online/it-it/setup_tabAI_site_setting.htm#try-tableau-agent--on-an-existing-site).

![Flusso di Tableau Prep che mostra Tableau Agent con il banner della versione di prova gratuita in cui è indicato il tempo residuo fino alla scadenza della versione di prova.](/tableau/current/it-it/prep/it-it/Img/prep_en_tab_agent_try_AI.png)

### Avviare Tableau Agent

Puoi avviare Tableau Agent dalla barra degli strumenti in Tableau Prep Builder o Web authoring di Tableau Prep in Tableau Cloud o Tableau Server (versione 2025.3 e successive) oppure dalla finestra di dialogo di calcolo.Per ulteriori informazioni sull’avvio di Tableau Agent dalla finestra di dialogo di calcolo, consulta [Creare campi calcolati con Tableau Agent](#Create) in questo argomento.

1. Nel riquadro del flusso, seleziona l'icona Tableau Agent dalla barra degli strumenti accanto ad Avvisi.
    
    **Nota**: se non visualizzi l'icona, assicurati di aver effettuato l'accesso a un sito Tableau Cloud (Server > Accedi in Tableau Prep Builder) o a un sito Tableau Server e IA in Tableau per Prep attivata.Tableau Cloud richiede Tableau+ ed è inoltre necessario disporre delle autorizzazioni per utilizzare Tableau Agent.
    
    ![Riquadro del flusso di Tableau Prep con la connessione a Tableau Agent evidenziata](/tableau/current/it-it/prep/it-it/Img/prep_en_tab_agent_icon.png)
2. Quando si apre il riquadro, seleziona D’accordo per accettare la dichiarazione di non responsabilità per iniziare.Potrebbe essere necessario scorrere per visualizzare il pulsante.
    
    ![Pagina del flusso di Tableau Prep con il riquadro Tableau Agent.](/tableau/current/it-it/prep/it-it/Img/prep_en_tab_agent_launch.png)

### Pulire e preparare i dati con Tableau Agent

_L'esempio in questa sezione utilizza i dati di una challenge di [Preppin Data](https://www.preppindata.com/challenges)._

Tableau Agent non è un chatbot ‌aperto.Funziona solo all’interno del tuo insieme di dati ed esegue una serie specifica di azioni relative alla pulizia e alla trasformazione dei dati nel tuo flusso.Ad esempio, Tableau Agent può aiutarti a dividere i campi, trasformare tramite pivot o aggregare i dati, ma non può rispondere a domande aperte come "Informazioni su questo flusso" o "Ulteriori informazioni sulla tabella Ordini".

**Nota**: al momento Tableau Agent non è in grado di eseguire il flusso o pianificarne l'esecuzione, creare fasi di output o fornire assistenza per determinati tipi di fasi, come join, unificazione, script o previsione.Per maggiori informazioni, consulta [Limitazioni di Tableau Agent per Tableau Prep](#Tableau).

1. Nel riquadro di flusso seleziona la fase in cui desideri che Tableau Agent applichi l'azione di pulizia.Seleziona un tipo di fase di input, pulizia o altro tipo supportato.
    
    Attualmente, Tableau Agent funziona su una fase specifica, quindi è necessario prima selezionare la fase in cui desideri eseguire un'azione.Se desideri eseguire operazioni di pulizia sulle tabelle che esistono in fasi separate, dovrai eseguire questa operazione una fase alla volta.
2. Nel riquadro di Tableau Agent, descrivi l'azione per cui vuoi l’aiuto di Tableau Agent.
    
    ![Flusso di Tableau Prep con il riquadro Tableau Agent aperto che mostra un'azione richiesta.](/tableau/current/it-it/prep/it-it/Img/prep_en_agent_request.png)
    
    > [!TIP]
    > 
    > **Suggerimento**: per ottenere risultati migliori da Tableau Agent, sii specifico nella tua richiesta e fornisci quanti più dettagli possibili per aiutare Tableau Agent a comprendere il contesto.In questo esempio, il valore del campo utilizza due diversi delimitatori.Includendo queste informazioni nella richiesta "**Puoi dividere il campo dei dettagli del volo in modo da avere campi separati per data, numero di volo, da, a, classe e prezzo?Nel campo Dettagli del volo, i dati "da" e "a" sono mostrati con un trattino.Ad esempio "Tokyo-New York".**Tableau Agent può comprendere meglio la richiesta e suggerire le azioni corrette.
3. Quando la tua richiesta è pronta, fai clic sulla freccia nella casella di testo per passarla a Tableau Agent.Tableau Agent indicizza i dati nella fase selezionata per valutare la tua richiesta rispetto ai dati.La richiesta viene quindi passata a un modello di prompt, che a sua volta viene passato al modello LLM per elaborare e restituire un piano.
4. Rivedi le fasi del piano espandendo ogni fase.
    
    ![Flusso di Tableau Prep che mostra il riquadro Tableau Agent che restituisce un piano per dividere un campo.](/tableau/current/it-it/prep/it-it/Img/prep_en_agent_plan.png)
5. Fai clic su Applica per applicare ogni fase individualmente oppure fai clic su Applica tutto e Tableau Agent applicherà tutte le fasi del piano.
    
    ![Flusso di Tableau Prep con il riquadro Tableau Agent aperto che mostra tutte le fasi del piano applicate.](/tableau/current/it-it/prep/it-it/Img/prep_en_agent_plan_apply_all.png)
6. Valuta l’output per assicurarti che Tableau Agent abbia fatto ciò che desideravi.Un segno di spunta verde appare accanto a ogni fase che è stata completata correttamente.Puoi valutare e modificare qualsiasi modifica elencata nel riquadro Modifiche, nonché aggiornare la descrizione aggiunta alla fase nel riquadro di flusso.
7. Continua a chiedere a Tableau Agent di aiutarti a pulire i dati, quindi aggiungi una fase di Output per completare il flusso.
    
    ![Un flusso di Tableau Prep con Tableau Agent aperto che mostra la risposta alla richiesta e all'azione successive.](/tableau/current/it-it/prep/it-it/Img/prep_en_agent_plan_next_request.png)

## Creare campi calcolati con Tableau Agent

_Supportato nel Web authoring di Tableau Prep in Tableau Cloud, Tableau Server versione 2025.3 e successive e Tableau Prep Builder versione 2025.2 e successive._

Creare campi calcolati è più semplice che mai con Tableau Agent.Lancia Tableau Agent dalla finestra di dialogo Calcolo, quindi descrivi un calcolo e Tableau Agent creerà la formula, consentendoti di aggiungere potenti campi calcolati ai tuoi flussi Prep con un solo clic.In precedenza, la creazione di formule per i campi calcolati richiedeva la conoscenza degli oggetti e dei campi, delle funzioni disponibili e delle varie limitazioni basate sui tipi di dati, sui tipi di formula e altro ancora.

Tableau Agent semplifica notevolmente il compito di creare funzioni personalizzate.Ora utenti tecnici e non tecnici possono creare facilmente calcoli utilizzando un linguaggio semplice.Grazie alla possibilità di creare in modo rapido ed efficiente campi formula sia a livello di riga che di riepilogo a partire da descrizioni in linguaggio naturale, puoi eseguire la preparazione dei dati, rendendo più semplice e veloce la combinazione, la modellazione e la pulizia dei dati per l’analisi.

## Creare campi calcolati

**Nota**: a partire dalla versione 2025.2, quando chiedi aiuto a Tableau Agent per un calcolo, si aprirà un riquadro di conversazione in cui porre domande anziché consentirti di porre domande direttamente nella finestra di dialogo di calcolo.

1. Fai clic su una fase di pulizia nel riquadro del flusso.
2. Nella barra degli strumenti del riquadro del profilo fai clic su Crea campo calcolato oppure, in una scheda di profilo o una griglia dei dati, fai clic sul menu Altre opzioni![](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png) e seleziona Crea campo calcolato > Calcolo personalizzato.
    
    ![Finestra di dialogo Calcolo di Tableau Prep che mostra il pulsante Crea con Tableau Agent.](/tableau/current/it-it/prep/it-it/Img/prep_en_calc_agent_256.png)
3. Fai clic su Crea con Tableau Agent.La finestra di dialogo di calcolo si chiuderà e si aprirà il riquadro Tableau Agent.
4. Nel riquadro Conversazione, seleziona D’accordo per accettare la dichiarazione di non responsabilità per iniziare.
    
    ![Pagina del flusso di Tableau Prep con il riquadro Tableau Agent e il messaggio di benvenuto visualizzati.](/tableau/current/it-it/prep/it-it/Img/prep_en_agent_calc_pane_welcome.png)
5. Poiché hai aperto Tableau Agent dalla finestra di dialogo del calcolo, è già popolato con il tuo intento.Nella casella di testo Tableau Agent descrivi il calcolo desiderato.Fornisci quanti più dettagli possibili per cercare di ottenere i risultati migliori.
    
    ![Flusso di Tableau Prep che mostra Tableau Agent con una richiesta di calcolo.](/tableau/current/it-it/prep/it-it/Img/prep_en_agent_calc_dialog_request.png)
6. Quando la tua richiesta è pronta, fai clic sulla freccia nella casella di testo per passarla a Tableau Agent.
    
    ![Flusso di Tableau Prep che mostra Tableau Agent con una risposta a una richiesta di calcolo.](/tableau/current/it-it/prep/it-it/Img/prep_en_agent_calc_dialog_response.png)
    
    **Nota**: se Tableau Agent non riesce a restituire un calcolo valido, puoi fornire feedback.
7. Valuta l’output per assicurarti che corrisponda a quello che desideri.Fai clic su Modifica per aprire la finestra di dialogo del calcolo e personalizzare il calcolo manualmente e applicarlo, oppure fai clic su Applica e Tableau Agent aggiungerà il calcolo al flusso.
    
    ![Flusso di Tableau Prep con Tableau Agent che applica un nuovo campo calcolato.](/tableau/current/it-it/prep/it-it/Img/prep_en_agent_calc_dialog_applied.png)

### Esempi di calcolo

**Nota**: a volte Tableau Agent ti mostra il calcolo suggerito nel riquadro Tableau Agent per consentirti di esaminarlo e applicarlo, mentre a volte mostra solo una descrizione riepilogativa che puoi applicare e quindi rivedere e modificare nel riquadro Modifiche.

#### Esempio di calcolo 1:

Prompt: _scrivi un calcolo per trovare il nome del mese per gli ordini nel campo Data ordine_.

![Riquadro di Tableau Agent che mostra un calcolo suggerito per estrarre il nome del mese dal campo Data ordine.](/tableau/current/it-it/prep/it-it/Img/prep_en_agent_calc_ex1.png)

![Finestra di dialogo di calcolo che mostra il calcolo risultante da Tableau Agent.](/tableau/current/it-it/prep/it-it/Img/prep_en_agent_calc_dialog_result_ex1.png)

![](/tableau/current/it-it/prep/it-it/Img/prep_en_calc_month.png)

#### Esempio di calcolo 2:

Prompt: _scrivi un calcolo per limitare i valori nel campo Quantità a un valore massimo di 10_.

![Tableau Agent mostra un calcolo suggerito per limitare i valori nel campo Quantità a un minimo di 10.](/tableau/current/it-it/prep/it-it/Img/prep_en_agent_calc_ex2.png)

In questo esempio viene aggiunto un prompt ulteriore per perfezionare i calcoli in modo da mantenere i valori superiori alla soglia.

Prompt: _se la quantità è superiore a 10, sostituiscila con il testo “Sopra soglia” e mantieni i valori originali_.

![Tableau Agent mostra un'iterazione del prompt per perfezionare i risultati del calcolo.](/tableau/current/it-it/prep/it-it/Img/prep_en_agent_calc_ex3.png)

![Risultato di Tableau Agent che applica il calcolo perfezionato per Quantità limitata.](/tableau/current/it-it/prep/it-it/Img/prep_en_agent_calc_result_ex3.png)

## Suggerimenti per ottenere risultati migliori

Tableau Agent fa del suo meglio per comprendere il tuo intento e i tuoi dati.Ma sta ancora imparando.Utilizza i seguenti suggerimenti per aiutare Tableau Agent a fare del suo meglio e ottenere ottimi risultati.

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><th>Suggerimento</th><th>Problema</th><th>Cosa fare</th></tr><tr><td><b>Utilizzare un intento esplicito</b></td><td>Tableau Agent fa del suo meglio per dedurre il tuo intento, ma potrebbe non essere sempre in grado di riuscirci.</td><td>Se vuoi che Tableau Agent divida un campo, indica quali campi vuoi che crei.In alternativa, se desideri che Tableau Agent crei un calcolo, prova a iniziare la richiesta con la frase “Crea un calcolo che...”</td></tr><tr><td><b>Nascondere i campi irrilevanti</b></td><td>I campi con nomi simili nell’insieme di dati possono creare confusione per Tableau Agent.</td><td>Nascondi i campi non necessari. I campi nascosti non verranno utilizzati da Tableau Agent.</td></tr><tr><td><b>Attenzione ai sinonimi</b></td><td>Tableau Agent riesce a comprendere bene i sinonimi comuni.Ad esempio, è in grado di capire “titoli” e “film” possono essere applicabili a un campo chiamato “film”.Tuttavia, non capisce la terminologia o gli acronimi specifici della tua azienda che potresti utilizzare.</td><td>Fai riferimento ai campi specifici che ti interessano per aiutare Tableau Agent a essere più preciso.</td></tr><tr><td><b>Utilizzare una terminologia specifica nelle richieste</b></td><td>Tableau Agent può scansionare la tua origine dati per cercare i nomi dei campi e i dati in quei campi, ma non è in grado di comprendere veramente i dati come può fare un essere umano.</td><td>Più la tua richiesta è descrittiva, più Tableau Agent sarà in grado di fornire una risposta corretta.</td></tr><tr><td><b>Suddividere compiti complessi</b></td><td>Tableau Agent può creare un piano graduale, ma potrebbe avere difficoltà a completare più attività complesse in un unico grande piano.</td><td><p>Suddividi le attività in parti e ripeti.Ad esempio:</p><ul><li><p>&lt;Task 1&gt; "Dividi il campo Volo in "Volo", "Data", "Prezzo" e "Destinazione".</p></li><li><p>&lt;Task 2&gt; "Cambia il tipo di dati per "Prezzo" in decimale e il campo "Data" in Data e ora"</p></li></ul></td></tr><tr><td><b>Porre domande solo sui propri dati</b></td><td>Tableau Agent non è un chatbot generico.Non può rispondere a domande di consulenza del tipo “come dovrei pulire i miei dati?” o domande generiche come “quale razza di gatto è il miglior animale domestico?”</td><td>Poni domande mirate per eseguire azioni di pulizia specifiche sui dati e iterare i risultati.</td></tr></tbody></table>

## Aiutare Tableau Agent a migliorare

Tableau Agent è ancora in fase di apprendimento.Ad esempio, alcuni calcoli creati da Tableau Agent non verranno scritti nel modo previsto.In questo caso, il tuo feedback sugli errori di calcolo aiuta Tableau Agent a migliorare le operazioni di pulizia e a creare calcoli sempre più accurati.

![](/tableau/current/it-it/prep/it-it/Img/prep_en_calc_feedback.png)

## Limitazioni di Tableau Agent per Tableau Prep

Tableau fornisce strumenti potenti per l’analista umano e Tableau Agent non è diverso.IA in Tableau non è pensata per sostituire analisti ed esploratori di dati; è al tuo fianco per aiutarti.La tua partecipazione al processo è fondamentale.

### Tipi di analisi

Tableau Agent non è ancora in grado di gestire domande di tipo consultivo, come "Cosa fa questo flusso?", "Puoi spiegare questo calcolo?" o aiutarti a risolvere i problemi del flusso, come "Come posso correggere questo errore?"Chiedigli invece di aiutarti a eseguire attività di pulizia specifiche, come "Estrai il codice banca dal codice transazione" o "Somma le transazioni per banca al mese".

### Funzionalità non supportate

Attualmente, Tableau Agent è in grado di supportare molte delle comuni operazioni di pulizia necessarie.Ma è solo l'inizio.Ecco alcune delle operazioni che non è ancora in grado di supportare.Tuttavia, puoi sempre interagire con il flusso ed eseguire manualmente una di queste attività.

- Scegliere un'origine dati per te o aggiungere dati al flusso, ad esempio Unificazioni di input
- Eseguire la modellazione dei dati, ad esempio join e unioni
- Supportare alcuni tipi di passaggi come previsioni, script e fasi di output
- Fornire una risposta che richiede l'analisi di più di una fase nel flusso
- Diramare il flusso.Attualmente Tableau Agent può creare solo fasi lineari.
- Ottimizzare il flusso (aiuto per il campionamento dei dati o le prestazioni)
- Supportare alcune funzionalità (parametri, suggerimenti, pivot tramite ricerca con caratteri jolly e così via)
- Eseguire o pianificare il flusso
- Supportare tutte le lingue.Tableau Agent supporta l’inglese (en\_US) e un sottoinsieme di altre lingue.Se i nomi e i valori dei campi delle origini dati non sono nella stessa lingua delle impostazioni della lingua utente o non sono nella stessa lingua in cui interagisci con Agent, utilizza il nome e i valori esatti del campo nelle richieste.Per informazioni sulle lingue attualmente supportate da Tableau Agent, consulta [Lingue e impostazioni locali supportate da AI in Tableau](https://help.tableau.com/current/tableau/it-it/tableau_gai_einstein_trust.htm#supported_lingual).