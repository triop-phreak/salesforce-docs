---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: fbc7bcfff0484eda7e680d56e5c5e63a122423aeecd6f706e2d529891516c183
title: Utilizzo di MuleSoft e Informatica
collection: architect
version: next
locale: it-it
portal_url: https://docs.salesforce.com/architect/next/it-it/fundamentals/guides/integration-informatica-mulesoft.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/it-it/fundamentals/guide/integration-informatica-mulesoft.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 98352a526e045cea51e0424237d9e85c8ce82d79eb4c37169ed49e49a9480a49
products:
  - Nozioni di base
  - Architect Site Content Repo
updated_at: 2026-04-01T00:00:00Z
---
# Sfruttare MuleSoft e Informatica: "Meglio insieme"

Questo documento fornisce un framework per la connettività delle applicazioni in tempo reale e la gestione dei dati utilizzando MuleSoft e Informatica.

## Framework per la connettività delle applicazioni in tempo reale e la gestione dei dati

## Panoramica

MuleSoft e Informatica sono i pilastri fondamentali di una strategia di integrazione moderna e ad alte prestazioni. Sebbene entrambi risiedano nello stesso ecosistema, risolvono sfide architettoniche distinte. Le imprese leader implementano queste piattaforme in tandem per creare un quadro completo "Better Together" che soddisfi l'intera gamma di esigenze in termini di dati e applicazioni.

Le organizzazioni più agili riescono a separare la gestione dei dati dalla connettività delle applicazioni. MuleSoft e Informatica fungono da partner specializzati. MuleSoft offre esperienze di applicazione sicure, performanti e interattive attraverso un'architettura basata sui servizi, mentre Informatica garantisce l'integrità, la qualità e la governance dei dati su larga scala. Gli architetti sfruttano entrambi per applicare il motore giusto allo schema di integrazione corretto, ottimizzando sia le prestazioni che la scalabilità a lungo termine.

## Prodotti nell'ambito

<table style="border:none;width:100%">
  <tbody>
    <tr style="border:none">
      <td style="text-align:center;vertical-align:middle;border:none;padding:0.25rem 0"><img style="border:none;margin:2rem 0rem;width:52px;height:52px;object-fit:contain" src="https://architect.salesforce.com/ns-assets/logos/mulesoft-new.png" alt="MuleSoft"></td>
      <td style="vertical-align:middle;border:none;padding:0.25rem 0"><a href="https://www.salesforce.com/mulesoft/">MuleSoft</a> è la piattaforma di integrazione leader di Salesforce. Consente alle organizzazioni di connettere applicazioni, dati e dispositivi in ambienti locali e cloud. MuleSoft offre all'IT gli strumenti per sbloccare i dati tra i sistemi, sviluppare framework di integrazione e automazione scalabili e creare esperienze connesse e differenziate in modo rapido.</td>
    </tr>
    <tr style="border:none">
      <td style="text-align:center;vertical-align:middle;border:none;padding:0.25rem 0"><img style="border:none;margin:2rem 0rem;width:52px;height:52px;object-fit:contain" src="https://architect.salesforce.com/ns-assets/logos/informatica.png" alt="Informatica"></td>
      <td style="vertical-align:middle;border:none;padding:0.25rem 0"><a href="https://www.informatica.com/salesforce.html">Informatica</a> è una piattaforma leader per la gestione e l'integrazione dei dati aziendali. Aiuta le organizzazioni a raccogliere, gestire, integrare e analizzare i dati provenienti da fonti diverse. Utilizza i processi ETL (Extract, Transform, Load) per fornire i dati connessi e affidabili necessari per potenziare i moderni analytics e gli agenti di intelligenza artificiale autonomi.</td>
    </tr>
  </tbody>
</table>

## Takeaway

