---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 38253ede4b9cea37179d1d3e2bdfab5c38f456a6d25809c22f79172565bb0b07
title: Elaborazione asincrona tramite eventi piattaforma
collection: architect
version: current
locale: it-it
portal_url: https://docs.salesforce.com/architect/current/it-it/reference-diagrams/guides/asynchronous-processing-via-platform-events.md
canonical_url: https://architect.salesforce.com/docs/architect/it-it/reference-diagrams/guide/asynchronous-processing-via-platform-events.html
source_site: architect.salesforce.com
content_type: documentation
content_hash: e5d05576719c2e46ac3b2cb41ca2533ff591f0b57b65e892c678b6e4b74136db
products:
  - Diagrammi di riferimento
  - Architect Site Content Repo
---
# Elaborazione asincrona tramite eventi piattaforma

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/reference-architectures/asynchronous-processing-via-platform-events.webp" alt="elaborazione asincrona tramite eventi piattaforma: mostra come funziona l&apos;elaborazione asincrona con gli eventi piattaforma. Gli eventi pubblicati nel bus vengono consegnati in ordine tramite pubblicazione dopo conferma e quindi elaborati in blocco da un flusso in un contesto sincrono separato.">

## Descrizione

Il diagramma illustra un flusso del processo di interazione per l'elaborazione asincrona utilizzando gli eventi piattaforma, mostrando come gli eventi vengono pubblicati nel bus degli eventi come parte di uno schema di architettura più ampio. Questo schema è progettato per gli scenari in cui un processo deve attivare il lavoro a valle senza bloccare la transazione principale, consentendo a Salesforce di gestire il lavoro pesante in modo asincrono.

## Link scaricabili:

- [Lucid](https://lucid.app/lucidchart/editNew/73e12d46-2c45-4d7c-bcf4-a2ca7596ed4c)
- [Immagine](https://architect.salesforce.com/ns-assets/reference-architectures/asynchronous-processing-via-platform-events.webp)
