---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: feb4c206f7eea9611140bd6006b5e2553b303759aa05ba7978632f5befced40b
title: Integrare le previsioni di Einstein Discovery in Tableau
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/einstein_discovery_predictions.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/einstein_discovery_predictions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7574853579b0f0e93404ac6c2742ef12210803f471fb8ff87cf11dad22171c2b
description: Integrate Einstein Discovery predictions into Tableau views via calculated fields and extensions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Integrare le previsioni di Einstein Discovery in Tableau

Puoi presentare le previsioni dinamiche di Einstein Discovery nelle viste e nelle dashboard di Tableau. In Tableau 2021.1 e versioni successive è possibile accedere alla potenza delle previsioni di Einstein Discovery in questi modi:

- Connettiti all’[estensione di analisi Einstein Discovery](#Analytic) per interagire con i modelli predittivi basati su Einstein Discovery da Tableau.
- Incorpora le previsioni in una cartella di lavoro di Tableau incollando gli [script di calcolo tabella generati da Einstein Discovery](#Access) nei campi calcolati di Tableau.
- Offri agli utenti previsioni dinamiche e su richiesta basate sui dati di Tableau utilizzando l’[estensione di dashboard Einstein Discovery](#Einstein).
- In Tableau Prep, [aggiungi i passaggi di previsione di Einstein Discovery ai flussi](https://help.tableau.com/current/prep/it-it/prep_predictions.htm) per arricchire l’output dei flussi con previsioni e, facoltativamente, miglioramenti e fattori principali.

**Nota**: per un’introduzione a Einstein Discovery in Tableau, vedi la pagina [Einstein Discovery in Tableau](https://www.tableau.com/it-it/products/add-ons/einstein-discovery) e la [demo](https://www.tableau.com/it-it/learn/webinars/einstein-discovery-tableau-demo) su [tableau.com](https://www.tableau.com/it-it/).

## Cos’è Einstein Discovery?

Einstein Discovery è uno strumento di analisi che integra l’analisi dei dati con la potenza dell’intelligenza artificiale utilizzando modelli di apprendimento automatico e analisi statistiche complete. Einstein Discovery esamina rapidamente milioni di righe di dati per trovare correlazioni importanti, prevedere i risultati e suggerire modi per migliorare i risultati previsti.

Per maggiori informazioni su Einstein Discovery, consulta il percorso [Gain Insight with Einstein Discovery](https://trailhead.salesforce.com/en/content/learn/trails/wave_analytics_einstein_discovery) in [Trailhead](https://trailhead.salesforce.com/en/home).

**Nota**: Einstein Discovery in Tableau è basato su [salesforce.com](https://www.salesforce.com/). Consulta il tuo contratto con [salesforce.com](https://www.salesforce.com/) per i termini applicabili.

## Requisiti per l’accesso

Per configurare e utilizzare le previsioni di Einstein Discovery in Tableau, tu e chiunque visualizza le previsioni in una cartella di lavoro di Tableau avrete bisogno di determinate licenze, accessi e autorizzazioni in Salesforce e Tableau.

#### Requisiti di Salesforce

L’integrazione di Tableau con Einstein Discovery è supportata in Tableau versione 21.1 o successiva. L’integrazione richiede:

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">requisito</th><th class="table--plain" style="text-align: left;">description</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Licenza Salesforce</b></p></td><td class="table--plain"><p>Una delle licenze seguenti:</p><ul><li>Licenza per Einstein Discovery in Tableau</li><li>Licenza per Tableau CRM Plus</li><li>Licenza per Einstein Predictions</li></ul><p>Queste licenze sono disponibili a un costo aggiuntivo.</p></td></tr><tr><td class="table--plain"><p><b>Account utente di Salesforce</b></p></td><td class="table--plain"><p>Account configurato per l’accesso a Einstein Discovery.</p><p>Se utilizzi la licenza per Einstein Discovery in Tableau, all’account utente deve essere assegnata l’autorizzazione di sistema <b>View Einstein Discovery Recommendations Via Connect API</b>.</p><p>Se utilizzi la licenza per Tableau CRM Plus o per Einstein Predictions:</p><ul><li>Per ottenere previsioni utilizzando previsioni di Einstein Discovery già distribuite, all’account deve essere assegnata l’autorizzazione di sistema <b>View Einstein Discovery Recommendations</b>.</li><li>Per compilare, distribuire e gestire le previsioni in Einstein Discovery, all’account deve essere assegnata l’autorizzazione <b>Manage Einstein Discovery</b>.</li></ul><p>Per configurare gli account utente, consulta <a href="https://help.salesforce.com/articleView?id=sf.bi_edd_help_setup.htm&amp;type=5" target="_blank" title="Collegamento all’argomento Set Up Einstein Discovery nella Guida di Salesforce." alt="Link to Set Up Einstein Discovery help topic in Salesforce help.">Set Up Einstein Discovery</a> nella Guida di Salesforce.</p></td></tr><tr><td class="table--plain"><p><b>Impostazioni dell’amministratore</b></p></td><td class="table--plain"><p>Gli amministratori di Salesforce dovranno:</p><ul><li><b>Estensione di analisi</b>: configurare Salesforce per la <a href="https://help.salesforce.com/articleView?id=sf.connected_app_create.htm&amp;type=5" target="_blank">creazione di un’app connessa</a> per Tableau Server (<a href="https://help.salesforce.com/articleView?id=sf.connected_app_create_basics.htm&amp;type=5" target="_blank">di base</a>). Richiesto solo per Tableau Server.</li><li><b>Estensione di dashboard</b>: aggiungere il dominio del sito web di Tableau Server o Tableau Cloud all’elenco consentiti CORS (Cross-Origin Resource Sharing) di Salesforce.</li></ul></td></tr></tbody></table>

#### Requisiti di Tableau  
  

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">requisito</th><th class="table--plain" style="text-align: left;">description</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Licenza e autorizzazioni di Tableau</b></p></td><td class="table--plain"><p>Gli autori che devono configurare l’estensione di dashboard Einstein Discovery avranno bisogno di una licenza Creator o Explorer e di autorizzazioni che consentano loro di modificare e salvare le cartelle di lavoro.</p><p>Gli utenti Creator, Explorer e Viewer dovranno eseguire l’accesso all’account dell’organizzazione Salesforce per accedere alle previsioni nell’estensione di dashboard Einstein Discovery in Tableau.</p></td></tr><tr><td class="table--plain"><p><b>Account utente di Tableau</b></p></td><td class="table--plain"><p>In Tableau Cloud e Tableau Server, gli utenti possono salvare le credenziali dell’account utente Salesforce insieme al proprio account utente Tableau.</p></td></tr><tr><td class="table--plain"><p><b>Impostazioni dell’amministratore</b></p></td><td class="table--plain"><p>Gli amministratori di Tableau Server dovranno configurare Tableau Server per OAuth (consente l’accesso alle previsioni da Tableau). Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server/it-it/config_einstein_extensions.htm" target="_blank">Configurare l’integrazione Einstein Discovery</a> nella Guida di Tableau Server.</p><p>Per consentire agli utenti di visualizzare le previsioni nei calcoli tabella pubblicati, gli amministratori di Tableau Server devono abilitare le estensioni di analisi per il sito. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server/it-it/config_r_tabpy.htm" target="_blank">Configurare la connessione con le estensioni di analisi</a> nella Guida di Tableau Server.</p><p>Per maggiori informazioni sulla configurazione di Tableau Server, consulta <a href="https://help.tableau.com/current/server/it-it/config_einstein_extensions.htm" target="_blank">Configurare l’integrazione di Einstein Discovery (Tableau Server)</a>.</p><p>Per maggiori informazioni sulla configurazione di Tableau Cloud, consulta <a href="https://help.tableau.com/current/online/it-it/config_einstein_extensions.htm" target="_blank">Configurare l’integrazione di Einstein Discovery (Tableau Cloud)</a>.</p></td></tr></tbody></table>

## Supporto dell’estensione di analisi per le previsioni di Einstein Discovery

Einstein Discovery in Tableau offre previsioni e miglioramenti affidabili e intuitivi da Einstein Discovery a ogni utente di Tableau in tutta l’organizzazione. Gli autori delle cartelle di lavoro possono creare e condividere visualizzazioni e dashboard che integrano dinamicamente le previsioni dei modelli predittivi distribuiti in Salesforce [Einstein Discovery](https://help.salesforce.com/articleView?id=sf.bi_edd_about.htm&type=5).

Gli autori impostano l’estensione di analisi di Einstein Discovery per l’utilizzo in una cartella di lavoro e quindi possono incorporare previsioni basate su Einstein Discovery direttamente in Tableau utilizzando i campi calcolati.

![Finestra di dialogo con un messaggio per la connessione a Einstein Discovery.](/tableau/current/it-it/pro/desktop/it-it/Img/external_analytics_05.png)

### Accedere alle previsioni di Einstein Discovery nei campi calcolati di Tableau

Con Tableau connesso all’estensione di analisi Einstein Discovery, puoi incorporare le previsioni direttamente nei campi calcolati. In Salesforce utilizza Model Manager per generare automaticamente uno script di calcolo tabella di Tableau e quindi incollalo in un campo calcolato da utilizzare in una cartella di lavoro di Tableau. Lo script di calcolo tabella accede ai modelli predittivi distribuiti in Salesforce chiamando l’ID della previsione e passando i dati necessari per il modello.

![Frammento di codice che visualizza uno script che definisce un modello predittivo per una consegna puntuale.](/tableau/current/it-it/pro/desktop/it-it/Img/EDpredictions_calcfieldscript.png)

Puoi creare visualizzazioni ottimizzate per le previsioni in Tableau Desktop, Tableau Cloud o Tableau Server oppure pubblicarle sul web.

Per maggiori informazioni, consulta [Einstein Discovery](https://help.tableau.com/current/pro/desktop/it-it/r_connection_manage.htm#Einstein2) in [Passare espressioni con le estensioni di analisi](https://help.tableau.com/current/pro/desktop/it-it/r_connection_manage.htm).

## Estensione di dashboard Einstein Discovery in Tableau

Integra previsioni su richiesta e interpretabili da Einstein Discovery nelle dashboard di Tableau. Gli autori creano i fogli di lavoro e la dashboard, quindi configurano l’estensione di dashboard Einstein Discovery per l’utilizzo di una definizione di previsione di Einstein Discovery selezionata, che utilizza i dati di origine disponibili nella dashboard per derivare le previsioni. Gli utenti che visualizzano e utilizzano la dashboard possono fare clic sui diversi indicatori nella visualizzazione Tableau per esplorare le previsioni.

![Un esempio di dashboard con previsioni di Einstein Discovery](/tableau/current/it-it/pro/desktop/it-it/Img/EDpredictions_dashext_intro.gif)

Per maggiori informazioni, consulta [Esplorare le previsioni in Tableau con l’estensione di dashboard Einstein Discovery](https://help.tableau.com/current/pro/desktop/it-it/einstein_discovery_dashboard_extension.htm).

## Altri articoli in questa sezione