**Sfruttare MuleSoft e Informatica come partner specializzati.** MuleSoft e Informatica sono due pilastri fondamentali di una moderna strategia di integrazione. Le imprese sofisticate richiedono entrambi per soddisfare esigenze architettoniche complesse. Queste piattaforme offrono il massimo valore se utilizzate affiancate. Questo approccio combinato separa la connettività delle applicazioni dalla gestione dei dati, assicurando che gli architetti scelgano la piattaforma e lo schema giusti per la scalabilità a lungo termine.

**Lead MuleSoft sugli schemi di connettività delle applicazioni:**

* **Mediazione e governance API in tempo reale**: MuleSoft fornisce le basi per un approccio di connettività basato su API. Gestisce e protegge le interazioni sincrone e asincrone tramite le API di esperienza, processo e sistema.

* **Gestione e orchestrazione degli eventi**: MuleSoft utilizza e pubblica gli eventi in Salesforce e nelle aree di attesa esterne. Organizza processi aziendali complessi in più fasi in cui il flusso di controllo, la latenza e la correttezza delle transazioni sono fondamentali.

* **Affidabilità transazionale:** MuleSoft garantisce l'integrità dei dati all'interno di transazioni di breve durata (ad esempio, la creazione di un record cliente in sistemi CRM ed ERP) in cui gli errori richiedono un ritiro immediato o una gestione specifica degli errori.

* **Automazione degli agenti AI e del flusso di lavoro:** MuleSoft Agent Fabric supporta più pilastri per l'azienda agente (individuazione, orchestrazione, governance e osservabilità) con prodotti inclusi nella piattaforma MuleSoft Anypoint.

**Lead informatici sugli schemi di gestione dei dati.**

* **Spostamento e trasformazione dei dati su larga scala**: Informatica ottimizza i processi di Estrazione, Trasformazione, Carico (ETL) o Estrazione, Carico, Trasformazione (ELT) per serie di dati di grandi dimensioni, il dominio tradizionale del data warehousing e dell'inserimento di data lake.

* **Qualità dei dati, discendenza e governance**: Informatica offre funzionalità di livello aziendale per la qualità dei dati e la profilazione. Monitora la discendenza dei dati dalla fonte al consumo e applica policy di governance dei dati di lunga durata in tutta l'azienda.

* **MDM (Master Data Management)**: Informatica crea e gestisce l'"unica fonte di dati" delle entità dati chiave (Cliente, Prodotto, Fornitore e altri) consolidando i dati di sistemi diversi.

**Strategia di integrazione**: Quando si seleziona MuleSoft o Informatica, un'azienda deve prima valutare la strategia di integrazione richiesta per il caso d'uso. Devono valutare se il progetto dà priorità alla coerenza dei dati o all'esposizione al servizio. La risposta determina quale piattaforma costituisce la base del framework di funzionalità di integrazione.

**Selezione piattaforma**: Gli architetti devono valutare il requisito principale del caso d'uso. I processi interattivi composti da servizi indipendenti richiedono MuleSoft. Al contrario, lo spostamento, la trasformazione e la gestione in blocco dei dati richiedono Informatica. Architetture complesse possono richiedere entrambi.

## MuleSoft e Informatica: Meglio insieme

Per avere successo nella nuova era degli agenti, le aziende devono soddisfare due requisiti critici:

1. **Connettività dinamica:** È qui che MuleSoft eccelle. Fornisce il livello di orchestrazione in tempo reale. Gestisce la connessione stateful di applicazioni, API e agenti a supporto dei processi aziendali. MuleSoft consente all'intero ecosistema di rispondere immediatamente a un momento aziendale.
2. **Contesto affidabile (dati affidabili):** Questa è la forza di Informatica. Informatica fornisce il livello di gestione dei dati. Esegue l'inserimento e la replica su larga scala dei dati, fornendo anche il livello Trust cruciale: governare, padroneggiare e garantire l'alta qualità e l'affidabilità dei dati.

<img src="https://architect.salesforce.com/ns-assets/better-together-slide.png" alt="Diagramma MuleSoft e Informatica meglio insieme" style="width:100%;border:1px solid #e5e5e5;margin-top:1rem;margin-bottom:1rem" />

