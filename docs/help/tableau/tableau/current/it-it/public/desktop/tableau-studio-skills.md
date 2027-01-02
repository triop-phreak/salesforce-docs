---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 047e3bfbd63c97cb220f6335e5d432292c949a72927dfb548a6f94b48a7b1c7c
title: Aggiungere competenze di Tableau Studio
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/tableau-studio-skills.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/tableau-studio-skills.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e4f3f58c4f0a3c1bfcc36260113f62eae2bb69bf74be78319e82810a96413e1a
description: Le competenze di Tableau Studio sono funzionalità curate e flussi di lavoro di analisi riutilizzabili che consentono a Tableau Agent di completare attività specializzate in Tableau Studio
---
[Passa al contenuto principale](#main-content)

# Aggiungere competenze di Tableau Studio

Le competenze di Tableau Studio sono funzionalità curate e flussi di lavoro di analisi riutilizzabili che consentono a Tableau Agent di completare attività specializzate in Tableau Studio.

Ogni competenza permette a Tableau Agent di eseguire in modo più efficiente un’attività specifica, che si tratti di rivedere una cartella di lavoro, risolvere i problemi relativi a un errore di calcolo, controllare la qualità dei dati o eliminare fogli di lavoro duplicati.Ti basta descrivere i tuoi obiettivi in un linguaggio semplice. Tableau Agent rileverà e richiamerà automaticamente la competenza appropriata direttamente all’interno del tuo flusso di lavoro di creazione.

Un’installazione di Tableau Studio ha già in dotazione alcune competenze integrate.Puoi trovare altre competenze da installare in Tableau Exchange oppure puoi creare competenze personalizzate.

## Come funzionano le competenze

Ogni competenza è accompagnata da un breve elenco di frasi di attivazione.Quando rivolgi a Tableau Agent una richiesta corrispondente a una di queste frasi, l’agente seleziona automaticamente la competenza associata.Non hai bisogno di aprirla o eseguirla manualmente.Inoltre, a ogni competenza corrisponde un comando con la barra per l’accesso diretto.

In mancanza di una competenza specifica, l’agente risponde alla tua richiesta utilizzando conoscenze generali.Se è installata la competenza giusta, l’agente segue un flusso di lavoro dettagliato e testato specifico per l’attività, controlla il proprio lavoro e ti comunica in modo chiaro che cosa è stato in grado di fare e che cosa non gli è stato possibile.

## Quali tipi di competenze sono disponibili?

Le competenze sono raggruppate in sette categorie per consentirti di trovare quella più adatta alle tue esigenze:

| Categoria | Attività supportate |
| --- | --- |
| Assistenza all’analisi | Attività di analisi in senso ampio: orientamento per una cartella di lavoro ereditata, creazione di analisi di simulazione, stesura di presentazioni per relatori e spiegazioni delle dashboard per gli stakeholder senza particolari competenze tecniche. |
| Creazione e progettazione | Pianificazione o valutazione di una dashboard: layout, colore, informazioni, annotazione, analisi delle visualizzazioni e layout per telefoni. |
| Calcoli | Lettura, scrittura, refactoring, conversione (ad esempio da SQL o DAX), documentazione, spiegazione, debug e ottimizzazione di campi calcolati. |
| Qualità dei contenuti | Controlli di base: ortografia, idoneità alla localizzazione, adeguatezza del tipo di grafico, coerenza della formattazione, riscrittura di didascalie e informazioni. |
| Dati e modello | Origini dati, join, relazioni, schemi, estrazioni e ruoli geografici. |
| Pubblicazione e distribuzione | Preparazione di una cartella di lavoro per la consegna: controlli preliminari, idoneità alla pubblicazione, prestazioni, pulizia e rilevamento di fogli duplicati. |
| Metainformazioni (solo per amministratori di Tableau) | Competenze relative a Tableau Studio stesso: primi passi, apprendimento delle nozioni di base di Tableau, suggerimenti per i prompt e creazione o valutazione delle competenze personalizzate. |

## Dove trovare le competenze

Le competenze sono suddivise in due tipi principali: competenze integrate e competenze personalizzate.

### Competenze integrate

Un’installazione di Tableau Studio ha in dotazione numerose competenze create da Tableau per aiutarti nel corso delle tue prime attività.Nuove competenze integrate vengono aggiunte con una certa frequenza.

1. Per visualizzare l’elenco delle competenze integrate, passa a Tableau Agent.
2. All’interno della finestra della chat, seleziona il comando con la barra che consente di visualizzare le competenze già integrate e una breve descrizione delle loro funzioni.
3. Scorri l’elenco delle competenze o digita una query nella casella di ricerca per trovare competenze specifiche.

### Competenze personalizzate

Per estendere le funzionalità predefinite di Tableau Agent, puoi creare competenze personalizzate o trovare in Tableau Exchange competenze preconfigurate adatte alle tue attività specifiche.

In Tableau Exchange puoi:

- Cercare per parola chiave
- Sfogliare per categoria
- Filtrare per tag

Perché non installarle tutte?Ogni competenza installata compete con le altre per attirare l’attenzione dell’agente quando questo deve decidere come rispondere.Se sono installate solo le competenze effettivamente necessarie, l’agente è più concentrato ed è più probabile che si attivi la competenza corretta.

### Come accedere alle competenze e come utilizzarle

#### Utilizzare una competenza integrata

Digita una richiesta nell’agente di Tableau Studio utilizzando il linguaggio naturale per spiegare cosa desideri fare. Ad esempio:

La frase “Sono un nuovo utente” o “Da dove posso iniziare?” avvia Onboarding Concierge.“Insegnami Tableau” o “Cos’è la scheda Indicatori?” avvia Studio Primer.“Perché l’agente non ha fatto così?” o “Quale competenza dovrei usare per…?” avvia Prompt Coach.

#### Installare una competenza da Tableau Exchange

1. All’interno della finestra della chat di Tableau Agent, passa ad Altre azioni sulla barra degli strumenti in alto a destra e seleziona Competenze.
2. Seleziona \+ Aggiungi competenza
    
    La finestra di dialogo Scambio competenze si apre in una nuova finestra.
    
    \[inserisci screenshot\]
3. Cerca quello che ti serve o sfoglia per categoria.
4. Seleziona la competenza per ulteriori informazioni sulle sue funzioni e sulle frasi di attivazione di esempio.
5. Seleziona Scarica.

La competenza verrà scaricata nella tua istanza di Tableau Agent e apparirà in fondo all’elenco delle competenze, pronta per essere utilizzata.

#### Creare una competenza personalizzata

1. Esegui un prompt in Tableau Agent chiedendo di “creare una competenza” o seleziona /skill-creator.
2. Segui le istruzioni dettagliate fornite da Skill Creator.
3. Al termine, chiedi a Tableau Agent di esaminare la competenza creata con la competenza Skill Grader (/skill-grader-studio).

### Eseguire una competenza

Dopo aver installato una competenza, è possibile avviarla in due modi:

- **Descrivi ciò che desideri**.Ad esempio, “Controlla la qualità dei dati di questa origine dati”.Tableau Agent assocerà la tua richiesta alla competenza più adatta.
- **Usa un comando con la barra**.Alcune competenze si attivano anche con un comando con la barra, ad esempio /datareview.\[TBD: verificare quali competenze supportano i comandi con la barra e dove gli utenti possono visualizzare l’elenco\]

## Suggerimenti per attivare la competenza appropriata

- Descrivi l’attività in modo specifico: “esamina questa cartella di lavoro prima della pubblicazione” è più efficace di “controlla questo”.
- Prima di formulare la tua richiesta, apri la cartella di lavoro che desideri utilizzare, in modo che Tableau Agent possa leggerla.
- Se viene eseguita una competenza non corretta o non ne viene eseguita alcuna, chiedi a Prompt Coach: “Aiutami a formulare la richiesta”.Ti verrà fornita una riga contenente l’esatta frase per l’attivazione della competenza. Dovrai solo copiarla e incollarla.
- Se non riescono a svolgere una parte dell’attività, le competenze te lo comunicano, informandoti anche delle operazioni alternative che hanno eseguito.Leggi il riepilogo alla fine di ogni risposta.

### Vedi anche

Guida per gli sviluppatori di Tableau Studio \[collegamento da definire\] (in inglese)

Competenze in Tableau Exchange \[collegamento da definire\]