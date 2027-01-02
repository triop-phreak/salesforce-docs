---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b1ca5374d9d1420d599c3e2b538c4cb7309313ba3d2f8588ea3d40208a988af9
title: Utilizzo di IA in Tableau
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/tableau/tableau_gai_usage.md
canonical_url: https://help.tableau.com/current/tableau/it-it/tableau_gai_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ecef1e531ab47a6b187e94e0063661d5bc75e9945ca170c66440b86276e4e052
description: Explains how AI in Tableau uses Einstein credits, Audit Trail setup, and Data 360 consumption tracking.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Utilizzo di IA in Tableau

> [!WARNING]
> 
> A partire dal 14 ottobre 2025, Data Cloud è stato ribattezzato Data 360. Durante la transizione potresti riscontrare ancora riferimenti a Data Cloud nell’applicazione e nella documentazione. Anche se il nome è cambiato, la funzionalità e i contenuti rimangono invariati.

**Nota**: a partire da ottobre 2025, IA in Tableau non utilizza più crediti per le richieste di Einstein per l’utilizzo dell’intelligenza artificiale. Altri servizi, come i servizi Data 360, possono comunque utilizzare altri tipi di crediti. Per maggiori informazioni, consulta [Einstein Request & Flex Credit Rate Card Updates FAQ](https://help.salesforce.com/s/articleView?id=005197697&type=1) e [Considerazioni sulla fatturazione per controllo e feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5).

IA in Tableau si basa sull’intelligenza artificiale generativa di Einstein. Per sfruttare appieno l’intelligenza artificiale generativa in Tableau e ottenere l'accesso a Einstein Trust Layer, è necessario completare diversi passaggi sia nella tua organizzazione Salesforce che nel tuo sito Tableau Cloud.

Durante la configurazione dell’organizzazione Salesforce, puoi attivare Raccolta e archiviazione dei dati di Einstein (noto anche come Audit Trail) per archiviare i dati di feedback e controllo dell’intelligenza artificiale generativa di Einstein in Data 360. Questa funzionalità facoltativa ti consente di monitorare l'utilizzo dell'intelligenza artificiale generativa nei tuoi siti Tableau e nell'organizzazione Salesforce. Se attivi questa funzionalità, vengono consumati crediti di Data 360. Il tipo e la quantità di crediti consumati dipendono dalla licenza acquistata dall’organizzazione.

## Crediti Data 360

I crediti Data 360 non vengono consumati direttamente utilizzando le funzionalità di IA in Tableau. Tali crediti vengono invece consumati da Einstein Trust Layer, su cui si basa IA in Tableau, tramite una funzionalità di controllo dei dati dell’intelligenza artificiale generativa nota come audit trail.

L’audit trail consente ai team di sicurezza delle informazioni di monitorare le funzionalità di Einstein Trust Layer, tra cui il mascheramento dei dati basato su modello e il rilevamento della tossicità. Questa funzionalità utilizza i crediti Data 360 (assegnati durante l’acquisto di IA in Tableau) per l’acquisizione, l’archiviazione e l’elaborazione dei dati sull’utilizzo dell’intelligenza artificiale.

L’audit trail è utile per garantire la sicurezza e l’accuratezza delle risposte generate dall’intelligenza artificiale. Tale funzionalità memorizza la richiesta e la risposta di ogni chiamata API di LLM, unitamente ad altri dati di controllo, per un massimo di 30 giorni nella tua istanza di Salesforce Data 360. Per maggiori informazioni sui tipi di dati raccolti dalla funzionalità di controllo e feedback dell’intelligenza artificiale generativa, consulta [Generative AI Audit and Feedback Data](https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback_about.htm&type=5) nella Guida di Salesforce.

I crediti Data Services vengono consumati quando l’audit trail inserisce dati durante una chiamata API di LLM. Una chiamata API di LLM inserisce 24 righe di dati dell’audit trail in Data 360 e utilizza il tipo di utilizzo Pipeline di dati in batch.

**Nota**: il consumo di crediti Data 360 deriva anche da un pool di crediti assegnati. Se generi un report sui dati di controllo e feedback dell’intelligenza artificiale generativa di Einstein, ad esempio, viene utilizzato il tipo di utilizzo Query sui dati e vengono consumati crediti Data 360. Se hai altre funzionalità di Salesforce Cloud che consumano crediti Data 360, anche queste possono influire sui crediti disponibili nel tuo pool. Per maggiori informazioni, consulta [Tipi di utilizzo fatturabile di Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5) e [Accedere ai report e alle dashboard di controllo e di feedback dell’intelligenza artificiale generativa di Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_install_report.htm&type=5) nella Guida di Salesforce.

Per stimare il numero di crediti Data 360, consulta [Moltiplicatori di Data Cloud](https://www.salesforce.com/data/rates/multipliers/). Per maggiori informazioni sui tipi di utilizzo per controllo e feedback, consulta [Considerazioni sulla fatturazione per controllo e feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) nella Guida di Salesforce.

Puoi anche utilizzare Tableau per eseguire query su Data 360 e creare visualizzazioni dei dati di controllo e feedback dell’intelligenza artificiale. Per maggiori informazioni, consulta [Visualizzare il consumo di crediti](https://help.tableau.com/current/tableau/it-it/tableau_gai_usage_view.htm).

## Considerazioni sulla fatturazione per IA in Tableau

**Nota**: se stai cercando dettagli sull'utilizzo di IA in Tableau Next, consulta [Billing Considerations for Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_usage_types.htm&type=5) nel Centro assistenza di Salesforce.

IA in Tableau utilizza i seguenti tipi di utilizzo di consumo. Per monitorare facilmente l’utilizzo, puoi utilizzare Digital Wallet, uno strumento gratuito di gestione degli account di Salesforce Data 360 che offre dati di consumo quasi in tempo reale per i prodotti abilitati.

Puoi vedere il numero totale di crediti Data 360 consumati, nonché il saldo residuo. Potresti anche visualizzare un saldo per le richieste di Einstein nel tuo Digital Wallet. Tuttavia, le richieste di Einstein non verranno più utilizzate dalle funzionalità di IA in Tableau a partire da ottobre 2025.

Digital Wallet offre anche dashboard predefinite che mostrano il numero di utenti, il numero di richieste e altri dettagli. Puoi anche connetterti alle tabelle di Digital Wallet in Data 360 da Tableau e creare visualizzazioni per i tuoi dati di consumo. Per maggiori informazioni, consulta [Visualizzare il consumo di crediti](https://help.tableau.com/current/tableau/it-it/tableau_gai_usage_view.htm).

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col><col></colgroup><tbody><tr><td><b>Scheda Digital Wallet</b></td><td><b>Tipo di utilizzo </b></td><td><b>Descrizione del tipo di utilizzo</b></td><td><b>Note</b></td></tr><tr><td>Servizi dati</td><td>Pipeline di dati in batch</td><td><p>L’utilizzo viene calcolato in base al numero di righe dei dati in batch elaborati dai flussi di dati di Data 360 tra tutti i connettori, ad eccezione dei dati strutturati inseriti tramite la pipeline di dati interna.</p><p>Per maggiori informazioni, consulta <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&amp;type=5" target="_blank">Considerazioni sulla fatturazione per controllo e feedback</a> nella Guida di Salesforce.</p></td><td><p>I dati di controllo e feedback vengono inseriti nei flussi di dati di Data 360 e l’utilizzo si basa sulla quantità di dati inseriti.</p><p>In media, ogni round trip da e verso il modello linguistico di grandi dimensioni (LLM) comporta l’inserimento di 24 record in Data 360.</p><p>Il volume di dati inseriti è il l’elemento che contribuisce maggiormente al consumo di crediti tra i tre tipi di utilizzo.</p></td></tr></tbody></table>

## Altri articoli in questa sezione