---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 697c47145bcbd0794b75e2cc4ed1b63bc1693ee26d301fd2271e7a123edfab9a
title: Creare viste ed esplorare i dati con Tableau Agent
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/desktop_einstein.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/desktop_einstein.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 62b49bc1d0db4f3cb44c4cc70c28b09260571367238b27470e69333bdd968f59
description: Build views and explore data using the generative AI Tableau Agent in Tableau Desktop.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Creare viste ed esplorare i dati con Tableau Agent

> [!WARNING]
> 
> A partire dal 14 ottobre 2025, Data Cloud è stato ribattezzato Data 360. Durante la transizione potresti riscontrare ancora riferimenti a Data Cloud nell’applicazione e nella documentazione. Anche se il nome è cambiato, la funzionalità e i contenuti rimangono invariati.

_Supportato in Tableau Desktop versione 2025.1 e successive._

Tableau Agent è una funzionalità di IA generativa disponibile in Tableau Desktop, Tableau Cloud e Tableau Server (versione 2025.3 e successive), che può essere aiutarti a scoprire nuove informazioni dettagliate con l’aiuto di un assistente conversazionale.

Con Tableau Agent puoi:

- Esplorare i dati
- Creare visualizzazioni
- Creare e spiegare calcoli
- Configurare le impostazioni di Tableau Agent nelle dashboard.

Connettiti a una cartella di lavoro o a un’origine dati e utilizza il linguaggio naturale per eseguire analisi visive.Utilizza Tableau Agent e l’interfaccia utente di Tableau insieme per ottenere informazioni dettagliate più rapidamente.Con Tableau Agent, fissare un canvas vuoto diventa un ricordo del passato.

![Foglio di lavoro di Tableau Desktop che mostra la schermata di benvenuto di Tableau Agent.](/tableau/current/it-it/pro/desktop/it-it/Img/tab_gai_desktop_welcome.png "tab")

Tableau Agent può aiutarti con attività quali:

- **Avviare la tua analisi**: Tableau Agent può suggerire domande analitiche basate sui tuoi dati
- **Creare una visualizzazione**: “Quanti film d’azione ha girato ciascun regista?”
- **Scegliere il tipo di grafico migliore per un’analisi**: “Mostrami la distribuzione dei voti degli studenti”
- **Eseguire l’analisi delle serie temporali**: “In quale mese è stata registrata la maggiore crescita del numero di donatori rispetto al mese precedente?”
- **Creare campi calcolati**: “Crea un campo che calcola la differenza tra le date di apertura e chiusura del caso e arrotonda alle settimane”
- **Spiegare i calcoli**: “Spiega il calcolo dei “Giorni di spedizione effettivi””
- **Filtrare e ordinare i dati**: “Analizza solo Saltwater e mostrami i pesci con le opzioni di acquario più piccole”

## Tableau Agent nelle dashboard

Tableau Agent nelle dashboard consente agli utenti delle dashboard di ottenere un riepilogo della dashboard o di trovare rapidamente informazioni dettagliate.Gli utenti possono anche porre domande specifiche sui propri dati utilizzando il linguaggio naturale.

