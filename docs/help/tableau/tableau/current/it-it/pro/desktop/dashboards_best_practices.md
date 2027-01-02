---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 221b74c88267dc473fae15d0a6cc094c3515c1a09996c2d9e0d1b70c49cc5912
title: Best practice per dashboard efficaci
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/dashboards_best_practices.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/dashboards_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eaad94c771b6bd54f67a6e05c29bf9b35b7730b8c149c2ba0878b6acfb673bd9
description: "Apply best practices for effective dashboards: know your purpose, audience, layout, and interactivity."
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Best practice per dashboard efficaci

Una dashboard ben progettata può uniformare i risultati dell’organizzazione, scoprire i concetti chiave e velocizzare il processo decisionale. Utilizza questo argomento per trovare suggerimenti sulle procedure consigliate per la creazione di dashboard efficaci in Tableau.

## Qual è il tuo obiettivo?

### Individua il tuo scopo e i tuoi destinatari

Le migliori visualizzazioni hanno un obiettivo chiaro e sono adatte al pubblico al quale sono destinate. Devi avere chiaro che cosa intendi dire con questa dashboard. Devi sapere se presenti una conclusione o una domanda chiave.

Oltre a sapere cosa stai cercando di dire, è importante sapere a chi lo stai dicendo, se il tuo pubblico conosce bene questo argomento o se gli risulta totalmente nuovo e che tipo di suggerimenti gli servono. Riflettere su queste domande prima di dare inizio alla fase di progettazione può esserti utile per creare una dashboard di successo.

### Sfrutta il punto più visto

La maggior parte degli utenti dà una scorsa al contenuto web partendo dalla parte superiore sinistra di una pagina web. Dopo aver individuato lo scopo principale della dashboard, accertati di posizionare la vista più importante in modo che occupi o si estenda sull’angolo superiore sinistro della dashboard. Nella seguente dashboard, l’autore ha deciso che la vista mappa contiene il messaggio chiave.

![Una mappa degli Stati Uniti, grafici a barre che illustrano i profitti per stato e tabelle che illustrano i profitti per segmento e le vendite con profitto medio per sottocategoria.](/tableau/current/it-it/pro/desktop/it-it/Img/dashboard_best_practices3.png)

## Progetta per il mondo reale

### Crea in base alla dimensione finale del tuo display

Per impostazione predefinita, le dashboard di Tableau sono impostate per l’utilizzo di una dimensione fissa e, se mantieni questa impostazione, assicurati di creare la tua vista nella dimensione in cui sarà visualizzata. Puoi inoltre impostare Dimensione su Automatica, in modo che Tableau adatti automaticamente le dimensioni generali di una vista in base alle dimensioni dello schermo. Ciò significa che, se progetti una dashboard in 1300 x 700 pixel, Tableau la ridimensionerà per i display più piccoli, e a volte questo si traduce in viste schiacciate o in barre di scorrimento. La funzione di dimensionamento Intervallo è utile per evitare che ciò si verifichi.

![Un menu per scegliere una dimensione fissa o relativa su una Dashboard, con l’opzione per un'anteprima del dispositivo.](/tableau/current/it-it/pro/desktop/it-it/Img/sizing3.png)

Se utilizzi Tableau Desktop per creare dashboard, puoi inoltre progettare layout di dispositivi specifici, in modo che, ad esempio, sui tablet la dashboard contenga un insieme di viste e oggetti, mentre sui telefoni ne visualizzi un altro. Per i passaggi vedi [Crea layout di dashboard per diversi tipi di dispositivi](https://help.tableau.com/current/pro/desktop/it-it/dashboards_dsd_create.htm).

### Limita il numero di viste

In generale, è consigliabile limitare il numero di viste incluse nella dashboard a due o tre. Se aggiungi troppe viste, la chiarezza visiva e il quadro generale possono perdersi nei dettagli. Se ritieni che l’ambito della tua storia debba svilupparsi con più di due o tre viste, puoi sempre creare ulteriori dashboard.

Troppe viste possono anche interferire con le prestazioni della dashboard dopo la pubblicazione. Per maggiori informazioni sulle prestazioni, consulta [Rendere le visualizzazioni più veloci](https://help.tableau.com/current/pro/desktop/it-it/perf_visualization.htm).

![Limita il numero di viste nella dashboard.](/tableau/current/it-it/pro/desktop/it-it/Img/dashboard_best_practice1.gif)  
Fai clic sull’immagine per riprodurla.

## Aggiungi interattività per incoraggiare l’esplorazione

### Mostra filtri

I filtri consentono agli utenti di specificare quali dati visualizzare nella vista.

Per attivare i filtri per un campo:

- In Tableau Desktop, fai clic con il pulsante destro del mouse sul campo nella finestra Dati e seleziona **Mostra filtro**.
- In Tableau Server o in Tableau Cloud, nella barra degli strumenti fai clic su Mostra/Nascondi schede > Filtri.

Puoi personalizzare ogni filtro per diversi tipi di dati. Ad esempio, puoi visualizzare filtri come caselle di controllo a selezione multipla, pulsanti di opzione a selezione singola, elenchi a discesa, ecc. Puoi includere un pulsante di ricerca, l’opzione per visualizzare tutti i campi, controlli NULL e altro ancora. Puoi inoltre modificare il titolo di un filtro per dare agli utenti istruzioni chiare per interagire con i dati.

![Una tabella mostra i profitti per segmento per diverse categorie e sottocategorie per i segmenti Arredamento, Forniture per ufficio e Tecnologia.](/tableau/current/it-it/pro/desktop/it-it/Img/best-practice-viz-design7.png)

### Attiva l’evidenziazione

Puoi utilizzare il pulsante **Evidenzia** sulla barra degli strumenti per impostare l’evidenziazione tra le viste. Quando l’evidenziazione è attivata, una selezione in una vista evidenzierà i dati correlati nelle altre viste. Puoi attivare l’evidenziazione per tutti i campi oppure selezionare campi specifici. Per maggiori informazioni sui diversi metodi che puoi utilizzare per evidenziare i dati, consulta [Azioni di evidenziazione](https://help.tableau.com/current/pro/desktop/it-it/actions_highlight.htm).

Puoi inoltre visualizzare un evidenziatore che consenta ai clienti di evidenziare parti di una vista sulla base di ciò che immettono o selezionano.

Per visualizzare un evidenziatore:

1. Passa al foglio di lavoro in cui si trova la vista oppure seleziona Vai al foglio dalla dashboard.
2. Fai clic con il pulsante destro del mouse sul campo da evidenziare (deve essere un campo distinto) e scegli Mostra evidenziatore:
    
    ![Una tabella che mostra i profitti per segmento, con il menu di scelta rapida espanso e l'opzione Mostra evidenziatore selezionata ed evidenziata.](/tableau/current/it-it/pro/desktop/it-it/Img/dashboard_best_practices4.png)
    
    Nell’evidenziatore, gli utenti potranno selezionare o inserire termini per evidenziare i dati nella vista:
    
    ![Una tabella che mostra i profitti per segmento, con il testo di ricerca inserito nelle opzioni di configurazione della sottocategoria evidenziata.](/tableau/current/it-it/pro/desktop/it-it/Img/dashboard_best_practices5.png)