Le sezioni che seguono illustrano come MuleSoft e Informatica funzionano insieme in tutti i pilastri fondamentali: integrazione, gestione dei dati, orchestrazione e governance degli agenti.

### Integrazione: Applicazione di collegamento e silos di dati

Per ogni azienda moderna, le operazioni di successo si basano sull'integrazione di applicazioni e piani dati. Le piattaforme di integrazione delle applicazioni e di integrazione dei dati sono complementari, non intercambiabili. Tentare di sfruttare uno senza l'altro crea punti ciechi operativi e colli di bottiglia.

Le carenze degli approcci di integrazione in silo sono evidenti.

**1\. Integrazione delle applicazioni senza una governance** dei dati affidabile

La connessione delle applicazioni, o integrazione delle app, consente all'azienda di spostare rapidamente processi e transazioni tra i sistemi. Tuttavia, se questo livello di esecuzione non dispone di una visualizzazione unificata, governata e affidabile dei dati sottostanti, le azioni risultanti, indipendentemente dalla velocità, saranno basate su informazioni frammentate, incoerenti o obsolete.

Le organizzazioni possono orchestrare i processi rapidamente, ma senza dati affidabili le decisioni rimangono ad alto rischio. Le interazioni incoerenti con i clienti, la gestione dell'inventario e la generazione di rapporti finanziari derivano dalla mancanza di un'unica fonte di dati, che causa inefficienze ed esposizione normativa.

MuleSoft mitiga questo rischio offrendo una conformità pronta all'uso per i settori altamente regolamentati, con certificazioni attive come FedRAMP, ISMAP, HITRUST, SOC 1/2/3 e ISO 27001, ma anche quando il livello di applicazione comunica in modo sicuro, può comunque condividere dati incoerenti.

**2\. Integrazione e gestione dei dati senza integrazione** delle applicazioni Agile

Assegnare priorità alle piattaforme di integrazione e gestione dei dati, soprattutto tramite un potente sistema di data warehouse o master data management (MDM), è essenziale per pulire, standardizzare e unificare i dati. Queste piattaforme creano un'unica fonte di dati: una visione affidabile e olistica di entità come clienti, prodotti o fornitori.

Benché i dati siano puliti, consolidati e affidabili, i meccanismi per reintrodurne l'intelligenza derivata nei processi aziendali live e nelle applicazioni indirizzate ai clienti sono lenti o inesistenti. Senza l'integrazione delle app, l'azienda non può tradurre una singola fonte di dati in azioni in tempo reale. I dati di alta qualità rimangono in secondo piano e non sono in grado di influenzare una decisione di vendita immediata, un'interazione personalizzata con il servizio o un adeguamento critico della supply chain. L'intelligence esiste, ma la pipeline operativa rimane bloccata.

**La soluzione olistica: MuleSoft e Informatica insieme**

MuleSoft e Informatica offrono un framework unificato leader del settore per le operazioni aziendali basate sui dati.

Questo allineamento architettonico garantisce:

* **Azione in tempo reale**: MuleSoft fornisce il meccanismo agile per esporre questi dati affidabili tramite API protette. Tramite la connettività basata su API, integra l'unica fonte di dati di Informatica direttamente nelle applicazioni e nei processi aziendali critici. Ciò consente all’azienda di agire in tempo reale sulla base della fonte unica di verità fornita da Informatica.

* **Contesto affidabile**: Informatica, leader nella gestione dei dati cloud, garantisce che i dati che fluiscono attraverso l'azienda siano puliti, coerenti, governati e conformi. Crea un contesto affidabile controllando i dati, abilitando la garanzia della qualità e facilitando la governance dei dati aziendali.

##### Il momento "Data-to-Agent"

Questa integrazione consente ai clienti di gestire il momento da dati ad agenti. Questo è l'obiettivo finale: quando un dipendente (agente) o un sistema automatico deve agire, il sistema fornisce immediatamente il contesto completo, affidabile e in tempo reale necessario per il successo. Questa potente sinergia trasforma i dati da un mero asset storico a uno stream di intelligence dinamico e fruibile, generando risultati aziendali superiori e un vantaggio competitivo.