**Nota**: a partire dalla versione 2026.3, in Tableau Desktop puoi solo configurare le impostazioni di Tableau Agent nelle dashboard.Per accedere a questa funzionalità, devi essere connesso a un sito Tableau Cloud con Tableau Cloud+ o Tableau+ (o a un sito di prova di Tableau Cloud) con Tableau Agent nelle dashboard attivato.Tableau Agent nelle dashboard non è disponibile quando sei connesso a un sito Tableau Server.Per utilizzare tutte le funzionalità di Tableau Agent nelle dashboard, apri la dashboard sul Web.Per maggiori informazioni, consulta [Tableau Agent nelle dashboard](https://help.tableau.com/current/pro/desktop/it-it/dashboard_narratives_overview.htm).

### Configurare Tableau Agent nelle dashboard

Per consentire agli utenti della dashboard di accedere alle funzionalità Panoramica della dashboard, Informazioni dettagliate della dashboard e Domande e risposte sulla dashboard, puoi attivare o disattivare le singole funzionalità.

**Nota**: devi inoltre concedere loro le autorizzazioni Accesso all’IA e Query sui dati completi.Concedendo queste autorizzazioni agli utenti, tutte le funzionalità vengono attivate per impostazione predefinita e risultano disponibili nella dashboard.A partire dalla versione 2026.3.1, gli utenti possono anche richiedere le autorizzazioni direttamente in Tableau Agent.Per maggiori informazioni, consulta [Autorizzazioni](https://help.tableau.com/current/online/it-it/permissions.htm#DashboardAgent).

Tableau Agent nelle dashboard supporta le seguenti funzionalità:

- **Domande e risposte sulla dashboard**: consente agli utenti di porre domande di tipo “Quale” e “Perché” utilizzando il linguaggio naturale.Ad esempio, puoi chiedere “Quali strutture della California classificate come centri di pronto soccorso hanno un tempo medio di attesa superiore a 90 minuti?” oppure“Perché “Cliente A” presenta ha un utile negativo così elevato?”.Se agli utenti sono state concesse le autorizzazioni di Query sui dati completi, questa funzionalità consente loro di analizzare in modo approfondito i dati della dashboard, nonché l’origine dati sottostante.
- **Panoramica della dashboard**: analizza le visualizzazioni presenti in una dashboard e restituisce un riepilogo che illustra il contenuto della dashboard.In questo modo gli utenti possono ottenere rapidamente informazioni sul contesto della dashboard ed essere certi che è rispondente alle loro esigenze.
- **Informazioni dettagliate della dashboard**: crea un insieme di informazioni dettagliate riepilogative basate sulle visualizzazioni presenti nella dashboard.Con Informazioni dettagliate della dashboard, gli utilizzatori di dashboard possono concentrarsi rapidamente sulle informazioni dettagliate che li interessano maggiormente, visualizzazione per visualizzazione.
    
    ![Riquadro Configura impostazioni di Tableau Agent.](/tableau/current/it-it/pro/desktop/it-it/Img/tab_gai_dashboard_config_desktop_264.png)

In qualità di autore di dashboard, puoi anche modificare le impostazioni delle informazioni dettagliate in modo da includere solo le visualizzazioni che desideri vengano prese in considerazione dalla funzionalità Informazioni dettagliate della dashboard.

![Riquadro Configura impostazioni di Tableau Agent che mostra le opzioni per includere o escludere le visualizzazioni.](/tableau/current/it-it/pro/desktop/it-it/Img/tab_gai_dashboard_config_desktop_included_viz_264.png)

Per maggiori informazioni, consulta Esplorare le dashboard con Tableau Agent (Beta).

## Tableau Agent e fiducia

Tableau Agent (in Tableau Cloud) si basa su [Einstein Trust Layer](https://help.tableau.com/current/tableau/it-it/tableau_gai_einstein_trust_layer.htm) e ne eredita tutte le funzionalità in termini di sicurezza, governance e attendibilità.Quando interagisci con Tableau Agent, i dati e le conversazioni inviati al modello linguistico di grandi dimensioni (LLM) non vengono salvati nel modello.I dati del cliente non vengono mai utilizzati per il training del modello.Per maggiori informazioni su IA in Tableau, ovvero Einstein Trust Layer, vedere [IA in Tableau](https://help.tableau.com/current/tableau/it-it/about_tableau_gai.htm).

Tableau Agent in Tableau Server (versione 2025.3 e successive) non utilizza Einstein Trust Layer.È invece possibile connettersi direttamente al provider di modelli linguistici di grandi dimensioni (LLM).Per ulteriori informazioni, consulta [IA in Tableau e fiducia](https://help.tableau.com/current/tableau/it-it/tableau_gai_einstein_trust.htm) e [Attivare l’intelligenza artificiale nel sito di Tableau Server](https://help.tableau.com/current/server/it-it/sites_gai_server.htm).

## Considerazioni sulla fatturazione di Tableau Agent

**Nota**: a partire da ottobre 2025, IA in Tableau non utilizza più crediti per le richieste di Einstein per l’utilizzo dell’intelligenza artificiale.Altri servizi, come i servizi Data 360, possono comunque utilizzare altri tipi di crediti.I crediti Data 360 includono i crediti Data Service e i crediti Flex.Il tipo e il numero di crediti utilizzati variano in base al modello di credito scelto per la tua organizzazione Salesforce.Per maggiori informazioni, consulta [Einstein Request & Flex Credit Rate Card Updates: FAQ](https://help.salesforce.com/s/articleView?id=005197697&type=1) e [Considerazioni sulla fatturazione per controllo e feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) nel Centro assistenza di Salesforce.

L’utilizzo delle funzionalità di IA generativa quando sei connesso a Tableau Cloud può implicare il consumo di crediti Data 360 se utilizzi la funzionalità di raccolta e archiviazione dei dati di Einstein (nota anche come audit trail) durante la configurazione di IA in Tableau.Per maggiori informazioni, consulta [Utilizzo di IA in Tableau](https://help.tableau.com/current/tableau/it-it/tableau_gai_usage.htm).

Se utilizzi funzionalità di IA generativa quando sei connesso a Tableau Server, ti connetterai al provider LLM della tua organizzazione.Le richieste non vengono elaborate tramite Einstein Trust Layer né comportano costi associati.Il tuo utilizzo verrà fatturato direttamente, in base al tuo contratto specifico con il provider LLM.Per maggiori informazioni, consulta [Attivare l’intelligenza artificiale per il tuo sito Tableau Server](https://help.tableau.com/current/server/it-it/sites_gai_server.htm).

## Mettiti all’opera con Tableau Agent

Puoi aprire Tableau Agent selezionando l’icona di Agent ![Icona di Tableau Agent](/tableau/current/it-it/pro/desktop/it-it/Img/tab_gai_desktop_agent_icon.png) nella barra degli strumenti accanto a Mostra oppure dalla barra superiore nell’editor di calcolo.

L’icona verrà visualizzata o sarà attiva solo se vengono soddisfatte le seguenti condizioni:

- **Tableau Cloud**: hai una connessione Internet attiva e hai [eseguito l’accesso](https://help.tableau.com/current/pro/desktop/it-it/sign_in_server.htm#tableau-cloud) a un sito Tableau Cloud con Tableau Cloud+ o Tableau+ e AI in Tableau attivati per il Web authoring.Devi inoltre disporre delle autorizzazioni per accedere a Tableau Agent.Per maggiori informazioni, consulta [Attivare IA in Tableau per il tuo sito](https://help.tableau.com/current/online/it-it/setup_tabAI_site_setting.htm).
    
    - Se non disponi di un sito Tableau Cloud con Tableau Cloud+ o Tableau+, ma desideri provare le funzionalità di Tableau Agent, puoi iscriverti e richiedere una versione di prova gratuita di Tableau Cloud che include funzionalità di Tableau Agent.Per iniziare la tua prova, compila questo [modulo](https://www.tableau.com/it-it/products/trial) oppure contatta il tuo Account Executive.
- **Tableau Server** (versione 2025.3 e successive): hai eseguito l’accesso a un sito Tableau Server con IA in Tableau configurato e attivato per il Web authoring.Per maggiori informazioni, consulta [Attivare l’intelligenza artificiale per il tuo sito Tableau Server](https://help.tableau.com/current/server/it-it/sites_gai_server.htm).
- Ti trovi nella scheda di un foglio di lavoro e sei connesso a un’origine dati.
- Tableau Agent non è disponibile per le storie.A partire dalla versione 2026.3, se ti connetti a Tableau Cloud, puoi configurare le impostazioni per Tableau Agent nelle dashboard, ma non accedere ad altre funzionalità.Tableau Agent nelle dashboard non è disponibile quando sei connesso a un sito Tableau Server.Per maggiori informazioni, consulta [Tableau Agent nelle dashboard](https://help.tableau.com/current/pro/desktop/it-it/dashboard_narratives_overview.htm).

Tableau Agent è consigliato per l’uso su estrazioni dati o dati basati su file per migliorare le prestazioni.Tableau Agent per l’ambiente di creazione di visualizzazioni funziona anche con connessioni live o file caricati con tipo di file .hyper, .csv, .txt e .xlsx.I cubi non sono attualmente supportati.

Per ulteriori informazioni sulle funzionalità di Tableau Agent e come ottenere i risultati migliori, consulta [Esplorare i dati con Tableau Agent](https://help.tableau.com/current/online/it-it/web_author_einstein.htm) e [Domande frequenti su Tableau Agent](https://help.tableau.com/current/online/it-it/web_author_einstein_faq.htm).