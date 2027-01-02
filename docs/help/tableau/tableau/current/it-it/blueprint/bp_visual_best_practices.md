---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5fd11ea6c4fd5218c138194f4252227409573ccf4604ad004e9417f07e413a35
title: Procedure consigliate visive
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/blueprint/bp_visual_best_practices.md
canonical_url: https://help.tableau.com/current/blueprint/it-it/bp_visual_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8129834e7cfe23621cc4cdbdeaa98431b8a148794c50a9ef19c7062607d1a3b4
description: Blueprint visual best practices for chart choice, layout, color, titles, and tooltips that drive action.
---
[Passa al contenuto principale](#main-content)

# Procedure consigliate visive

> [!TIP]
> 
> Questo contenuto fa parte di Tableau Blueprint, un framework di valutazione della maturità che ti consente di approfondire e migliorare l’utilizzo dei dati nella tua organizzazione per aumentarne un impatto. Per iniziare il tuo percorso, esegui la [valutazione](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment) (in inglese).

Le procedure consigliate visive per le visualizzazioni sono fondamentali per sviluppare visualizzazioni informative, capaci di spingere le persone ad agire. Una dashboard ha successo se le persone possono usarla facilmente per ottenere risposte. Persino una dashboard bellissima con un’interessante origine dati può risultare inutile se il pubblico di destinazione non riesce a usarla per trovare le informazioni che cerca.

Devi ragionare non solo come un analista ma anche come un progettista e un consumatore. Le dashboard devono contenere elementi interattivi individuabili e prevedibili, oltre ad avere un layout logico e ragionevole e un design semplificato che agevoli le decisioni complesse. È importante non dare per scontato che le persone sappiano automaticamente cosa occorre per comunicare in modo chiaro ed efficace con i dati. Ecco i link ad alcuni whitepaper da condividere sulla intranet di abilitazione:

- [Guida all’analisi visiva (in inglese)](https://www.tableau.com/it-it/learn/whitepapers/tableau-visual-guidebook)
- [Qual è il grafico o il diagramma adatto alle tue esigenze?](https://www.tableau.com/it-it/learn/whitepapers/which-chart-or-graph-is-right-for-you)
- [Da abbastanza buono a ottimo (in inglese)](https://www.tableau.com/it-it/learn/whitepapers/good-enough-great-quick-guide-better-data-visualizations)
- [Progettazione di cartelle di lavoro efficienti](https://www.tableau.com/it-it/learn/whitepapers/designing-efficient-workbooks)

Nell’appendice puoi trovare una bibliografia di autorevoli esperti di visualizzazione dei dati. Aggiungendo questi whitepaper e questi libri alle risorse della tua community di analisi puoi favorire una comprensione e un’interiorizzazione più approfondite delle procedure consigliate visive.

## Destinatari

Le migliori visualizzazioni hanno un obiettivo chiaro e sono adatte al pubblico al quale sono destinate. È importante essere consapevoli di cosa si vuole comunicare e considerare a chi lo si comunica. I destinatari conoscono benissimo questo argomento o si tratterà di qualcosa di nuovo, per loro? che tipo di suggerimenti gli servono. Porsi queste domande prima di iniziare la progettazione ti aiuterà a creare una dashboard di successo. Ad esempio, a un pubblico di dirigenti potresti presentare dati aggregati a livello di riepilogo e KPI anziché le transazioni a livello di riga.

## Contesto

Verifica che le tue viste includano il contesto. Titoli, didascalie, unità di misura e commenti aiutano tutti a capire meglio la vista dati. Cerca sempre di raccontare storie con i tuoi dati e le tue immagini. Tieni presente che per una storia avvincente non bastano semplicemente i dati e tieni in considerazione quanto segue:

- Cura l’estetica e non dimenticare che ciò che è efficace spesso ha effetto sulle emozioni. In altre parole, una vista efficace può generare una reazione emotiva e una comunicazione autentica per il tuo pubblico.
- Verifica che le tue viste siano stilisticamente coerenti ed esteticamente gradevoli. Le tue viste ti rappresentano e svelano ciò che ti interessa.
- Utilizza elementi interattivi che consentono ai destinatari di manipolare i dati, porre domande e rispondere, arrivare da soli ai risultati. Tutto questo contribuisce a rafforzare la fiducia nei tuoi dati.
- Rendi le tue viste vivaci e indimenticabili. Presta attenzione alla struttura e al contesto.

## Scelta del grafico

La [scelta del grafico](https://www.tableau.com/it-it/learn/whitepapers/which-chart-or-graph-is-right-for-you) dipenderà dalla domanda a cui cerchi di rispondere o da un’informazione dettagliata specifica che desideri comunicare. Serve quasi sempre un compromesso, con diversi tipi di grafici che presentano vantaggi e svantaggi. Devi chiederti sempre se il tipo di grafico che hai scelto trasmette il tuo messaggio nel modo migliore e se saprà essere facilmente compreso dal pubblico. Questa tabella spiega i tipi di grafici nel pannello Mostra di Tableau e indica quando utilizzarli. Puoi pubblicarla nella tua intranet di abilitazione per formare i nuovi utenti.

<table class="table--plain"><thead><tr><th><p>Grafico</p></th><th><p>Descrizione</p></th></tr></thead><tbody><tr><td><p><img src="https://help.tableau.com/current/blueprint/it-it/Img/bp_visual_best_practices.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Grafico a linee con tre linee."></p></td><td><p><b>Linea:</b> visualizza le tendenze dei dati nel tempo.</p><p>Esempi: variazione del prezzo delle azioni in un periodo di cinque anni, visualizzazioni della pagina di un sito Web nell’arco di un mese, aumento dei ricavi per trimestre.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/it-it/Img/bp_visual_best_practices_1.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Grafico a barre con quattro barre."></p></td><td><p><b>Barra:</b> confronta i dati di diverse categorie.</p><p>Esempi: la quantità di magliette di diverse taglie, il traffico del sito Web per sito di origine, la percentuale di spesa per reparto.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/it-it/Img/bp_visual_best_practices_2.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Mappa termica con riquadri verdi e arancioni di varie dimensioni."></p></td><td><p><b>Mappa termica:</b> mostra la relazione tra due fattori.</p><p>Esempi: analisi della segmentazione del mercato di destinazione, adozione di un prodotto in diverse regioni, potenziali clienti per un singolo rappresentante commerciale.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/it-it/Img/bp_visual_best_practices_3.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Mappa termica con tre righe e due colonne."></p></td><td><p><b>Tabella evidenziata:</b> fornisce informazioni dettagliate sulle mappe termiche.</p><p>Esempi: percentuale di un mercato per diversi segmenti, dati di vendita per rappresentante in una regione specifica, popolazione delle città in anni diversi.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/it-it/Img/bp_visual_best_practices_4.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Mappa termica con riquadri azzurri e rossi di varie dimensioni."></p></td><td><p><b>Diagramma ad albero:</b> mostra i dati gerarchici come una proporzione del totale.</p><p>Esempi: uso dell’archiviazione tra più computer, gestione del numero e delle priorità dei casi di assistenza tecnica, confronto dei bilanci fiscali tra anni diversi.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/it-it/Img/bp_visual_best_practices_5.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Griglia con rettangoli rossi e arancioni di varie dimensioni."></p></td><td><p><b>Gantt:</b> mostra la durata nel tempo.</p><p>Esempi: cronologia di un progetto, durata utile di un macchinario, disponibilità dei giocatori in una squadra.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/it-it/Img/bp_visual_best_practices_6.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Grafico a barre con tre barre."></p></td><td><p><b>Bullet:</b> valuta le prestazioni di una metrica rispetto a un obiettivo.</p><p>Esempi: valutazione di una quota di vendite, spesa effettiva rispetto al budget, spettro della prestazione (ottima/buona/scarsa).<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/it-it/Img/bp_visual_best_practices_7.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Grafico a dispersione con segni a forma di croce e di cerchio."></p></td><td><p><b>Grafico a dispersione:</b> consente di esaminare la relazione tra diverse variabili.</p><p>Esempi: la probabilità dei maschi rispetto a quella delle femmine di sviluppare un cancro ai polmoni a diverse età, gli schemi di acquisto di smartphone tra utenti pionieri e ritardatari, le spese di spedizione di diverse categorie di prodotti per regioni differenti.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/it-it/Img/bp_visual_best_practices_8.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Grafico a barre che mostra una curva a campana."></p></td><td><p><b>Istogramma:</b> per comprendere la distribuzione dei dati.</p><p>Esempi: il numero di clienti per dimensione dell’azienda, i risultati degli studenti a un esame, la frequenza di un difetto di un prodotto.</p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/it-it/Img/bp_visual_best_practices_9.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Mappa del mondo con contrassegni rossi e rosa."></p></td><td><p><b>Mappa simboli:</b> utilizzata per i totali anziché per i tassi. Presta attenzione: le differenze piccole saranno poco visibili.</p><p>Esempi: numero di clienti in diverse aree geografiche.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/it-it/Img/bp_visual_best_practices_10.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Mappa ad aree con regioni rosse e rosa."></p></td><td><p><b>Mappa ad area:</b> utilizzata per i tassi anziché per i totali. Usa una geografia di base sensata.</p><p>Esempi: tassi di utilizzo di Internet in alcune aree geografiche, prezzi delle case in quartieri diversi.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/it-it/Img/bp_visual_best_practices_11.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Diagramma a scatola e baffi."></p></td><td><p><b>Diagramma a scatola e baffi:</b> mostra la distribuzione di un insieme di dati.</p><p>Esempi: capire i dati a colpo d’occhio, valutare la distribuzione asimmetrica dei dati verso un lato, individuare gli outlier.<br></p></td></tr></tbody></table>

## Layout

Il modo in cui il pubblico “legge” la dashboard è importante. Lo scopo della dashboard è contribuire a guidare l’occhio del lettore in più viste in modo coordinato e raccontare la storia di ogni informazione ricavata. La tua dashboard ha bisogno di un “flusso” sensato e di un layout logico per disporre diverse informazioni. Quanto migliore sarà il design della tua dashboard, tanto meglio gli utenti scopriranno cosa accade, perché e cosa è più importante. Considera il modo in cui guidi gli occhi degli utenti sulla dashboard. Stai indicando loro dove guardare dopo?

La teoria del design offre molti consigli su come ottenere buoni risultati. Il layout è un componente fondamentale nella progettazione di qualsiasi dashboard di successo. Ecco alcuni concetti da considerare quando crei le tue visualizzazioni:

- Layout a giornale o a Z: i contenuti più importanti si posizionano nella parte superiore o a sinistra della visualizzazione, perché gli utenti avanzano verso destra e verso il basso per trovare contenuti più specifici.
- Spazi bianchi: utilizza lo spazio negativo (aree vuote) e il riempimento per delineare le sezioni della visualizzazione; non utilizzare “linee di una griglia” spesse come accade nelle tabelle.
- Dimensioni: i contenuti più importanti (KPI, visualizzazioni di riepilogo e così via) devono essere più grandi degli altri elementi.
- Tipo di dispositivo: con delle dashboard specifiche per i diversi dispositivi puoi offrire un’esperienza di visualizzazione ottimale su computer fisso, portatile, tablet e telefono.

## Colore

Il colore è una delle caratteristiche estetiche più potenti, perché attira l’attenzione. È il primo elemento che notiamo e può immediatamente evidenziare approfondimenti specifici o contraddistinguere gli outlier, ma non è una risorsa di progettazione illimitata.

L’uso efficace del colore è fondamentale per creare visualizzazioni di dati di alta qualità: i diversi tipi di colore (avviso o evidenziazione), la creazione di tavolozze personalizzate e la coerenza sono aspetti fondamentali da integrare nei propri standard.

L’uso corretto del colore è importantissimo per elaborare storie basate sui dati coerenti e di grande impatto. I fattori essenziali da considerare per una dashboard di successo sono:

- Gestione delle scelte del colore: i colori principali, con cui si realizza la maggior parte del design, devono essere neutri. Utilizzando tecniche come le scale di grigi massimizzi le potenzialità di contrasto e di visibilità per i tuoi punti basati sui dati. I colori estesi (accenti, enfasi e avvisi) devono riflettere il tuo brand. Qualsiasi colore esteso dovrebbe essere usato con parsimonia, per attirare l’attenzione sui messaggi-chiave all’interno dei dati.
- Tipi di colore: occorre capire quando utilizzare motivi sequenziali, divergenti, categorici, di evidenziazione o di avviso.
- [Tavolozze personalizzate:](https://help.tableau.com/current/pro/desktop/it-it/formatting_create_custom_colors.htm) crea le tue tavolozze per dare un senso di uniformità e offri linee guida ai nuovi utenti.
- Coerenza: ricontrolla le tue visualizzazioni per verificare che a un colore (ad esempio, il rosso) non siano stati attribuiti più significati diversi. I colori simili e ripetuti possono implicare una relazione anche se in realtà non esiste.
- Accessibilità: ricorda di pensare agli utenti daltonici, nel processo di progettazione.

## Titoli e sottotitoli

I titoli offrono un modo semplice per rendere la tua dashboard più facile da capire per il pubblico. Aggiungi contesto con i sottotitoli, descrivendo come interagire con il foglio di lavoro o la dashboard. È un modo semplice ed efficace per facilitare la navigazione nella dashboard. In questo esempio la domanda attira l’attenzione del pubblico, poi suggerisce come rispondere utilizzando la dashboard.

![https://cdns.tblsft.com/sites/default/files/blog/4\_51.png](/tableau/current/it-it/blueprint/it-it/Img/bp_visual_best_practices_12.png)

Titolo e sottotitolo efficaci

Analogamente, modificando il titolo del filtro in qualcosa di più intuitivo, accompagnerai le persone che visualizzano nell’interazione con la dashboard.

![https://cdnl.tblsft.com/sites/default/files/blog/2\_114.png](/tableau/current/it-it/blueprint/it-it/Img/bp_changing_your_filter_215x89.png)

Esempio di filtro

## Informazioni

Le informazioni aiutano i destinatari a orientarsi evidenziando i dettagli importanti. In questo esempio la provincia e lo stato sono evidenziati con il grassetto e con un colore diverso; non è necessario suddividere ulteriormente il nostro grafico a dispersione. Aggiungiamo dimensioni e misure importanti e correlate nelle informazioni. In questo modo si risparmia spazio e la dashboard rimane ordinata, permettendo a chi visualizza di concentrarsi sulle informazioni anziché sull’interpretazione della visualizzazione.

![https://cdnl.tblsft.com/sites/default/files/blog/7\_25.png](/tableau/current/it-it/blueprint/it-it/Img/bp_changing_your_filter_1.png)

Informazioni efficaci

Se chi visualizza nota qualcosa di interessante nelle informazioni, può interagirvi direttamente e guardare come il resto della visualizzazione prende vita, evidenziando gli indicatori correlati e gli outlier.

![https://cdnl.tblsft.com/sites/default/files/blog/8\_20.png](/tableau/current/it-it/blueprint/it-it/Img/bp_viewer_notices.png)

## Caratteri

L’aspetto tipografico è importante. Si potrebbe cadere nella tentazione di utilizzare molti tipi e molte dimensioni di caratteri in una dashboard. È meglio evitarlo. Definisci invece una gerarchia chiara per gli elementi tipografici. In questo esempio troviamo un tipo di carattere di livello superiore, uno intermedio e uno di basso livello. Quello di livello intermedio è blu per richiamare l’attenzione di chi visualizza. Il colore attira l’attenzione sul livello più importante (che non è necessariamente quello del carattere di livello superiore).

![Esempio di caratteri di livello superiore, intermedio e basso.](/tableau/current/it-it/blueprint/it-it/Img/bp_viewer_notices_1_422x279.png)

Caratteri di livello superiore, intermedio e basso (per concessione di The Big Book of Dashboards)

Non dimenticare di selezionare i caratteri in modo da rafforzare la gerarchia visiva all’interno della visualizzazione, attraverso dimensioni, grassetto, colore e tipo.

- Dimensioni: gli elementi più grandi trasmettono una sensazione di importanza, attirando l’attenzione. Conserva i tuoi caratteri più grandi per KPI, titoli e così via.
- Grassetto: gli elementi in grassetto trasmettono una sensazione di importanza, attirando l’attenzione. Puoi variare l’intensità del grassetto nella visualizzazione, insieme alle dimensioni. Ad esempio, il titolo e i KPI possono essere entrambi realizzati con caratteri da 24 pt, ma se i KPI sono in grassetto si distingueranno, così il pubblico si concentrerà prima su di loro.
- Colore: in generale è opportuno rimanere sulle tonalità del grigio e del nero per i titoli, il testo e i KPI. Puoi mettere in risalto i KPI ricorrendo ai colori ma devi bilanciare questa scelta con gli altri colori usati nella visualizzazione. I colori più scuri attireranno l’attenzione, quindi è opportuno che i titoli siano più chiari, affinché non distolgano l’attenzione.

## Dimensioni della dashboard

Per impostazione predefinita, le dashboard di Tableau sono configurate con dimensioni fisse. Se conservi questa impostazione, presta attenzione a costruire la visualizzazione nelle dimensioni in cui verrà visualizzata. Puoi anche impostare il parametro Dimensione su Automatica; in questo modo Tableau adatterà automaticamente le dimensioni generali di una visualizzazione alle dimensioni dello schermo. Ciò significa che, se progetti una dashboard in 1300 x 700 pixel, Tableau la ridimensionerà per i display più piccoli, e a volte questo si traduce in viste schiacciate o in barre di scorrimento. La funzione di dimensionamento Intervallo è utile per evitare che ciò si verifichi.

![Una dashboard mostra le impostazioni per le dimensioni minima e massima.](/tableau/current/it-it/blueprint/it-it/Img/bp_viewer_notices_2_163x265.png)

Intervallo di dimensioni della dashboard

Se utilizzi Tableau Desktop per creare dashboard, puoi inoltre progettare layout di dispositivi specifici, in modo che, ad esempio, sui tablet la dashboard contenga un insieme di viste e oggetti, mentre sui telefoni ne visualizzi un altro. Per i dettagli, consulta la sezione [Crea layout di dashboard per diversi tipi di dispositivi](https://help.tableau.com/current/pro/desktop/it-it/dashboards_dsd_create.htm).

## Interattività della dashboard

Quando progetti una dashboard, considera il pubblico di destinazione e il modo in cui gli comunicherai che può interagire con la dashboard. I più esperti sanno dove fare clic e come sperimentare, ma i nuovi utenti potrebbero non avere le conoscenze o la sicurezza per farlo. Il tuo compito è aiutarli a prendere queste decisioni in modo consapevole e non casuale.

È importante rendere evidente l’interattività per il tuo pubblico, anche creando sottotitoli per indicare di fare clic o passare il puntatore del mouse per ulteriori informazioni. Aggiungi interattività ai dati con filtri, informazioni e [azioni](https://help.tableau.com/current/pro/desktop/it-it/actions.htm). I filtri sono il modo più immediato per interagire con una dashboard. Gli utenti possono anche interagire con le visualizzazioni selezionando gli indicatori e passando il mouse per visualizzare le informazioni. Le azioni configurate possono rispondere con la navigazione e le modifiche alla vista. Questa tabella indica i modi per aggiungere interattività alle dashboard.

<table class="table--plain"><thead><tr><th><p>Tipo</p></th><th><p>Descrizione</p></th></tr></thead><tbody><tr><td><p>Evidenziare e azioni di evidenziazione</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Trova facilmente i dati che ti interessano, rimanendo nel contesto.</li><li style="list-style-type: disc;">Visualizza altri indicatori con attributi condivisi.</li><li style="list-style-type: disc;">Trova i dati correlati tra i fogli.</li></ul></td></tr><tr><td><p>Filtro e azioni di filtrazione</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Concentrati sui dati che vuoi analizzare.</li><li style="list-style-type: disc;">Controlla il contesto dei dati.</li><li style="list-style-type: disc;">Mostra i dati rilevanti e rimuovi quelli non necessari.</li></ul></td></tr><tr><td><p>Parametri</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Esplora scenari ipotetici.</li><li style="list-style-type: disc;">Personalizza le tue viste.</li><li style="list-style-type: disc;">Migliora la flessibilità della dashboard.</li></ul></td></tr><tr><td><p>Insiemi e azioni sugli insiemi</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Aggiorna in modo dinamico i componenti di un insieme.</li><li style="list-style-type: disc;">Confronta le parti con il tutto.</li><li style="list-style-type: disc;">Esegui il drill-down delle gerarchie.</li><li style="list-style-type: disc;">Aggiorna un calcolo interagendo con i dati.</li></ul></td></tr><tr><td><p>Informazioni</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Fornisci dettagli su richiesta.</li><li style="list-style-type: disc;">Realizza una dashboard minimalista.</li><li style="list-style-type: disc;">Inserisci una visualizzazione nelle informazioni.</li></ul></td></tr><tr><td><p>Azioni URL</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Integra contenuti esterni in una dashboard.</li><li style="list-style-type: disc;">Fornisci informazioni più approfondite su richiesta.</li><li style="list-style-type: disc;">Collega gli utenti ai siti Web.</li></ul></td></tr><tr><td><p>Navigazione nelle dashboard</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Accompagna gli utenti nella tua cartella di lavoro.</li><li style="list-style-type: disc;">Indirizza gli utenti ai contenuti aggiuntivi.</li></ul></td></tr></tbody></table>

Quando progetti una dashboard, stabilisci come e perché integrare l’interattività. Può essere utile porsi le seguenti domande:

- Perché chi visualizza deve interagire con la dashboard?
- Quali informazioni supplementari si potranno ottenere con l’interattività?

## Progetta pensando alle prestazioni

Parlando di [prestazioni](https://help.tableau.com/current/pro/desktop/it-it/performance_tips.htm) ci riferiamo alla velocità con cui puoi lavorare in Tableau. Può trattarsi della velocità di analisi dei dati, ad esempio se lavori in Tableau Desktop su un grande database aziendale molto lento, lavorando in tempo reale, quando si accede da remoto. Oppure può essere semplicemente la velocità di caricamento delle viste e delle dashboard a cui accedi sul computer, in Tableau Server o in Tableau Cloud.

Le prestazioni e l’efficienza devono essere considerate parte integrante del processo di progettazione, non fattori a cui pensare in seguito. La reattività è un importante fattore di successo per gli utenti finali nella visualizzazione di report e dashboard, quindi con cartelle di lavoro più veloci possibile renderai più felici gli utenti.

Sono diversi i fattori che rendono “efficiente” una cartella di lavoro. Alcuni sono tecnici, altri sono più orientati agli utenti, ma in generale si considera efficiente una cartella di lavoro quando è:

- Semplice: è facile creare la cartella di lavoro? Sarà facile da mantenere in futuro? Sfrutta i principi dell’analisi visiva per comunicare chiaramente il messaggio dell’autore e i dati?
- Flessibile: la cartella di lavoro può rispondere a più domande degli utenti o solo a una? Coinvolge l’utente in un’esperienza interattiva o crea semplicemente un rapporto statico?
- Veloce: la cartella di lavoro risponde abbastanza rapidamente agli utenti? Questo può riguardare il tempo di apertura, di aggiornamento o di risposta all’interazione. È una valutazione soggettiva, ma in generale vogliamo cartelle di lavoro che offrano una visualizzazione iniziale delle informazioni e reagiscano alle interazioni dell’utente in pochi secondi.

Le prestazioni di una dashboard dipendono da alcuni fattori:

- La progettazione visiva a livello di dashboard e foglio di lavoro, come ad esempio il numero di elementi e di punti dati, l’uso di filtri e azioni e così via.
- I calcoli, ad esempio il tipo di calcolo, l’area in cui viene eseguito il calcolo e così via.
- Le query, ad esempio la quantità di dati restituiti, l’impatto dell’SQL personalizzato e così via.
- Le connessioni ai dati e le origini dati sottostanti.
- Alcune differenze tra Tableau Desktop, Tableau Server e Tableau Cloud.
- Altri fattori ambientali, come la configurazione e la capacità dell’hardware per Tableau Server.

Per ulteriori informazioni, consulta la sezione [Progettare cartelle di lavoro efficienti](https://www.tableau.com/it-it/learn/whitepapers/designing-efficient-workbooks).

## Accessibilità

Per rendere le tue viste accessibili al maggior numero possibile di persone o se lavori in un ambiente soggetto ai requisiti della Sezione 508 delle leggi degli Stati Uniti o ad altre leggi e norme relative all’accessibilità, puoi utilizzare Tableau per creare viste dei dati conformi alle Linee guida per l’accessibilità dei contenuti Web (WCAG 2.0 AA). Questo comprende la creazione di viste accessibili agli utenti che utilizzano strumenti per la lettura dello schermo, tastiere braille, navigazione con la sola tastiera e così via. Fai riferimento alla sezione [Crea viste dei dati accessibili](https://help.tableau.com/current/pro/desktop/it-it/accessibility_overview.htm) per maggiori informazioni. Ulteriori risorse sono disponibili nel [post “FAQ: Accessibility”](https://community.tableau.com/s/question/0D54T00000C6nsjSAB/faq-accessibility) dei forum della community di Tableau.