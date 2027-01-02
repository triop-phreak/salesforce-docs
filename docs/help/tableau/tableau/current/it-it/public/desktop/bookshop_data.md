---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0f4347969cb92c541376862e2b10f1c5a01c785e9333f8192ef5c2d42a2949ce
title: Insieme di dati Bookshop
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/bookshop_data.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/bookshop_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1faa95852a6aa9374e2f3eae62a98444f31e22488287fb3fdca78b252d113394
description: Download the Bookshop sample dataset and data dictionary to learn about relationships in Tableau.
---
[Passa al contenuto principale](#main-content)

# Insieme di dati Bookshop

L’insieme di dati Bookshop è stato creato per Tableau Desktop 2020.2 al fine di illustrare le relazioni, ovvero le nuove funzionalità di modellazione dei dati per combinare i dati.

## Scaricare i file

Puoi scaricare i dati non elaborati e iniziare da zero creando il tuo modello di dati personale. In alternativa, puoi scaricare una delle origini dati predefinite per passare direttamente all’analisi con le relazioni.

- Dati non elaborati (xlsx)
    - [Bookshop.xlsx](https://help.tableau.com/samples/en-us/bookshop/Bookshop.xlsx): dati non elaborati disponibili in un file .xlsx
    - [BookshopLibraries.xlsx](https://help.tableau.com/samples/en-us/bookshop/BookshopLibraries.xlsx): tabelle di biblioteche aggiuntive che introducono relazioni molti-a-molti (contiene solo le tabelle aggiuntive delle biblioteche)
- File di origine dati compressa (tdsx)
    - [Bookshop.tdsx](https://help.tableau.com/samples/en-us/bookshop/Bookshop.tdsx): file .tdsx compresso contenente l’origine dati correlata predefinita e alcune personalizzazioni dei metadati aggiunte
    - [MinimalBookshop.tdsx](https://help.tableau.com/samples/en-us/bookshop/MinimalBookshop.tdsx): contiene le stesse tabelle di Bookshop.tdsx ma senza metadati o pulizia
    - [Bookshop\_libraries.tdsx](https://help.tableau.com/samples/en-us/bookshop/bookshop_libraries.tdsx): file .tdsx compresso che aggiunge le tabelle di biblioteche a Bookshop.tdsx (include tutte le tabelle).

_Per connetterti a un file .tdsx scaricato_

1. Apri Tableau Desktop.
2. Nel riquadro Connetti a sinistra seleziona l’opzione **Altro** sotto l’intestazione **A un file**.
3. Passa al percorso in cui hai scaricato il file .tdsx e fai doppio clic su di esso (oppure selezionalo e fai clic su Apri).

## Informazioni sull’insieme di dati

L’insieme di dati Bookshop è composto da 13 tabelle correlate nel modo seguente:

![Schema di database per i dati dei libri.](/tableau/current/it-it/public/desktop/it-it/Img/Bookshop_schema.png)

**Nota**: un concetto centrale per questo insieme di dati è l’idea di _libro_ rispetto a _edizione_. Un libro è un concetto con attributi come autore, titolo e genere. Un’edizione è una versione fisica del libro, con attributi come formato (copertina rigida o tascabile), data di pubblicazione e numero di pagine.

### Dizionario dei dati

Alcuni campi potrebbero richiedere una breve spiegazione.

- Il campo **Rating** (Valutazione) nella tabella Ratings (Valutazioni) è espresso in base a una scala da 1 a 5, dove 5 è il massimo.
- Il campo **Format** (Formato) è una suddivisione dettagliata del formato. Tutto ciò che non è "Hardcover" (Copertina rigida) può essere considerato "Paperback" (Tascabile).
- **ISBN** è l’acronimo di International Standard Book Number ed è un identificatore univoco di 13 cifre assegnato a ogni edizione di un libro. L’ISBN è rappresentato nel codice a barre ed è associato al prezzo.
- I campi **ItemID** (ID articolo) e **OrderID** (ID ordine) sono gerarchici. Un ordine può contenere più articoli.
- Il campo **Staff Comment** (Commento del personale) contiene riassunti e recensioni per alcuni libri.

### Se crei una tua origine dati

1. Le tabelle **Publisher** (Editore) e **Sales** (Vendite) devono essere correlate alla tabella **Edition** (Edizione).
2. Le tabelle **Book** (Libro) e **Info** (Informazioni) possono essere correlate o sottoposte a join, ma questo deve avvenire nel calcolo `BookID = [BookID1]+[BookID2]`.
    - Viene suggerito un join interno.
    - La tabella **Series** (Serie) può essere utilizzata solo dopo che la tabella Info (Informazioni) fa parte dell’origine dati.

- _facoltativo:_

1. È consigliabile rinominare la tabella logica Book (Libro) sottoposta a join con Info (Informazioni) come “Book” (“Libro”) o con un nome simile.
2. Le quattro tabelle Sales (Vendite) possono essere analizzate in modo indipendente, ma se vengono unificate, è consigliabile rinominare l’unione come “Sales” (“Vendite”) o con un nome simile.
3. La maggior parte dei campi utilizzati per formare le relazioni non è necessaria per l’analisi e tali campi possono essere nascosti dopo la creazione del modello di dati.

- Qualsiasi campo che termina con ID può essere nascosto, ad esempio, ReviewID (ID recensione) e ReviewerID (ID recensore) di Ratings (Valutazioni) e ItemID (ID articolo) e OrderID (ID ordine) di Sales (Vendite).
- ISBN dovrebbe essere mantenuto, idealmente dalla tabella Edition (Edizione), come identificatore di ogni edizione. Il campo ISBN nella tabella Sales (Vendite) unificata può essere nascosto.
- Il campo Title (Titolo) nella tabella Award (Premio) può essere nascosto.
- Anche i campi del foglio e della tabella dell’unione non contengono informazioni univoche e possono essere nascosti.

5. Per semplificare il modello di dati, le tabelle chiave sono **Book** (Libro), **Author** (Autore) ed **Edition** (Edizione). Le tabelle che è possibile escludere con un impatto minimo sono **Checkouts** (Prestiti) e **Ratings** (Valutazioni), seguite da **Award** (Premio), **Publisher** (Editore), **Sales** (Vendite) o **Info** (Informazioni) e **Series** (Serie).

## Biblioteche Bookshop

Il file BookshopLibraries.xlsx introduce nuove tabelle basate su biblioteche allo scopo di supportare le relazioni molti-a-molti. La tabella Catalog (Catalogo) è correlata alla tabella Editions (Edizioni) in base al codice ISBN. La tabella Library Profiles (Profili biblioteca) è correlata alla tabella Catalog (Catalogo) come relazione molti-a-molti (n:n) in base a LibraryID (ID biblioteca).

![](/tableau/current/it-it/public/desktop/it-it/Img/bookshop_libraries_schema.png)

### Dizionario dei dati

Library Profile (Profilo biblioteca)

- Il campo **Library** (Biblioteca) è il nome della biblioteca.
- Il campo **Library ID** (ID biblioteca) è un ID utilizzato anche nella tabella Catalog (Catalogo).
- Il campo **Consortium Member** (Membro consorzio) è un campo sì/no che indica se la biblioteca fa parte della più ampia rete di biblioteche che offrono prestiti interbibliotecari e condividono altri servizi.
- Il campo **Private** (Privata) è un campo sì/no che indica se si tratta di una biblioteca riservata agli iscritti o di un’istituzione pubblica.
- **Staff Type** (Tipo di personale) e **Number of Staff** (Numero di personale) insieme descrivono il numero di bibliotecari, assistenti di biblioteca e tecnici di biblioteca che lavorano per ogni biblioteca.

Catalog (Catalogo)

- **LoanID** (ID prestito) è un identificatore univoco per la combinazione di ISBN e biblioteca, utilizzato per tenere traccia del valore **Number of Copies** (Numero di copie) di una biblioteca. Ad esempio, se la biblioteca Idle Hour Library dispone di due copie tascabili e di una copia con copertina rigida di un titolo, saranno presenti due ID prestito.
- Il campo **Library ID** (ID biblioteca) è un ID utilizzato anche nella tabella Library Profile (Profilo biblioteca).

Struttura della tabella Library Profile (Profilo biblioteca)

La tabella Library Profile (Profilo biblioteca) era originariamente formattata come tabella senza pivot con una colonna per ogni tipo di personale:

<table class="table--plain" style="width: 100%;"><colgroup><col><col><col><col><col><col><col></colgroup><tbody><tr><td>Library (Biblioteca)</td><td>LibraryID (ID biblioteca)</td><td>Consortium Member (Membro consorzio)</td><td>Private (Privata)</td><td>Librarians (Bibliotecari)</td><td>Library Technicians (Tecnici biblioteca)</td><td>Library Assistants (Assistenti biblioteca)</td></tr><tr><td><p>Idle Hour Library</p></td><td>L-IHL</td><td>Sì</td><td>No</td><td>53</td><td>61</td><td>16</td></tr><tr><td><p>The Bibliophile’s Shelves</p></td><td>L-BS</td><td>Sì</td><td>Sì</td><td>4</td><td>3</td><td>0</td></tr><tr><td><p>Armchair Athanaeum</p></td><td>L-AA</td><td>No</td><td>Sì</td><td>6</td><td>0</td><td>0</td></tr><tr><td>Old Friend Library</td><td>L-OFL</td><td>Sì</td><td>No</td><td>3</td><td>5</td><td>17</td></tr><tr><td>Bide Awhile</td><td>L-BA</td><td>Sì</td><td>No</td><td>9</td><td>20</td><td>6</td></tr><tr><td>IndieUnBound</td><td>L-IUB</td><td>Sì</td><td>No</td><td>7</td><td>2</td><td>47</td></tr><tr><td><p>Page Station Book Exchange</p></td><td>L-PS</td><td>No</td><td>Sì</td><td>3</td><td>1</td><td>4</td></tr></tbody></table>

È stato eseguito il pivot della tabella tra le colonne Librarians (Bibliotecari), Library Technicians (Tecnici biblioteca) e Library Assistants (Assistenti biblioteca). Il formato finale ha una colonna per Staff Type (Tipo di personale) e una colonna per Number of Staff (Numero di personale). Tuttavia, questo significa che è presente più di una riga per ogni biblioteca. I valori Library ID (ID biblioteca) non sono pertanto univoci e la versione pivot della tabella deve essere correlata in modalità molti-a-molti alla tabella Catalog.

Anche se questo ha il vantaggio di consentire una relazione molti-a-uno tra Catalog (Catalogo) e Profile (Profilo), non è ideale come [struttura per l’analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/data_structure_for_analysis.htm).

## Esplorare

Questo insieme di dati, sebbene fittizio, supporta vari scenari analitici e diverse attività di esplorazione. Alcuni suggerimenti includono:

- Quali sono i libri più popolari? Qual è quello meno popolare? Questa conclusione è basata sulle vendite, le recensioni, gli acquisti o un’altra metrica?
- Qual è stato l’autore esordiente più giovane? Quale il meno giovane?
- Alcune case editrici sembrano specializzate in qualche ambito?
- Qual è stato il periodo più lungo tra le edizioni dello stesso libro?
- Esistono tendenze stagionali associate alle vendite? E ai prestiti? Alcuni titoli o generi presentano fluttuazioni stagionali?
- Esistono correlazioni tra prestiti, tirature di stampa, valutazioni delle recensioni dei libri e volume delle vendite?
- Gli autori che impiegano più tempo per la scrittura hanno i libri di maggior successo? Hanno il numero di pagine più alto?
- Quando viene pubblicata la maggior parte dei libri? Vi sono anomalie?
- Esistono tendenze per genere, formato e prezzo?
- Che tipo di distribuzioni hanno le valutazioni? Queste distribuzioni variano in base al libro? In base al genere? Sembrano allineate con i premi?
- Come si calcola il prezzo di vendita, dato che a volte (ma non sempre) viene applicato uno sconto al momento della vendita?
- Le vendite si approssimano al principio di Pareto?
- Esistono modelli negli sconti?
- Alcune tabelle in particolare sembrano contenere dati sporchi?

Easter Egg dell’insieme di dati Bookshop

- _Etaoin Shrdlu_ è un riferimento alle tastiere delle macchine linotype. _Palimpsest_ è un riferimento ai manoscritti.
- I nomi degli autori sono stati derivati da un elenco di celebri autori americani, mescolandone i nomi e i cognomi.
- Al giorno d’oggi, la pubblicazione dei libri avviene abitualmente il martedì. Tale tendenza è riflessa nei dati, presupponendo che questo standard di settore venga mantenuto fino all’anno 2178.
- Un libro non ha recensioni, prestiti o vendite.
- I dati relativi ai prestiti sono basati sui dati effettivi delle biblioteche, con i valori BookID (ID libro) associati ai titoli, quindi le tendenze dei prestiti sono reali.
- I dati delle valutazioni sono basati sui dati effettivi delle valutazioni dei libri, con i valori BookID (ID libro) associati ai titoli, quindi la distribuzione delle valutazioni per un determinato libro è reale.
- La proporzione delle vendite per un singolo libro rispetto a più libri è basata su dati reali ricavati da una libreria indipendente.
- I dati sulle vendite sono completamente generati, ma sono basati sulle tendenze reali a livello stagionale e nei giorni feriali per una località con un’economia basata sul turismo (proporzionalmente in base al mese e al giorno della settimana, nonché per le vacanze primaverili e invernali). 
    - Le vendite aumentano durante i fine settimana lunghi e le vacanze primaverili.
    - Le vendite sono molto più alte nei fine settimana e al minimo il martedì e il giovedì.
    - L’alta stagione è l’estate, tra il 4 luglio e il primo lunedì di settembre (Labor Day).
    - Le vendite aumentano subito dopo il Giorno del ringraziamento e nelle settimane che precedono il Natale.
- Gli ISBN nell’insieme di dati sono fittizi, ma sono stati creati seguendo i principi ISBN-13:
    - EAN: 989 (non utilizzato effettivamente)
    - Numero di gruppo: 28
    - Elemento di registrazione editore: lunghezza variabile (2-4 cifre)
    - Elemento titolo: lunghezza variabile (3-5 cifre, a seconda della lunghezza dell’elemento di registrazione)
    - Cifra di controllo: creata con il calcolo aritmetico modulare della cifra di controllo ISBN-13
- Uno degli sviluppatori che hanno lavorato su questa funzionalità ha suggerito un libro senza edizioni e dal titolo _The Deep Grey_: il relativo BookID (ID libro) termina con le ultime tre cifre del numero di telefono aziendale dello sviluppatore.
- È presente un errore (intenzionale) nella tabella Edition (Edizione), per cui due edizioni del BookID (ID libro) PA169 sono state classificate come di Palimpsest Printing, mentre l’ISBN indica che sono state effettivamente stampate da Etaoin Shrdlu Press.

La persona che ha creato questo insieme di dati si è divertita molto e ha chiaramente una vera e propria ossessione per i libri. Si augura che l’insieme di dati sia di tuo gradimento e ti possa aiutare ad apprezzare la potenza, l’eleganza e la bellezza delle relazioni in Tableau.