---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e7caf8b1f93adec218c8838fae5956eb9c72c57dde79eae822b1a81270bf7620
title: Analizzare gli indicatori su una mappa con il tempo di guida
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/maps_drivetime.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/maps_drivetime.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d93ed2bf321415917be36274dd40bb8a6269a38a3f48fd9e69663da857af71bd
description: Use the Drive Time selection tool to select map marks based on travel time.
products:
  - Tableau Server
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
---
[Passa al contenuto principale](#main-content)

# Analizzare gli indicatori su una mappa con il tempo di guida

A partire da Tableau versione 2026.2, puoi utilizzare lo strumento Selezione tempo di guida per selezionare gli indicatori su una mappa in base al tempo di percorrenza da un punto. Quando fai clic e trascini il puntatore sulla mappa, Tableau crea un’area delimitata del tempo di guida che seleziona tutti gli indicatori compresi nel tempo di guida specificato.

## Quando utilizzare Selezione tempo di guida

Lo strumento Selezione tempo di guida funziona con le visualizzazioni di mappe che contengono:

- Coordinate geografiche come latitudine e longitudine
- Indicatori basati sulla posizione
- Livelli mappa standard.

Questo strumento è utile quando desideri:

- Analizzare le posizioni all’interno di uno specifico tempo di percorrenza.
- Conoscere la copertura dell’area coperta dal servizio.
- Pianificare i territori di vendita in base al tempo necessario per arrivarci.
- Analizzare i siti di vendita al dettaglio in base alle distanze percorribili in auto a livello locale.

Quando utilizzi lo strumento, tieni presente quanto segue:

- **Limite di tempo:** il tempo massimo di percorrenza è di 60 minuti. Per questo motivo, utilizza lo strumento a un livello di zoom tale da mostrare una città anziché un intero stato o paese.
- **Reti stradali:** lo strumento funziona al meglio in un contesto urbano dotato di strade. Per verificare che la tua area dati includa strade, attiva le strade nei livelli mappa di sfondo.
- **Accesso a Internet obbligatorio:** per calcolare le aree delimitate di guida, è necessario disporre di una connessione Internet attiva.

### Confronto tra lo strumento Selezione tempo di guida e altri strumenti di selezione

Il vantaggio esclusivo di Selezione tempo di guida è che tiene conto delle reti stradali effettive, delle strade a senso unico e delle limitazioni autostradali. Offre quindi una visione più realistica dell’accessibilità dei percorsi rispetto al classico strumento circolare.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Strumento di selezione</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Rettangolo</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Radiale</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Lazo</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">Tempo di guida</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Forma</th><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Rettangolo</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Cerchio</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Percorso in formato libero</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Poligono del tempo di guida</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Base</th><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Area delimitata visiva</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Distanza in linea retta</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Area delimitata visiva</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Tempo di percorrenza e percorso</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Rete obbligatoria</th><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Sì</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyB-Column1-Body1">Estende la vista precedente</th><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">No</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Sì</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">No</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Sì</td></tr></tbody></table>

Analogamente allo strumento Selezione radiale, lo strumento Selezione tempo di guida è in grado di selezionare gli indicatori che si estendono oltre la vista mappa corrente. Non è necessario utilizzare lo zoom indietro per acquisire indicatori distanti. Se la rete stradale porta l’area delimitata oltre la vista visualizzata sullo schermo, gli indicatori nascosti rimangono selezionati.

## Come utilizzare Selezione tempo di guida

### Fase 1. Attiva lo strumento di selezione

Puoi attivare Selezione tempo di guida in due modi:

- **Dalla barra degli strumenti:** sulla barra degli strumenti della mappa, seleziona l’icona Selezione tempo di guida. ![icona del Tempo di guida](/tableau/current/it-it/public/desktop/it-it/Img/Maps_iso_icon.png) Questo strumento viene visualizzato accanto agli strumenti Selezione rettangolare, Selezione radiale e Selezione Lazo.
- Tasto di scelta rapida: premi T.

### Fase 2. Seleziona un’area sulla mappa

- **Selezione singola:** fai clic e tieni premuto il punto di partenza sulla mappa, quindi trascinalo verso l’esterno per espandere l’area delimitata del tempo di guida. Più trascini, più grande diventa l’area del tempo di guida. Rilascia il pulsante del mouse per terminare. Tableau seleziona tutti gli indicatori inclusi nell’area delimitata.
- **Selezione multipla**: per aggiungere elementi a una selezione esistente, tieni premuto CTRL (Windows) o Cmd (Mac) mentre trascini.
- **Cancellazione di una selezione**: seleziona un’area vuota sulla mappa o passa a un altro strumento di selezione per selezionare un nuovo insieme di indicatori.

Quando utilizzi lo strumento, noterai i seguenti indizi relativi al comportamento:

- Il cursore cambia forma per indicare che è attiva la modalità Selezione tempo di guida.
- Mentre trascini, una linea colorata mostra l’area delimitata del tempo di guida.
- L’area delimitata viene aggiornata dinamicamente in tempo reale per mostrare i calcoli intermedi mentre regoli la distanza di trascinamento.  
      
    ![selezione dell’indicatore del tempo di guida in azione.](/tableau/current/it-it/public/desktop/it-it/Img/maps_iso_demo.gif)

Calcolo del numero di stazioni di ricarica di livello 3 per veicoli elettrici situate entro 10 minuti di auto dal centro di Seattle.

### Risoluzione dei problemi relativi a Selezione tempo di guida

Ho ricevuto un messaggio che mi informa che è necessario l’accesso alla rete per utilizzare Selezione tempo di guida

Selezione tempo di guida si basa sui servizi di calcolo del percorso delle mappe in tempo reale per calcolare le aree delimitate in modo preciso. Se perdi l’accesso alla rete, l’icona dello strumento diventa grigia e inattiva. Tableau visualizza il messaggio: “Accesso di rete obbligatorio per Selezione tempo di guida”. Se riscontri questo problema, controlla la connessione Internet o verifica con l’amministratore che il firewall di rete consenta l’accesso a Mapbox e alle API mappa obbligatorie.

L’icona è grigia o inattiva

Controlla che la tua connessione Internet sia attiva. Verifica che i firewall di rete consentano il traffico ai servizi di calcolo del percorso delle mappe.

L’area delimitata della selezione appare irregolare o asimmetrica

I calcoli dei tempi di guida dipendono dalla situazione reale dei sistemi stradali. Strade a senso unico, autostrade, divieti di svolta e tracciati stradali locali determinano l’area delimitata finale.

Non è selezionato alcun indicatore

Verifica che la mappa contenga indicatori attivi all’interno dell’area delimitata e che i dati sottostanti includano coordinate geografiche valide. Puoi anche provare a trascinare il cursore ulteriormente verso l’esterno per espandere il raggio di Selezione tempo di guida.

Il tasto di scelta rapida non consente di avviare lo strumento Selezione tempo di guida

A volte, il tasto di scelta rapida potrebbe non funzionare come previsto. Se il tasto di scelta rapida non funziona, seleziona l’icona direttamente dalla barra degli strumenti della mappa.