---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f83a8068b94b36f817c53c9b08ec1949cfae986cc27e14af4a5cccdb01b2a07e
title: Best practice per la progettazione di viste accessibili
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/accessibility_best_practice.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/accessibility_best_practice.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 755384970f6bb5b09ce761ae9faa35a8b8d6d00395246cbf08dd8065c275280d
description: Design guidelines for building WCAG 2.2 AA-compliant Tableau views using color, titles, captions, and layout.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Best practice per la progettazione di viste accessibili

Hai creato un’ottima vista e desideri renderla più accessibile in modo che tutti gli utenti possano osservare e comprendere i dati creati.

Tableau supporta diversi controlli per la creazione di viste accessibili. Questi controlli sono conformi ai requisiti della Sezione 508 degli Stati Uniti e alle Linee guida per l’accessibilità dei contenuti Web (WCAG 2.2 AA). Assicurati che i contenuti condivisi da Tableau Cloud o Tableau Server seguano i passaggi indicati in [Authoring delle viste per l’accessibilità](https://help.tableau.com/current/public/desktop/it-it/accessibility_create_view.htm) e siano conformi ai seguenti principi WCAG 2.2 AA:

- **Percepibile**: le informazioni e le componenti dell’interfaccia utente devono essere presentati agli utenti in modo che possano essere percepiti. Prendi in considerazione di includere le alternative di testo e i modi alternativi per presentare il contenuto.
- **Utilizzabile**: le componenti dell’interfaccia utente e la navigazione devono essere accessibili agli utenti dai diversi dispositivi o dai metodi che utilizzano per interagire con la vista.
- **Comprensibile**: le informazioni presentate nella vista devono essere comprensibili per gli utenti, ad esempio utilizzando nomi ed etichette chiaramente distinguibili per i diversi elementi mostrati nella vista.

Segui le procedure consigliate descritte in questo articolo e in [Authoring delle viste per l’accessibilità](https://help.tableau.com/current/public/desktop/it-it/accessibility_create_view.htm) per creare viste accessibili a tutti gli utenti quando vengono pubblicate in Tableau Server o Tableau Cloud.

## Resta sul semplice

**Principio WCAG 2.1 AA:** comprensibile

Potresti avere molte informazioni che vuoi comunicare con la tua vista. Tuttavia, le viste dense possono essere difficili da comprendere o da esplorare con un’utilità per la lettura dello schermo o una tastiera. Utilizza le seguenti linee guida per comunicare tutto ciò che vuoi senza travolgere gli utenti con una vista sovraffollata.

- Aggrega i tuoi dati quando possibile per ridurre il numero di indicatori mostrati. Inoltre, mostrare più di 1.000 indicatori nella vista può portare a un rendering della vista da parte del server anziché del browser e le viste con rendering sul lato server non sono ancora supportate per l’allineamento alle linee guida WCAG.
    
    Gli utenti possono accedere anche alla pagina Visualizza dati (abilitata per impostazione predefinita) per rivedere i dati sottostanti degli indicatori o per scaricare i dati da tale pagina in un’applicazione accessibile per visualizzarla.
    
    **Esempio**: questo esempio mostra due diverse viste del grafico a barre per illustrare la differenza tra una vista dettagliata e aggregata.
    
    <table><tbody><tr><th style="text-align: left;">Non facilmente accessibile: troppi indicatori</th><th style="text-align: left;">Più accessibile: vista aggregata</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/notaccessible_5000marks.png" alt="Grafico a colonne con 5.000 indicatori"></td><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/accessibilitycompliant_aggregated.png" alt="Grafico a colonne con etichette di testo e meno indicatori"></td></tr><tr><td><ul><li><p>Questa quantità di dettagli rende la vista più difficile da capire.</p></li><li><p>La vista mostra oltre 5.000 indicatori e non include abbastanza testo per indicare cosa rappresentano i vari indicatori.</p></li><li><p>È troppo difficile da usare per gli utenti che hanno bisogno di utilità per la lettura dello schermo.</p></li></ul></td><td><ul><li><p>Questo esempio mostra la stessa vista con i dati aggregati a un livello superiore.</p></li><li><p>I punti dati chiave sono ancora inclusi, ma sono ora più facili da leggere e comprendere.</p></li><li><p>Il numero di indicatori è ridotto da oltre 5.000 a circa 20.</p></li><li><p>Gli utenti possono ancora leggere i dettagli sottostanti degli indicatori facendo attenzione alla vista e quindi premere <span class="uicontrol">Invio</span> per aprire la pagina <span class="uicontrol">Visualizza dati</span>.</p></li></ul></td></tr></tbody></table>
- Prova a utilizzare elementi grafici semplici come grafici a barre o grafici a linee che consentono di utilizzare il testo, il colore e le forme per aggiungere più contesto alla vista.
- Limita il numero degli indicatori a quelli che enfatizzano i punti dati più importanti.

Per informazioni ed esempi su come creare questo tipo di vista, consulta [Resta sul semplice](https://help.tableau.com/current/public/desktop/it-it/accessibility_create_view.htm#SimpleAggregated) in [Authoring delle viste per l’accessibilità](https://help.tableau.com/current/public/desktop/it-it/accessibility_create_view.htm).

## Titoli e didascalie

**Principio WCAG 2.1 AA:** percepibile, comprensibile

Fornendo un buon testo descrittivo nei titoli e nelle didascalie puoi offrire il contesto agli utenti che utilizzano la tecnologia assistiva e puoi aiutarli a comprendere i dati nella vista. Utilizza le seguenti linee guida per adattare la natura visiva di Tableau per soddisfare le esigenze di tutti gli utenti.

- Pensa alle viste come supplemento al testo che usi per descriverle.
- Utilizza il testo nei titoli e nelle didascalie per descrivere le tue visualizzazioni e quello che stai mostrando.
- Utilizza un linguaggio semplice e facile da capire. Evita forme gergali, acronimi o abbreviazioni.
- Non includere parole come “immagine di” o “foto di” nelle descrizioni di testo, perché talvolta le utilità per la lettura dello schermo includono queste informazioni.
- Evita scritte tutte in maiuscolo (ad esempio nelle intestazioni o nei titoli) perché possono essere difficili da leggere.
    
    **Esempio:** questo esempio mostra due diversi grafici a barre. Uno utilizza troppo poco testo e l’altro utilizza titoli e didascalie per aggiungere contesto
    
    <table><tbody><tr><th style="text-align: left;">Non facilmente accessibile: troppo poco testo</th><th style="text-align: left;">Più accessibile: aggiunta di testo descrittivo per fornire contesto</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/accessibility_NoTitlesandCaptions.png" alt="Grafico a colonne con testo minimo"></td><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/accessibility_MoreTitlesandCaptions.png" alt="Grafico a colonne con l’aggiunta di titoli e didascalie"></td></tr><tr><td><ul><li><p>Un titolo di una sola parola non è abbastanza descrittivo.</p></li><li><p>Gli indicatori sono differenziati per colore e dimensione. Ma senza il testo aggiuntivo, il contesto di questi indicatori può essere difficile da capire.</p></li><li><p>Non è presente alcuna didascalia o altro testo esplicativo per spiegare la vista.</p></li></ul></td><td><ul><li><p>Questo esempio mostra la stessa vista, ma include del testo esplicativo aggiuntivo sia nel titolo che nella didascalia.</p></li><li><p>Vengono utilizzati gli stessi elementi distintivi delle dimensioni e della scala dei colori, ma le etichette vengono aggiunte agli indicatori a barre per fornire un contesto aggiuntivo.</p></li></ul></td></tr></tbody></table>

Per informazioni ed esempi su come creare una vista che includa del testo per il contesto, consulta [Mostra altro testo e rendilo utile](https://help.tableau.com/current/public/desktop/it-it/accessibility_create_view.htm#UseText) in [Authoring delle viste per l’accessibilità](https://help.tableau.com/current/public/desktop/it-it/accessibility_create_view.htm).

## Testo aggiuntivo

**Principio WCAG 2.1 AA:** percepibile, comprensibile

L’utilizzo di testo, oltre a titoli e didascalie, può aiutare gli utenti a comprendere il contesto degli elementi visualizzati, nonché a descrivere la relazione tra i diversi controlli (ad esempio, legende e filtri) e i dati.

Utilizza queste linee guida quando aggiungi ulteriore testo:

- Utilizza il testo nelle intestazioni delle legende o dei filtri per descrivere il controllo e le relative operazioni. Inoltre, puoi utilizzare le aree di testo su una dashboard per aggiungere contesto per le tue visualizzazioni in modo da descrivere ulteriormente ciò che stai mostrando.
- Aggiungi testo alternativo (alt text) alle visualizzazioni. Tableau ha iniziato a generare automaticamente il testo alternativo per le visualizzazioni nella versione 23.1. In Tableau 23.2 e versioni successive, puoi modificare il testo alternativo generato automaticamente per aggiungere contesto che ritieni importante per i destinatari.
- Fai riferimento ai controlli per etichetta quando possibile. Ad esempio, la modifica dell’etichetta di una legenda da **Sottocategoria** in **Chiave colore per tipo di prodotto** può aiutare gli utenti a capire la relazione tra i controlli e i dati.
- Se includi il testo del collegamento nella tua vista, utilizza il testo che descrive la destinazione del collegamento. Ad esempio, utilizza un testo del collegamento come “Statistiche sul riscaldamento globale per il 1990-2020”. Evita "Fai clic qui", "Altro" o "Maggiori informazioni". Questi esempi di testo del collegamento sono troppo generici e possono confondere gli utenti.
- **Esempio:** il seguente esempio mostra due grafici a bolle. Una vista utilizza solo il testo visualizzato per impostazione predefinita durante la creazione di una vista, mentre l’altra contiene testo aggiuntivo, che fornisce contesto in tutta la vista per aiutare a trasmettere il significato.
    
    <table><tbody><tr><th style="text-align: left;">Non facilmente accessibile: troppo poco testo</th><th style="text-align: left;">Più accessibile: testo più descrittivo</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/accessibility_no_text1.png" alt="Grafico a bolle con pochissimo testo"></td><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/access_helptextbulbblechart1.png" alt="Grafico a bolle con titolo, didascalie e più testo"></td></tr><tr><td><ul><li><p>Questa vista utilizza solo il testo predefinito per il titolo del foglio e le etichette predefinite per i filtri e la legenda.</p></li><li><p>Gli indicatori sono differenziati per dimensioni e per colore.</p></li><li><p>Nella vista non è presente alcuna didascalia o altro testo esplicativo utile per fornire contesto.</p></li></ul></td><td><ul><li><p>Questo esempio mostra la stessa vista, ma include il testo esplicativo aggiuntivo.</p></li><li><p>Il testo aggiuntivo è stato aggiunto al titolo e alla didascalia per spiegare la relazione tra gli indicatori e fornire ulteriore contesto sulla vista mostrata.</p></li><li><p>Vengono aggiunte etichette dell’indicatore per mostrare i numeri di profitto in modo che gli utenti non debbano affidarsi al colore solo per capire queste informazioni.</p></li></ul></td></tr></tbody></table>

Per informazioni ed esempi su come creare una vista che includa del testo aggiuntivo per il contesto, consulta [Mostra altro testo e rendilo utile](https://help.tableau.com/current/public/desktop/it-it/accessibility_create_view.htm#UseText) e [Authoring delle viste per l’accessibilità](https://help.tableau.com/current/public/desktop/it-it/accessibility_create_view.htm#Edit) in [Authoring delle viste per l’accessibilità](https://help.tableau.com/current/public/desktop/it-it/accessibility_create_view.htm).

## Colore e contrasto

**Principio WCAG 2.1 AA:** percepibile, comprensibile

Puoi utilizzare il colore per distinguere gli indicatori nella vista. Tuttavia, per gli utenti con disabilità visive, il colore da solo non sempre garantisce una distinzione sufficiente. L’uso eccessivo di colori risulta particolarmente problematico quando in una vista sono presenti molti indicatori. Adotta queste linee guida quando aggiungi il colore nelle viste:

- Tableau offre una gamma di colori per persone con problemi visivi che consente di selezionare i colori appropriati per la vista. Per qualsiasi gamma di colori utilizzata, prova a fornire abbastanza contrasto e assegna i colori che differiscono l’uno dall’altro nello spettro chiaro-scuro.
- Per gli indicatori di linea, utilizza opzioni aggiuntive come forme, dimensioni ed etichette per distinguerli.
- Utilizza gli strumenti di [analisi del contrasto](https://www.paciellogroup.com/resources/contrastanalyser/) per semplificare la selezione dei colori e degli sfondi del testo con rapporti di contrasto sufficienti. Assicurati che il contrasto del colore per il testo sia forte e che soddisfi gli standard di contrasto 4,5:1 (3:1 per il testo grande).
    
    **Esempio:** questo esempio mostra due grafici a linea. Uno che utilizza il colore solo per differenziare le linee e l’altro che utilizza i colori più appropriati insieme alle forme per differenziare gli indicatori
    
    <table><colgroup><col><col></colgroup><tbody><tr><th style="text-align: left;">Non facilmente accessibile: utilizza il colore solo per differenziare gli indicatori</th><th style="text-align: left;">Più accessibile: utilizza il colore e la forma per differenziare gli indicatori</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/accessibility_badcolor.png" alt="Grafico a linee che mostra solo il colore per differenziare gli indicatori"></td><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/accessibility_colorshape.png" alt="Grafico a linee che utilizza sia il colore che le forme per differenziare gli indicatori"></td></tr><tr><td><ul><li><p>Questa vista utilizza solo il colore per differenziare le linee l’una dall’altra.</p></li><li><p>Gli indicatori nella vista non utilizzano una tavolozza completamente accessibile per gli utenti con disabilità visive.</p></li></ul></td><td><ul><li><p>In questo esempio viene visualizzata la stessa vista, ma è utilizzato sia il colore che la forma per identificare gli indicatori.</p></li><li><p>Una legenda dei colori e una legenda delle forme con titoli chiari identificano i colori e forme rappresentati nella vista.</p></li></ul></td></tr></tbody></table>

Per informazioni ed esempi su come creare una vista che utilizzi il colore per distinguere gli indicatori, consulta [Authoring delle viste per l’accessibilità](https://help.tableau.com/current/public/desktop/it-it/accessibility_create_view.htm#ColorContrast) in [Authoring delle viste per l’accessibilità](https://help.tableau.com/current/public/desktop/it-it/accessibility_create_view.htm).

## Pubblica la vista

**Principio WCAG 2.1 AA:** percepibile, utilizzabile, comprensibile

Per rendere le viste disponibili agli utenti, pubblicale su Tableau Server o Tableau Cloud. Quindi, nel menu della barra degli strumenti, fai clic su Condividi. Gli utenti possono interagire con la vista e i pulsanti della barra degli strumenti utilizzando un’utilità per la lettura dello schermo o una tastiera. Per maggiori informazioni, consulta [Accessibilità da tastiera per Tableau sul Web](https://help.tableau.com/current/public/desktop/it-it/access_keyboard_navigation.htm).

Per informazioni su come pubblicare e incorporare le cartelle di lavoro, trovare il codice di incorporamento e disattivare la barra degli strumenti, consulta [Authoring delle viste per l’accessibilità](https://help.tableau.com/current/public/desktop/it-it/accessibility_create_view.htm#Publish) in [Authoring delle viste per l’accessibilità](https://help.tableau.com/current/public/desktop/it-it/accessibility_create_view.htm).