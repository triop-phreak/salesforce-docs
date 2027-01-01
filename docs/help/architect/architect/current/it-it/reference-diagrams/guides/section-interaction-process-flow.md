---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 3cf0f75735078a7ac0b13969b1502cd26477fc1d5fbf13f9a48ceaa82724a5f7
title: Flusso processo di interazione
collection: architect
version: current
locale: it-it
portal_url: https://docs.salesforce.com/architect/current/it-it/reference-diagrams/guides/section-interaction-process-flow.md
canonical_url: https://architect.salesforce.com/docs/architect/it-it/reference-diagrams/guide/section-interaction-process-flow.html
source_site: architect.salesforce.com
content_type: documentation
content_hash: 265026176fbe2f333d02ed6d6be7441b1d97d128a69dac84be8bb5a162aef2ab
products:
  - Diagrammi di riferimento
  - Architect Site Content Repo
---
# Flusso processo di interazione

I diagrammi dei flussi dei processi di interazione illustrano la sequenza delle interazioni, dei flussi di dati e delle fasi del processo tra componenti di sistema, servizi e utenti. Questi diagrammi aiutano architetti e sviluppatori a capire come le diverse parti di un sistema comunicano, come si propagano gli eventi attraverso l'architettura e come vengono orchestrati i processi asincroni e sincroni. Forniscono la documentazione essenziale per comprendere il comportamento del sistema, identificare i colli di bottiglia e ottimizzare i flussi dei processi.

Questa sezione contiene 6 diagrammi di riferimento relativi al flusso del processo di interazione:

| Nome diagramma                                                                                                                        | Descrizione                                                                                                                                                              |
| ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Elaborazione asincrona tramite eventi piattaforma](https://architect.salesforce.com/docs/architect/it-it/reference-diagrams/guide/asynchronous-processing-via-platform-events) | Mostra come funziona l'elaborazione asincrona con gli eventi piattaforma. Gli eventi pubblicati nel bus vengono consumati dagli abbonati per l'elaborazione.                              |
| [Controllo della richiesta](https://architect.salesforce.com/docs/architect/it-it/reference-diagrams/guide/claim-check)                                                                 | Mostra un evento che viene pubblicato quando un record viene modificato. Il corpo del messaggio dell'evento è memorizzato in un database e solo un riferimento viene passato attraverso il bus dei messaggi. |
| [Flusso di personalizzazione del cliente](https://architect.salesforce.com/docs/architect/it-it/reference-diagrams/guide/customer-personalization-flow)                             | Mostra le interazioni basate sul tempo coinvolte nel flusso end-to-end di informazioni dalle interazioni con i clienti attraverso i motori di personalizzazione ai sistemi di consegna.             |
| [Integrazioni esterne tramite Http](https://architect.salesforce.com/docs/architect/it-it/reference-diagrams/guide/external-integrations-via-http)                           | Esempio di diagramma dell'architettura delle soluzioni tratto dalla guida alle decisioni sui moduli di creazione che mostra le integrazioni esterne utilizzando protocolli HTTP.                                   |
| [Processo di gestione della fidelizzazione dell'ospitalità](https://architect.salesforce.com/docs/architect/it-it/reference-diagrams/guide/hospitality-loyalty-management-process)           | Mostra le interazioni basate sul tempo dei sistemi in un processo di gestione della fedeltà dell'ospitalità.                                                                                    |
| [Queuing](https://architect.salesforce.com/docs/architect/it-it/reference-diagrams/guide/queuing)                                                                         | Mostra un esempio di schema di inserimento in area di attesa che rappresenta un evento pubblicato e scritto in un'area di attesa, con gli abbonati che elaborano gli eventi in ordine.                       |
