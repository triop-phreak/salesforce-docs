---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 57f746f232c14468f8542079f59598cd6556d2839b7d60a248313c8352ff8237
title: Flujo de proceso de interacción
collection: architect
version: next
locale: es-mx
portal_url: https://docs.salesforce.com/architect/next/es-mx/reference-diagrams/guides/section-interaction-process-flow.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/es-mx/reference-diagrams/guide/section-interaction-process-flow.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 38631cddb485c7fc2a1fb5ee31d535eb1a399d798df7103f8dafb180fe68c4c3
products:
  - Diagramas de referencia
  - Architect Site Content Repo
---
# Flujo de proceso de interacción

Los diagramas de flujo de procesos de interacciones ilustran la secuencia de interacciones, flujos de datos y pasos de procesos entre componentes, servicios y usuarios del sistema. Estos diagramas ayudan a los arquitectos y desarrolladores a comprender cómo se comunican las diferentes partes de un sistema, cómo se propagan los eventos a través de la arquitectura y cómo se orquestan los procesos asíncronos y síncronos. Proporcionan documentación esencial para comprender el comportamiento del sistema, identificar cuellos de botella y optimizar flujos de procesos.

Esta sección contiene 6 diagramas de referencia relacionados con el flujo del proceso de interacción:

| Nombre de diagrama                                                                                                                        | Descripción                                                                                                                                                              |
| ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Procesamiento asíncrono a través de eventos de plataforma](https://staging.architect.salesforce.com/docs/architect/es-mx/reference-diagrams/guide/asynchronous-processing-via-platform-events) | Muestra cómo funciona el procesamiento asíncrono con eventos de plataforma. Los eventos publicados en el bus son consumidos por los suscriptores para su procesamiento.                              |
| [Comprobación de reclamación](https://staging.architect.salesforce.com/docs/architect/es-mx/reference-diagrams/guide/claim-check)                                                                 | Muestra un evento que se está publicando cuando se modifica un registro. El cuerpo del mensaje del evento se almacena en una base de datos y solo se pasa una referencia a través del bus de mensajes. |
| [Flujo Personalización de clientes](https://staging.architect.salesforce.com/docs/architect/es-mx/reference-diagrams/guide/customer-personalization-flow)                             | Muestra interacciones basadas en tiempo implicadas en el flujo de información de extremo a extremo desde interacciones de clientes a través de motores de personalización a sistemas de entrega.             |
| [Integraciones externas a través de Http](https://staging.architect.salesforce.com/docs/architect/es-mx/reference-diagrams/guide/external-integrations-via-http)                           | Un diagrama de arquitectura de soluciones de ejemplo de la Guía de decisiones de formularios de construcción que muestra integraciones externas utilizando protocolos HTTP.                                   |
| [Proceso de gestión de fidelidad hotelera](https://staging.architect.salesforce.com/docs/architect/es-mx/reference-diagrams/guide/hospitality-loyalty-management-process)           | Muestra interacciones basadas en tiempo de sistemas en un proceso de gestión de fidelidad de hospitalidad.                                                                                    |
| [Cola](https://staging.architect.salesforce.com/docs/architect/es-mx/reference-diagrams/guide/queuing)                                                                         | Muestra un ejemplo del patrón Cola que representa un evento que se está publicando y redactando en una cola, con suscriptores procesando eventos en orden.                       |