#### MuleSoft per l'integrazione delle applicazioni

MuleSoft offre un ciclo di vita di integrazione end-to-end basato sull'intelligenza artificiale. Con MuleSoft Vibes, gli sviluppatori possono utilizzare prompt per linguaggio naturale per progettare API, creare integrazioni e generare test di unità. La piattaforma supporta lo sviluppo in qualsiasi IDE, inclusi Cursore o VSCode, utilizzando server MCP locali per accelerare la consegna.

L'architettura si basa sulla connettività estendibile: un ponte universale che collega agenti AI, app SaaS, sistemi legacy e partner. Questa singola piattaforma garantisce che qualsiasi asset possa supportare l'attività in tempo reale, indipendentemente da dove vive l'asset.

La connettività senza supervisione crea rischi. Ecco perché consentiamo ai team di registrare, proteggere e osservare ogni asset e applicazione. Fornendo un insieme completo di strumenti di intelligenza artificiale, diamo all'IT la visibilità e i guardrail per gestire il ciclo di vita delle applicazioni in totale sicurezza.

MuleSoft supporta anche l'ecosistema più ampio con B2B e EDI aziendali. Questa integrazione semplifica la gestione dei partner mantenendo la conformità end-to-end.

In definitiva, MuleSoft garantisce che ogni parte dell'azienda non sia solo connessa, ma governata e pronta ad agire in tempo reale.

#### Informatica per l'integrazione dei dati

La velocità del business richiede una base di Trust. Informatica garantisce che l'azienda agisca su dati affidabili e di alta qualità, evitando la responsabilità di approfondimenti veloci ma non affidabili.

La piattaforma Informatica è in grado di trasformare i dati non elaborati in asset pronti per l'azienda. Il suo ambiente low-code facilita la scalabilità istantanea senza aumentare il personale. Con oltre 300 connettori predefiniti che supportano tutti gli stili di integrazione, inclusi ETL, ELT ed ETL inverso, può integrare, governare e preparare praticamente tutti i dati esistenti per le iniziative basate sull'intelligenza artificiale.

### Trusted Data Management Foundation per l'intelligenza artificiale

Informatica è la potenza della gestione dei dati, essenziale per il successo dell'intelligenza artificiale. Offre una suite completa di funzionalità, dalla catalogazione alla governance, che trasforma le organizzazioni da ricche di dati a basate sugli approfondimenti.

L'intelligenza artificiale è efficace solo quanto i dati che la alimentano e, per la maggior parte delle organizzazioni, questi dati sono in silo, duplicati e incoerenti. Questo rappresenta un rischio significativo, poiché i dati "sporchi" portano a un output AI non affidabile.

Qui è dove Informatica MDM eccelle. Anziché limitarsi a collegare i dati, li unifichiamo. Suddivide i silos scollegati per creare una visione a 360 gradi di clienti, prodotti e fornitori, stabilendo un'unica fonte affidabile di dati. Questa visualizzazione unificata consente ai team di prendere decisioni basate sull'intelligenza artificiale senza discutere della precisione dei dati.

Informatica è fondamentale sia per avviare l'intelligenza artificiale che per scalare una base di Intelligenza artificiale affidabile in tutta l'azienda.

Ma soprattutto Informatica ha automatizzato il sollevamento pesante. Con CLAIRE GPT, la piattaforma semplifica i processi di match, unione e governance. Questo offre un'unica fonte di dati ai clienti a velocità Lightning eliminando al contempo l'impegno manuale.

Raggiungere una sola fonte di verità è il primo passo. Man mano che i dati confluiscono in analytics, applicazioni e intelligenza artificiale, emerge una preoccupazione critica per i CDO e i CIO: "Possiamo davvero Trust questi dati ovunque vengano consumati?"

