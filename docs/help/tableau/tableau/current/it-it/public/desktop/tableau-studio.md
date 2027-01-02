---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7568d4947c0fed520080166717f79b2b0bd468ecec578e286649218bca0ecd03
title: Mettiti all’opera con Tableau Studio
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/tableau-studio.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/tableau-studio.htm
source_site: help.tableau.com
content_type: documentation
content_hash: daeff5964ecf58157d0ba5c938205fdb3cdec4d1910f787645fce4e9030ce028
description: Tableau Studio mette a tua disposizione la potenza di Tableau Agent all’interno dell’esperienza di Tableau Desktop che ti è familiare
---
[Passa al contenuto principale](#main-content)

# Mettiti all’opera con Tableau Studio

Tableau Studio mette a tua disposizione la potenza di Tableau Agent all’interno dell’esperienza di Tableau Desktop che ti è familiare.Creata espressamente per rendere più semplice la tua esperienza di creazione, questa guida presenta le funzionalità chiave disponibili nell’intera piattaforma: la navigazione all’interno della nuova pagina iniziale, la connessione semplice e rapida alle origini dati e l’utilizzo dell’assistenza con intelligenza artificiale in Tableau Agent.Imparerai anche a ottimizzare l’area di lavoro visiva utilizzando la modalità canvas e a estendere le funzionalità con le estensioni e i pacchetti personalizzati dell’area di lavoro.

## Requisiti generali

Assicurati di:

1. Scaricare e installare Tableau Desktop versione 2026.3.1 e verificare che il tuo codice prodotto sia abilitato per Tableau Studio.
2. Verificare di disporre delle autorizzazioni utente Creator o superiori per il sito.
3. Attivare Tableau Agent per il tuo sito.
4. Accedere a un sito Tableau con una licenza idonea:
    
    - **Tableau Cloud**: richiede Tableau Cloud+, Tableau+ o la versione di prova di un nuovo sito Tableau Cloud.Per maggiori informazioni, consulta [Attivare l’intelligenza artificiale nel tuo sito Tableau Cloud](https://help.tableau.com/current/online/it-it/setup_tabAI_site_setting.htm).
    - **Tableau Server** (versione 2026.3 e successive): richiede Tableau Server+.Se utilizzi un gateway personalizzato con autenticazione OAuth, Tableau Agent nelle dashboard non è disponibile.Per maggiori informazioni, consulta [Attivare l’intelligenza artificiale per il tuo sito Tableau Server](https://help.tableau.com/current/server/it-it/sites_gai_server.htm).

**Nota**: se non disponi di Tableau+, Tableau Cloud+ o Tableau Server+, puoi esplorare Tableau Studio utilizzando la versione di prova di un nuovo sito Tableau Cloud.La versione di prova crea un nuovo sito Tableau Cloud separato da qualsiasi altro sito esistente.Per iniziare, [iscriviti a una versione di prova](https://www.tableau.com/it-it/products/trial).Accedi quindi al sito di prova come amministratore del sito e attiva Tableau Agent.Per maggiori informazioni, consulta [Attivare IA in Tableau con una versione di prova in un nuovo sito Tableau Cloud](https://help.tableau.com/current/online/it-it/setup_tabAI_site_setting.htm#turn-on-ai-in-tableau-with-a-tableau-cloud-new-site-trial).  
Se sei un utente di Tableau+, Tableau Cloud+ o Tableau Server+, non hai bisogno di una versione di prova.Scarica la versione più recente di Tableau Desktop e accedi con le tue credenziali.Gli amministratori del sito devono attivare l’impostazione del sito Tableau Agent per tutti gli utenti.

## Pagina iniziale

Quando apri Tableau Studio, la prima cosa che vedi è la nuova pagina iniziale,con un design rinnovato e visivamente aggiornato, più semplice per chi inizia e incentrato sul campo Tableau Agent.

La pagina iniziale riflette l’approccio di Tableau all’attività di creazione, basata sulla chat.L’obiettivo è offrire una nuova esperienza di creazione che non tralasci alcuna funzionalità e consenta agli utenti esperti di accedere direttamente all’interfaccia completa di Tableau che già conoscono.

Da qui puoi utilizzare i tuoi dati comunicando con Tableau Agent tramite il linguaggio naturale.L’agente attinge alla tua origine dati connessa per suggerire, creare e applicare modifiche direttamente in Tableau Studio.

### Connettersi ai dati

Quando selezioni Connetti in Tableau Studio, il nuovo menu Connetti rivela un design rinnovato e semplificato che facilita l’accesso ai dati.Invece di un lungo elenco di tipi di file e server, puoi scegliere tra quattro chiare opzioni: Origini dati pubblicate, File, Connettori e Origini dati salvate.Ciascuna opzione presenta un’icona e una breve descrizione, per consentirti di comprenderne la funzione prima di selezionarla.

Il menu Connetti condivide lo stesso obiettivo del resto della nuova esperienza: offrire un nuovo modo di iniziare che non tralasci alcuna funzionalità.I tipi di file e i database che trovavi nel riquadro Connetti sono ancora disponibili.Ora puoi raggiungerli tramite File e Connettori, dove puoi cercare all’interno dell’elenco completo delle origini.

Da lì puoi connetterti ai dati pubblicati sul server, aprire un file sul tuo computer, connetterti a un server o a un database cloud oppure riconnetterti a un’origine dati salvata.Dopo che hai effettuato la connessione, Tableau Agent può utilizzare la tua origine dati immediatamente.

## Tableau Agent

Tableau Agent è un assistente alla creazione basato sull’intelligenza artificiale e integrato in Tableau Studio che ti consente di creare e perfezionare visualizzazioni tramite conversazioni in linguaggio naturale.Anziché configurare manualmente da zero grafici, campi calcolati e fogli di lavoro, puoi descrivere ciò che desideri e Tableau Agent si occuperà del resto, attingendo all’origine dati connessa per suggerire, creare e applicare modifiche direttamente in Tableau Studio.

### Utilizzare le competenze di Tableau Studio

Le competenze di Tableau Studio sono funzionalità curate e flussi di lavoro di analisi riutilizzabili che estendono le funzionalità di Tableau Agent mantenendo i controlli di creazione di base, tra cui l’area di lavoro principale, l’interfaccia della chat e i comandi con la barra.Offrono indicazioni dettagliate per attività specializzate, come il controllo della qualità dei dati, la risoluzione di problemi relativi a errori di calcolo o la revisione di cartelle di lavoro, senza che tu debba aprirle o eseguirle manualmente.

Sebbene in generale siano simili alle funzioni di assistenza degli agenti, le competenze in Tableau si differenziano per i seguenti aspetti:

- **Affidabilità dell’esecuzione:** le funzioni di assistenza generale si basano su un’ampia conoscenza del modello e su frasi aperte, mentre le competenze installate seguono flussi di lavoro dettagliati e testati su misura per attività specifiche.
- **Meccanismo di attivazione**: i prompt generali richiedono spiegazioni descrittive, mentre le competenze si attivano automaticamente tramite brevi frasi di attivazione o comandi con la barra.
- **Ambito di origine**: le competenze integrate sono preinstallate in Tableau Studio, mentre le competenze personalizzate possono essere create o scaricate da Tableau Exchange per consentire l’esecuzione di flussi di lavoro specializzati.

Per ulteriori informazioni sulle competenze, consulta [Aggiungere competenze di Tableau Studio](https://help.tableau.com/current/pro/desktop/it-it/tableau-studio-agent-skills.htm).

### Estensioni per vibe coding

Grazie al vibe coding creare un’estensione di Tableau non richiede più competenze da sviluppatore.Puoi creare estensioni con facilità descrivendo semplicemente ciò che ti serve in un linguaggio semplice.

Tableau Agent gestisce lo scaffolding, la lettura, l’applicazione di patch, la convalida e la pubblicazione di estensioni, anche negli spazi personali.Selezionando automaticamente la piattaforma e la modalità di hosting appropriate, le sue funzionalità di creazione supportano le estensioni di visualizzazione, dashboard e area di lavoro.

## Modalità canvas

La modalità canvas espande l’area di lavoro visiva mantenendo i controlli di creazione di base, tra cui la barra degli strumenti principale (i controlli di annullamento/ripetizione, presentazione, stato attivo, Mostra e di Tableau Agent), la scheda Origine dati e la barra di stato inferiore.Nasconde la scheda Dati, gli spazi Righe e Colonne e le schede degli indicatori, dei filtri e delle pagine.

Sebbene sia simile alla modalità di presentazione, la modalità canvas si differenzia per i seguenti aspetti:

- **Persistenza dello stato:** le impostazioni della modalità di presentazione vengono salvate nel file .twb e vengono ripristinate alla successiva riapertura.Lo stato della modalità canvas non viene salvato e viene quindi reimpostato quando la cartella di lavoro viene riaperta.
- Visibilità della barra degli strumenti principale: nella modalità canvas la barra degli strumenti principale rimane visibile, mentre nella modalità di presentazione rimane nascosta.

- **Scheda Origine dati e barra di stato:** la modalità canvas le mantiene accessibili entrambe, mentre la modalità di presentazione le nasconde.

## Estensioni di area di lavoro

Le estensioni di area di lavoro sono estensioni di Tableau eseguite a livello di area di lavoro e non sono quindi legate a una cartella di lavoro specifica.Tali estensioni aggiungono app del riquadro laterale personalizzate a Tableau Studioe vengono caricate in locale dalla directory Repository personale di Tableau.

1. Per aggiungere un’estensione di area di lavoro, scarica il file .trex dell’estensione e inseriscilo nel tuo repository di Tableau.
2. In Tableau Studio, seleziona Estensioni, quindi Aggiungi estensione area di lavoro.
3. Nella finestra di dialogo visualizzata passa al tuo repository di Tableau e seleziona l’estensione che desideri caricare.

Nota: le estensioni di area di lavoro non possono essere compresse all’interno di file .twbx.Se ne ricevi una in un pacchetto importato, usa Importa pacchetto.

Per ulteriori informazioni sulle estensioni di area di lavoro, consulta [Usare le estensioni di area di lavoro](https://help.tableau.com/current/pro/desktop/it-it/tableau-studio-workspace-extensions.htm).

## Pacchetti

I pacchetti ti consentono di riunire contenuti Web ed estensioni, come le estensioni di area di lavoro, visualizzazione e dashboard, direttamente all’interno di un file .twbx per facilitare la condivisione.

Per personalizzare i pacchetti, puoi modificarli utilizzando Tableau Agent o decomprimere i file di origine e modificarli all’interno di un ambiente di sviluppo integrato.

L’accesso e la distribuzione sono gestiti tramite autorizzazioni. Le autorizzazioni standard della cartella di lavoro consentono di gestire l’utilizzo, mentre per la pubblicazione sono necessari diritti di pubblicazione. La disponibilità generale, il comportamento delle finestre popup e le origini di download sono controllati dagli amministratori del sito.

Per abilitare i pacchetti per un sito, gli amministratori devono passare a Impostazioni e selezionare Pacchetti.

## Altri articoli in questa sezione