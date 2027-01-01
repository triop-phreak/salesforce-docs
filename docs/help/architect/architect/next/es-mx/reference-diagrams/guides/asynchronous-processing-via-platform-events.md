---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: f276d41dbb0440d3ca4576e16665590b57036344da98a76b7c67af2da2a03d6e
title: Procesamiento asíncrono a través de eventos de plataforma
collection: architect
version: next
locale: es-mx
portal_url: https://docs.salesforce.com/architect/next/es-mx/reference-diagrams/guides/asynchronous-processing-via-platform-events.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/es-mx/reference-diagrams/guide/asynchronous-processing-via-platform-events.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 24142092d14216bc38574c320fc5d8e0be80caddf31326deaf517fcaf86dc48e
products:
  - Diagramas de referencia
  - Architect Site Content Repo
---
# Procesamiento asíncrono a través de eventos de plataforma

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/reference-architectures/asynchronous-processing-via-platform-events.webp" alt="procesamiento asíncrono a través de eventos de plataforma: muestra cómo funciona el procesamiento asíncrono con eventos de plataforma. Los eventos publicados en el bus se entregan en orden a través de publicar después de confirmar y luego se procesan de forma masiva por un flujo en un contexto síncrono separado.">

## Descripción

El diagrama ilustra un flujo de proceso de interacción para procesamiento asíncrono utilizando eventos de plataforma, mostrando cómo se publican eventos en el bus de eventos como parte de un patrón de arquitectura más amplio. Este patrón está diseñado para escenarios donde un proceso necesita desencadenar trabajo descendente sin bloquear la transacción principal, permitiendo a Salesforce gestionar el trabajo pesado de forma asíncrona.

## Vínculos descargables:

- [Lucid](https://lucid.app/lucidchart/editNew/73e12d46-2c45-4d7c-bcf4-a2ca7596ed4c)
- [Imagen](https://architect.salesforce.com/ns-assets/reference-architectures/asynchronous-processing-via-platform-events.webp)
