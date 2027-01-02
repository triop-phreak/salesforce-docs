---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 200dcf5a9c7cd443ec243cad463141a674fde25abd1bfbc3c2198bd57231234d
title: Utilizzare le relazioni per l’analisi dei dati multi-tabella
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/datasource_multitable_normalized.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/datasource_multitable_normalized.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2e53639fc3b1526f380d3498ef36bcd160f17ace61677611035175f414ac6d19
description: Use relationships to combine multiple tables for analysis without flattening them.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Utilizzare le relazioni per l’analisi dei dati multi-tabella

Le tabelle trascinate nel canvas della scheda Origine dati utilizzano le relazioni. Le relazioni sono una soluzione flessibile per combinare i dati per l’analisi in Tableau.

Puoi considerare una relazione come un contratto tra due tabelle. Quando generi una visualizzazione con i campi di queste tabelle, Tableau inserisce i dati utilizzando tale contratto per creare una query con i join appropriati.

È consigliabile utilizzare le relazioni come primo approccio per combinare i dati perché semplificano e rendono più intuitive la preparazione e l’analisi dei dati. [Utilizza i join solo quando è assolutamente necessario](https://help.tableau.com/current/pro/desktop/it-it/datasource_datamodel_faq.htm#can-i-use-joins-between-logical-tables). Scopri di più sulle nozioni di base relative alla creazione di relazioni in questo video di 5 minuti.

**Nota**: l’interfaccia per la modifica delle relazioni mostrata in questo video è leggermente diversa dalla versione corrente ma presenta le stesse funzionalità.

Scopri di più sul funzionamento delle relazioni in questi post di blog di Tableau:

- [Relationships, part 1: Introducing new data modeling in Tableau](https://www.tableau.com/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)
- [Relationships, part 2: Tips and tricks](https://www.tableau.com/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [Relationships, part 3: Asking questions across multiple related tables](https://www.tableau.com/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

Guarda anche i podcast video sulle relazioni di [Action Analytics](https://action-analytics.com/library/), ad esempio [Why did Tableau Invent Relationships?](https://action-analytics.com/ep-1-why-did-tableau-invent-relationships/) Fai clic su "Video Podcast" nella sezione [Library](https://action-analytics.com/library/) per vederne altri.

In Tableau versione 2024.2 e successive, il modello di dati di Tableau supporta l’analisi multi-fatti e le dimensioni condivise tramite relazioni multi-fatti. Per maggiori informazioni, consulta [Informazioni sui modelli di dati con relazioni multi-fatti](https://help.tableau.com/current/pro/desktop/it-it/datasource_mfr_multiple_base_tables.htm), [Quando utilizzare un modello con relazioni multi-fatti](https://help.tableau.com/current/pro/desktop/it-it/datasource_mfr_when_to_use.htm) e [Creare un modello di dati con relazioni multi-fatti](https://help.tableau.com/current/pro/desktop/it-it/datasource_mfr_build.htm).

Stai creando una nuova origine dati e una nuova cartella di lavoro?

Trascina una tabella nel canvas della pagina Origine dati per iniziare a creare l’origine dati.

Un’origine dati può essere costituita da una singola tabella contenente tutti i campi delle dimensioni e delle misure necessari per l’analisi...

![Modello di dati con analisi su tabella singola.](/tableau/current/it-it/server-linux/it-it/Img/data_model_singletableanalysis.gif)

In alternativa, puoi creare un’origine dati multi-tabella trascinando più tabelle e definendone le relazioni...

![Creare una relazione dati nel riquadro dell’origine dati.](/tableau/current/it-it/server-linux/it-it/Img/data_model_createrelationship.gif)

Guarda questo video di 1 minuto su come iniziare a usare le relazioni.

**Nota**: l’interfaccia per la modifica delle relazioni mostrata in questo video è leggermente diversa dalla versione corrente ma presenta le stesse funzionalità.

Per maggiori informazioni sull’utilizzo delle relazioni, consulta [Correlare i dati](https://help.tableau.com/current/pro/desktop/it-it/relate_tables.htm), [Differenze tra le relazioni e i join](https://help.tableau.com/current/server-linux/it-it/datasource_relationships_learnmorepage.htm), [Modello di dati di Tableau](https://help.tableau.com/current/pro/desktop/it-it/datasource_datamodel.htm) e [Creare e definire relazioni](https://help.tableau.com/current/pro/desktop/it-it/relate_tables.htm#create-and-define-relationships).

Per maggiori informazioni, consulta [Elementi modificati per le origini dati e l’analisi](https://help.tableau.com/current/pro/desktop/it-it/datasource_datamodel_whatschanged.htm) e [Domande su relazioni, modello di dati e origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_datamodel_faq.htm).

Stai aprendo una cartella di lavoro o un’origine dati precedente?

Quando apri nella versione 2020.2 una cartella di lavoro o un’origine dati precedente alla versione 2020.2, l’origine dati verrà visualizzata come una singola tabella logica nel canvas, con il nome "Dati migrati" o il nome della tabella originale. I dati vengono mantenuti e puoi continuare a utilizzare la cartella di lavoro come in precedenza.

![Se l’origine dati conteneva più tabelle sottoposte a join o unificate, viene visualizzata la singola tabella logica con il nome “Dati migrati”.](/tableau/current/it-it/server-linux/it-it/Img/data_model_migrated_data.gif)

Per vedere le tabelle fisiche che compongono la singola tabella logica, fai doppio clic su tale tabella logica per aprirla nel livello fisico. Verranno visualizzate le tabelle fisiche sottostanti, inclusi i join e le unioni.

Per maggiori informazioni, consulta [Elementi modificati per le origini dati e l’analisi](https://help.tableau.com/current/pro/desktop/it-it/datasource_datamodel_whatschanged.htm) e [Domande su relazioni, modello di dati e origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_datamodel_faq.htm).

## Altri articoli in questa sezione