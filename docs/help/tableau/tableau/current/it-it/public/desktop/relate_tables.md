---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f30e88a39815255bd42afc0239b8441ddade5f4d015a7bc8bcf7e42617f36628
title: Correlare i dati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/relate_tables.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/relate_tables.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c07a24254519d02e377ad2d0789f78f1f19267fbf6805a890014408a873aaf06
description: Relate tables to combine data from multiple tables for analysis.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Correlare i dati

Le relazioni sono un modo flessibile e dinamico per combinare i dati di più tabelle per l’analisi. Una relazione descrive come due tabelle si relazionano tra loro in base a campi comuni, ma non comporta l’unione delle tabelle. Quando si crea una relazione tra le tabelle, le tabelle rimangono separate, mantenendo il proprio livello di dettaglio e i propri domini.

Puoi considerare una relazione come un contratto tra due tabelle. Quando si crea una vista con i campi di queste tabelle, Tableau include i dati delle tabelle utilizzando tale contratto per creare una query con i join appropriati.

**Ulteriori informazioni**: la possibilità di combinare i dati tramite le relazioni è una caratteristica importante delle nuove funzionalità di modellazione dei dati di Tableau. Per maggiori informazioni, consulta [Elementi modificati per le origini dati e l’analisi](https://help.tableau.com/current/pro/desktop/it-it/datasource_datamodel_whatschanged.htm). Scopri di più sul funzionamento delle relazioni in questi post di blog di Tableau:

- [Relationships, part 1: Introducing new data modeling in Tableau](https://www.tableau.com/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)
- [Relationships, part 2: Tips and tricks](https://www.tableau.com/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [Relationships, part 3: Asking questions across multiple related tables](https://www.tableau.com/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

**Guarda un video**: per un’introduzione all’utilizzo delle relazioni in Tableau, guarda questo video di 5 minuti.

**Nota**: l’interfaccia per la modifica delle relazioni mostrata in questo video è leggermente diversa dalla versione corrente ma presenta le stesse funzionalità.

[Action Analytics](https://action-analytics.com/library/) fornisce anche utili podcast video sull’utilizzo delle relazioni in Tableau. Per un’introduzione, vedi [Why did Tableau Invent Relationships?](https://action-analytics.com/ep-1-why-did-tableau-invent-relationships/) Seleziona "Video Podcast" nella sezione [Library](https://action-analytics.com/library/) del sito Web di Action Analytics per vedere altri podcast.

## Che cosa sono le relazioni?

Le relazioni sono le linee di collegamento flessibili che vengono create tra le tabelle logiche nell’origine dati. Anche se alcune persone preferiscono chiamarle “noodle”, in genere le definiamo “relazioni” nella nostra documentazione.

È consigliabile utilizzare le relazioni come primo approccio per combinare i dati perché semplificano e rendono più intuitive la preparazione e l’analisi dei dati. [Utilizza i join solo quando è assolutamente necessario](https://help.tableau.com/current/pro/desktop/it-it/datasource_datamodel_faq.htm#can-i-use-joins-between-logical-tables).

Le relazioni offrono diversi vantaggi rispetto all’utilizzo dei join per i dati in più tabelle:

- Non è necessario configurare i [tipi di join](https://help.tableau.com/current/pro/desktop/it-it/datasource_relationships_learnmorepage.htm#where-did-joins-go) tra le tabelle. È sufficiente selezionare i campi per definire la relazione.
- Le tabelle correlate rimangono separate e distinte: non vengono unite in una singola tabella.
- Le relazioni utilizzano i join, ma in modo automatico. Tableau seleziona automaticamente i tipi di join in base ai campi utilizzati nella visualizzazione. Durante l’analisi, Tableau regola i tipi di join in modo intelligente e mantiene il livello di dettaglio nativo nei dati.
- Tableau utilizza le relazioni per generare le aggregazioni corrette e i join appropriati durante l’analisi, in base al contesto corrente dei campi in uso in un foglio di lavoro.
- In un’unica origine dati sono supportate più tabelle a diversi livelli di dettaglio. Puoi creare modelli di dati contenenti più tabelle e ridurre il numero di origini dati necessarie per creare una vista.
- I valori delle misure non corrispondenti non vengono eliminati (nessuna perdita accidentale di dati).
- L’utilizzo delle relazioni evita la duplicazione dei dati e i problemi di filtro che talvolta possono derivare dai join.
- Tableau genera query solo per i dati rilevanti per la vista corrente.
- Puoi correlare le origini dati pubblicate.

Per informazioni correlate, consulta:

- [Utilizzare le relazioni per l’analisi dei dati multi-tabella](https://help.tableau.com/current/pro/desktop/it-it/datasource_multitable_normalized.htm)
- [Differenze tra le relazioni e i join](https://help.tableau.com/current/pro/desktop/it-it/datasource_relationships_learnmorepage.htm)
- [Funzionamento dell’analisi nelle origini dati multi-tabella che utilizzano relazioni](https://help.tableau.com/current/pro/desktop/it-it/datasource_multitable_analysis_overview.htm)
- [Non temere le relazioni](https://help.tableau.com/current/pro/desktop/it-it/datasource_dont_be_scared.htm)

## Requisiti per le relazioni

- Quando crei una correlazione tra tabelle, i campi che definiscono le relazioni devono avere lo stesso tipo di dati.
- Non puoi definire relazioni basate su campi geografici.
- Le relazioni circolari non sono supportate nel modello di dati.

I fattori che limitano i vantaggi dell’utilizzo delle tabelle correlate sono:

- La presenza di dati dirty nelle tabelle (ad esempio, tabelle che non sono state create tenendo presente un modello ben strutturato e contengono una combinazione di misure e dimensioni in più tabelle) può rendere più complessa l’analisi multi-tabella.
- L’utilizzo di filtri dell’origine dati limita la capacità di Tableau di eseguire la selezione per join nei dati. La selezione per join è un’espressione che fa riferimento al modo in cui Tableau semplifica le query rimuovendo i join non necessari.
- Tabelle con molti valori non corrispondenti tra le relazioni.
- In Tableau versione 2024.2 e successive, puoi modellare dimensioni condivise e utilizzare più tabelle di base con le relazioni multi-fatti. Per maggiori informazioni, consulta [Informazioni sui modelli di dati con relazioni multi-fatti](https://help.tableau.com/current/pro/desktop/it-it/datasource_mfr_multiple_base_tables.htm), [Quando utilizzare un modello con relazioni multi-fatti](https://help.tableau.com/current/pro/desktop/it-it/datasource_mfr_when_to_use.htm) e [Creare un modello di dati con relazioni multi-fatti](https://help.tableau.com/current/pro/desktop/it-it/datasource_mfr_build.htm).

### Dati che non possono essere correlati

La maggior parte dei tipi di connessioni relazionali è completamente supportata. Cubi, SAP HANA (con l’attributo OLAP), JSON e Google Analytics sono limitati a una singola tabella logica in Tableau 2020.2. Le stored procedure possono essere utilizzate solo all’interno di una singola tabella logica.

Non supportati

- I database cubo non supportano il nuovo livello logico. La connessione a un cubo offre la stessa esperienza precedente alla versione 2020.2.
- Stored procedure: non supportano la federazione, le relazioni o i join. Sono rappresentate in una singola tabella logica e non consentono l’apertura del canvas di join/unificazione (livello fisico).
- Splunk: non supporta i join a sinistra (e quindi le tabelle logiche).
- JSON: non supporta la federazione, SQL personalizzato, i join o le relazioni (solo le unificazioni).
- Origini dati che non supportano i calcoli LOD. Per maggiori informazioni, consulta [Vincoli dell’origine dati per le espressioni Level of Detail](https://help.tableau.com/current/pro/desktop/it-it/calculations_calculatedfields_lod_constraints.htm).

Supporto limitato

- Connessioni standard Salesforce e WDC: sono rappresentate come tabelle sottoposte a join all’interno di una tabella logica. L’aggiunta di queste connessioni è attualmente supportata solo per le origini dati con una singola tabella logica. Le connessioni standard non possono essere unite in join a una tabella esistente.
- SAP HANA: attualmente non supporta la correlazione delle tabelle logiche quando per la connessione è impostato l’attributo OLAP.

**Limitazioni minori**

- Le connessioni virtuali supportano le relazioni, ma non sempre possono suggerire automaticamente i campi da correlare. Potrebbe essere necessario configurare manualmente le relazioni se si utilizzano connessioni virtuali.

## Creare e definire relazioni

Per il modello con tabella di base singola, dopo aver trascinato la prima tabella sul canvas principale dell’origine dati, ogni nuova tabella che trascini sul canvas deve essere collegata a una tabella esistente. Quando crei relazioni tra tabelle nel livello logico, stai creando il modello di dati per l’origine dati.

Nella versione 2024.2 e successive: per i modelli con più tabelle di base, ogni nuova tabella aggiunta al modello deve essere correlata ad almeno un albero di tabelle di base. Per maggiori informazioni, consulta [Creare un modello di dati con relazioni multi-fatti](https://help.tableau.com/current/pro/desktop/it-it/datasource_mfr_build.htm).

### Creare una relazione

Le relazioni vengono create nel livello logico dell’origine dati. Si tratta della vista predefinita del canvas visualizzata nella pagina Origine dati.

Le procedure descritte in questo argomento riguardano specificamente come impostare le relazioni per un modello con tabella di base singola.

nella versione 2024.2 e successive, è possibile creare un modello con tabella di base singola o un modello con più tabelle di base. Per informazioni su come creare relazioni multi-fatti con più tabelle di base, consulta [Creare un modello di dati con relazioni multi-fatti](https://help.tableau.com/current/pro/desktop/it-it/datasource_mfr_build.htm).

1. Trascina una tabella nel canvas.
    - Per un modello con tabella di base singola: la prima tabella aggiunta al canvas diventa la tabella di base. Tutte le altre tabelle aggiunte saranno correlate a tale tabella.
    - Per un modello con più tabelle di base: devi decidere quali tabelle sono tabelle di base. Per creare un’altra tabella di base, trascina una tabella dal riquadro di sinistra nell’area di rilascio Nuova tabella di base. Per maggiori informazioni, consulta [Creare un modello di dati con relazioni multi-fatti](https://help.tableau.com/current/pro/desktop/it-it/datasource_mfr_build.htm).
2. Trascina una tabella nel canvas. Quando vedi il “noodle” tra le due tabelle che desideri correlare, rilascia la tabella.
    
    Le impostazioni della relazione vengono aperte sotto il canvas nel riquadro Dettagli tabella. Tableau tenta automaticamente di creare la relazione in base ai vincoli di chiave esistenti e ai campi corrispondenti per definire la relazione. Se non è possibile determinare i campi corrispondenti o se più campi corrispondono tra le tabelle, sarà necessario definire manualmente la relazione.
    
    **Per modificare i campi**: seleziona una coppia di campi, quindi seleziona dall’elenco dei campi sottostante per impostare una nuova coppia di campi corrispondenti.
    
    **Per aggiungere più coppie di campi**: dopo aver selezionato la prima coppia, seleziona **Chiudi** e quindi seleziona **Aggiungi altri campi**.
    
    Se non viene rilevato alcun vincolo, viene creata una relazione **Molti-a-molti** e l’integrità referenziale viene impostata su **Alcuni record corrispondono**. Queste impostazioni predefinite rappresentano una scelta sicura e offrono la massima flessibilità per l’origine dati. Le impostazioni predefinite supportano i join esterni completi e ottimizzano le query aggregando i dati della tabella prima di formare i join durante l’analisi. Tutti i dati delle colonne e delle righe di ogni tabella diventano disponibili per l’analisi.
    
    In molti scenari di analisi, utilizzando le impostazioni predefinite per una relazione si ottengono tutti i dati necessari per l’analisi. L’utilizzo di una relazione molti-a-molti funzionerà anche se i dati sono molti-a-uno o uno-a-uno. Se conosci la cardinalità e l’integrità referenziale dei dati, puoi modificare le [impostazioni delle opzioni per le prestazioni](https://help.tableau.com/current/public/desktop/it-it/datasource_relationships_perfoptions.htm) per descrivere i dati in modo più accurato e ottimizzare le query sul database eseguite da Tableau.
3. Aggiungi altre tabelle seguendo la stessa procedura, in base alle esigenze.
    
    ![Processo di trascinamento delle tabelle nel canvas ](/tableau/current/it-it/public/desktop/it-it/Img/data_model_createrelationship.gif)
4. (Facoltativo) Utilizza il pulsante **Aggiungi origine dati pubblicata** per inserire ulteriori origini dati pubblicate da correlare. Disponibile in Tableau 2026.2 e versioni successive.

Dopo aver creato l’origine dati correlata multi-tabella, puoi iniziare a esplorare i dati. Per maggiori informazioni, consulta [Funzionamento dell’analisi per origini dati che utilizzano relazioni](https://help.tableau.com/current/public/desktop/it-it/datasource_multitable_analysis_overview.htm) e [Risoluzione dei problemi relativi all’analisi multi-tabella](https://help.tableau.com/current/pro/desktop/it-it/datasource_multitable_analysis_overview.htm#troubleshooting-multitable-analysis).

**Nota**: il connettore Salesforce non supporta gli operatori di disuguaglianza.

### Aggiungere tabelle correlate

Una volta che hai una tabella nel canvas, puoi fare clic con il pulsante destro del mouse su quella tabella per visualizzare il relativo menu. Se Tableau è in grado di rilevare le tabelle correlate in base alle chiavi esterne nel database, sono disponibili due opzioni:

- **Trova e aggiungi tabelle direttamente correlate (#):** verranno aggiunte solo le tabelle che hanno una relazione con la tabella corrente
- **Trova e aggiungi tutte le tabelle correlate**: in questo modo verranno aggiunte le tabelle che hanno una relazione con la tabella corrente e anche eventuali tabelle aggiuntive a valle a cui sono correlate.

Se non vedi queste opzioni, Tableau non è in grado di rilevare automaticamente le relazioni e dovrai aggiungere manualmente le tabelle.

Le relazioni create automaticamente possono essere modificate come qualsiasi relazione manuale.

### Spostare una tabella per creare una relazione diversa

Per spostare una tabella, trascinala accanto a un’altra tabella. In alternativa, passa il puntatore su una tabella, seleziona la freccia e quindi seleziona **Sposta**.

![Processo di aggiunta di una tabella al canvas e di spostamento per creare una relazione con una tabella diversa](/tableau/current/it-it/public/desktop/it-it/Img/data_model_moverelationship.gif)

**Suggerimento**: trascina una tabella sopra un’altra tabella per sostituirla.

### Modificare la tabella radice o di base di un modello di dati

Puoi scambiare la tabella radice o di base con un’altra tabella a valle. Fai clic con il pulsante destro del mouse su un’altra tabella logica nel modello di dati, quindi seleziona Scambia con radice o Scambia con tabella di base (nome tabella) per apportare la modifica.

### Rimuovere una tabella da una relazione

Per rimuovere una tabella, passa il puntatore su una tabella, seleziona la freccia e quindi seleziona **Rimuovi**.

![Processo di rimozione di una tabella dal canvas](/tableau/current/it-it/public/desktop/it-it/Img/data_model_removerelationship.gif)

L’eliminazione di una tabella nel canvas comporta automaticamente anche l’eliminazione dei discendenti correlati.

### Visualizzare una relazione

Passa il puntatore del mouse sulla linea di relazione (noodle) per vedere i campi corrispondenti che la definiscono. Puoi anche passare il puntatore su qualsiasi tabella logica per visualizzarne il contenuto.  
  
![Processo di passaggio del puntatore del mouse su una tabella per mostrare come le tabelle sono correlate tra loro](/tableau/current/it-it/public/desktop/it-it/Img/data_model_tooltips.gif)  

### Modificare una relazione

Seleziona una riga di una relazione per aprire le impostazioni della relazione nel riquadro Dettagli tabella. Puoi aggiungere, modificare o rimuovere i campi utilizzati per definire la relazione. Aggiungi altre coppie di campi per creare una relazione composta.

- Per aggiungere più coppie di campi: dopo aver selezionato la prima coppia, seleziona **Chiudi** e quindi seleziona **Aggiungi altri campi**.  
      
    ![Processo di modifica della relazione predefinita con una diversa](/tableau/current/it-it/public/desktop/it-it/Img/data_model_editfields.gif)

### Suggerimenti sulla creazione di relazioni

- La prima tabella trascinata sul canvas diventa la tabella radice o di base per il modello di dati nell’origine dati. Dopo aver trascinato la tabella di base, puoi trascinare altre tabelle in qualsiasi ordine. Dovrai considerare quali tabelle devono essere correlate tra loro e le coppie di campi corrispondenti da definire per ogni relazione.
- Prima di iniziare a creare le relazioni, la visualizzazione dei dati dall’origine dati prima o durante l’analisi può essere utile per avere un’idea dell’ambito di ogni tabella. Per ulteriori informazioni, consulta [Visualizzare i dati sottostanti](https://help.tableau.com/current/public/desktop/it-it/inspectdata_viewdata.htm). Puoi anche utilizzare Visualizza dati per visualizzare i dati sottostanti di una tabella quando una relazione non è valida.
- Se si lavora con dati in uno schema a stella, può essere d’aiuto utilizzare relazioni multi-fatti. Per maggiori informazioni, consulta [Informazioni sui modelli di dati con relazioni multi-fatti](https://help.tableau.com/current/pro/desktop/it-it/datasource_mfr_multiple_base_tables.htm)
- Ogni relazione deve essere formata da almeno una coppia di campi corrispondenti. Aggiungi più coppie di campi per creare una relazione composta. Le coppie associate devono avere lo stesso tipo di dati nel database sottostante. La modifica del tipo di dati nella pagina Origine dati non modifica questo requisito. Tableau utilizza il tipo di dati dal database sottostante per le query.
- Le relazioni possono essere basate su campi calcolati. Puoi anche specificare come confrontare i campi usando gli operatori quando definisci la relazione.
- L’eliminazione di una tabella nel canvas comporta automaticamente anche l’eliminazione dei discendenti correlati.
- Puoi scambiare la tabella radice (dalla versione 2020.2 alla 2024.1) o una tabella di base (versione 2024.2 e successive) con un’altra tabella a valle. Fai clic con il pulsante destro del mouse su un’altra tabella logica nel modello di dati, quindi seleziona Scambia con radice o Scambia con tabella di base (nome tabella) per apportare la modifica.

## Convalidare le relazioni nell’origine dati

Sono disponibili diverse opzioni per la convalida del modello di dati per l’analisi. Durante la creazione del modello per l’origine dati, è consigliabile passare al foglio, selezionare l’origine dati e quindi creare una vista per esplorare i conteggi dei record, i valori non corrispondenti, i valori Null o i valori delle misure ripetuti. Prova a utilizzare i campi di tabelle diverse per assicurarti che tutti gli elementi si presentino come previsto.

Cosa cercare:

- Le relazioni nel modello di dati utilizzano i campi corrispondenti corretti per le relative tabelle?
- Quali sono i risultati del trascinamento di dimensioni e misure diverse nella vista?
- Viene visualizzato il numero previsto di righe?
- Le relazioni composte renderebbero la relazione più accurata?
- Se hai modificato le impostazioni predefinite per le [impostazioni delle opzioni per le prestazioni](https://help.tableau.com/current/public/desktop/it-it/datasource_relationships_perfoptions.htm), i valori nella vista sono quelli previsti? In caso contrario, controlla le impostazioni o ripristina le impostazioni predefinite.

Opzioni per la convalida delle relazioni e del modello di dati:

- Ogni tabella include un conteggio dei relativi record, in un campo denominato _NomeTabella(Conteggio)_, al livello di dettaglio per tale tabella. Per visualizzare il conteggio per una tabella, trascina il relativo campo Conteggio nella vista. Per visualizzare il conteggio per tutte le tabelle, seleziona il campo Conteggio per ogni tabella nel riquadro Dati e quindi seleziona Tabella di testo in Mostra.
- Seleziona **Visualizza dati** nel riquadro Dati per visualizzare il numero di righe e dati per ogni tabella. Inoltre, prima di iniziare a creare le relazioni, la visualizzazione dei dati dall’origine dati prima o durante l’analisi può essere utile per avere un’idea dell’ambito di ogni tabella. Per ulteriori informazioni, consulta [Visualizzare i dati sottostanti](https://help.tableau.com/current/pro/desktop/it-it/inspectdata_viewdata.htm).
- Trascina le dimensioni in Righe per visualizzare il numero di righe nella barra di stato. Per visualizzare i valori non corrispondenti, seleziona il menu **Analisi**, quindi seleziona Layout tabella > Mostra righe vuote o Mostra colonne vuote. Puoi anche trascinare misure diverse nella vista, ad esempio _<Tabella>(Conteggio)_, da una delle tabelle rappresentate nella vista. In questo modo, verranno visualizzati tutti i valori delle dimensioni di tale tabella.

**Suggerimento**: se desideri visualizzare le query generate per le relazioni, puoi utilizzare la registrazione delle prestazioni in Tableau Desktop.

1. Seleziona il menu Guida, quindi seleziona **Impostazioni e prestazioni** > **Avvia registrazione prestazioni**.
2. Trascina i campi nella vista per creare la visualizzazione.
3. Seleziona il menu Guida, quindi seleziona **Impostazioni e prestazioni** > **Interrompi registrazione prestazioni**.
4. Nella dashboard Riepilogo delle prestazioni, in Eventi ordinati in base al tempo, seleziona una barra "Esecuzione della query" e visualizza la query sottostante.

Un’altra opzione più avanzata consiste nell’utilizzare il [Visualizzatore di log Tableau](https://github.com/tableau/tableau-log-viewer) su GitHub. Puoi applicare filtri in base a una parola chiave specifica utilizzando `end-protocol.query`. Per altre informazioni, inizia con la [pagina wiki del Visualizzatore di log Tableau](https://github.com/tableau/tableau-log-viewer/wiki) su GitHub.

### Visualizzazioni solo con dimensioni

Quando usi un’origine dati multi-tabella con tabelle correlate, se crei una visualizzazione solo con dimensioni, Tableau utilizza join interni e non sarà visibile l’intero dominio senza corrispondenza.

Per visualizzare combinazioni parziali dei valori delle dimensioni, puoi procedere come segue:

- Utilizza Mostra righe/colonne vuote per visualizzare tutte le righe possibili. Seleziona il menu **Analisi**, quindi seleziona Layout tabella > Mostra righe vuote o Mostra colonne vuote.
- Aggiungi una misura alla vista, ad esempio _<Tabella>(Conteggio)_, da una delle tabelle rappresentate nella vista. In questo modo, verranno visualizzati tutti i valori delle dimensioni di tale tabella.

Per maggiori informazioni, consulta [Analisi in origini dati multi-tabella e a tabella singola](https://help.tableau.com/current/pro/desktop/it-it/datasource_multitable_analysis_overview.htm) e [Risoluzione dei problemi relativi all’analisi multi-tabella](https://help.tableau.com/current/pro/desktop/it-it/datasource_multitable_analysis_overview.htm#troubleshooting-multitable-analysis).

## Confronto tra relazioni (tabelle logiche) e join (tabelle fisiche)

Benché presentino delle somiglianze, i join e le relazioni si comportano in modo diverso in Tableau e sono [definiti in diversi livelli del modello di dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_datamodel.htm). Le relazioni vengono create tra le tabelle logiche nel livello logico principale dell’origine dati. I join vengono creati tra le tabelle fisiche nel livello fisico dell’origine dati.

I join uniscono i dati di due tabelle in un’unica tabella prima di iniziare l’analisi. L’unione delle tabelle può causare la duplicazione o il filtraggio dei dati da una o entrambe le tabelle, nonché determinare l’aggiunta di righe NULL ai dati se si utilizza un join esterno sinistro, destro o completo. Quando si analizzano dati sottoposti a join, è necessario assicurarsi di gestire correttamente gli effetti del join sui dati.

**Nota:** quando la duplicazione o gli effetti di filtro di un join potrebbero essere desiderabili, utilizza i join per unire le tabelle anziché le relazioni. Fai doppio clic su una tabella logica per aprire il livello fisico e aggiungere le tabelle unite in join.

Una relazione descrive come due tabelle indipendenti si relazionano tra loro, ma non comporta l’unione delle tabelle. Questo evita i problemi di duplicazione e di filtraggio dei dati che potrebbero verificarsi con un join e può facilitare l’utilizzo dei dati.

| relazioni | join |
| --- | --- |
| Definite tra le tabelle logiche nel canvas delle relazioni (livello logico) | Definiti tra le tabelle fisiche nel canvas di join/unificazione (livello fisico) |
| Non richiedono la definizione di un tipo di join | Richiedono la pianificazione dei join e il tipo di join |
| Operano come contenitori per le tabelle sottoposte a join o unificazione | Vengono uniti nella relativa tabella logica |
| Vengono interrogati solo i dati rilevanti per la vista È possibile regolare le impostazioni della cardinalità e dell’integrità referenziale per ottimizzare le query. | Eseguiti come parte di ogni query |
| Il livello di dettaglio è a livello di aggregazione per la vista | Il livello di dettaglio è a livello di riga per la singola tabella |
| I tipi di join vengono formati automaticamente da Tableau in base al contesto dell’analisi. Tableau determina i join necessari in base alle misure e alle dimensioni nella vista. | I tipi di join sono statici e fissi nell’origine dati, indipendentemente dal contesto dell’analisi. I join e le unificazioni vengono stabiliti prima dell’analisi e non cambiano. |
| Le righe non vengono duplicate | I dati delle tabelle unite possono generare una duplicazione |
| I record non corrispondenti sono inclusi nelle aggregazioni, a meno che non siano esclusi in modo esplicito | I record non corrispondenti vengono omessi dai dati uniti |
| Creano domini indipendenti con più livelli di dettaglio | Supportano gli scenari che richiedono una singola tabella di dati, come i filtri di estrazione e l’aggregazione |

## Confronto tra relazioni e combinazioni

Sebbene le relazioni e le combinazioni supportino analisi a diversi livelli di dettaglio, presentano alcune differenze. Uno dei motivi per cui potrebbe essere preferibile utilizzare le combinazioni anziché le relazioni è allo scopo di combinare origini dati pubblicate per l’analisi.

| relazioni | combinazioni |
| --- | --- |
| Definite nell’origine dati | Definite nel foglio di lavoro tra un’origine dati primaria e un’origine dati secondaria |
| Possono essere pubblicate | Non possono essere pubblicate |
| Tutte le tabelle sono semanticamente uguali | Dipendono dalla selezione delle origini dati primarie e secondarie e dalla struttura di tali origini dati. |
| Supportano i join esterni completi | Supportano solo i join a sinistra |
| Calcolate in locale | Calcolate come parte della query SQL |
| I campi correlati sono fissi | I campi correlati variano in base al foglio (possono essere personalizzati a livello di singolo foglio) |

## Funzionalità delle diverse opzioni per la combinazione dei dati: relazioni, join e combinazioni

Esistono diversi modi per combinare le tabelle dei dati, ognuno con particolari caratteristiche e adatto per specifici scenari.

<table style="margin-left: 0;margin-right: auto;"><colgroup><col style="width: 50px;"><col style="width: 200px;"></colgroup><tbody class="table--stripes"><tr><td><b>Relazione</b></td><td><p>Utilizza questa opzione per combinare dati con diversi livelli di dettaglio.</p><ul><li>Richiede campi corrispondenti tra due tabelle logiche. Più coppie di campi corrispondenti possono definire la relazione.</li><li>Utilizza automaticamente le aggregazioni e i join contestuali corretti in base al modo in cui vengono correlati e utilizzati i campi nella vista.</li><li>Supporta join esterni e molti-a-molti.</li><li>Le relazioni sono coerenti per l’intera cartella di lavoro e possono essere pubblicate.</li><li>Possono essere utilizzate per combinare origini dati pubblicate.</li><li>Non è possibile definire relazioni basate su campi geografici.</li><li>L’utilizzo di filtri per l’origine dati limita i vantaggi della selezione per join delle relazioni.</li></ul></td></tr><tr><td><b>Join</b></td><td><p>Utilizza questa opzione quando desideri aggiungere altre colonne di dati nella stessa struttura di righe.</p><ul><li>Richiede campi comuni tra due tabelle fisiche.</li><li>Richiede la creazione di una clausola di join e di un tipo di join.</li><li>Le tabelle fisiche sottoposte a join vengono unite in un’unica tabella logica con una combinazione fissa di dati.</li><li>Può causare una perdita di dati se i campi o i valori non sono presenti in tutte le tabelle (a seconda dei tipi di join utilizzati).</li><li>Può causare la duplicazione dei dati se i campi hanno diversi livelli di dettaglio.</li><li>Consente di utilizzare i filtri dell’origine dati.</li></ul></td></tr><tr><td><b>Unificazione</b></td><td><p>Utilizza questa opzione quando desideri aggiungere più righe di dati con la stessa struttura di colonne.</p><ul><li>Basata sulle colonne corrispondenti tra due tabelle.</li><li>Le tabelle fisiche unificate vengono unite in un’unica tabella logica con una combinazione fissa di dati.</li></ul></td></tr><tr><td><b>Combinazione</b></td><td><p>Utilizza questa opzione per combinare dati con diversi livelli di dettaglio.</p><ul><li>Può essere utilizzata per combinare origini dati pubblicate, ma non può essere pubblicata.</li><li>Può essere utilizzata tra un’origine dati relazionale e un’origine dati del cubo.</li><li>Le origini dati possono essere combinate a livello di singolo foglio.</li><li>Sono sempre effettivamente join a sinistra (possono verificarsi perdite di dati da origini dati secondarie).</li></ul></td></tr></tbody></table>

## Altri articoli in questa sezione