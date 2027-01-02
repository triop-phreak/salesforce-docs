---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 752ace26cf7003f94e294d68d1944d40026a83c3b222666188775223fd13e6ae
title: Introduzione a Tableau Knowledge
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/tableau_knowledge_start.md
canonical_url: https://help.tableau.com/current/online/it-it/tableau_knowledge_start.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0c74b37589985258c041f997791475171c936bb528fd11a6778709cfef7ec5d8
description: Introduces AI in Tableau features in Tableau Cloud for admins, analysts, and business users with trust layer security.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Introduzione a Tableau Knowledge

Utilizza questa guida per acquisire familiarità con Tableau Knowledge.Le procedure descritte in questa guida illustrano le fasi di configurazione iniziale e spiegano come creare il primo grafico delle conoscenze.

**Nota:** Tableau Knowledge è attualmente disponibile solo in inglese.

## Concessione in licenza e ruoli

Tableau Knowledge è disponibile in Tableau Cloud+ e Tableau+.

Il tuo ruolo sul sito Tableau Cloud determina le azioni che puoi eseguire:

| Attività | Ruolo sul sito Tableau Cloud richiesto |
| --- | --- |
| Creazione, modifica ed eliminazione di grafici delle conoscenze | Creator amministratore sito Tableau Cloud, Explorer amministratore sito Tableau Cloud e Creator Tableau Cloud |
| Esecuzione di query su un grafico delle conoscenze come utente o tramite un agente | Explorer o Viewer in Tableau Cloud |

**Nota:** se un utente non dispone delle autorizzazioni di visualizzazione per una risorsa specifica, questa non compare nel grafico delle conoscenze dell’utente.

## Attivare Tableau Knowledge

Tableau Knowledge è una funzionalità di Tableau Cloud, ma rimane nascosta finché non la attivi.

Per attivare Tableau Knowledge:

