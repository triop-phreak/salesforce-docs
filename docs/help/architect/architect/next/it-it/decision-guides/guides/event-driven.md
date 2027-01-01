---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 7f32421ae1bdb9e80a6a5ae9cc3b7be1c6be0f0f8d32f0524dcd14c9f909e3fa
title: Architettura basata sugli eventi
collection: architect
version: next
locale: it-it
portal_url: https://docs.salesforce.com/architect/next/it-it/decision-guides/guides/event-driven.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/it-it/decision-guides/guide/event-driven.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 9d26f02f132c693732a8e412672d3028de1ce68f66c5324feaadf997753fadd4
products:
  - Guide alle decisioni
  - Architect Site Content Repo
updated_at: 2026-03-01T00:00:00Z
---
# Utilizzo degli strumenti e degli schemi giusti per le architetture basate sugli eventi

Le architetture basate sugli eventi supportano la produzione e il consumo efficienti degli eventi, che comunicano le modifiche dello stato del sistema o dell'applicazione. Queste architetture consentono connessioni flessibili tra i sistemi e supportano processi e aggiornamenti quasi in tempo reale che funzionano tra i sistemi. Benché i vantaggi delle architetture basate sugli eventi siano facili da vedere, i dettagli dell'implementazione non sono sempre altrettanto chiari. Quali funzionalità è necessario considerare negli schemi architettonici basati sugli eventi? Quali problemi specifici risolvono questi schemi? Quali considerazioni speciali valgono per le soluzioni e quali sono gli schemi ottimali per affrontarle?

## Panoramica della guida

Questa guida presenta gli schemi utilizzati per creare architetture basate sugli eventi ottimali quando si utilizzano le tecnologie Salesforce. Vengono inoltre discussi gli strumenti per gli eventi disponibili in Salesforce e vengono forniti consigli sugli strumenti per una selezione di casi d'uso. Per informazioni sulle integrazioni a livello di dati che coinvolgono Salesforce, vedere la nostra [Guida alle decisioni](https://staging.architect.salesforce.com/docs/architect/it-it/decision-guides/guide/data-integration).

## Takeaway

- **Utilizzare architetture basate sugli eventi per i processi che non richiedono risposte sincrone alle richieste.** Gli schemi descritti in questa guida sono progettati per la coerenza, la scalabilità e il riutilizzo dei dati, che consentono di ridurre al minimo l'indebitamento tecnico man mano che il panorama applicativo dell'organizzazione si evolve. (Per ulteriori informazioni, vedere [Ben progettato - Affidabilità](https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/reliability.html)).

- **Se MuleSoft o un'altra soluzione Enterprise Service Bus (ESB) fa parte del panorama esistente, utilizzarla dove possibile.** Queste soluzioni sono progettate appositamente per supportare schemi di architettura basati sugli eventi e dispongono di potenti funzionalità che consentono di riutilizzare le integrazioni in tutta l'azienda.

- **Utilizzare l'API Pub/Sub per qualsiasi schema di pubblicazione/abbonamento futuro anziché creare i propri handler eventi utilizzando altre API, inclusa Streaming API.** Ora che l'API Pub/Sub è disponibile in generale, utilizzarla per eventuali nuovi schemi di pubblicazione/abbonamento. Pianificare la migrazione delle comunicazioni degli eventi esistenti utilizzando altre API piattaforma, ad esempio Streaming API o servizi Apex personalizzati, all'API Pub/Sub quando possibile.

- **Eventi piattaforma e Acquisizione dati di modifica (CDC) sono i meccanismi preferiti per pubblicare le modifiche di record e campi che devono essere consumate da altri sistemi.** Non è consigliabile utilizzare PushTopic ed eventi generici per le nuove implementazioni. Salesforce continuerà a supportare PushTopic ed eventi generici nell'ambito delle funzionalità correnti, ma non prevede di effettuare ulteriori investimenti in questa tecnologia.

## Prodotti nell'ambito

<table style="border:none;width:100%">
  <tbody>
    <tr style="border:none">
      <td style="text-align:center;vertical-align:middle;border:none;padding:0.25rem 0"><img style="border:none;margin:2rem 0rem;width:52px;height:52px;object-fit:contain" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/salesforce.svg" alt="Salesforce Platform"></td>
      <td style="vertical-align:middle;border:none;padding:0.25rem 0"><a href="https://www.salesforce.com/platform/agentforce-platform">Salesforce Platform</a> è una piattaforma completa basata sull'intelligenza artificiale che unifica dipendenti, agenti autonomi dell'intelligenza artificiale, dati aziendali e applicazioni in un unico sistema affidabile per migliorare la produttività e l'esperienza dei clienti. Consente la creazione di un'"azienda autentica" collegando le app Customer 360, Data Cloud e Slack per l'automazione end-to-end.</td>
    </tr>
    <tr style="border:none">
      <td style="text-align:center;vertical-align:middle;border:none;padding:0.25rem 0"><img style="border:none;margin:2rem 0rem;width:52px;height:52px;object-fit:contain" src="https://architect.salesforce.com/ns-assets/logos/mulesoft-new.png" alt="MuleSoft"></td>
      <td style="vertical-align:middle;border:none;padding:0.25rem 0"><a href="https://www.salesforce.com/mulesoft/">MuleSoft</a> è la piattaforma di integrazione leader di Salesforce che consente alle organizzazioni di connettere applicazioni, dati e dispositivi in ambienti locali e cloud. MuleSoft è una piattaforma che offre all'IT le piattaforme per sbloccare i dati tra i sistemi, sviluppare framework di integrazione e automazione scalabili e creare esperienze connesse e differenziate in modo rapido.</td>
    </tr>
  </tbody>
</table>

## Punti decisione

Le architetture basate sugli eventi (EDA) sono consigliate per gli scenari che richiedono notifiche quasi in tempo reale, la distribuzione del carico di elaborazione per messaggi a volume elevato o complessi e l'integrazione di sistemi come IoT e dispositivi mobili che richiedono la resilienza della connettività tramite l'area di attesa. Tuttavia, le AED non dovrebbero essere implementate per i processi che richiedono risposte umane immediate e sincrone, poiché sono progettate per l'esecuzione asincrona. Né sono adatti se i dati di origine cambiano così raramente che uno schema più semplice come l'elaborazione batch sarebbe sufficiente.

### Quando utilizzare un'architettura basata sugli eventi

Di seguito sono riportati alcuni scenari comuni che spesso sono adatti a un'architettura basata sugli eventi:

<table style="width:100%">
<thead>
<tr><th scope="col">Punto Decisione</th><th scope="col">Guida</th></tr>
</thead>
<tbody>
<tr><td><strong>Notifiche quasi in tempo reale</strong></td><td>Gli schemi di architettura basati sugli eventi come pubblicazione/abbonamento, fanout e streaming tendono a funzionare bene negli scenari in cui più applicazioni devono essere informate delle modifiche dello stato o degli aggiornamenti dei record quasi in tempo reale.</td></tr>
<tr><td><strong>Elaborazione parallela</strong></td><td>Schemi come pubblicazione/abbonamento tendono a funzionare bene negli scenari in cui volumi elevati di dati o messaggi molto complessi richiedono la distribuzione del carico di elaborazione tra più sistemi.</td></tr>
<tr><td><strong>Letture a volume elevato</strong></td><td>Gli schemi Messaggi passati e Area di attesa sono comunemente utilizzati negli scenari in cui le organizzazioni subiscono picchi e il volume dei messaggi prodotti può superare la capacità degli abbonati di elaborarli immediatamente.</td></tr>
<tr><td><strong>Scritture a volume elevato</strong></td><td>Gli schemi Streaming e Area di attesa funzionano bene in molti scenari in cui le organizzazioni sperimentano un aumento del numero di messaggi prodotti.</td></tr>
<tr><td><strong>Invio degli stessi dati a sistemi diversi</strong></td><td>Benché la pubblicazione/abbonamento sia una soluzione piuttosto comune per le organizzazioni che necessitano di inviare gli stessi dati a più sistemi, può essere affrontata dalla maggior parte degli schemi descritti qui. Assicurarsi di esaminarli in dettaglio per trovare la misura migliore.</td></tr>
<tr><td><strong>Introduzione frequente di nuovi sistemi o dispositivi</strong></td><td>Gli schemi di pubblicazione/abbonamento, streaming e inserimento in area di attesa tendono a funzionare bene per gli scenari in cui il panorama generale tende a essere in movimento, con nuovi sistemi e dispositivi aggiunti regolarmente. In questo scenario, un nuovo sistema o dispositivo deve semplicemente diventare abbonato al bus degli eventi o associato a un'area di attesa per iniziare a ricevere messaggi anziché richiedere un'integrazione point-to-point personalizzata.</td></tr>
<tr><td><strong>Dispositivi IoT</strong></td><td>Poiché i dispositivi IoT in genere forniscono aggiornamenti frequenti e possono anche generare un'impennata di messaggi in alcuni scenari, gli schemi Streaming e Area di attesa tendono a funzionare bene quando li integrano in un panorama IT.</td></tr>
<tr><td><strong>Dispositivi e sistemi mobili offline</strong></td><td>I dispositivi mobili che devono lavorare in aree con accesso a Internet di bassa qualità o inesistente o sistemi che potrebbero essere offline al momento della consegna dei messaggi beneficeranno dello schema di inserimento in area di attesa, che consente loro di connettersi alle aree di attesa e recuperare tutti i messaggi pertinenti una volta che sono di nuovo online.</td></tr>
</tbody>
</table>

