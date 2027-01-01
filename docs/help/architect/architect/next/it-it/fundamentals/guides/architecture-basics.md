---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 2ef45a97324b8a55e74c4de3a45d301e7afbcc7808a9639f65aaa62dc081e538
title: Nozioni di base sull'architettura
collection: architect
version: next
locale: it-it
portal_url: https://docs.salesforce.com/architect/next/it-it/fundamentals/guides/architecture-basics.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/it-it/fundamentals/guide/architecture-basics.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 299de07045f676b156079805117c150bb48730040ba65817096d31c50cfee3f0
products:
  - Nozioni di base
  - Architect Site Content Repo
updated_at: 2022-08-01T00:00:00Z
---
# Introduzione

Salesforce Customer 360 Platform offre una potente [architettura multi-tenant basata sui metadati](https://staging.architect.salesforce.com/docs/architect/it-it/fundamentals/guide/platform-multitenant-architecture) a ogni singola istanza tenant di Salesforce (detta anche «organizzazione»). Questo documento di base sull'architettura offre una panoramica delle aree in cui l'architettura sottostante di Salesforce Platform crea una considerazione chiave per le architetture delle soluzioni create sulla piattaforma.

Quando si progettano architetture in Salesforce Platform è necessario comprendere tre aspetti essenziali:

- [Transazioni](https://staging.architect.salesforce.com/docs/architect/it-it/fundamentals/guide/architecture-basics#transazioni)
- [Metadati e dati](https://staging.architect.salesforce.com/docs/architect/it-it/fundamentals/guide/architecture-basics#metadati-e-dati)
- [API piattaforma](https://staging.architect.salesforce.com/docs/architect/it-it/fundamentals/guide/architecture-basics#api-piattaforma)

## Transazioni

In Salesforce Platform, una transazione può essere istanziata mediante l'esecuzione di codice e/o un'operazione di database. Una competenza fondamentale per l'architettura in Salesforce è capire come la piattaforma definisce e controlla le transazioni per i tenant. Per mantenere le risorse per tutti i tenant, Salesforce impone dei limiti a ogni tenant, calcolati per transazione e per organizzazione.

A livello transazionale, Salesforce imposta [limiti di esecuzione](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm) per garantire che le singole istanze di esecuzione del codice e le transazioni del database non monopolizzino le risorse di elaborazione condivise. A livello di organizzazione, Salesforce imposta dei limiti in base alla [versione e tipo](https://help.salesforce.com/s/articleView?id=sf.overview_limits_general.htm&type=5) di funzione. I limiti dell'organizzazione includono anche un calcolo periodico dell'utilizzo dell'API in tutte le transazioni dell'organizzazione, che sono soggette ai [limiti API](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_api.htm).

Vediamo più in dettaglio due parti chiave delle transazioni in Salesforce Platform: il contesto di esecuzione e la manipolazione del database.

### Contesto di esecuzione

Salesforce calcola i limiti delle transazioni in base a un concetto di [contesto di esecuzione](https://trailhead.salesforce.com/content/learn/modules/apex_basics_dotnet/execution_context). È importante tenere presente che per le applicazioni Salesforce ciò non riguarda esclusivamente le esecuzioni di codice personalizzato all'interno di una singola organizzazione Salesforce. Il contesto di esecuzione si basa sul motore di runtime piattaforma e su tutto il codice disponibile per il motore di runtime per un tenant specifico. Ciò significa che il codice personalizzato definito all'interno di un'organizzazione tenant, il codice dei pacchetti installati con tale organizzazione e il codice contenuto nei servizi Salesforce Platform possono istanziare una transazione. La piattaforma distingue i diversi tipi di Apex Code e calcola i limiti del governor in base a tali distinzioni.

Vedere la guida per sviluppatori Apex per ulteriori informazioni sui [limiti delle transazioni Apex](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm).

### Manipolazione del database

Quando una transazione implica la manipolazione del database, un [ordine di esecuzione](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers_order_of_execution.htm) incorporato prescrive come si comporteranno le diverse parti della configurazione e del codice dell'organizzazione. Una chiave per capire come utilizzare correttamente l'ordine di esecuzione nelle applicazioni Salesforce è capire la solida integrità dei dati fornita da questo comportamento per le applicazioni Salesforce.

<a href="https://architect.salesforce.com/ns-assets/legacy/salesforce-order-of-execution-diagram.png" target="_blank">
    <image style="width:100%;border:1px solid #e5e5e5;margin-top:1rem;margin-bottom:1rem" src="https://architect.salesforce.com/ns-assets/legacy/salesforce-order-of-execution-diagram.png" alt="Salesforce Order of Execution Diagram">
</a>

La piattaforma espone le variabili di contesto per lo stato delle operazioni del database sotto forma di [variabili di contesto](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers_context_variables.htm) trigger. È importante capire che queste variabili di contesto dei trigger descrivono gli stati di runtime per tutte le transazioni di database nell'organizzazione Salesforce, indipendentemente dal fatto che nell'organizzazione siano stati definiti trigger Apex personalizzati. Sono disponibili per strumenti dichiarativi come Flusso Salesforce.

In Salesforce, i dati non vengono confermati (né le transazioni dei dati vengono finalizzate) fino a quando i comportamenti finali _dopo_ il trigger descritti nell'ordine di esecuzione non vengono completati correttamente. Ciò significa che eventuali errori fatali o comportamenti non idonei durante una transazione di dati che si verificano in contesti _precedenti_ o _successivi_ causeranno il ritiro di tutte le operazioni sui dati all'interno della transazione. Le modifiche richieste ai dati dei record non vengono confermate nel database e non viene eseguita alcuna logica post-commit. (Apex espone i [metodi del database](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_transaction_control.htm) per consentire un controllo più granulare dei punti di salvataggio e del comportamento di ritiro).

Un anti-schema chiave da evitare nell'architettura Salesforce è il tentativo di abbreviare o sostituire l'ordine di esecuzione incorporato della piattaforma.

Per un'analisi più approfondita della logica alla base di questi comportamenti di integrità dei dati incorporati, vedere [Inside and Out: Transazioni](https://engineering.salesforce.com/inside-and-out-transactions-b9535faa5924) nel blog di Salesforce Engineering.

## Metadati e dati

Quando si sceglie come personalizzare ed estendere all'interno di un'organizzazione Salesforce, è importante capire quali dati verranno considerati e quali metadati verranno considerati dal punto di vista di Salesforce Platform. Per un'analisi approfondita dell'architettura sottostante a questa distinzione dati/metadati, nel documento [Platform Multitenant Architecture](https://staging.architect.salesforce.com/docs/architect/it-it/fundamentals/guide/platform-multitenant-architecture#livello-di-dati-piattaforma) Fundamentals doc.

Questa distinzione avrà effetto su molti aspetti del ciclo di vita dello sviluppo dell'applicazione, ad esempio: se un artefatto verrà copiato o meno negli [ambienti di sviluppo Sandbox](https://help.salesforce.com/s/articleView?id=sf.create_test_instance.htm&type=5), come può essere migrato ad altri ambienti, se può o meno far parte di un [pacchetto](https://developer.salesforce.com/docs/atlas.en-us.packagingGuide.meta/packagingGuide/sharing_apps.htm).

La tabella seguente offre un rapido confronto tra le prestazioni dei dati e i metadati in relazione alle parti chiave del ciclo di vita dell'applicazione:

<table>
    <tbody>
        <tr>
            <th scope="colgroup" colspan="1">Comportamento</th>
            <th scope="colgroup" colspan="1">Data</th>
            <th scope="colgroup" colspan="1">Metadata</th>
        </tr>
        <tr>
            <td>Copiato dalla produzione negli ambienti Sandbox</td>
            <td>No*</td>
            <td>Sì</td>
        </tr>
        <tr>
            <td>Migrazione per API dei metadati</td>
            <td>No</td>
            <td>Sì**</td>
        </tr>
        <tr>
            <td>Migrazione per caricamento dati</td>
            <td>Sì</td>
            <td>No</td>
        </tr>
        <tr>
            <td>Può essere incluso nei pacchetti</td>
            <td>No</td>
            <td>Sì**</td>
        </tr>
        <tr>
            <td>Conta ai fini dei limiti di memoria dati</td>
            <td>Sì</td>
            <td>No</td>
        </tr>
        <tr>
         <td colspan="3">*I Sandbox con copia completa e parziale consentono la replica dei dati dalla produzione.<br/>**Alcuni tipi di metadati non sono disponibili per l'uso con l'API dei metadati e/o i pacchetti. Le eccezioni sono disponibili nel <a href=https://developer.salesforce.com/docs/metadata-coverage>rapporto sulla copertura</a> dei metadati.</td>
        </tr>
    </tbody>
</table>

A volte questa distinzione è abbastanza ovvia. Ad esempio, i singoli record di un'organizzazione Salesforce sono dati. I vari [sObject](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_SObjects.htm) di un'organizzazione sono metadati.

Le distinzioni possono essere più complesse quando si tratta di funzioni di configurazione dell'organizzazione. Un esempio chiave è [Impostazioni personalizzate](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_customsettings.htm) e [Tipi di metadati](https://help.salesforce.com/s/articleView?id=sf.custommetadatatypes_about.htm&type=5) personalizzati. Entrambe queste funzioni consentono di configurare le informazioni in un'organizzazione in modo che siano facilmente disponibili in fase di esecuzione e possano essere manipolate e gestite in modo simile ai record del database. Entrambe le funzioni sono destinate a consentire schemi di progettazione vagamente accoppiati e altamente flessibili nel codice e nell'automazione. Tuttavia, le impostazioni personalizzate sono memorizzate in un'organizzazione come dati e i tipi di metadati personalizzati come metadati.

È possibile determinare se un elemento è un metadati controllando se appare nel [rapporto copertura metadati](https://developer.salesforce.com/docs/metadata-coverage). Questo rapporto illustrerà anche i principali comportamenti di sviluppo e distribuzione per un particolare tipo di metadati.

## API piattaforma

Esistono molte [API Salesforce Platform](https://help.salesforce.com/s/articleView?id=sf.integrate_what_is_api.htm&type=5). Le API Salesforce Platform supportano diversi formati di dati e protocolli, diversi tipi di operazioni e tempistiche. Alcune API consentono di interagire con i dati di un'organizzazione Salesforce, mentre altre supportano le interazioni con i metadati di una determinata organizzazione. Alcune API sono create appositamente per gestire [grandi volumi di transazioni](https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/asynch_api_intro.htm), altre no. Salesforce aggiorna il numero di versione di _tutte_ le API Salesforce Platform a ogni rilascio.

Una parte fondamentale dell'architettura di un'applicazione è assicurarsi che gli sviluppatori di applicazioni [utilizzino l'API](https://help.salesforce.com/s/articleView?id=sf.integrate_what_is_api.htm&type=5) (e la versione API) corretta per un determinato caso d'uso. Sarà necessario considerare i [limiti API](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_api.htm) incorporati per le organizzazioni Salesforce, molti dei quali sono determinati dalla versione e dall'attivazione delle funzioni. Le API Salesforce Platform supportano l'utilizzo [compatibile con le](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_support_policy.htm) versioni precedenti, il che significa che le implementazioni con una determinata versione devono funzionare con stabilità e coerenza, anche quando vengono rilasciate nuove versioni API. Se si desidera incorporare funzionalità nuove o modificate da una nuova versione API, può essere necessario eseguire il refactoring dell'app prima di aggiornare i riferimenti alla nuova versione API.

Le numerose API Salesforce Platform, insieme alla velocità delle versioni API Salesforce, aggiungono una complessità significativa al ciclo di vita di tutte le applicazioni che utilizzano le API Salesforce. Sarà necessario pianificare valutazioni periodiche dei riferimenti API Salesforce Platform nelle applicazioni e assegnare la priorità ai cicli di manutenzione API pianificati per mantenere le applicazioni in esecuzione in modo prevedibile e corretto.
