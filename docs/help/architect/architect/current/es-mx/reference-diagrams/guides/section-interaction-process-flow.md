---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 65c8d824403b061b2b19b8c56c8f69894ca60ad65f088edcd22b5137e33bb78e
title: Flujo de proceso de interacción
collection: architect
version: current
locale: es-mx
portal_url: https://docs.salesforce.com/architect/current/es-mx/reference-diagrams/guides/section-interaction-process-flow.md
canonical_url: https://architect.salesforce.com/docs/architect/es-mx/reference-diagrams/guide/section-interaction-process-flow.html
source_site: architect.salesforce.com
content_type: documentation
content_hash: ee3ef6ebb9627898bdd853c1da86eb41ce0cca47d7010f814cc4fd01a0bf2ccf
products:
  - Diagramas de referencia
  - Architect Site Content Repo
---
# Flujo de proceso de interacción

Los diagramas de flujo de procesos de interacciones ilustran la secuencia de interacciones, flujos de datos y pasos de procesos entre componentes, servicios y usuarios del sistema. Estos diagramas ayudan a los arquitectos y desarrolladores a comprender cómo se comunican las diferentes partes de un sistema, cómo se propagan los eventos a través de la arquitectura y cómo se orquestan los procesos asíncronos y síncronos. Proporcionan documentación esencial para comprender el comportamiento del sistema, identificar cuellos de botella y optimizar flujos de procesos.

Esta sección contiene 6 diagramas de referencia relacionados con el flujo del proceso de interacción:

| Nombre de diagrama                                                                                                                        | Descripción                                                                                                                                                              |
| ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Procesamiento asíncrono a través de eventos de plataforma](https://architect.salesforce.com/docs/architect/es-mx/reference-diagrams/guide/asynchronous-processing-via-platform-events) | Muestra cómo funciona el procesamiento asíncrono con eventos de plataforma. Los eventos publicados en el bus son consumidos por los suscriptores para su procesamiento.                              |
| [Comprobación de reclamación](https://architect.salesforce.com/docs/architect/es-mx/reference-diagrams/guide/claim-check)                                                                 | Muestra un evento que se está publicando cuando se modifica un registro. El cuerpo del mensaje del evento se almacena en una base de datos y solo se pasa una referencia a través del bus de mensajes. |
| [Flujo Personalización de clientes](https://architect.salesforce.com/docs/architect/es-mx/reference-diagrams/guide/customer-personalization-flow)                             | Muestra interacciones basadas en tiempo implicadas en el flujo de información de extremo a extremo desde interacciones de clientes a través de motores de personalización a sistemas de entrega.             |
| [Integraciones externas a través de Http](https://architect.salesforce.com/docs/architect/es-mx/reference-diagrams/guide/external-integrations-via-http)                           | Un diagrama de arquitectura de soluciones de ejemplo de la Guía de decisiones de formularios de construcción que muestra integraciones externas utilizando protocolos HTTP.                                   |
| [Proceso de gestión de fidelidad hotelera](https://architect.salesforce.com/docs/architect/es-mx/reference-diagrams/guide/hospitality-loyalty-management-process)           | Muestra interacciones basadas en tiempo de sistemas en un proceso de gestión de fidelidad de hospitalidad.                                                                                    |
| [Cola](https://architect.salesforce.com/docs/architect/es-mx/reference-diagrams/guide/queuing)                                                                         | Muestra un ejemplo del patrón Cola que representa un evento que se está publicando y redactando en una cola, con suscriptores procesando eventos en orden.                       |
