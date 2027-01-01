---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: a9d07745a2283d2b8ef9b0ff0c543b0d9c66494bac6160b87b3c6ff6a42bbd95
title: Empezar a trabajar con guías de decisiones de plataforma
collection: architect
version: next
locale: es-mx
portal_url: https://docs.salesforce.com/architect/next/es-mx/decision-guides/guides/get-started-platform-decision-guides.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/es-mx/decision-guides/guide/get-started-platform-decision-guides.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 8625d4548d8bceac0683b7e3513e18e10ba1dd6a714d60005511e2c9ccd940ca
products:
  - Guías de decisiones
  - Architect Site Content Repo
---
# Empezar a trabajar con guías de decisiones de plataforma

Esta sección proporciona orientación práctica para tomar decisiones arquitectónicas críticas acerca de funciones de Salesforce Platform. Cubre el procesamiento asíncrono, los eventos desencadenados por registros, la creación de formularios, la automatización de flujos de trabajo tradicionales y agentes, la arquitectura dirigida por eventos y los marcos de trabajo asíncronos basados en pasos para ayudar a los arquitectos a diseñar soluciones de plataforma ampliables, mantenibles y de alto desempeño.

---

## Procesamiento asíncrono

[Procesamiento asíncrono](https://staging.architect.salesforce.com/docs/architect/es-mx/decision-guides/guide/async-processing) proporciona directrices sobre herramientas y enfoques para operaciones asíncronas en Salesforce:

- **Herramientas de procesamiento asíncrono**: Comparación de Apex colocable en cola, Apex programado, Desencadenadores de eventos de plataforma, Captura de datos de cambios, Ruta programada (Flujos después de confirmar) y Ruta asíncrona (Flujos desencadenados por registro), con directrices sobre casos de uso apropiados.
- **Procesamiento asíncrono del lado del servidor**: Patrones para operaciones de base de datos de larga ejecución, llamadas externas y procesamiento de registros de gran volumen.
- **Procesamiento asíncrono del lado del cliente**: Técnicas como Llamadas de continuación Apex y procesamiento asíncrono del lado del cliente que se pueden ejecutar en navegadores o aplicaciones móviles.
- **Marco de decisiones**: Considere la validación de casos de uso, la capacidad de ampliación, la comprensión de cuándo las transacciones son verdaderamente asíncronas, el monitoreo y la gestión de eventos de carga extrema.
- **Mejores prácticas y antipatrones**: Directrices para un uso adecuado, incluyendo integraciones salientes, monitoreo y evitando riesgos comunes.

Permite a los arquitectos implementar patrones asíncronos ampliables, fiables y mantenibles, evitando riesgos que comprometen el desempeño.

---

## Formularios de construcción

[La creación de formularios](https://staging.architect.salesforce.com/docs/architect/es-mx/decision-guides/guide/build-forms) guía a los arquitectos sobre las opciones de creación de formularios de Salesforce:

- **Herramientas de creación de formularios**: Comparación de Formularios dinámicos, Flujo de pantalla, OmniStudio, Flujo de pantalla con componentes web Lightning (LWC) y LWC, incluyendo consideraciones de habilidades y licencias.
- **Marco de decisiones**: Tenga en cuenta la repercusión de los objetos, el ámbito de los formularios, la navegación, la ubicación (aplicación, móvil, web), el UX y la automatización de pruebas.
- **Orientación de selección**: de herramientas Recomendaciones desde formatos de registro sencillos a asistentes de múltiples páginas y formularios con marca de cara al cliente.
- **Patrones de combinación**: Directrices para combinar herramientas, por ejemplo, navegación de flujo de pantalla con estilo LWC.
- **Funciones avanzadas**: Profundice en funciones y limitaciones para informar la elección de herramientas.

Ayuda a los arquitectos a seleccionar el enfoque de creación de formularios correcto para sus requisitos específicos de UX, funcionales y de integración.

---

## Determinación de la automatización de flujos de trabajo agentes y tradicionales

[Determinar la automatización de](https://staging.architect.salesforce.com/docs/architect/es-mx/decision-guides/guide/determining-agentic-vs-traditional-workflow-automation.html) flujos de trabajo agentes y tradicionales proporciona un marco para elegir entre automatización tradicional y Agentforce utilizando el marco Densidad de orquestación:

- **Marco de densidad de orquestaciones**: Evalúa la complejidad de la automatización basándose en la ruta de ejecución (completamente especificable frente a no especificable), la complejidad de objetivos (tarea única frente a objetivos competidores) y la combinación de modalidades (entradas estructuradas frente a multimodales).
- **Paisaje de productos**: Comparación de flujos, Apex, Agentforce, Agent Script, Agentforce Grid, Agentforce Operations y MuleSoft para diferentes escenarios de automatización.
- **Matricial de selección de densidad**: Asigne niveles de densidad de orquestación (bajo, medio, alto) a estándares arquitectónicos, desde la automatización desencadenada por registro a la orquestación híbrida al determinismo guiado con Script de agente.
- **Marco de decisiones**: Proceso de evaluación secuencial (inspeccione la ruta de ejecución primero, luego la complejidad del objetivo y luego la combinación de modalidades) para determinar la herramienta correcta.
- **Utilizar directrices de casos**: Recomendaciones específicas para automatización tradicional (basada en reglas, determinista), Agentforce Grid (tareas de IA masiva), orquestación híbrida (procesos complejos de extremo a extremo) y Script de agente (puntos de entrada no estructurados con necesidades de razonamiento).

Permite a los arquitectos tomar decisiones fundamentadas en todo el espectro de automatización, equilibrando las funciones de razonamiento con el control determinista para soluciones ampliables, auditables y mantenibles.

---

## Arquitectura dirigida por eventos

[Arquitectura dirigida por](https://staging.architect.salesforce.com/docs/architect/es-mx/decision-guides/guide/event-driven) eventos proporciona una guía integral de patrones y herramientas de eventos de Salesforce:

- **Herramientas de eventos**: Descripción general de eventos de plataforma, Captura de datos de cambios, API Pub/Sub, MuleSoft Anypoint, API de transmisión y consideraciones de integración.
- **Patrones dirigidos por eventos**: Incluye patrones de publicación/suscripción, fanout, mensajes pasados, transmisión y cola para varios casos de uso dirigidos por eventos.
- **Integración con MuleSoft**: Uso de conectores Anypoint (Pub/Sub, JMS, Kafka, Solace, MQ, MQTT, AMQP) para arquitecturas de negocio.
- **Eventos de plataforma y Captura de datos de cambios**: Directrices sobre mecanismos preferidos para publicar cambios de registro y campo, con migración desde PushTopic/Eventos genéricos.
- **Patrones de implementación**: Mejores prácticas para la capacidad de ampliación, la coherencia, la gestión de errores y el monitoreo.

Permite a los arquitectos diseñar sistemas escalables dirigidos por eventos casi en tiempo real que conectan múltiples sistemas de forma eficiente.

---

## Marco de trabajo asíncrono basado en pasos

[Marco asíncrono basado en](https://staging.architect.salesforce.com/docs/architect/es-mx/decision-guides/guide/step-based-async-framework) pasos proporciona un marco para el procesamiento de trabajos asíncronos modular y ampliable:

- **Arquitectura de marco**: Los componentes incluyen Apex colocable en cola, Finalizadores, Flujo programado, Cursores Apex, Acciones invocables e integraciones de Slack.
- **Procesamiento basado en pasos**: Divide el trabajo en pasos independientes que pueden ejecutarse, reintentarse y reiniciarse con una gobernanza compartida y visibilidad operativa.
- **Orientación de implementación**: Interfaz Patrones para paso, Procesador de pasos, Capa invocable Apex, gestión de retrasos y notificaciones.
- **Mejores prácticas**: Recomendado cuando la mayoría de la información existe en CRM, para cargas de trabajo de gran volumen y procesamiento de registros jerárquicos o basados en árboles; directrices sobre cuándo no utilizar.
- **Funciones de nivel de compañía**: Gobernanza, cumplimiento, estado distribuido, seguimiento de progreso, monitoreo de SLA, diagnóstico de fallos y registro a nivel de auditoría.

Proporciona a los arquitectos una alternativa ampliable a trabajos por lotes monolíticos y llamadas asíncronas encadenadas, admitiendo cargas de trabajo de Salesforce de gran volumen con transparencia operativa completa.

---

## Automatización desencadenada por registro

[Automatización desencadenada por](https://staging.architect.salesforce.com/docs/architect/es-mx/decision-guides/guide/record-triggered) registros proporciona el marco de trabajo para diseñar la automatización desencadenada por registros en Salesforce Platform:

- **Selección de herramientas**: Cuándo utilizar desencadenadores Flujo desencadenado por registro frente a Apex, guiados por la densidad de automatización (baja, media, alta) y la matriz de selección de densidad.
- **Densidad de automatización**: Cómo evaluar la cantidad de automatización, el volumen de registro y la expansión de la dependencia para elegir desencadenadores Flujo, híbrido (Flujo con Apex invocable) o Apex.
- **Puntos de entrada y gobernanza**: Un punto de entrada por objeto de Salesforce; directrices sobre condiciones de entrada, control de recursión y ejecución ordenada.
- **Invocación asíncrona**: Cuándo y cómo invocar procesos asíncronos desde flujos desencadenados por registros o Apex, con precaución sobre el tratamiento de errores y los límites reguladores.
- **Mejores prácticas**: Patrones para la masificación, el diseño híbrido de Apex y evitar riesgos comunes en la automatización de desencadenadores.

Permite a los arquitectos diseñar automatizaciones desencadenadas por registros ampliables, mantenibles y con desempeño alineadas con estándares de plataforma.
