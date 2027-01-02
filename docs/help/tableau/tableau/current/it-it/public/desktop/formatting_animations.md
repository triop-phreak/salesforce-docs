---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ec332bd7987c669617f7138a4f055584563ac0e14e0aafa620e7044b635fa63b
title: Formattare le animazioni
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/formatting_animations.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/formatting_animations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ce5d930e4ba31a6073af405136d37bbf22da80a7a3cd50d984028293fda46c26
description: Format animations to highlight changing patterns and transitions in visualizations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Formattare le animazioni

Puoi animare le visualizzazioni per evidenziare meglio le variazioni nei dati, rivelare i picchi e gli outlier e vedere come i punti dati si raggruppano e si separano.

Le animazioni forniscono una transizione visiva tra le impostazioni di filtro, ordinamento e zoom, le diverse pagine e le modifiche di filtri, parametri e azioni impostate. Quando le visualizzazioni si animano in risposta a questi cambiamenti, gli utenti possono vedere più chiaramente le variazioni nei dati, prendendo decisioni più informate.

## Informazioni sulle animazioni simultanee e sequenziali

Quando crei animazioni, puoi scegliere tra due diversi stili: simultanee o sequenziali. Ecco alcuni esempi di ogni tipo.

### Animazioni simultanee

Le animazioni simultanee predefinite sono più veloci e sono adatte per mostrare variazioni dei valori in grafici e dashboard più semplici.

![Un’animazione di Tableau.](/tableau/current/it-it/public/desktop/it-it/Img/animations.gif)  
Fai clic sull’immagine qui sopra per riprodurre l’animazione.

### Animazioni sequenziali

Le animazioni sequenziali richiedono più tempo, ma rendono più chiari i cambiamenti complessi presentandoli passo dopo passo.

![Un’animazione sequenziale.](/tableau/current/it-it/public/desktop/it-it/Img/animations_sequential.gif)  
Fai clic sull’immagine qui sopra per riprodurre l’animazione.

## Animare le visualizzazioni in una cartella di lavoro

Quando crei una nuova cartella di lavoro, per impostazione predefinita Tableau abilita le animazioni per la visualizzazione. Puoi attivare o disattivare le animazioni a livello di utente e di cartella di lavoro.  

1. Scegli Formato > Animazioni.
2. Se desideri animare ogni foglio, in Impostazione predefinita cartella di lavoro, fai clic su Attiva. Quindi procedi come segue:
    - Per Durata, scegli un valore preimpostato o specifica una durata personalizzata fino a 10 secondi.
    - Per Stile, scegli Simultaneo per riprodurre tutte le animazioni contemporaneamente o Sequenziale per applicare una dissolvenza in uscita agli indicatori, spostarli e ordinarli, quindi applicare una dissolvenza in entrata.
3. Per sostituire le impostazioni predefinite della cartella di lavoro per un determinato foglio, modifica le impostazioni in Foglio selezionato.
    
    **Nota:** nella sezione Foglio selezionato, "(Predefinito)" indica un’impostazione che riflette automaticamente la relativa impostazione predefinita della cartella di lavoro.
    
    ![Riquadro Animazioni con opzioni per configurare le animazioni a livello di cartella di lavoro o di foglio.](/tableau/current/it-it/public/desktop/it-it/Img/animations_pane.png)

Per riprodurre un’animazione, fai clic sul pulsante Riproduci nella barra degli strumenti. Con il pulsante Riproduci puoi anche scegliere la velocità di riproduzione dell’animazione: velocità effettiva, velocità 2x o velocità 1/2.

![Menu a discesa del pulsante Riproduci per la scelta della velocità di riproduzione](/tableau/current/it-it/public/desktop/it-it/Img/replay_speed.png)

## Reimpostare le animazioni per una cartella di lavoro

Puoi reimpostare le animazioni per riportare un’intera cartella di lavoro alle impostazioni di animazione predefinite. Tieni presente che in questo modo vengono disattivate le animazioni per impostazione predefinita.

1. Scegli Formato > Animazioni.
2. Nella parte centrale del riquadro Animazioni fai clic su Reimposta tutti i fogli.

## Disattivare completamente tutte le animazioni

Quando crei una nuova cartella di lavoro, le animazioni sono abilitate per impostazione predefinita. Se pensi che le animazioni possano distrarre l’utente durante la visualizzazione delle viste, puoi disabilitarle completamente in modo che non vengano mai riprodotte. Non si tratta di un’impostazione a livello di sistema: ogni utente deve applicarla separatamente.

- In Tableau Desktop, scegli Guida > Impostazioni e prestazioni e deseleziona Abilita le animazioni.
- In Tableau Cloud o Tableau Server, fai clic sull’immagine del tuo profilo o sulle tue iniziali nell’angolo superiore destro del browser e scegli Impostazioni account. Scorri fino in fondo alla pagina, deseleziona Abilita le animazioni e fai clic su Salva modifiche.

**Nota:** quando le animazioni sono disabilitate, puoi comunque scegliere Formato > Animazioni in modalità authoring e regolare le impostazioni, ma non avranno alcun effetto.

## Formattare i decimali per le animazioni degli assi

Se il numero di posizioni decimali per una misura è impostato sul valore predefinito, il numero di decimali mostrato durante l’animazione degli assi potrebbe variare durante l’animazione degli assi. Per evitare questo problema, formatta il numero di posizioni decimali visualizzate per una misura. Per maggiori informazioni, consulta [Formattare numeri e valori NULL](https://help.tableau.com/current/pro/desktop/it-it/formatting_specific_numbers.htm).

## Perché le animazioni non vengono riprodotte

### Rendering del server

Le animazioni non vengono riprodotte se viene eseguito il rendering di una vista sul server. Per garantire il rendering delle viste su un computer client o un dispositivo mobile, utilizza le tecniche seguenti:

- Se sei l’autore di una vista, [riduci la complessità della vista](https://help.tableau.com/current/pro/desktop/it-it/perf_visualization.htm).
- Se sei un amministratore di Tableau Server, [aumenta la soglia di complessità per il rendering lato client](https://help.tableau.com/current/server/it-it/browser_rendering.htm).

**Nota:** nei computer con una potenza di elaborazione inferiore, le animazioni possono apparire irregolari, ma gli utenti possono continuare a interagire con le viste senza ritardi nella risposta.

### Browser e funzionalità non supportati

Le animazioni sono supportate da tutti i Web browser, ad eccezione di Internet Explorer.

Le seguenti funzionalità di Tableau non vengono animate:

- Mappe, poligoni e indicatori di densità nei browser Web
- Indicatori a torta e di testo
- Intestazioni
- Previsioni, tendenze e linee di riferimento
- Percorsi della cronologia delle pagine (se una visualizzazione li include, disattiva le animazioni per evitare comportamenti imprevisti).