Nell'era dell'intelligenza artificiale, la governance e la qualità dei dati sono essenziali. Devono essere automatizzati e intrinsecamente integrati, una funzionalità che Informatica è progettata per fornire. Informatica incorpora un livello di Trust, garantendo che i dati siano precisi e conformi prima che raggiungano un cruscotto digitale o un modello AI.

Informatica tiene traccia non solo dei dati, ma anche della loro discendenza, mostrandone con precisione l'origine e la cronologia degli accessi per stabilire la fiducia nella loro affidabilità. Questa certezza è necessaria per operare su larga scala.

In definitiva, Informatica connette i metadati al contesto aziendale. Quando un cliente avvia un progetto di intelligenza artificiale, non solo si muove rapidamente, ma si muove con assoluta certezza.

### Sblocco dell'organizzazione agente

MuleSoft e Informatica offrono funzionalità complementari per gli agenti. MuleSoft Agent Fabric funge da piano di controllo unificato, fornendo governance, orchestrazione e osservabilità end-to-end. Gli agenti dei dati e i server MCP di Informatica si inseriscono in questo tessuto, offrendo un accesso affidabile ai dati e azioni basate sui dati, ad esempio l'invio di metadati MDM o catalogo all'ecosistema.

Insieme, consentono ai clienti di scalare gli investimenti senza problemi. Per gestire questo ecosistema integrato su scala aziendale, MuleSoft Agent Fabric fornisce un framework sistematico a quattro pilastri:

1. **Scopri:** Ottenere una visibilità completa sull'ecosistema degli agenti. Il Registro agenti e gli scanner integrati sincronizzano e catalogano automaticamente ogni agente A2A e server MCP, inclusi gli asset Informatica e gli agenti esterni di Amazon Bedrock o Google Vertex, garantendone l'individuazione e il riutilizzo immediati.
2. **Orchestra:** Coordinare gli agenti e le API per eseguire flussi di lavoro complessi. L'agente broker instrada dinamicamente le operazioni all'agente o allo strumento corretto, eliminando i trasferimenti manuali e trasformando i singoli agenti sparsi in una forza lavoro affidabile e coordinata.
3. **Governa:** Applicare un controllo sicuro basato sulle policy a ogni interazione. Trusted Agent Identity e Flex Gateway impongono controlli di conformità e accesso su tre livelli: interazioni end-to-end, richieste LLM a livello di modello e azioni a livello di esecuzione.
4. **Osserva:** Monitorare il ragionamento, le prestazioni e la collaborazione degli agenti in tempo reale. Il visualizzatore agente e il monitoraggio centralizzato offrono una trasparenza completa, consentendo ai team IT di convalidare le decisioni, rilevare anomalie e ottimizzare i risultati degli agenti.

L'integrazione del piano di controllo di MuleSoft e degli agenti dati di Informatica offre un framework unificato per l'azione gestita in tempo reale. Questa sinergia alimenta l'azienda agente ancorando l'orchestrazione agile a una base di contesto affidabile.

## Ulteriori informazioni su MuleSoft e Informatica

Per creare un'azienda agente resiliente, le organizzazioni devono andare oltre il considerare l'integrazione dei dati e l'integrazione delle applicazioni come attività isolate. Sfruttando Informatica per gestire gli asset di dati a volume elevato e MuleSoft per orchestrare i flussi di lavoro delle applicazioni e degli agenti in tempo reale, le aziende creano una base sicura e scalabile.

Esplorare le risorse dedicate per ogni piattaforma per approfondire la comprensione. Per ulteriori informazioni sulla connettività delle applicazioni in tempo reale, l'integrazione basata su API e il fabric agente MuleSoft per l'orchestrazione AI, esplorare la pagina ufficiale del prodotto [MuleSoft](https://www.salesforce.com/mulesoft/). Per informazioni complete sulla gestione dei dati, la governance e le funzionalità MDM di Gestione dati master, visitare l'hub delle risorse [informatiche](https://www.informatica.com/salesforce.html). Troverete specifiche dettagliate sulle caratteristiche di ogni piattaforma, che vi aiuteranno a mappare l'architettura giusta al vostro ambiente specifico.
