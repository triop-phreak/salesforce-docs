---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 927848acc9cd78ec6165189870bb62d85259f1928103e77e1b3fa734cea6d7f7
title: Procedure consigliate di Tableau Agent
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/web_author_einstein_best_practice.md
canonical_url: https://help.tableau.com/current/online/it-it/web_author_einstein_best_practice.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cce1c352fca1a93dcae5deac063111cb3b9e6278ae9fcef1c85a575adad19e6b
description: Frequently asked questions about using Tableau Agent.
products:
  - Data Cloud
---
[Passa al contenuto principale](#main-content)

# Procedure consigliate di Tableau Agent

Tableau Agent fa del suo meglio per comprendere l’intento delle tue domande, nonché il contesto dei tuoi dati e della tua attività,ma senza dati ottimizzati per l’intelligenza artificiale, Tableau Agent può sbagliare.

Questo articolo descrive alcuni passaggi che puoi eseguire per assicurarti i migliori risultati da Tableau Agent.

## Informazioni generali

### Usa dati puliti e ben modellati

I dati disordinati sono difficili da analizzare e Tableau Agent si concentra sull’analisi, non sulla pulizia e la preparazione dei tuoi dati.

- **Sì**: Pulire e mettere in ordine i dati prima dell’analisi.Prova a utilizzare [Tableau Agent in Tableau Prep](https://help.tableau.com/current/prep/it-it/prep_einstein.htm) per pulire i dati.
    - **No**: Aspettarsi che un agente di analisi si occupi della preparazione dei dati.
- **Sì**: Usare le relazioni nella modellazione dei dati.
    - **No**: Usare combinazioni di dati.Tableau Agent non comprende le combinazioni e può essere utilizzato solo con l’origine dati primaria.
- **Sì**: Usare origini dati certificate e aggiornarle per il consumo con l’IA.
- **Sì**: Nascondere i campi non necessari.Se non servono all’utente per creare una visualizzazione, l’agente non deve vederli.

### Usa nomi e descrizioni chiari per i campi

Tableau Agent non comprende i dati allo stesso modo degli esseri umani.Senza nomi e descrizioni appropriati, Tableau Agent potrebbe interpretare erroneamente un campo o non sapere esattamente su quale campo eseguire una query.Evita qualsiasi congettura sul ruolo dei dati all’interno dell’analisi.

- **Sì**: Usare nomi campo univoci, descrittivi e completi.
    - **No**: Mantenere il nome campo “Età” quando potrebbe essere “Età del caso alla chiusura”
    - **No**: Mantenere abbreviazioni o campi ambigui come “P\_ID” o “Nome”
    - **No**: Utilizzare nomi campo duplicati o troppo simili,ad esempio, “Regione1”, “Regione1\_copia”.Utilizza un nome distinto per ogni campo oppure nascondi i duplicati se non sono necessari per l’analisi.
- **Sì**: Fornire una descrizione che spieghi la natura del campo.
- **Sì**: Includere il contesto aziendale e i sinonimi previsti.
    - **No**: Presupporre che tutti gli utenti facciano sempre riferimento al campo con il suo nome ufficiale
- **Sì**: Descrivere come il campo viene in genere utilizzato nell’analisi e in che modo differisce da campi simili.
    - **No**: Copiare e incollare le descrizioni in campi simili
- **Sì**: Mantenere le descrizioni per i campi Salesforce standard.
- **Sì**: Documentare qualsiasi logica aziendale o anomalia dei dati particolare (ad esempio come interpretare i valori Null o quando utilizzare “Data fattura” anziché “Data acquisto”).

### Creare preferenze di business

_Si applica solo a Tableau Agent nelle dashboard nella funzionalità Domande e risposte sulla dashboard_

Per integrare in Tableau Agent le informazioni aziendali dell’organizzazione, puoi definire preferenze di business.Le preferenze di business possono includere elementi quali regole, terminologia e logica di business a livello di organizzazione, ad esempio la definizione degli anni fiscali o delle soglie delle scorte.

A partire dalla versione 2026.3, Tableau Agent nelle dashboard può integrarsi con Tableau Knowledge per inserire preferenze di business globali.Tableau Knowledge è una soluzione di gestione delle informazioni aziendali che aiuta gli agenti di intelligenza artificiale a comprendere i dati e il contesto aziendale della tua organizzazione connettendo contenuti di Tableau Cloud e informazioni aziendali in grafici delle conoscenze live.Per maggiori informazioni, consulta [Informazioni su Tableau Knowledge](https://help.tableau.com/current/online/it-it/tableau_knowledge_about.htm).

Le preferenze di business possono essere configurate a due livelli:

- **Preferenze di business globali** (definite in Tableau Knowledge):
    
    - Impostate a livello globale in un intero grafico delle conoscenze in Tableau Knowledge.
    - Tableau Agent utilizza le preferenze globali per rispondere alle domande degli utenti elaborate attraverso le funzionalità per l’utilizzo del linguaggio naturale, se la cartella di lavoro è inclusa come nodo nel grafico delle conoscenze e questo è il grafico predefinito.
        
        **Nota**: le preferenze globali impostate in Tableau Knowledge vengono applicate durante la valutazione delle query, ma non vengono visualizzate quando richiedi o esamini l’elenco delle preferenze di business direttamente da Tableau Agent in Domande e risposte sulla dashboard.Tableau Knowledge deve essere attivato nelle impostazioni del sito.Tableau Knowledge è disponibile solo in Tableau Cloud.Per maggiori informazioni, consulta [Attivare l’intelligenza artificiale nel tuo sito Tableau Cloud](https://help.tableau.com/current/online/it-it/setup_tabAI_site_setting.htm).

- **Preferenze di business a livello di cartella di lavoro** (configurate nelle impostazioni della cartella di lavoro o della dashboard):
    
    - Caricate o aggiunte direttamente a una cartella di lavoro in Tableau.
    - Tableau Agent utilizza queste preferenze per rispondere alle query degli utenti per le dashboard in questa cartella di lavoro.
    - Le preferenze di business di una cartella di lavoro vengono visualizzate quando richiedi o esamini l’elenco delle preferenze per tale cartella di lavoro.
    - Tableau Knowledge acquisisce automaticamente le preferenze di business della cartella di lavoro al momento della pubblicazione e le associa al nodo della cartella di lavoro, se questo è incluso nel grafico delle conoscenze.
    - Se richiedi un elenco delle preferenze di business utilizzando Tableau Agent in Domande e risposte sulla dashboard, Tableau Agent restituirà solo le preferenze di business a livello di cartella di lavoro.

Per maggiori informazioni, consulta [Migliorare la qualità delle risposte per Domande e risposte sulla dashboard](https://help.tableau.com/current/pro/desktop/it-it/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A).

Quando crei il file delle preferenze di business, attieniti a queste linee guida:

- **Sì**: creare singole preferenze chiare e concise, identificate con un “#” all’inizio di ogni voce.Tableau Agent legge questa riga come separatore tra le preferenze.Puoi inserire una o più righe aggiuntive all’interno di questo separatore per spiegare ulteriormente la preferenza di business.
    
    Esempio:
    
    \# I ricavi sono in USD
    
    Formatta con $ e utilizza la virgola come separatore delle migliaia.Non includere i centesimi.
    
    - **No**: creare preferenze di business a livello di cartella di lavoro in conflitto con le preferenze di business globali definite in Tableau Knowledge.
        
        Quando risponde alle domande, Tableau Agent può fare riferimento sia alle preferenze di business globali sia alle preferenze di business a livello di cartella di lavoro.Preferenze di business in conflitto possono confondere Tableau Agent.
        
        **Nota**: questo vale solo se utilizzi Tableau Knowledge e la cartella di lavoro è inclusa come nodo nel grafico delle conoscenze.
    - **No**: Includere più di 50 preferenze o più di 8.000 caratteri.
        
        **Nota**: il limite di 8.000 caratteri inizia dall’intestazione della prima preferenza valida e include gli spazi (front matter escluso).Se un file supera gli 8.000 caratteri, le preferenze vengono caricate in ordine fino a tale limite.Inoltre, la dimensione totale del file (incluso il front matter) non può superare i 500 KB.
    - **No**: Includere istruzioni complesse.Suddividile invece in preferenze semplici e distinte.
- **Sì**: Fare direttamente riferimento ai nomi esatti dei campi o ai campi calcolati nell’origine dati per chiarire a quali campi si applica la tua preferenza di business.
    
    - **No**: Utilizzare riferimenti ai campi vaghi o ambigui che costringono Tableau Agent a indovinare a quale campo o metrica ti riferisci.
- **Sì**: Creare campi calcolati direttamente nell’origine dati prima di scrivere le preferenze, quindi fare riferimento a tali campi calcolati nelle istruzioni.
    
    - **No**: Scrivere nelle preferenze di business regole che richiedono a Tableau Agent di eseguire calcoli matematici di base o di definire formule in più passaggi al volo,ad esempio “Moltiplica le percentuali per 100”.
- **Sì**: Includere linee guida specifiche per il dominio e terminologia univoca per la tua organizzazione,ad esempio “Quando si fa riferimento alle opportunità, TPS è l’abbreviazione di vendite totali del prodotto”, o informazioni non incluse nello schema del tuo modello semantico.
    
    - **No**: Includere informazioni sull’attività di carattere generale.Tableau Agent ha bisogno di informazioni specifiche su come interpretare o visualizzare i dati.

I seguenti tipi di preferenze di business non sono attualmente supportati:

- **Non utilizzabile con l’intelligenza artificiale**: argomenti o domande da escludere,ad esempio, “Non rispondere a domande sullo stipendio”.
- **Formattazione visiva**: ad esempio “Utilizza un grafico a linee per visualizzare Vendite nel tempo”.
- **Struttura della risposta del modello LLM**: ad esempio “Quando rispondi, non mostrare una visualizzazione” oppure “A ogni risposta, prima dì Grazie all’utente, quindi mostra la risposta e infine termina con Arrivederci”.

### Predefinisci i campi calcolati

Sebbene Tableau Agent possa creare calcoli da prompt in linguaggio naturale, se un utente richiede un calcolo in modo non corretto o vago, il risultato può essere un calcolo errato.

- **Sì**: Creare in anticipo tutti i calcoli comuni in modo da garantire coerenza e accuratezza.

### Specifica le proprietà dei campi

L’agente considera le proprietà dei campi come limiti di azione di analisi.Le proprietà predefinite o configurate in modo errato possono portare a risultati di analisi scadenti.

- **Sì**: Verificare il ruolo (dimensioni e misure) e i tipi di dati (ad esempio data, numerico, booleano) dei campi.
    - **No**: Lasciare un campo, ad esempio CAP, come campo numerico (misura) se deve essere considerato come attributo (dimensione).
    - **No**: Memorizzare le date come testo.
- **Sì**: Impostare un’aggregazione predefinita.
    - **No**: Presupporre che l’utente o l’agente sappia di dover utilizzare la media anziché la somma con “prezzo unitario”

## Elenco di controllo per la preparazione all’IA

Utilizza questo elenco di controllo per implementare le procedure consigliate nella preparazione dell’origine dati pubblicata e delle cartelle di lavoro per il consumo con l’IA.

**Struttura del modello**

![Casella di controllo](/tableau/current/it-it/online/it-it/Img/tab_gai_best_practice_checkbox.png "tab_gai")Dati puliti

![Casella di controllo](/tableau/current/it-it/online/it-it/Img/tab_gai_best_practice_checkbox.png "tab_gai")Preferenze di business (.md o .txt) caricate nella cartella di lavoro con regole chiare che descrivono una logica di dominio univoca. Preferenze di business globali definite se è utilizzato Tableau Knowledge.

**Nota**: le preferenze di business sono attualmente utilizzate solo da Tableau Agent nelle dashboard, in Domande e risposte sulla dashboard.

![Casella di controllo](/tableau/current/it-it/online/it-it/Img/tab_gai_best_practice_checkbox.png "tab_gai")Uso di relazioni nella modellazione dei dati

![Casella di controllo](/tableau/current/it-it/online/it-it/Img/tab_gai_best_practice_checkbox.png "tab_gai")Nessuna combinazione di dati

**Campi**

![Casella di controllo](/tableau/current/it-it/online/it-it/Img/tab_gai_best_practice_checkbox.png "tab_gai")Nomi campo specifici e contestuali

![Casella di controllo](/tableau/current/it-it/online/it-it/Img/tab_gai_best_practice_checkbox.png "tab_gai")Descrizioni utili e differenziate per tutti i campi

![Casella di controllo](/tableau/current/it-it/online/it-it/Img/tab_gai_best_practice_checkbox.png "tab_gai")Campi non necessari nascosti

![Casella di controllo](/tableau/current/it-it/online/it-it/Img/tab_gai_best_practice_checkbox.png "tab_gai")Calcoli comuni o previsti già presenti

![Casella di controllo](/tableau/current/it-it/online/it-it/Img/tab_gai_best_practice_checkbox.png "tab_gai")Campi con proprietà corrette: ruolo, tipo di dati, aggregazione predefinita