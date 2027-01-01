---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 52e3a0874e4a649d78354d83494bacccc6408791e2834aba09e8eff711085577
title: Suggerimenti introduttivi sulle risorse aggiuntive
collection: architect
version: next
locale: it-it
portal_url: https://docs.salesforce.com/architect/next/it-it/fundamentals/guides/get-started-additional-resources.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/it-it/fundamentals/guide/get-started-additional-resources.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: bf5b22d58d0eded4c8530c02f6c3b42e69a4c5ff1793759add280079181db5b9
products:
  - Nozioni di base
  - Architect Site Content Repo
---
# Suggerimenti introduttivi sulle risorse aggiuntive

Questa sezione fornisce informazioni su come applicare le procedure consigliate e gli schemi di progettazione nelle funzionalità della piattaforma Salesforce, inclusi flussi, Apex e strumenti correlati.

## Framework asincrono basato su fasi

## Risorse aggiuntive

Il [framework Aysnc basato](https://staging.architect.salesforce.com/docs/architect/it-it/fundamentals/guide/step-based-async-framework) su fasi è un framework di elaborazione per l'esecuzione di processi asincroni con un numero arbitrario di passaggi. Questo articolo copre tre aree essenziali che ogni architetto deve padroneggiare:

- **Pianificazione e invocazione**: Utilizza Flusso pianificato e Apex invocabile per orchestrare, attivare e controllare l'esecuzione con controlli ambientali e gestione dei guasti.
- **Progettazione e flessibilità delle fasi**: Definisce un'interfaccia fase riutilizzabile con supporto per Apex, Flusso, elaborazione basata sul cursore e schemi configurabili come flag di funzioni e fasi non operative.
- **Motore di orchestrazione ed esecuzione**: Sfrutta un Processore fasi per sequenziare, eseguire, provare e gestire le fasi con registrazione centralizzata e controllo del ciclo di vita.

Questo articolo fornisce il framework asincrono scalabile basato su fasi per Salesforce che suddivide i processi complessi in fasi modulari ed eseguibili indipendentemente con orchestrazione centralizzata, registrazione e prestazioni a volume elevato.

## Sincronizzazione dei dati Salesforce

Il [Framework Aysnc basato](https://staging.architect.salesforce.com/docs/architect/it-it/fundamentals/guide/data-synchronization) su fasi è la parte essenziale delle funzionalità di Salesfore CRM Analytics. Si tratta della piattaforma di business intelligence nativa dell'ecosistema per cruscotti digitali interattivi e approfondimenti basati sull'intelligenza artificiale, che facilita lo spostamento dei dati bidirezionali senza interruzioni con i sistemi esterni attraverso due funzionalità principali: SyncOut e SyncIn. CRM Analytics SyncOut invia i dati degli oggetti Salesforce a piattaforme esterne, supportando sia la modalità CDC (Change acquisizione dati) completa che incrementale, oltre al tracciamento dell'eliminazione definitiva integrato per mantenere l'integrità assoluta dei dati a valle. Completando il loop, CRM Analytics SyncIn reinserisce i dati esterni negli oggetti Salesforce, sfruttando l'API in blocco 2.0 per inserire in modo affidabile ed efficiente serie di dati a volume elevato per un uso operativo immediato. Questo documento spiega come funziona lo schema, quando utilizzarlo e come iniziare, utilizzando Snowflake come esempio concreto.

## Virtualizzazione dei dati Salesforce

Il [Framework Aysnc basato](https://staging.architect.salesforce.com/docs/architect/it-it/fundamentals/guide/data-virtualization) su fasi è uno schema dell'architettura di integrazione che consente a Salesforce di eseguire query sui dati direttamente dai sistemi esterni in fase di esecuzione, senza copiare o replicare i dati nell'archiviazione Salesforce. Anziché spostare i dati in Salesforce, consente a Salesforce di eseguire query sui dati direttamente alla fonte, in fase di esecuzione, senza replica. Gli utenti visualizzano i dati esterni live tramite le interfacce Salesforce standard. I dati non lasciano mai la loro casa autorevole. Questo documento spiega come funziona lo schema, quando utilizzarlo e come iniziare, utilizzando Snowflake come esempio concreto

## Schemi architettonici per Field Service: Ottimizzazione della condivisione e della visibilità degli appaltatori su larga scala

[Schemi architettonici per Field Service: Ottimizzazione della condivisione e della visibilità degli appaltatori su larga scala](https://staging.architect.salesforce.com/docs/architect/it-it/fundamentals/guide/field-service-contractor-sharing-patterns) confronta due schemi architetturali per la gestione delle reti di appaltatori esterni in Salesforce Field Service: la **condivisione basata sul territorio** e la **condivisione basata sull'account**. Questa guida copre:

- **Personaggi appaltatori**: Appaltatori denominati, società appaltatrici e lavoratori occasionali e come ogni profilo definisce l'architettura di condivisione appropriata.
- **Condivisione basata sul territorio**: Utilizzo dei territori di servizio dedicati come confine di sicurezza principale e dei compromessi di scalabilità di questo approccio su larga scala.
- **Condivisione basata sugli account**: Disaccoppiare la visibilità dall'area geografica utilizzando regole di condivisione basate sui criteri, abilitando un pool di risorse unificato tra appaltatori e tecnici interni.
- **Quadro decisionale**: Un albero decisionale e una matrice di confronto per scegliere lo schema giusto in base alla sovrapposizione competitiva e all'esclusività geografica.

Aiuta gli architetti a bilanciare la sicurezza della piattaforma con le prestazioni di pianificazione, creando al contempo una base scalabile con Agentforce e Data Cloud.