1. Se non disponi di un’organizzazione Salesforce, creane una ora.Per informazioni sulla configurazione di un’organizzazione Salesforce, consulta [Attivare l'intelligenza artificiale nel tuo sito Tableau Cloud](https://help.tableau.com/current/online/it-it/setup_tabAI_site_setting.htm).
2. In Tableau Cloud, fai clic su Impostazioni.
3. Individua la sezione Impostazioni IA per funzionalità.
4. Trova la riga Tableau Knowledge.
5. Nella colonna Azioni (…) fai clic sui puntini di sospensione e attiva Tableau Knowledge.
6. Nella parte superiore della pagina Impostazioni salva le impostazioni.
7. La scheda Tableau Knowledge verrà visualizzata nel riquadro di navigazione a sinistra.

## Aprire la home page di Tableau Knowledge

Per aprire la home page di Tableau Knowledge, fai clic su Tableau Knowledge nel riquadro di navigazione a sinistra.Se non è presente, consulta [Attivare Tableau Knowledge](#turn-on).Tableau Knowledge si apre in una nuova finestra.Per tornare a Tableau Cloud, fai clic sul pulsante Return to Tableau Cloud (Torna a Tableau Cloud) nella parte inferiore della pagina.

## Esplorare la home page di Tableau Knowledge

Quando apri la home page di Tableau Knowledge, visualizzi una panoramica dello stato dei tuoi grafici.Le metriche sono pertinenti _solo_ per il grafico delle conoscenze selezionato.La dashboard mostra dati solo se hai creato e attivato un grafico.

Questa dashboard contiene diverse sezioni:

1. **Selettore del grafico delle conoscenze**: il selettore mostra fino a cinque grafici delle conoscenze.Il primo è il grafico delle conoscenze predefinito.Se selezioni un grafico, il resto della pagina cambia in modo pertinente al grafico selezionato.Solo un grafico delle conoscenze può essere impostato come predefinito.Per maggiori informazioni, consulta [Grafico delle conoscenze predefinito](https://help.tableau.com/current/online/it-it/tableau_knowledge_about.htm#default-graph).
    
    **Nota:** nel grafico delle conoscenze compaiono solo i nodi per cui disponi dell’autorizzazione alla visualizzazione.
2. **Metrics (Metriche)**: nella sezione Metrics (Metriche) trovi questi punti dati:
    
    - **Context Coverage (Copertura del contesto)**: percentuale delle entità che dispongono di un contesto aziendale minimo che consenta a un agente IA di interpretarle e rispondere alle domande su di esse.
    - **Total Nodes (Nodi totali)**: numero totale di nodi inclusi nel grafico.
    - **Relationships (Relazioni)**: numero totale di linee di connessione tra tutti i nodi nel grafico incluse nel grafico stesso.
    - **Issues (Problemi)**: numero di problemi segnalati per il grafico delle conoscenze.Usa Tableau Agent per Knowledge per ricevere suggerimenti o il menu della chat per risolvere questi problemi e mantenere questo numero il più basso possibile.Per maggiori informazioni, consulta [Tableau Agent per Knowledge](https://help.tableau.com/current/online/it-it/tableau_knowledge_about.htm#assistant).
3. **Health Score (Punteggio dello stato)**: percentuale che indica lo stato del grafico delle conoscenze.Più alto è questo numero, migliore è lo stato del grafico.Il sistema calcola questa percentuale effettuando la media del tasso di completamento di ogni elemento nella sezione Quality Scorecard (Scorecard qualità).
4. **Quality Scorecard (Scorecard qualità)**: fornisce una scomposizione del punteggio dello stato.Il punteggio dello stato è composto dalle metriche seguenti:
    
    - **Certification (Certificazione)**: per essere attendibili, le origini dati pubblicate richiedono una revisione e una certificazione.Questo grafico indica la percentuale di origini certificate.
    - **Ownership (Proprietà)**: ogni tipo di entità richiede un proprietario.Il grafico rappresenta la percentuale di risorse con un proprietario.
    - **Descriptions (Descrizioni)**: se per le entità è presente una descrizione, gli agenti sono in grado di capire a cosa servono.Questo grafico rappresenta la percentuale di nodi dotati di descrizioni.
    - **Connected Nodes (Nodi connessi**): i nodi orfani confondono gli agenti, mentre i nodi connessi li aiutano a comprendere le relazioni tra i nodi.Il grafico rappresenta la percentuale di nodi connessi.
5. **Recommended Actions (Azioni consigliate)**: elenco di suggerimenti generato dall’IA e proposto da Tableau Agent per Knowledge per migliorare le prestazioni del grafico delle conoscenze.Seleziona uno dei pulsanti per visualizzare il problema che richiede la tua attenzione.

## Creare il primo grafico delle conoscenze

1. Dalla home page di Tableau Knowledge, fai clic su Manage Graphs (Gestisci grafici).
2. Nella parte superiore della pagina Knowledge Graph (Grafico delle conoscenze), fai clic su \+ Create Graph (+ Crea grafico).
3. La prima fase consiste nella selezione delle cartelle di lavoro da includere nel grafico.Per includere una cartella di lavoro, fai clic sulla scheda Workbooks (Cartelle di lavoro).Le cartelle di lavoro disponibili vengono visualizzate nel widget,dove puoi anche cercare e filtrare i risultati.Per selezionare una cartella di lavoro, fai clic sulla casella di controllo corrispondente.
4. La fase successiva consiste nella selezione delle origini dati pubblicate da includere nel grafico.Per includere un’origine dati, fai clic sulla scheda Published Data Sources (Origini dati pubblicate).Le origini dati pubblicate disponibili vengono visualizzate nel widget,dove puoi anche cercare e filtrare i risultati.Per selezionare un’origine dati, fai clic sulla casella di controllo corrispondente.
5. Al termine della selezione fai clic su Continue (Continua).
6. Nel campo Graph Name (Nome grafico) assegna un nome univoco al grafico.
7. Se lo desideri, aggiungi una descrizione.
8. Fai clic su Create Graph (Crea grafico) nella parte inferiore della pagina.
9. Aggiorna la pagina Knowledge Graph (Grafico delle conoscenze).Verrà visualizzato il nuovo grafico delle conoscenze.Attendi che sia pronto.Una volta pronto, procedi alla fase successiva: [Impostare il grafico delle conoscenze come predefinito](#set-as-default).

## Impostare il grafico delle conoscenze come predefinito

Dato che il grafico che hai creato è l’unico disponibile, devi impostarlo come grafico delle conoscenze predefinito.Per maggiori informazioni, consulta [Grafico delle conoscenze predefinito](https://help.tableau.com/current/online/it-it/tableau_knowledge_about.htm#default-graph).

Se non è impostato alcun grafico delle conoscenze predefinito, viene visualizzato un messaggio di errore.Per rimuoverlo, imposta il grafico delle conoscenze come predefinito.

Per impostare il grafico delle conoscenze come predefinito:

1. Dalla home page di Tableau Knowledge, fai clic su Manage Graphs (Gestisci grafici).
2. La pagina mostra una sezione con il grafico delle conoscenze che hai creato.
3. In questa sezione seleziona il menu Altro (tre punti verticali).
4. Seleziona Set as default (Imposta come predefinito).
5. Verifica che nella pagina Manage Graphs (Gestisci grafici) la sezione del grafico delle conoscenze mostri un’icona Predefinito.

## Spostarsi all’interno del grafico delle conoscenze

Le viste grafico ed Explorer ti consentono non solo di spostarti all’interno del grafico delle conoscenze ma anche di cercare un nodo specifico, eseguire il drill-down nel grafico ed esplorare singoli nodi.

**Vista grafico**

Per cercare un nodo:

Nella barra di ricerca immetti il nome di un nodo.I risultati della ricerca vengono visualizzati man mano che digiti.Fai clic su un risultato e passa direttamente al nodo.

Per ingrandire:

Sulla barra di navigazione fai clic sull’icona +.

Per rimpicciolire:

Sulla barra di navigazione fai clic sull’icona -.

Per eseguire il drill-down:

Fai doppio clic su un nodo.

**Vista Explorer**

Per esplorare il grafico:

Il grafico è rappresentato sotto forma di albero verticale con i nodi compressi.Per eseguire il drill-down, espandi il nodo desiderato.

Per cercare un nodo:

Nella barra di ricerca immetti il nome di un nodo.I risultati della ricerca vengono visualizzati man mano che digiti.Fai clic su un risultato e passa direttamente al nodo.

## Aggiungere preferenze di business globali

Le preferenze di business globali sono applicabili all’intero grafico delle conoscenze.L’aggiunta di preferenze di business globali consente agli agenti di:

- Comprendere come vengono utilizzati i dati in tutta l’organizzazione
- Chiarire terminologia specifica
- Allineare e spiegare i principi su cui si basano le attività aziendali

Puoi creare una preferenza di business definendo una singola istruzione in linguaggio naturale oppure caricare un file con le tue preferenze di business.Per ogni preferenza nel file, Tableau Knowledge genera una preferenza di business.

Se utilizzi un file, attieniti alle seguenti linee guida:

- Separa ciascuna preferenza di business con una riga vuota: una preferenza per paragrafo.
- Salva il file in uno dei formati supportati: PDF, DOCX, TXT, MD o CSV.

Per aggiungere una preferenza di business globale:

1. Da Tableau Knowledge, fai clic su Manage Graphs (Gestisci grafici) nel menu di navigazione nella parte sinistra.
2. Fai clic sul pulsante di aggiunta +.
3. Seleziona Add Business Preferences (Aggiungi preferenze di business).
4. Scegli come procedere.Puoi selezionare Add Preference (Aggiungi preferenza) per aggiungere una singola istruzione oppure Upload File (Carica file) per caricare un file delle preferenze.
5. Se scegli Add Preference (Aggiungi preferenza) compila i campi come segue:
    
    1. Title (Titolo): puoi assegnare un titolo alla preferenza di business per identificarla più facilmente.
    2. Scope (Ambito): questo campo non può essere modificato.Deve essere impostato su All entities (global) (Tutte le entità (globale))
    3. Preference (Preferenza): aggiungi le istruzioni per l’agente.Ad esempio, “Quando chiedi informazioni sui ricavi, somma sempre TOTAL\_AMOUNT”.
    
    Fai clic su Save (Salva) per salvare le tue preferenze.
6. Se hai scelto Upload File (Carica file):
    
    1. Trascina un file nella finestra di caricamento o usa il pulsante Sfoglia per individuare il file desiderato.
    2. Compila i campi come segue:
        
        1. Title (Titolo): puoi assegnare un titolo alla preferenza di business per identificarla più facilmente.
        2. Ambito: non modificarlo. Deve essere impostato su All entities (global) (Tutte le entità (globale))
    
    Fai clic su Save (Salva) per salvare le tue preferenze.

## Connettere il grafico delle conoscenze a Tableau MCP (Model Context Protocol)

Se il grafico delle conoscenze è connesso al server Tableau MCP, Tableau Agent e altri agenti sono in grado di eseguire query sul grafico.Per iniziare a utilizzare un server Tableau MCP, leggi la guida [Per iniziare](https://tableau.github.io/tableau-mcp/docs/getting-started) (in inglese).

## Ulteriori informazioni

Quando sei nella home page, fai clic sul pulsante Start Tour (Avvia presentazione), che apre una schermata di presentazione di tutti gli elementi del menu e fornisce una guida contestuale per le pagine di Tableau Knowledge.

## Vedi anche

- [Informazioni su Tableau Knowledge](https://help.tableau.com/current/online/it-it/tableau_knowledge_about.htm)
- [Guida di Tableau Cloud](https://help.tableau.com/current/online/it-it/tableau-online-home.htm)
- [Tableau Cloud: server Tableau MCP (in inglese)](https://tableau.github.io/tableau-mcp/docs/intro)
- [Guida di Salesforce: Tableau](https://help.salesforce.com/s/articleView?id=analytics.tableau.htm&type=5)