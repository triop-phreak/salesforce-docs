---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8e2cc9288b4995b99fa6543741e769f0fbea414cbf811c98798ca7014a9a4bfd
title: Risorse organizzative
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/blueprint/bp_organizational_assets.md
canonical_url: https://help.tableau.com/current/blueprint/it-it/bp_organizational_assets.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dc8460e0d6f79656b5c812063ca18b95ff7290ba6660ba3e3cb030146c0a27f6
description: Blueprint guidance on creating organizational assets like style guides and templates to spread best practices.
---
[Passa al contenuto principale](#main-content)

# Risorse organizzative

> [!TIP]
> 
> Questo contenuto fa parte di Tableau Blueprint, un framework di valutazione della maturità che ti consente di approfondire e migliorare l’utilizzo dei dati nella tua organizzazione per aumentarne un impatto. Per iniziare il tuo percorso, esegui la [valutazione](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment) (in inglese).

Lo sviluppo di risorse organizzative, come una guida di stile, modelli di cartelle di lavoro con elementi preselezionati (caratteri, colori, spazio negativo e così via), aiuterà i tuoi utenti ad adottare le procedure consigliate per le visualizzazioni. È importante che i Creator e i Viewer capiscano cosa si intende per “bell’aspetto” e contemporaneamente abbiano un riferimento comune su come sviluppare, distribuire e consumare i contenuti nel modo migliore. I leader della tua community dovranno impegnarsi a diffondere ottimi contenuti nell’organizzazione e a condividere qualsiasi risorsa sulla [Rete intranet di abilitazione per Tableau](https://help.tableau.com/current/blueprint/it-it/bp_enablement_intranet.htm).

Proponendo agli utenti contenuti conosciuti si può accelerare notevolmente l’adozione. Inoltre puoi rafforzare la fiducia dei consumatori producendo contenuti riconoscibili come appartenenti a un marchio. I temi fondamentali da non dimenticare quando progetti il tuo standard sono il testo, il colore e la coerenza.

- Testo: l’utilizzo del testo non è limitato ai [caratteri personalizzati](https://help.tableau.com/current/pro/desktop/it-it/formatting_create_custom_fonts.htm), ma riguarda anche l’uso del testo e dei caratteri per migliorare l’analisi e lo storytelling al fine di agevolare il riconoscimento cognitivo dell’analisi.
- Colore: utilizza tavolozze di [colori personalizzati](https://help.tableau.com/current/pro/desktop/it-it/formatting_create_custom_colors.htm) e sfrutta le associazioni preesistenti per velocizzare l’analisi. Tieni in considerazione anche le procedure consigliate relative al daltonismo e limita la quantità di colori differenti in una dashboard. Se il tuo brand ha colori brillanti, usa una tavolozza di colori neutri, quindi con i colori del tuo marchio sottolinea elementi specifici in una dashboard anziché usarli come colori principali.
- Coerenza: coerenza non significa definire una serie di visualizzazioni o di dashboard identiche. Pensa a come proporre lo stesso look, lasciando spazio al design e alla creatività.

Prima di creare il tuo standard aziendale, tieni presente che non devi mai scendere a compromessi sull’efficienza delle analisi per favorire elementi di design o stilistici. Anche se alcuni elementi di design possono effettivamente aumentare il valore dell’analisi, evita di creare qualcosa che abbia un bell’aspetto a scapito delle prestazioni o della funzionalità.

## Guida di stile visuale

I tuoi utenti sanno com’è fatta una bella dashboard? Pubblicando una Guida di stile visuale fornirai loro un vantaggio nella progettazione, oltre a una guida su come distinguere tra contenuti ad hoc e certificati, come scegliere caratteri e colori del brand e altre opzioni di formattazione. Questa guida di stile può essere un documento o una cartella di lavoro di Tableau.

## Modello di layout delle dashboard

I modelli di layout delle dashboard aiutano i creatori ad assemblare delle dashboard ordinate aggiungendo i singoli fogli in contenitori di layout predefiniti. Puoi scaricare degli [esempi di layout delle dashboard](https://public.tableau.com/views/SampleDashboardLayouts/LayoutContainerTemplatewithLeftPanel?:embed=y&:display_count=yes) da Tableau Public e personalizzarli con il tuo logo e i tuoi colori.

![Modello di layout della dashboard di Tableau con due sezioni etichettate “Lato sinistro del contenitore di layout” e “Lato destro del contenitore di layout”.](/tableau/current/it-it/blueprint/it-it/Img/bp_organizational_assets.png)

Layout della dashboard

## Checklist per la revisione della dashboard

Non distribuiresti documenti agli stakeholder prima di aver completato adeguati processi di controllo, revisione e rilascio, vero? Le dashboard non fanno eccezione. Le dashboard devono essere riviste e convalidate prima di poterle promuovere e certificare.

La prima persona che convalida i contenuti è il loro autore. Gli autori devono anche chiedere un feedback al pubblico di destinazione. Si può ricorrere a un gruppo di feedback informale o condividere un collegamento alla cartella di lavoro e chiedere di fornire commenti. Nessuna dashboard è perfetta al primo tentativo. Il tempo e la collaborazione sono l’ideale per raffinare la rappresentazione dei tuoi dati. Le opinioni degli altri ti offriranno nuove prospettive. Considera quanto segue:

- Che tipo di mezzi formali o informali occorrono per acquisire dei feedback?
- Come incoraggiare una conversazione costruttiva?
- È stato dedicato il tempo necessario all’acquisizione di feedback, ai miglioramenti e alle iterazioni?

Crea una checklist per la dashboard, per aiutare gli utenti ad applicare le procedure consigliate per le visualizzazioni e ad adottare un design coerente con una guida di stile. Ogni creatore di contenuti dovrà applicare la checklist degli standard organizzativi al proprio lavoro, prima di condividerlo con gli altri.

Anche gli amministratori dei dati devono avere un ruolo nel garantire la correttezza ed esaminare le origini dati incorporate valutandone le potenzialità per la pubblicazione e la certificazione. Oltre a confermare la correttezza dei dati e dei calcoli, la convalida dei contenuti deve prevedere una revisione del branding, del layout, della formattazione, delle prestazioni, dei filtri, delle azioni della dashboard e del comportamento nei casi limite, da parte dell’amministratore del sito o del responsabile del progetto.

## Checklist per i metadati

La checklist relativa ai metadati, qui di seguito, mostra le procedure consigliate per curare un’origine dati pubblicata, come descritto nella sezione [Governance di Tableau](https://help.tableau.com/current/blueprint/it-it/bp_governance.htm). Definendo degli standard per i dati mediante la checklist, l’azienda avrà accesso ai dati in modalità self-service, regolata, facile da capire e da usare. Prima di creare un’estrazione o un’origine dati pubblicata in Tableau, esamina e applica la seguente checklist al modello dei metadati:

- Convalida il modello di dati
- Filtra e dimensiona correttamente per l’analisi da svolgere
- Utilizza convenzioni di denominazione standard e intuitive
- Aggiungi sinonimi dei campi e suggerimenti personalizzati per Chiedilo ai dati
- Crea gerarchie (percorsi di approfondimento)
- Definisci i tipi di dati
- Applica la formattazione (date, numeri)
- Imposta la data di inizio dell’esercizio fiscale, se applicabile
- Aggiungi nuovi calcoli
- Rimuovi i calcoli duplicati o di prova
- Inserisci le descrizioni dei campi come commenti
- Aggrega al massimo livello
- Nascondi i campi inutilizzati

## Linee guida per la presentazione

L’ultima fase dell’analisi dei dati consiste nel ricavare le informazioni e nel comunicarle agli altri. Indipendentemente dal livello di competenza nel campo dei dati, tutti dovrebbero essere in grado di mostrare una dashboard e di articolare chiaramente un messaggio basato sui dati in una riunione o in una presentazione. La progettazione dei grafici destinati alla presentazione richiede delle considerazioni speciali, perché un grafico complesso che trovi chiaro e funzionale sullo schermo del tuo portatile non lo sarà altrettanto in una presentazione.

Quando condividi alcune informazioni, considera l’obiettivo fondamentale del grafico. Qual è il messaggio principale? Nell’esempio che segue, i grafici mostrano i casi di malaria in Zambia dopo il lavoro svolto dall’ONG PATH. Il messaggio fondamentale è che i casi di malattia si sono ridotti del 93%: come vedi è indicato chiaramente nella diapositiva.

![Grafico a linee che mostra una diminuzione del 93% dei casi di malaria.](/tableau/current/it-it/blueprint/it-it/Img/bp_organizational_assets_1_480x269.png)

Conclusione dichiarata con la visualizzazione

Pensa a quanto tempo il grafico rimarrà sullo schermo. Tu conosci a fondo il grafico, ma il tuo pubblico lo vedrà per la prima volta. Se vuoi mostrare un grafico complesso, devi dedicare un certo tempo a spiegarlo. L’esempio della malaria, qui sopra, si comprende in pochi istanti grazie al fatto che la conclusione è visualizzata e dichiarata. Una buona regola empirica è questa: un grafico deve essere comprensibile per il pubblico in meno della metà del tempo per il quale rimane sullo schermo.

Il pubblico deve poter leggere le parti importanti del tuo grafico. Il carattere predefinito è molto piccolo, perché è pensato per computer portatile o un monitor. Queste dimensioni dei caratteri non sono adatte a schermi di grandi dimensioni. Ecco di seguito due versioni della stessa tabella. Nel grafico a destra i caratteri sono abbastanza grandi da essere leggibili da tutte le persone presenti in sala.  

![Due grafici a linee formattati in modo diverso per mostrare l’impatto dell’incorporazione della legenda nella visualizzazione.](/tableau/current/it-it/blueprint/it-it/Img/bp_organizational_assets_2_636x251.png)

Legenda incorporata nella visualizzazione

Il colore deve essere usato con grande cura, per evidenziare il messaggio. Immagina di monitorare i clienti per ogni giorno della settimana e di voler evidenziare che nei weekend si registra un numero molto minore di clienti rispetto ai giorni feriali. Il grafico a sinistra (in basso) trasmette questo messaggio in modo più efficace. Con una combinazione di colori semplice, offre l’informazione in modo molto più chiaro di quello a destra.

![Due grafici a barre formattati in modo diverso per mostrare l’impatto dell’utilizzo del colore per dare enfasi.](/tableau/current/it-it/blueprint/it-it/Img/bp_organizational_assets_3_624x208.png)

Colore usato per dare enfasi vs. troppo colore

Prima di presentare le tuo informazioni nei grafici, considera quanto segue:

- Hai aggiunto delle conclusioni dichiarate per raccontare la storia dietro i dati?
- I caratteri sono leggibili anche dal fondo della sala in cui presenterai il grafico?
- Il colore viene utilizzato per evidenziare il messaggio o come decorazione?
- Il grafico è abbastanza semplice da essere comprensibile nel tempo durante il quale rimarrà sullo schermo?

L’insegnamento principale qui consiste nel capire che una dashboard o un grafico di analisi complesso realizzati per lo schermo di un portatile non si rivelano quasi mai appropriati per condividere informazioni in una riunione o una presentazione.