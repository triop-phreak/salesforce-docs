---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 73ba85f20ba8a6cdcc668d250516e9564214cbe5644fb733414994ce14b4ebd7
title: Utilizzare Tableau Agent per Tableau Studio
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/tableau-studio-agent.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/tableau-studio-agent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 337da933498c44a7b693bb4af381e08210089c6315b9795dfe1a281a9d49e760
description: Tableau Agent è un assistente alla creazione basato sull’intelligenza artificiale e integrato in Tableau Studio che ti consente di creare e perfezionare visualizzazioni tramite conversazioni in linguaggio naturale
---
[Passa al contenuto principale](#main-content)

# Utilizzare Tableau Agent per Tableau Studio

Tableau Agent è un assistente alla creazione basato sull’intelligenza artificiale e integrato in Tableau Studio che ti consente di creare e perfezionare visualizzazioni tramite conversazioni in linguaggio naturale.Anziché configurare manualmente da zero grafici, campi calcolati e fogli di lavoro, puoi descrivere ciò che desideri e Tableau Agent si occuperà del resto, attingendo all’origine dati connessa per suggerire, creare e applicare modifiche direttamente in Tableau Studio.

## Requisiti generali

Assicurati di:

1. Scaricare e installare Tableau Desktop versione 2026.3.1 e verificare che il tuo codice prodotto sia abilitato per Tableau Studio.
2. Verificare di disporre delle autorizzazioni utente Creator o superiori per il sito.
3. Attivare Tableau Agent per il tuo sito.
4. Accedere a un sito Tableau con una licenza idonea:
    
    **Tableau Cloud**: richiede Tableau Cloud+, Tableau+ o un sito di prova di Tableau Cloud.Per maggiori informazioni, consulta [Attivare l’intelligenza artificiale nel tuo sito Tableau Cloud](https://help.tableau.com/current/online/it-it/setup_tabAI_site_setting.htm).
    
    **Tableau Server** (versione 2026.3 e successive): richiede Tableau Server+.Se utilizzi un gateway personalizzato con autenticazione OAuth, Tableau Agent nelle dashboard non è disponibile.Per maggiori informazioni, consulta [Attivare l’intelligenza artificiale per il tuo sito Tableau Server](https://help.tableau.com/current/server/it-it/sites_gai_server.htm).

**Nota**: se non disponi di Tableau+, Tableau Cloud+ o Tableau Server+, puoi esplorare Tableau Studio utilizzando la versione di prova di un nuovo sito Tableau Cloud.La versione di prova crea un nuovo sito Tableau Cloud separato da qualsiasi altro sito esistente.Per iniziare, [iscriviti a una versione di prova](https://www.tableau.com/it-it/products/trial).Accedi quindi al sito di prova come amministratore del sito e attiva Tableau Agent.Per maggiori informazioni, consulta [Attivare IA in Tableau con una versione di prova in un nuovo sito Tableau Cloud.](https://help.tableau.com/current/online/it-it/setup_tabAI_site_setting.htm#turn-on-ai-in-tableau-with-a-tableau-cloud-new-site-trial)  
  
Se sei un utente di Tableau+, Tableau Cloud+ o Tableau Server+, non hai bisogno di una versione di prova.Scarica la versione più recente di Tableau Desktop e accedi con le tue credenziali.Gli amministratori del sito devono attivare l’impostazione del sito Tableau Agent per tutti gli utenti.

## Configurare Tableau Agent

Quando avvii Tableau Agent per la prima volta, devi accettare il contratto di licenza con l’utente finale (EULA, End User License Agreement) di Anthropic e scegliere una directory di progetto in cui archiviare i tuoi file di progetto.

### Richiamare Tableau Agent

Puoi aprire l’agente in due modi:

- Menu Estensioni: espandi il menu Estensioni e seleziona Tableau Agent.
- Icona Tableau Agent: seleziona l’icona di Tableau Agent sul lato destro della barra degli strumenti in Tableau Studio.

### Accettare l’EULA di Anthropic

Prima di utilizzare Tableau Agent in Tableau Studio, devi accettare l’EULA di Anthropic quando richiesto.

1. Avvia Tableau Studio.
2. Richiama Tableau Agent.
3. Leggi e accetta l’EULA di Anthropic per continuare.
4. Se la tua organizzazione gestisce i criteri in modo centralizzato, verifica se sono necessarie ulteriori approvazioni dell’amministratore.

### In che modo Tableau Agent protegge i tuoi dati

Tableau Agent protegge i tuoi dati e le tue interazioni in modo diverso a seconda che il sito Tableau connesso si trovi in Tableau Cloud o in Tableau Server:

- **Tableau Cloud:** Tableau Agent si basa su Einstein Trust Layer.Quando interagisci con l’agente, il modello LLM non memorizza né i tuoi dati né le tue conversazioni e i dati del cliente non vengono mai utilizzati per addestrare modelli globali.
- **Tableau Server**: Tableau Agent si connette direttamente al provider LLM designato della tua organizzazione.Poiché queste richieste aggirano Einstein Trust Layer, la protezione delle informazioni di identificazione personale (PII), la conservazione dei dati e la sicurezza sono rigorosamente gestite in base al contratto aziendale che la tua organizzazione ha stipulato con il provider LLM.

Se utilizzi la configurazione predefinita di Tableau Agent senza connettere un’organizzazione Salesforce personalizzata, verrà creata automaticamente una connessione a un’organizzazione Salesforce condivisa e sicura.Con questa configurazione predefinita Einstein Trust Layer e l’IA generativa sono preabilitati e garantiscono una protezione dei dati immediatamente disponibile.

Se hai effettuato la connessione a un’organizzazione Salesforce configurata, Einstein Trust Layer protegge le informazioni di identificazione personale (PII) tramite mascheramento dei dati basato su modello prima dell’invio dei prompt al modello LLM.

Einstein Trust Layer è un’architettura sicura per l’intelligenza artificiale integrata nella piattaforma Salesforce.Si tratta di un insieme di accordi, tecnologie di sicurezza e controlli sui dati e sulla privacy utilizzati per proteggere la tua azienda mentre esplori le soluzioni di intelligenza artificiale generativa.

Come ulteriore livello di sicurezza, Einstein Trust Layer si assicura che il modello LLM dimentichi sia il prompt che la risposta immediatamente dopo l’elaborazione.

Per ulteriori informazioni, consulta [IA in Tableau e fiducia](https://help.tableau.com/current/tableau/it-it/tableau_gai_einstein_trust.htm).

## Utilizzare Tableau Agent per semplificare la visualizzazione dei dati

Grazie ai modelli di grafico integrati, alle competenze in Tableau e alla stretta integrazione con la piattaforma di creazione di Tableau, Tableau Agent è in grado di accelerare il passaggio da dati non elaborati a informazioni dettagliate ricche di significato.

Dopo aver aperto la finestra di Tableau Agent, puoi creare visualizzazioni, risolvere problemi relativi ai calcoli o elaborare idee originali per raccontare la tua storia nel modo più efficace utilizzando il linguaggio naturale.

Chiedi il grafico che desideri, ad esempio un grafico a barre, a linee o a cascata oppure un diagramma a scatola.L’agente selezionerà un’associazione del modello (indicata da “Associazione del modello” nella chat) e la collegherà alla tua origine dati e ai tuoi campi.Non è disponibile una raccolta di modelli da sfogliare perché solo l’agente può utilizzare i modelli.Tableau Studio può utilizzare come modelli anche i segnalibri (file .tbm) della tua cartella Segnalibri.

Le competenze in Tableau sono istruzioni scritte per tipi specifici di attività.Puoi trovarle nella libreria Competenze.L’agente usa una competenza dove è più adatta. In alternativa, puoi chiamarne una tu con /skill-name.

### Accedere alla cronologia delle chat

Utilizza la cronologia delle chat per continuare un lavoro già iniziato anziché ricominciare da zero a ogni nuova sessione.

1. Apri Cronologia chat nell’angolo superiore destro della finestra di Tableau Agent.
2. Cerca tra le chat precedenti per argomento.
3. Se desideri un nuovo contesto, avvia una nuova chat.
4. Per evitare di duplicare il lavoro, riutilizza gli output e le risorse precedenti ogni volta che è appropriato.

Tableau Agent è in grado di ricordare da una chat all’altra diversi dettagli del tuo lavoro, ad esempio preferenze e contesto, e li utilizza per offrire risposte personalizzate.Non è possibile visualizzare o gestire i dettagli memorizzati nella finestra di Tableau Agent.L’agente li scrive in una cartella in Repository personale di Tableau: My Tableau Repository/Tableau Agent/.memories.

### Utilizzare le modalità dell’agente

Tableau Studio supporta diverse modalità di lavoro a seconda della complessità e della rapidità di esecuzione delle attività.

#### Modalità pianificazione

Usa la modalità pianificazione per attività più lunghe, che richiedono ragionamenti approfonditi o un uso intensivo di token.

- Ideale per l’analisi a più fasi e le richieste con ambiguità più elevata.
- Favorisce il ragionamento deliberato dell’agente prima dell’azione.
- Utile se prevedi più iterazioni di pianificazione e perfezionamento.

#### Modalità esecuzione automatica

Usa la modalità esecuzione automatica

- L’esecuzione dell’agente genera meno interruzioni dei flussi di routine.
- Ideale se desideri maggiore rapidità di esecuzione end-to-end.
- Più efficiente se abbinata a una configurazione di progetto attendibile e a prompt chiari.

### Utilizzare le competenze

Le competenze di Tableau Studio sono flussi di lavoro riutilizzabili e funzionalità curate progettate per agevolare Tableau Agent nelle attività specializzate in Tableau Studio.Anziché completare manualmente processi ripetitivi o complessi, ad esempio il controllo della qualità dei dati, la risoluzione di problemi relativi a errori di calcolo, la revisione di cartelle di lavoro o l’eliminazione di fogli di lavoro duplicati, puoi descrivere i tuoi obiettivi in un linguaggio semplice.Tableau Agent identificherà e applicherà automaticamente la competenza appropriata direttamente nel tuo flusso di lavoro di creazione.

Sono disponibili due categorie principali di competenze: competenze integrate e competenze personalizzate.

#### Competenze integrate

Un’installazione di Tableau Studio ha in dotazione numerose competenze create da Tableau per aiutarti nel corso delle tue prime attività.Nuove competenze integrate vengono aggiunte con una certa frequenza.

#### Competenze personalizzate

Per estendere le funzionalità predefinite di Tableau Agent, puoi creare competenze personalizzate o trovare in Tableau Exchange competenze preconfigurate adatte alle tue attività specifiche.

### Modificare un messaggio precedente

Per tornare indietro nella chat e prendere una direzione diversa, puoi modifica un messaggio precedente.Utilizza questa funzionalità quando il percorso del prompt prende una direzione indesiderata o vuoi confrontare direzioni alternative.

La modifica di un messaggio si limita a modificare la conversazione.Non annulla le modifiche apportate dall’agente alla cartella di lavoro, quindi i fogli, i calcoli o le formattazioni eventualmente creati rimangono invariati.Per annullare le modifiche alla cartella di lavoro, usa Annulla in Tableau.

1. Nella finestra di Tableau Agent passa il puntatore del mouse sul messaggio che desideri modificare.
2. Seleziona l’icona Modifica (la matita).
3. Aggiorna il messaggio, quindi seleziona Invia.Per ignorare le modifiche, seleziona Annulla.

**Nota**: non puoi modificare il primo messaggio di una chat.Se devi tornare così indietro, avvia una nuova chat.