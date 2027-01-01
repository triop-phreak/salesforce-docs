---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 486179031393cd250d0e40bcb2c6d121251ca1e1260010e632c87a5fb8c65344
title: Empezar a trabajar con guías de decisiones de integración
collection: architect
version: current
locale: es-mx
portal_url: https://docs.salesforce.com/architect/current/es-mx/decision-guides/guides/get-started-integration-decision-guides.md
canonical_url: https://architect.salesforce.com/docs/architect/es-mx/decision-guides/guide/get-started-integration-decision-guides.html
source_site: architect.salesforce.com
content_type: documentation
content_hash: a0ff07d52e645b5f9d66eb19e3d7625aff555e197e88a62af2ba93e520caeafd
products:
  - Guías de decisiones
  - Architect Site Content Repo
---
# Empezar a trabajar con guías de decisiones de integración

Esta sección proporciona directrices prácticas para elegir las herramientas y enfoques de integración de datos correctos para Salesforce. Cubre integraciones salientes, integraciones entrantes y escenarios entre organizaciones, ayudando a los arquitectos a diseñar e implementar integraciones de capa de datos que equilibran desempeño, capacidad de mantenimiento y costo.

---

## Integración de datos con Salesforce

La [integración de datos con Salesforce](https://architect.salesforce.com/docs/architect/es-mx/decision-guides/guide/data-integration) proporciona una descripción general integral de las herramientas de integración de datos de Salesforce y las mejores prácticas:

- **Paisaje de herramientas de integración**: Descripción general de herramientas de integración de datos de Salesforce, incluyendo opciones de código bajo, híbridas y pro-código, con directrices sobre la selección de la herramienta correcta para casos de uso específicos.
- **Integraciones salientes**: Métodos para enviar datos desde Salesforce a sistemas externos, incluyendo Captura de datos de cambios, Servicios externos, Heroku Connect, Procedimientos de integración de OmniStudio, Salesforce Connect, MuleSoft Anypoint y soluciones Apex personalizadas.
- **Integraciones entrantes**: Enfoques para incorporar datos externos en Salesforce, con directrices sobre la replicación de datos frente a la virtualización y cuándo utilizar cada herramienta.
- **Integraciones entre organizaciones**: Métodos recomendados para compartir datos entre organizaciones de Salesforce, incluyendo MuleSoft Anypoint, Heroku Connect, API de Salesforce nativas, Captura de datos de cambios y Salesforce Connect con adaptador entre organizaciones, incluyendo directrices para sustituir implementaciones heredadas de Salesforce a Salesforce.
- **Marco de decisiones**: Consideraciones clave para seleccionar herramientas de integración, como herramientas existentes y panorama, requisitos de flujo de datos (temporización, direccionalidad, experiencia de usuario esperada), complejidad de implementación, capacidad de mantenimiento, volumen de datos y límites de plataforma.

Permite a los arquitectos elegir las herramientas y los patrones de integración correctos para cada escenario, minimizando la replicación de datos innecesaria, aprovechando las soluciones ESB/ETL existentes y garantizando integraciones ampliables y mantenibles que se alinean con los principios de la arquitectura de la compañía.