La maggior parte delle organizzazioni di grandi dimensioni dispone di ambienti IT complessi con una combinazione di sistemi con funzionalità diverse. È possibile, o forse probabile, che l'organizzazione disponga di sistemi legacy che non supportano le integrazioni basate sugli eventi. Si potrebbero anche avere casi d'uso in cui le integrazioni basate sugli eventi non hanno senso, anche se i sistemi le supporteranno (ad esempio, i trasferimenti di file SFTP da terze parti). Se si fa un passo indietro e si esamina il panorama IT dell'organizzazione nel suo complesso, è probabile che, proprio come con altre soluzioni architettoniche, si utilizzi una combinazione di schemi per supportare scenari diversi. Quando si decide di utilizzare l'approccio alle integrazioni basato sugli eventi come approccio preferito, considerarlo come un altro strumento nella propria casella degli strumenti. Può e deve essere utilizzato negli scenari giusti, ma non è un approccio da imporre a tutti i sistemi. Sviluppare una strategia di integrazione completa aiuterà a determinare quando gli schemi descritti in questa guida possono essere appropriati o meno.

### Quando non utilizzare un'architettura basata sugli eventi

Molti scenari richiedono architetture basate sugli eventi e, in alcuni scenari, le architetture basate sugli eventi funzionano anche se non sono particolarmente adatte. Tuttavia, in alcuni scenari, le architetture basate sugli eventi semplicemente non dovrebbero essere utilizzate. Di seguito sono riportate alcune domande sui punti decisionali che consentono di identificare questi scenari:

<table style="width:100%">
<thead>
<tr><th scope="col">Punto Decisione</th><th scope="col">Guida/Domande da porre</th></tr>
</thead>
<tbody>
<tr><td><strong>Requisiti aziendali</strong></td><td>Esiste una reale esigenza aziendale per una delle funzionalità descritte nella sezione [Quando utilizzare un'architettura basata sugli eventi] (#when-to-use-an-event-driven-architecture)?</td></tr>
<tr><td><strong>Requisiti tecnici</strong></td><td>L'integrazione che si sta progettando è adatta a uno schema diverso, ad esempio virtualizzazione dei dati, batch o richiesta/risposta? In altre parole, stai cercando di inserire un piolo quadrato in un foro rotondo?</td></tr>
<tr><td><strong>Processi che richiedono agli esseri umani di attendere le risposte</strong></td><td>Qualsiasi integrazione che prevede un essere umano in attesa di una risposta dal sistema di destinazione non è adatta alle architetture basate sugli eventi, poiché sono progettate per l'esecuzione asincrona e non possono garantire un tempo di risposta. Prima di implementare le soluzioni tecniche, valutare se processi di questo tipo sono ottimali per la propria organizzazione. Vedere [Well-Architected - Operational Excellence](https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/operational-excellence.html) per ulteriori informazioni.</td></tr>
<tr><td><strong>Modificare raramente i dati di origine</strong></td><td>Se i dati nel sistema di origine cambiano così di rado che gli aggiornamenti periodici sono sufficienti, è probabile semplificare l'architettura utilizzando [batch pattern] (https://developer.salesforce.com/docs/atlas.en-us.integration_patterns_and_practices.meta/integration_patterns_and_practices/integ_pat_batch_data_sync.htm) anziché schemi basati sugli eventi.</td></tr>
<tr><td><strong>Requisiti di implementazione</strong></td><td>La maggior parte dei sistemi coinvolti nella soluzione supporta architetture basate sugli eventi? Che cosa sarebbe necessario per utilizzare architetture basate sugli eventi con i sistemi che non le supportano (ad esempio, aggiornamenti, personalizzazioni o middleware)? Quale livello di impegno sarebbe necessario per soddisfare tali requisiti?</td></tr>
<tr><td><strong>Stabilità della struttura del messaggio</strong></td><td>Con che frequenza sarà necessario modificare le strutture dei messaggi? Quali sistemi saranno interessati da tale modifica e quale sarà il processo di risanamento?</td></tr>
<tr><td><strong>Governance organizzativa</strong></td><td>Esiste una struttura di governance per garantire che tutti gli stakeholder siano informati e in grado di intervenire sulle modifiche alle strutture dei messaggi, ai trigger e ad altre decisioni relative all'architettura e ai processi?</td></tr>
<tr><td><strong>Insiemi di competenze richiesti</strong></td><td>Il personale ha esperienza con le architetture basate sugli eventi e sa come supportarle?</td></tr>
</tbody>
</table>

## Casi d'uso

Esistono diversi schemi di architettura basati sugli eventi. Alcuni sono schemi di uso generale che possono essere applicati in casi d'uso che non hanno requisiti speciali oltre a essere basati sugli eventi; ad esempio, vedere [Ben progettato - Affidabilità](https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/reliability.html). Altri schemi sono applicabili ai casi d'uso specifici descritti qui, ad esempio integrazioni che comportano volumi elevati di dati o scenari che richiedono una conservazione dei messaggi più lunga.

### Schemi a colpo d'occhio

La tabella seguente confronta gli attributi degli schemi descritti in questo documento. Utilizzarlo come riferimento rapido quando è necessario identificare potenziali schemi per un determinato caso d'uso.

<table style="width:100%">
<thead>
<tr><th scope="col">Schema</th><th scope="col">Quasi in tempo reale</th><th scope="col">Copia messaggio univoco</th><th scope="col">Consegna garantita</th><th scope="col">Ridurre le dimensioni dei messaggi</th><th scope="col">Trasforma dati</th></tr>
</thead>
<tbody>
<tr><td>Pubblica / Abbonati</td><td>✓</td><td>✓</td><td>✓</td><td></td><td></td></tr>
<tr><td>Fanout</td><td>✓</td><td>✓</td><td>✓</td><td></td><td></td></tr>
<tr><td>Messaggi passati</td><td>✓</td><td></td><td>✓</td><td>✓</td><td>✓</td></tr>
<tr><td>Streaming</td><td>✓</td><td>✓</td><td>✓</td><td></td><td></td></tr>
<tr><td>Area di attesa</td><td>✓</td><td>✓</td><td>✓</td><td></td><td></td></tr>
</tbody>
</table>

### Strumenti per l'architettura basata sugli eventi

Salesforce offre diversi strumenti per gestire i casi d'uso basati sugli eventi. Questa tabella contiene una panoramica generale degli strumenti disponibili.

<table style="width:100%">
<thead>
<tr><th scope="col"></th><th scope="col">Strumento</th><th scope="col">Descrizione</th><th scope="col">Competenze richieste</th></tr>
</thead>
<tbody>
<tr><th scope="row">MuleSoft</th><td><a href="https://docs.mulesoft.com/general/">Anypoint Platform</a></td><td>Piattaforma che consente l'integrazione dei dati utilizzando livelli di API.</td><td>Pro-code</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/salesforce-pubsub-connector/latest/">Connettore Salesforce Pub/Sub</a></td><td>Connettore per l'API Pub/Sub, che offre un'unica interfaccia per la pubblicazione e l'abbonamento a eventi piattaforma, eventi di monitoraggio evento in tempo reale ed eventi di acquisizione dati di modifica.</td><td>Pro-code</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/jms-connector/latest/">Connettore JMS MuleSoft Anypoint</a></td><td>Connettore che consente di inviare e ricevere messaggi ad aree di attesa e argomenti per qualsiasi servizio di messaggistica che implementa la specifica JMS (Java Message Service).</td><td>Pro-code</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/kafka-connector/latest/">MuleSoft Anypoint Apache Kafka Connector</a></td><td>Connettore per spostare i dati tra Apache Kafka e applicazioni e servizi aziendali.</td><td>Pro-code</td></tr>
<tr><th scope="row"></th><td><a href="https://github.com/SolaceProducts/pubsubplus-connector-mule-docs/blob/main/doc/user-guide.md">Connettore MuleSoft Anypoint Solace</a></td><td>Un connettore per i broker di eventi Solace PubSub+ con integrazione API nativa utilizzando JCSMP Java SDK</td><td>Pro-code</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mq/mq-connectors">Connettore MuleSoft Anypoint MQ</a></td><td>Un servizio di messaggistica cloud multi-tenant che consente ai clienti di eseguire messaggi asincroni avanzati tra le loro applicazioni.</td><td>Pro-code</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mqtt3-connector/latest/">Connettore MuleSoft Anypoint MQTT</a></td><td>Un'estensione MuleSoft compatibile con il protocollo MQTT (Message Queuing Telemetry Transport) v3.x.</td><td>Pro-code</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/amqp-connector/latest/">Connettore MuleSoft Anypoint AMQP</a></td><td>Un connettore che consente all'applicazione di pubblicare e utilizzare messaggi utilizzando un broker compatibile con AMQP 0.9.1.</td><td>Pro-code</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/release-notes/platform/event-driven-api">API MuleSoft Anypoint basata sugli eventi (sincronizzazione)</a></td><td>Linguaggio indipendente dal settore che supporta la pubblicazione di API basate sugli eventi separandole in livelli evento, canale e trasporto.</td><td>Pro-code</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mq/">MuleSoft Anypoint MQ</a></td><td>Servizio di messaggistica cloud multitenant che consente ai clienti di eseguire messaggi asincroni avanzati tra le loro applicazioni.</td><td>Pro-code</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mule-runtime/latest/streaming-about">Stream di dati MuleSoft Anypoint</a></td><td>Framework disponibile in MuleSoft Anypoint per la pubblicazione e l'abbonamento ai dati in streaming.</td><td>Pro-code</td></tr>
<tr><th scope="row">Salesforce Platform</th><td><a href="https://elements.heroku.com/addons/heroku-kafka">Apache Kafka su Heroku</a></td><td>Componente aggiuntivo Heroku che fornisce Apache Kafka come servizio con integrazione completa della piattaforma nella piattaforma Heroku.</td><td>Pro-code</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_intro.htm">Modifica acquisizione dati</a></td><td>Registro eventi di modifica, che pubblica le modifiche ai record Salesforce. Le modifiche includono la creazione di un nuovo record, gli aggiornamenti di un record esistente, l'eliminazione di un record e l'annullamento dell'eliminazione di un record.</td><td>Da codice basso a codice pro</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_om_outboundmessaging.htm">Messaggi in uscita</a></td><td>Azioni che inviano messaggi XML a endpoint esterni quando i valori dei campi vengono aggiornati in Salesforce.</td><td>Basso codice</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm">Eventi piattaforma</a></td><td>Messaggi sicuri e scalabili contenenti dati di eventi personalizzati.</td><td>Da codice basso a codice pro</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">Pub/Sub API</a></td><td>API che abilita abbonamenti a eventi piattaforma, eventi di acquisizione dati di modifica e/o eventi di Monitoraggio evento in tempo reale.</td><td>Pro-code</td></tr>
<tr><th scope="row"></th><td><a href="https://help.salesforce.com/s/articleView?id=sf.ev_relay_intro.htm">Relay evento</a></td><td>Abilita l'invio di eventi piattaforma ed eventi acquisizione dati di modifica da Salesforce ad Amazon EventBridge. Tenere presente che i relay evento si connettono solo ad AWS Eventbridge.</td><td>Basso codice</td></tr>
<tr><th scope="row"></th><td></td><td></td><td></td></tr>
</tbody>
</table>

### Pubblica/Abbonati

Quando un record critico cambia stato all'interno di un'applicazione centrale, ad esempio lo stato di un ordine passa da "Elaborazione" a "Spedito", è probabile che più altri sistemi richiedano una notifica quasi in tempo reale per eseguire le rispettive operazioni. Quando il volume di questi cambiamenti è elevato e i messaggi sono complessi, si pone una specifica esigenza aziendale, rendendo le integrazioni tradizionali da punto a punto onerose e difficili da gestire. La creazione di connessioni fragili e personalizzate per ogni singola applicazione dipendente comporta un indebitamento tecnico e impedisce all'organizzazione di scalare rapidamente. È necessario un approccio di integrazione efficace per gestire queste frequenti sincronizzazioni dei dati senza associare il sistema di origine direttamente a ogni sistema che utilizza.

#### Schema di pubblicazione/abbonamento

Lo schema riportato sotto rappresenta un tipico schema di pubblicazione/abbonamento in cui più publisher e abbonati condividono i dati tramite un bus degli eventi. Questo schema di base costituisce la base per gli schemi più specifici che si possono trovare nel resto di questa guida. Alcune caratteristiche chiave di questo schema sono:

- Non esiste una connessione diretta tra publisher e abbonati. I publisher inviano semplicemente messaggi a un bus degli eventi, che li trasmette a qualsiasi altro sistema che desideri ascoltarli.

- Lo stesso sistema può essere sia un publisher che un abbonato.

- I sistemi possono pubblicare o abbonarsi a più tipi di eventi.

- Come per tutti gli schemi di questa guida, lo schema di pubblicazione/abbonamento rientra in una categoria di schema di integrazione generale nota come invocazione di procedure remote (RPI) o semplicemente ["fire and forget".](https://staging.architect.salesforce.com/docs/architect/it-it/fundamentals/guide/integration-patterns#invocazione-di-processi-remoti--fire-and-forget)


<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Event Driven Architecture Diagrams - Publish - Subscribe L2.png" alt="Questo diagramma di livello 2 mostra un esempio di schema di pubblicazione/abbonamento che include più publisher, più abbonati e più eventi distribuiti attraverso i canali in un bus degli eventi. In questo schema, lo stesso sistema può essere sia un publisher che un abbonato e un sistema può abbonarsi a più eventi.">

#### Strumenti pertinenti allo schema di pubblicazione/iscrizione

<table style="width:100%">
<thead>
<tr><th colspan="2" scope="colgroup"></th><th colspan="4" scope="colgroup">Flusso e comportamento dell'evento</th><th colspan="2" scope="colgroup">Considerazioni sul payload</th></tr>
<tr><th scope="col">Strumenti disponibili</th><th scope="col"></th><th scope="col">Competenze richieste</th><th scope="col">Pubblica tramite</th><th scope="col">Abbonamento tramite</th><th scope="col">Periodo di riproduzione</th><th scope="col">Struttura payload</th><th scope="col">Limiti del payload</th></tr>
</thead>
<tbody>
<tr><th scope="row">MuleSoft</th><td><a href="https://docs.mulesoft.com/general/">Anypoint Platform</a></td><td>Pro-code</td><td>APIs</td><td>APIs</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Come configurato</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Definito dall'utente</a></td><td>Nessuno</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/salesforce-pubsub-connector/latest/">Connettore Salesforce Pub/Sub</a></td><td>Pro-code</td><td>APIs</td><td>APIs</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Come configurato</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Definito dall'utente</a></td><td>Nessuno</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/jms-connector/latest/">Connettore JMS MuleSoft Anypoint</a></td><td>Pro-code</td><td>APIs</td><td>APIs</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Come configurato</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Definito dall'utente</a></td><td>Nessuno</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/kafka-connector/latest/">MuleSoft Anypoint Apache Kafka Connector</a></td><td>Pro-code</td><td>APIs</td><td>APIs</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Come configurato</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Definito dall'utente</a></td><td>Nessuno</td></tr>
<tr><th scope="row"></th><td><a href="https://github.com/SolaceProducts/pubsubplus-connector-mule-docs/blob/main/doc/user-guide.md">Connettore MuleSoft Anypoint Solace</a></td><td>Pro-code</td><td>APIs</td><td>APIs</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Come configurato</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Definito dall'utente</a></td><td>Nessuno</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mq/mq-connectors">Connettore MuleSoft Anypoint MQ</a></td><td>Pro-code</td><td>APIs</td><td>APIs</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Come configurato</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Definito dall'utente</a></td><td>Nessuno</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mqtt3-connector/latest/">Connettore MuleSoft Anypoint MQTT</a></td><td>Pro-code</td><td>APIs</td><td>APIs</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Come configurato</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Definito dall'utente</a></td><td>Nessuno</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/amqp-connector/latest/">Connettore MuleSoft Anypoint AMQP</a></td><td>Pro-code</td><td>APIs</td><td>APIs</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Come configurato</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Definito dall'utente</a></td><td>Nessuno</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/release-notes/platform/event-driven-api">API MuleSoft Anypoint basata sugli eventi (sincronizzazione)</a></td><td>Pro-code</td><td>APIs</td><td>APIs</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Come configurato</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Definito dall'utente</a></td><td>Nessuno</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mq/">MuleSoft Anypoint MQ</a></td><td>Pro-code</td><td>APIs</td><td>APIs</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Come configurato</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Definito dall'utente</a></td><td>Nessuno</td></tr>
<tr><th scope="row">Salesforce Platform</th><td><a href="https://elements.heroku.com/addons/heroku-kafka">Apache Kafka su Heroku</a></td><td>Pro-code</td><td>API, modifiche dei record in Heroku Postgres</td><td>N/D</td><td>1-6 settimane</td><td><a href="https://kafka.apache.org/documentation/#messageformat">Definito dall'utente</a></td><td><a href="https://kafka.apache.org/documentation/#messageformat">Definito dall'utente</a></td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_intro.htm">Modifica acquisizione dati</a></td><td>Da codice basso a codice pro</td><td>Modifiche record</td><td>Apex, API, componenti Web Lightning (LWC)</td><td>3 giorni</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_message_structure.htm">Predefinito</a></td><td>1 MB</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_om_outboundmessaging.htm">Messaggi in uscita*</a></td><td>Basso codice</td><td>Regole di flusso e di flusso di lavoro</td><td>N/D</td><td>24 ore</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_om_outboundmessaging_wsdl.htm">Definito dall'utente</a></td><td>100 notifiche per messaggio</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm">Eventi piattaforma</a></td><td>Da codice basso a codice pro</td><td>API, Apex, Flusso</td><td>Apex, API, Flusso, LWC</td><td>3 giorni</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.232.0.platform_events.meta/platform_events/platform_events_define_ui.htm">Definito dall'utente</a></td><td>1 MB</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">Pub/Sub API</a></td><td>Pro-code</td><td>API o API Pub/Sub, Apex, Flusso</td><td>API Pub/Sub</td><td>3 giorni</td><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">Definito dall'utente</a></td><td>1 MB</td></tr>
<tr><th scope="row"></th><td><a href="https://help.salesforce.com/s/articleView?id=sf.ev_relay_intro.htm">Relay evento**</a></td><td>Basso codice</td><td>Eventi piattaforma, Acquisizione dati modifica</td><td>API</td><td>3 giorni</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.232.0.platform_events.meta/platform_events/platform_events_define_ui.htm">Definito dall'utente</a></td><td>1 MB</td></tr>
<tr><td colspan="8">*Salesforce continuerà a supportare i messaggi in uscita nell'ambito delle attuali funzionalità, ma non prevede di effettuare ulteriori investimenti in questa tecnologia. **I relay evento si connettono solo ad AWS Eventbridge</td></tr>
</tbody>
</table>

### Fanout

Quando un'organizzazione deve inviare aggiornamenti istantanei a un numero elevato di applicazioni client, ad esempio notifiche push o messaggi SMS ai dispositivi mobili, il processo tradizionale di creazione di trasmissioni univoche per ogni singolo destinatario diventa rapidamente un collo di bottiglia nella scalabilità. In questo caso, l'esigenza principale del business è la distribuzione rapida e ad alte prestazioni di una singola informazione, ad esempio un avviso account o un avviso di modifica critica del servizio, a numerose applicazioni endpoint contemporaneamente. Un approccio semplificato per soddisfare questo requisito prevede l'instradamento di tutti i messaggi attraverso un'unica area di attesa, che funge da punto centrale delle informazioni sull'evento per tutti i sistemi che consumano. Questo approccio migliora le prestazioni eliminando la necessità di gestire molte copie separate dei messaggi.

#### Lo schema Fanout

Con lo schema di fanout, i messaggi vengono consegnati a una o più destinazioni (ovvero client o abbonati in ascolto) tramite un'unica area di attesa messaggi. Gli abbonati recuperano lo stesso messaggio dall'area di attesa anziché la propria copia univoca. Tenere presente che, sebbene ciò migliori le prestazioni, può anche rendere più difficile verificare se un determinato abbonato ha ricevuto o meno il messaggio.


<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Event Driven Architecture Diagrams - Fanout L3.png" alt="Questo diagramma di documentazione e implementazione di livello 3 mostra un esempio di schema di fanout. Rappresenta un evento che viene pubblicato e scritto in una singola area di attesa quando un record viene modificato tramite un&apos;interazione utente, un flusso o un processo batch. Il sistema abbonato dispone di più servizi che ricevono lo stesso evento dall&apos;area di attesa dei messaggi.">

#### Strumenti pertinenti allo schema Fanout

<table style="width:100%">
<thead>
<tr><th colspan="2" scope="colgroup"></th><th colspan="4" scope="colgroup">Flusso e comportamento dell'evento</th><th colspan="2" scope="colgroup">Considerazioni sul payload</th></tr>
<tr><th scope="col">Strumenti disponibili</th><th scope="col"></th><th scope="col">Competenze richieste</th><th scope="col">Pubblica tramite</th><th scope="col">Abbonamento tramite</th><th scope="col">Periodo di riproduzione</th><th scope="col">Struttura payload</th><th scope="col">Limiti del payload</th></tr>
</thead>
<tbody>
<tr><th scope="row">MuleSoft</th><td><a href="https://docs.mulesoft.com/jms-connector/latest/">Connettore JMS MuleSoft Anypoint</a></td><td>Pro-code</td><td>APIs</td><td>APIs</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Come configurato</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Definito dall'utente</a></td><td>Nessuno</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/salesforce-pubsub-connector/latest/">Connettore Salesforce Pub/Sub</a></td><td>Pro-code</td><td>APIs</td><td>APIs</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Come configurato</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Definito dall'utente</a></td><td>Nessuno</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/kafka-connector/latest/">MuleSoft Anypoint Apache Kafka Connector</a></td><td>Pro-code</td><td>APIs</td><td>APIs</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Come configurato</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Definito dall'utente</a></td><td>Nessuno</td></tr>
<tr><th scope="row"></th><td><a href="https://github.com/SolaceProducts/pubsubplus-connector-mule-docs/blob/main/doc/user-guide.md">Connettore MuleSoft Anypoint Solace</a></td><td>Pro-code</td><td>APIs</td><td>APIs</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Come configurato</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Definito dall'utente</a></td><td>Nessuno</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mq/mq-connectors">Connettore MuleSoft Anypoint MQ</a></td><td>Pro-code</td><td>APIs</td><td>APIs</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Come configurato</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Definito dall'utente</a></td><td>Nessuno</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mqtt3-connector/latest/">Connettore MuleSoft Anypoint MQTT</a></td><td>Pro-code</td><td>APIs</td><td>APIs</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Come configurato</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Definito dall'utente</a></td><td>Nessuno</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/amqp-connector/latest/">Connettore MuleSoft Anypoint AMQP</a></td><td>Pro-code</td><td>APIs</td><td>APIs</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Come configurato</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Definito dall'utente</a></td><td>Nessuno</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mq/">MuleSoft Anypoint MQ</a></td><td>Pro-code</td><td>APIs</td><td>APIs</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Come configurato</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Definito dall'utente</a></td><td>Nessuno</td></tr>
<tr><th scope="row">Salesforce Platform</th><td><a href="https://elements.heroku.com/addons/heroku-kafka">Apache Kafka su Heroku</a></td><td>Pro-code</td><td>API, modifiche dei record in Heroku Postgres</td><td>N/D</td><td>1-6 settimane</td><td><a href="https://kafka.apache.org/documentation/#messageformat">Definito dall'utente</a></td><td><a href="https://kafka.apache.org/documentation/#messageformat">Definito dall'utente</a></td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_intro.htm">Modifica acquisizione dati</a></td><td>Da codice basso a codice pro</td><td>Modifiche record</td><td>Apex, API, componenti Web Lightning (LWC)</td><td>3 giorni</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_message_structure.htm">Predefinito</a></td><td>1 MB</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm">Eventi piattaforma</a></td><td>Da codice basso a codice pro</td><td>API, Apex, Flusso</td><td>Apex, API, Flusso, LWC</td><td>3 giorni</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.232.0.platform_events.meta/platform_events/platform_events_define_ui.htm">Definito dall'utente</a></td><td>1 MB</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">Pub/Sub API</a></td><td>Pro-code</td><td>API Pub/Sub o Apex, API, Flusso</td><td>API Pub/Sub</td><td>3 giorni</td><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">Definito dall'utente</a></td><td>1 MB</td></tr>
<tr><th scope="row"></th><td><a href="https://help.salesforce.com/s/articleView?id=sf.ev_relay_intro.htm">Relay evento*</a></td><td>Basso codice</td><td>Eventi piattaforma, Acquisizione dati modifica</td><td>API</td><td>3 giorni</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.232.0.platform_events.meta/platform_events/platform_events_define_ui.htm">Definito dall'utente</a></td><td>1 MB</td></tr>
<tr><td colspan="8">*I relay evento inviano i dati solo ad AWS Eventbridge</td></tr>
</tbody>
</table>

### Messaggi passati

Alcuni scenari di eventi sono caratterizzati da un notevole afflusso di volume di messaggi che minaccia di sovraccaricare la capacità dei processi di sincronizzazione e trasformazione o da una logica complessa a più fasi necessaria per elaborare e trasformare i dati degli eventi.

Alcuni esempi sono:

- **Picchi di volume stagionali:** Ci possono essere picchi di volume che i rivenditori online sperimentano quando una selezione dei loro prodotti è "di stagione". Quando un numero elevato di clienti effettua acquisti contemporaneamente, il numero di eventi generati può superare temporaneamente la capacità dei processi di sincronizzazione e trasformazione. Per ulteriori informazioni, vedere [Ben progettato - Affidabilità](https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/reliability.html#scalability-and-capacity-planning).

- **Gestione di casi o richieste:** Le aziende di servizi possono riscontrare un aumento del numero di casi o richieste durante le interruzioni.

- **Trasformazioni dati complesse:** Le organizzazioni che richiedono una logica complessa per trasformare i messaggi spesso temono che gli eventi vengano generati più velocemente di quanto possano essere trasformati.

#### Schema dei messaggi passati

Questo schema affronta la sfida di generare i messaggi più velocemente di quanto possano essere trasformati. Garantisce che volumi elevati di messaggi e manipolazioni dei dati richieste possano essere gestiti in modo affidabile, incorporando una piattaforma di messaggi in streaming e segmentando la logica di gestione dei messaggi in componenti dedicati.

Lo schema Messaggi passati funziona segmentando la logica di gestione dei messaggi in più componenti:

- Un componente gestisce l'instradamento dei messaggi, determinando le trasformazioni richieste e la destinazione finale.

- Un insieme separato di componenti gestisce diversi livelli di trasformazione dei messaggi (ad esempio, mappature di campi, relazioni tra oggetti e così via).

- L'ultimo componente scrive il messaggio finale modificato.


<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Event Driven Architecture Diagrams - Passed Messages L3.png" alt="Questo diagramma di documentazione e implementazione di livello 3 mostra un esempio di flusso di processo per lo schema dei messaggi passati che include un publisher, un abbonato e un messaggio. Il messaggio viene suddiviso in più parti, che vengono trasformate singolarmente e quindi riassemblate prima di essere inviate all&apos;abbonato.">

#### Strumenti pertinenti allo schema dei messaggi passati

<table style="width:100%">
<thead>
<tr><th colspan="2" scope="colgroup"></th><th colspan="4" scope="colgroup">Flusso e comportamento dell'evento</th><th colspan="2" scope="colgroup">Considerazioni sul payload</th></tr>
<tr><th scope="col">Strumenti disponibili</th><th scope="col"></th><th scope="col">Competenze richieste</th><th scope="col">Pubblica tramite</th><th scope="col">Abbonamento tramite</th><th scope="col">Periodo di riproduzione</th><th scope="col">Struttura payload</th><th scope="col">Limiti del payload</th></tr>
</thead>
<tbody>
<tr><th scope="row">MuleSoft</th><td><a href="https://docs.mulesoft.com/kafka-connector/latest/">MuleSoft Anypoint Apache Kafka Connector</a></td><td>Pro-code</td><td>APIs</td><td>APIs</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Come configurato</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Definito dall'utente</a></td><td>Nessuno</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/salesforce-pubsub-connector/latest/">Connettore Salesforce Pub/Sub</a></td><td>Pro-code</td><td>APIs</td><td>APIs</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Come configurato</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Definito dall'utente</a></td><td>Nessuno</td></tr>
<tr><th scope="row">Salesforce Platform</th><td><a href="https://elements.heroku.com/addons/heroku-kafka">Apache Kafka su Heroku</a></td><td>Pro-code</td><td>API, modifiche dei record in Heroku Postgres</td><td>N/D</td><td>1-6 settimane</td><td><a href="https://kafka.apache.org/documentation/#messageformat">Definito dall'utente</a></td><td><a href="https://kafka.apache.org/documentation/#messageformat">Definito dall'utente</a></td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_intro.htm">Modifica acquisizione dati</a></td><td>Da codice basso a codice pro</td><td>Modifiche record</td><td>Apex, API, componenti Web Lightning (LWC)</td><td>3 giorni</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_message_structure.htm">Predefinito</a></td><td>1 MB</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm">Eventi piattaforma</a></td><td>Da codice basso a codice pro</td><td>API, Apex, Flusso</td><td>Apex, API, Flusso, LWC</td><td>3 giorni</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.232.0.platform_events.meta/platform_events/platform_events_define_ui.htm">Definito dall'utente</a></td><td>1 MB</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">Pub/Sub API</a></td><td>Pro-code</td><td>API Pub/Sub o API, flusso Apex</td><td>API Pub/Sub</td><td>3 giorni</td><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">Definito dall'utente</a></td><td>1 MB</td></tr>
<tr><th scope="row"></th><td><a href="https://help.salesforce.com/s/articleView?id=sf.ev_relay_intro.htm">Relay evento*</a></td><td>Basso codice</td><td>Eventi piattaforma, Acquisizione dati modifica</td><td>API</td><td>3 giorni</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.232.0.platform_events.meta/platform_events/platform_events_define_ui.htm">Definito dall'utente</a></td><td>1 MB</td></tr>
<tr><td colspan="8">*I relay evento inviano i dati solo ad AWS Eventbridge</td></tr>
</tbody>
</table>

### Streaming

Alcuni produttori generano uno stream continuo di eventi. Un esempio comune è lo streaming multimediale, che prevede interazioni utente che si verificano naturalmente come eventi discreti. Più sistemi devono reagire contemporaneamente allo stesso comportamento dell'utente senza bloccare l'esperienza di streaming core.

Considerare gli eventi per una piattaforma di streaming musicale. Questi possono includere:

- Monitoraggio degli eventi avviati/messi in pausa/saltati

- Eventi della sessione di ascolto con indicazioni orarie

- Eventi di creazione/modifica della playlist

- Eventi di condivisione sociale

- Download per l'ascolto offline

#### Schema di streaming

Nello schema Streaming, gli abbonati accedono a ogni stream di eventi ed elaborano gli eventi nell'ordine esatto in cui vengono ricevuti. Copie univoche di ogni stream di messaggi vengono inviate a ogni abbonato, consentendo di fornire contenuti specifici dell'abbonato e di identificare gli abbonati che ricevono quali stream.


<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Event Driven Architecture Diagrams - Streaming - L3.png" alt="Questo diagramma di documentazione e implementazione di livello 3 mostra un esempio di schema di streaming che rappresenta uno stream di eventi in corso di pubblicazione. Gli abbonati che sono in ascolto degli stream li ricevono ed elaborano di conseguenza.">

#### Strumenti pertinenti allo schema di streaming

<table style="width:100%">
<thead>
<tr><th colspan="2" scope="colgroup"></th><th colspan="4" scope="colgroup">Flusso e comportamento dell'evento</th><th colspan="2" scope="colgroup">Considerazioni sul payload</th></tr>
<tr><th scope="col">Strumenti disponibili</th><th scope="col"></th><th scope="col">Competenze richieste</th><th scope="col">Pubblica tramite</th><th scope="col">Abbonamento tramite</th><th scope="col">Periodo di riproduzione</th><th scope="col">Struttura payload</th><th scope="col">Limiti del payload</th></tr>
</thead>
<tbody>
<tr><th scope="row">MuleSoft</th><td><a href="https://docs.mulesoft.com/mule-runtime/latest/streaming-about">Stream di dati MuleSoft Anypoint</a></td><td>Pro-code</td><td>APIs</td><td>APIs</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Come configurato</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Definito dall'utente</a></td><td>Nessuno</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/salesforce-pubsub-connector/latest/">Connettore Salesforce Pub/Sub</a></td><td>Pro-code</td><td>APIs</td><td>APIs</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Come configurato</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Definito dall'utente</a></td><td>Nessuno</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/kafka-connector/latest/">MuleSoft Anypoint Apache Kafka Connector</a></td><td>Pro-code</td><td>APIs</td><td>APIs</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Come configurato</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Definito dall'utente</a></td><td>Nessuno</td></tr>
<tr><th scope="row">Salesforce Platform</th><td><a href="https://elements.heroku.com/addons/heroku-kafka">Apache Kafka su Heroku</a></td><td>Pro-code</td><td>API, modifiche dei record in Heroku Postgres</td><td>N/D</td><td>1-6 settimane</td><td><a href="https://kafka.apache.org/documentation/#messageformat">Definito dall'utente</a></td><td><a href="https://kafka.apache.org/documentation/#messageformat">Definito dall'utente</a></td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">Pub/Sub API</a></td><td>Pro-code</td><td>API Pub/Sub o API, flusso Apex</td><td>API Pub/Sub</td><td>3 giorni</td><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">Definito dall'utente</a></td><td>1 MB</td></tr>
</tbody>
</table>

#### Gestione ordini di eventi in streaming

Perché uno stream abbia senso, tutti gli eventi e i messaggi associati devono essere nell'ordine corretto. Se i dati provengono da stream di sistemi diversi, sarà necessario incorporare ulteriore logica di ordinamento come parte del processo di progettazione.

### Messa in attesa

I casi d'uso di aree di attesa sono onnipresenti. Gli esempi includono:

- **Connessioni Internet di bassa qualità:** Le organizzazioni di Field Service o altre organizzazioni in cui i team con dispositivi mobili devono lavorare in aree con accesso a Internet di bassa qualità o intermittente traggono vantaggio dall'inserimento in area di attesa poiché le applicazioni su questi dispositivi possono connettersi alle aree di attesa e recuperare tutti i messaggi pertinenti quando viene ripristinata la connettività.

- **Buffering dei messaggi:** Quando il volume dei messaggi occasionalmente supera la capacità di elaborazione di un abbonato e la latenza aumentata non crea ulteriori problemi, le aree di attesa possono fungere da buffer per memorizzare i messaggi in eccesso e impedire la perdita di dati.

- **Gestione dei trasporti:** Le organizzazioni logistiche che devono monitorare i propri parchi veicoli possono utilizzare questo schema per visualizzare i percorsi che ogni veicolo sta seguendo quasi in tempo reale e assicurarsi che i conducenti siano il più efficienti possibile.

- **Dispositivi IoT:** I produttori utilizzano spesso sistemi che generano flussi rapidi di dati e questi flussi possono avere effetti a valle su sistemi aggiuntivi. Questo schema può essere utilizzato per identificare sequenze di eventi che richiedono l'intervento umano prima che si verifichino guasti catastrofici che interessano più sistemi.

#### Schema dell'area di attesa

Nello schema Area di attesa, i produttori inviano messaggi alle aree di attesa, che li conservano fino a quando gli abbonati non li recuperano. La maggior parte delle aree di attesa dei messaggi segue l'ordine first-in, first-out (FIFO) ed elimina ogni messaggio dopo che è stato recuperato. Ogni abbonato ha un'area di attesa univoca, che richiede ulteriori fasi di impostazione ma consente di garantire la consegna e identificare gli abbonati che hanno ricevuto quali messaggi.


<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Event Driven Architecture Diagrams - Queuing L3.png" alt="Questo diagramma di documentazione e implementazione di livello 3 mostra un esempio di schema di area di attesa che rappresenta un evento pubblicato e scritto in un&apos;area di attesa quando un record viene modificato. Gli abbonati ricevono copie dell&apos;evento dalle aree di attesa associate ed eseguono gli aggiornamenti appropriati ai propri record.">

#### Strumenti pertinenti allo schema di area di attesa

<table style="width:100%">
<thead>
<tr><th colspan="2" scope="colgroup"></th><th colspan="4" scope="colgroup">Flusso e comportamento dell'evento</th><th colspan="2" scope="colgroup">Considerazioni sul payload</th></tr>
<tr><th scope="col">Strumenti disponibili</th><th scope="col"></th><th scope="col">Competenze richieste</th><th scope="col">Pubblica tramite</th><th scope="col">Abbonamento tramite</th><th scope="col">Periodo di riproduzione</th><th scope="col">Struttura payload</th><th scope="col">Limiti del payload</th></tr>
</thead>
<tbody>
<tr><th scope="row">MuleSoft</th><td><a href="https://docs.mulesoft.com/mq/">MuleSoft Anypoint MQ</a></td><td>Pro-code</td><td>APIs</td><td>APIs</td><td><a href="https://docs.mulesoft.com/mule-runtime/4.3/redelivery-policy">Come configurato</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Definito dall'utente</a></td><td>Nessuno</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/salesforce-pubsub-connector/latest/">Connettore Salesforce Pub/Sub</a></td><td>Pro-code</td><td>APIs</td><td>APIs</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Come configurato</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Definito dall'utente</a></td><td>Nessuno</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/kafka-connector/latest/">MuleSoft Anypoint Apache Kafka Connector</a></td><td>Pro-code</td><td>APIs</td><td>APIs</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Come configurato</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Definito dall'utente</a></td><td>Nessuno</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mq/mq-connectors">Connettore MuleSoft Anypoint MQ</a></td><td>Pro-code</td><td>APIs</td><td>APIs</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Come configurato</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Definito dall'utente</a></td><td>Nessuno</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mqtt3-connector/latest/">Connettore MuleSoft Anypoint MQTT</a></td><td>Pro-code</td><td>APIs</td><td>APIs</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Come configurato</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Definito dall'utente</a></td><td>Nessuno</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/amqp-connector/latest/">Connettore MuleSoft Anypoint AMQP</a></td><td>Pro-code</td><td>APIs</td><td>APIs</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">Come configurato</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">Definito dall'utente</a></td><td>Nessuno</td></tr>
<tr><th scope="row">Salesforce Platform</th><td><a href="https://elements.heroku.com/addons/heroku-kafka">Apache Kafka su Heroku</a></td><td>Pro-code</td><td>API, modifiche dei record in Heroku Postgres</td><td>N/D</td><td>1-6 settimane</td><td><a href="https://kafka.apache.org/documentation/#messageformat">Definito dall'utente</a></td><td><a href="https://kafka.apache.org/documentation/#messageformat">Definito dall'utente</a></td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_intro.htm">Modifica acquisizione dati</a></td><td>Da codice basso a codice pro</td><td>Modifiche record</td><td>Apex, API, componenti Web Lightning (LWC)</td><td>3 giorni</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_message_structure.htm">Predefinito</a></td><td>1 MB</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm">Eventi piattaforma</a></td><td>Da codice basso a codice pro</td><td>API, Apex, Flusso</td><td>Apex, API, Flusso, LWC</td><td>3 giorni</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.232.0.platform_events.meta/platform_events/platform_events_define_ui.htm">Definito dall'utente</a></td><td>1 MB</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">Pub/Sub API</a></td><td>Pro-code</td><td>API o API Pub/Sub, Apex, Flusso</td><td>API Pub/Sub</td><td>3 giorni</td><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">Definito dall'utente</a></td><td>1 MB</td></tr>
<tr><th scope="row"></th><td><a href="https://help.salesforce.com/s/articleView?id=sf.ev_relay_intro.htm">Relay evento*</a></td><td>Basso codice</td><td>Eventi piattaforma, Acquisizione dati modifica</td><td>API</td><td>3 giorni</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.232.0.platform_events.meta/platform_events/platform_events_define_ui.htm">Definito dall'utente</a></td><td>1 MB</td></tr>
<tr><td colspan="8">*I relay evento inviano i dati solo ad AWS Eventbridge</td></tr>
</tbody>
</table>

#### Gestione della memoria e dell'archiviazione

A causa della natura asincrona dello schema di inserimento in area di attesa, può verificarsi un lungo ritardo tra l'aggiunta di un messaggio a un'area di attesa e il recupero del messaggio. Le aree di attesa richiedono memoria o spazio di memoria per contenere i messaggi, quindi non possono crescere all'infinito, il che significa che un abbonato offline a tempo indeterminato può causare un errore se nell'area di attesa si accumula un numero sufficiente di messaggi. Il buffering dei messaggi può avere lo stesso effetto se i tempi di elaborazione dell'abbonato diventano troppo lunghi, causando volumi elevati di messaggi nelle aree di attesa. Per ridurre questi rischi, eseguire un'analisi approfondita dei requisiti di memoria per tutte le aree di attesa dei messaggi e, se necessario, progettare processi che eliminino e disabilitino le aree di attesa se i messaggi non vengono recuperati entro un determinato periodo di tempo o raggiungono un volume predeterminato.

## Considerazioni non funzionali

Oltre alle considerazioni funzionali elencate nelle sezioni precedenti, è necessario tenere presenti anche considerazioni non funzionali.

### Migrazione da integrazioni da punto a punto

Anche se si è pienamente convinti che un'architettura basata sugli eventi sia adatta alla propria organizzazione, è possibile iniziare con un panorama che include già un gran numero di integrazioni da punto a punto. Ottenere finanziamenti per un progetto che sostituisca tutte le integrazioni contemporaneamente può essere difficile e potrebbe anche non essere possibile utilizzare un'architettura basata sugli eventi direttamente con alcuni sistemi legacy. In questi scenari, è possibile adottare un approccio incrementale alla migrazione a un'architettura più vagamente accoppiata convertendo prima le applicazioni più critiche per l'azienda, quindi convertendo altri sistemi man mano che vengono aggiornati o sostituiti nei progetti futuri. Questo approccio semplifica l'aggiunta di nuove applicazioni al bus degli eventi e consente al panorama IT complessivo di rimanere scalabile e resiliente man mano che i sistemi continuano ad essere aggiunti nel tempo.

### Scambi all'interno di sistemi accoppiati liberamente

Come architetti, sappiamo che ogni architettura ha dei compromessi. Un'architettura basata sugli eventi non fa eccezione. Mentre un panorama pieno di sistemi vagamente accoppiati è altamente scalabile e resistente, ci sono anche alcuni compromessi da considerare:

- **Strategia di integrazione generale:** Indipendentemente dagli strumenti e dagli schemi che si decide di utilizzare, è importante iniziare creando una strategia per la condivisione dei dati tra i vari sistemi nel panorama dell'organizzazione. Questa strategia deve includere gli obiettivi dell'organizzazione per i propri dati, il modo in cui i dati possono essere condivisi e gli schemi utilizzati, nonché le fonti di dati, i target, le strutture e i requisiti di proprietà e accesso.

- **Supporto per i sistemi legacy:** L'organizzazione potrebbe avere sistemi legacy che semplicemente non supportano schemi di architettura basati sugli eventi. Benché sia possibile creare soluzioni alternative (ad esempio, con un processo che funge da pass-through abbonandosi agli eventi e quindi inviando l'output al sistema di destinazione tramite un mezzo diverso di trasferimento dei dati), è possibile considerare altri metodi di integrazione in questo caso.

- **Modifiche strutturali ai messaggi:** Una volta definita e concordata la struttura iniziale dei messaggi tra publisher e abbonati, può essere difficile modificarla, soprattutto se gli abbonati sono esterni. Esistono diversi modi per risolvere questo problema. È possibile utilizzare gli endpoint con versione, ma assicurarsi di definire e comunicare un ciclo di vita chiaro per ogni versione in modo che gli sviluppatori non debbano gestire troppe versioni contemporaneamente. Se Apache Kafka su Heroku fa parte del paesaggio, è anche possibile considerare un registro di schema o uno strumento simile, ma assicurarsi che anche gli altri sistemi nel paesaggio supportino (e utilizzino).

- **Mancanza di visibilità tra publisher e abbonati:** Nella maggior parte degli schemi di architettura basati sugli eventi, i publisher non sono consapevoli dello stato dei propri abbonati. Pertanto, se un publisher invia un messaggio critico mentre tutti gli abbonati sono offline, il messaggio potrebbe non essere mai consegnato. È possibile risolvere questo problema utilizzando la funzionalità replay o aggiungendo abbonati ridondanti eseguiti su server separati per tutti i messaggi critici.

- **Colli di bottiglia delle prestazioni:** Man mano che un'architettura basata sugli eventi aumenta, il bus degli eventi può diventare un collo di bottiglia per la consegna dei messaggi se viene sovraccaricato da troppi publisher che tentano di inviare messaggi a troppi abbonati contemporaneamente. È possibile risolvere questo problema aumentando la memoria e le risorse di elaborazione allocate al bus degli eventi o utilizzando più bus degli eventi per elaborare diversi tipi di messaggi in parallelo.

## Procedure consigliate correlate

Oltre alle indicazioni già fornite, considerare anche le seguenti procedure consigliate.

### Implementazione di architetture basate sugli eventi

Prima di implementare un'architettura basata sugli eventi, valutare se è davvero necessario utilizzarne una. La sezione precedente descrive scenari aziendali comuni adatti a ogni schema di architettura basato sugli eventi. Ulteriori informazioni sono disponibili in [Ben progettato - Affidabilità](https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/reliability.html). Esaminare le sfide da considerare durante l'implementazione delle architetture basate sugli eventi per determinare se gli schemi previsti sono più adatti ai propri casi d'uso specifici.

Tenere presente che, sebbene la maggior parte degli scenari descritti in questa guida preveda integrazioni, le architetture basate sugli eventi possono essere utilizzate anche per inviare messaggi all'interno di una singola organizzazione Salesforce, ad esempio tramite l'uso di eventi piattaforma. Assicurarsi di tenere presenti gli eventuali [limiti di allocazione](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_event_limits.htm) applicabili quando si progettano processi che utilizzano gli eventi piattaforma come sistema di messaggistica interno.

### Evitare gli anti-schemi

Spesso, gli schemi anti-pattern relativi alle architetture basate sugli eventi derivano dall'utilizzo degli eventi come soluzione per le comunicazioni interne all'interno di un'organizzazione Salesforce. Gli anti-schemi comuni includono:

- **Pubblicazione di eventi da trigger Apex associati allo stesso oggetto evento:** Questo risulterà in un loop trigger infinito.

- **La pubblicazione di eventi da Apex prima che una transazione DML completi:** Se una transazione non riesce e viene ritirata, tutti gli eventi pubblicati con il comportamento di pubblicazione Pubblica immediatamente non verranno inclusi nel comportamento di ritiro.

- **Pubblicazione di eventi in Flusso per orchestrare l'automazione successiva:** Il modo migliore per coordinare la logica in più automazioni è utilizzare i [sottoflussi](https://developer.salesforce.com/docs/atlas.en-us.salesforce_vpm_implementation_guide.meta/salesforce_vpm_implementation_guide/vpm_designer_elements_subflow.htm) o [Flow Orchestrator](https://help.salesforce.com/s/articleView?id=sf.orchestrator_flow_orchestrator.htm).

- **Creazione di dipendenze di runtime:** Non pubblicare eventi per facilitare la comunicazione tra i pacchetti senza eseguire i [passaggi](https://medium.com/salesforce-architects/5-anti-patterns-in-package-dependency-design-and-how-to-avoid-them-87bb50331cb8) appropriati per eliminare le dipendenze in fase di esecuzione.

- **Carichi utili non necessari:** Quando si effettuano richieste, è consigliabile inviare e ricevere la minor quantità di dati possibile nel payload. Ogni azione di un utente potrebbe generare più richieste ed è importante che vengano elaborate in modo efficiente. L'invio di più dati del necessario può contribuire a rallentare il trasporto e ad aumentare il tempo di elaborazione.

- **Gestione non selettiva degli eventi applicazione:** Quando sono presenti più componenti in ascolto per un evento applicazione, gli sviluppatori devono assicurarsi che l'handler evento venga eseguito solo quando è effettivamente desiderato e utile. Ad esempio, in Lightning Console, i componenti contenuti nelle schede che non sono attivati possono essere ancora in ascolto anche se non sono visibili. Uno sviluppatore può utilizzare varie tecniche, ad esempio utilizzare un elemento utilità in background come unico ascoltatore o chiamare getEnclosingTabId() per determinare se questa istanza del componente è racchiusa nella scheda attivata per garantire che ogni evento venga gestito solo quando previsto.

- **Il comportamento di pubblicazione degli eventi piattaforma non è corretto:** Gli eventi piattaforma hanno due comportamenti di pubblicazione: Pubblica immediatamente e Pubblica dopo l'impegno. Può essere utile utilizzare gli eventi piattaforma in tempo reale per casi d'uso come Registrazione, in cui si desidera pubblicare l'evento di registrazione indipendentemente dal fatto che la transazione abbia esito positivo o meno. Tuttavia, utilizzare con molta attenzione Pubblica immediatamente con gli eventi piattaforma in tempo reale. Gli eventi possono essere consumati dagli abbonati all'interno della stessa transazione e causare blocchi delle righe o altre condizioni di gara.

### Progettazione di eventi efficaci

Quando si implementa un'architettura basata sugli eventi, una delle chiavi del successo è definire gli standard per la progettazione degli eventi stessi. Le specifiche variano a seconda dei casi d'uso dell'organizzazione, ma di seguito sono riportate alcune linee guida generali:

- **Determinare la struttura ottimale per i payload degli eventi.** Mentre le dimensioni più piccole dei messaggi riducono i tempi di elaborazione, bombardare gli abbonati con volumi elevati di messaggi può causare colli di bottiglia nelle prestazioni. Può essere necessario ripetere le dimensioni e le strutture del payload per trovare il giusto equilibrio. MuleSoft e strumenti ESB simili offrono la possibilità di progettare payload personalizzati nei messaggi associati agli eventi, che possono aiutare a visualizzare le strutture di dati per migliorare le prestazioni sul lato abbonato. (Per ulteriori informazioni, vedere [Ben progettato - Affidabilità](https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/reliability.html)).

- **Pensare ai processi end-to-end.** Assicurarsi di non creare scenari di "loop senza fine", che possono essere difficili da individuare una volta implementate le integrazioni. Ad esempio, due sistemi pubblicano gli eventi quando i record vengono aggiornati, ascoltando anche gli eventi degli altri, che attivano ulteriori eventi pubblicati quando vengono elaborati.

  È possibile correggere questo tipo di anti-schema aggiungendo una logica a entrambi i sistemi che garantisca che le modifiche apportate a seguito di un evento consumato non determinino la pubblicazione di un nuovo evento. Assicurarsi inoltre di documentare tutti gli eventi, i trigger associati e i sistemi a valle che potrebbero essere interessati. Utilizzare questa documentazione come riferimento durante le sessioni di progettazione per individuare i loop infiniti e gli scenari simili il prima possibile. (Per ulteriori informazioni, vedere [Ben progettato - Eccellenza operativa](https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/operational-excellence.html)).

- **Utilizzare le convenzioni di denominazione comuni nei vari sistemi.** Convenzioni di denominazione coerenti sono una procedura ottimale per tutto lo sviluppo software, incluse le architetture basate sugli eventi. Documentare una serie di standard per i nomi degli eventi, le strutture, gli oggetti associati e i processi di gestione degli errori per garantire la coerenza tra i sistemi. (Per ulteriori informazioni, vedere [Ben progettato - Eccellenza operativa](https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/operational-excellence.html)).

## Risorse

<table style="width:100%">
<thead>
<tr><th scope="col">Schema</th><th scope="col">Risorse</th></tr>
</thead>
<tbody>
<tr><td>Pubblica/ Abbonati</td><td><a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/reliability.html">Salesforce ben progettato - Affidabilità</a><br><a href="https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/operational-excellence.html">Salesforce ben progettato - Eccellenza operativa</a><br>Post <a href="https://medium.com/salesforce-architects/achieve-architectural-efficiency-with-event-relays-c8d4ec7f07af">del blog: Come ottenere efficienza architettonica con i relay evento</a><br>Post <a href="https://medium.com/salesforce-architects/announcing-pub-sub-api-generally-available-3980c9eaf0b7">del blog: Annuncio dell'API Pub/Sub disponibile</a> in generale<br>Post <a href="https://blogs.mulesoft.com/dev-guides/api-design/moving-from-restful-to-eventful/">del blog: Passaggio da RESTful a EVENTful</a><br>Post <a href="https://blogs.mulesoft.com/dev-guides/event-driven-architectures-asyncapi/">del blog: Architetture basate sugli eventi e specifica AsyncAPI</a><br><a href="https://youtu.be/0WJjmmw1ryM">Video: Tour dimostrativo</a> Pubblica / Abbonati</td></tr>
<tr><td>Fanout</td><td>Post <a href="https://developer.salesforce.com/blogs/2021/08/how-to-work-within-platform-events-delivery-limits">del blog: Come lavorare entro i limiti</a> di consegna degli eventi piattaforma<br><a href="https://youtu.be/zSncRUcucEU">Video: Tour dimostrativo</a> dello schema Fanout</td></tr>
<tr><td>Messaggi passati</td><td><a href="https://youtu.be/U87nErhMuqw">Video: Tour dimostrativo</a> sullo schema Messaggi passati</td></tr>
<tr><td>Streaming</td><td>Post <a href="https://medium.com/salesforce-architects/designing-for-high-volume-writes-in-salesforce-285689a08100">del blog: Progettazione di scritture a volume elevato in Salesforce</a><br><a href="https://youtu.be/-_1CDUI40fY">Video: Streaming Pattern Walkthrough</a> (Guida allo schema di streaming)<br><a href="https://docs.mulesoft.com/mule-runtime/4.3/streaming-about">Documentazione: Streaming nelle app Mule</a></td></tr>
<tr><td>Messa in attesa</td><td>Post <a href="https://medium.com/salesforce-architects/designing-for-high-volume-writes-in-salesforce-285689a08100">del blog: Progettazione di scritture a volume elevato in Salesforce</a><br>Post <a href="https://blogs.mulesoft.com/dev-guides/api-design/event-payment-apis/">del blog: Come progettare architetture di pagamento con le API Evented</a><br><a href="https://youtu.be/jQvSKbMRbh0">Video: Tour dimostrativo</a> dello schema di area di attesa</td></tr>
</tbody>
</table>
