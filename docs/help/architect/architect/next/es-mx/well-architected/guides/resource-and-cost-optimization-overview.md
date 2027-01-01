---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: d4a7b83063ae47577f4ca34f60673c34bf5745d45402621a966954a46ef14fd0
title: "Optimización de recursos y costos: Patrones"
collection: architect
version: next
locale: es-mx
portal_url: https://docs.salesforce.com/architect/next/es-mx/well-architected/guides/resource-and-cost-optimization-overview.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/resource-and-cost-optimization-overview.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: eba2799f2aa8843e153104bbb17d9943f0664642890ce8794a62958071bb563c
products:
  - Marco bien estructurado
  - Architect Site Content Repo
---
# Optimización de recursos y costos: Patrones

El pilar Optimización de recursos y costos se centra en la arquitectura eficiente, la calidad del código y la utilización óptima de los recursos para maximizar las funciones de la plataforma, junto con la gobernanza y la conciencia de costos para alinear el gasto con el valor de negocio entregado. Estos patrones convierten los principios de diseño del pilar en prácticas concretas y revisables: qué buscar en una solución, qué aspecto tiene y los antipatrones que la socavan.

## Principios de diseño

Estos patrones ponen en práctica los principios de diseño del pilar Optimización de recursos y costos. Léalos junto con el [pilar Optimización de recursos](https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/resource-and-cost-optimization.md) y costos para obtener la orientación completa detrás de cada uno.

- **Optimice el costo total de propiedad**: evalúe las decisiones en el costo de vida completo, no la minimización de costos a corto plazo.
- **Alinee el gasto con el valor de negocio**: conecte cada inversión con un resultado de negocio mensurable de modo que pueda detectar el gasto que ya no obtiene su retorno.
- **Diseño dentro de límites** de plataforma: trate los límites reguladores como restricciones arquitectónicas adoptadas desde el diseño inicial, con margen de crecimiento.
- **Optimice los recursos que ya paga**: maximice el rendimiento y la eficiencia de los activos aprovisionados antes de comprar más capacidad.
- **Licencias de tamaño correcto y consumo para uso real**: haga coincidir cada usuario con la licencia que requiere su trabajo y diseñe automatizaciones para invocar servicios medidos de forma eficiente.
- **Establezca la gobernanza financiera y una cultura de costes**: incorpore el análisis de costes y beneficios en las decisiones de diseño como una responsabilidad compartida, no como un descubrimiento posterior a la implementación.
- **Optimización continua**: monitoree el gasto y el consumo de forma continua, ya que los desechos se acumulan de forma gradual y las prioridades evolucionan.

## Cómo utilizar estos patrones

Cada categoría empareja **patrones** (con buen aspecto) con **antipatrones** (lo que debe evitar), organizados de modo que pueda revisar una solución área por área. Comience desde el resultado de optimización que necesita:

- **¿Diseñando una forma de solución eficiente?** Utilice **Architecture** para arquitectura ampliable, diseño de modelo de datos y eficiencia de integración.
- **¿Ajustando el código en sí?** Utilice **Calidad de código** para la masificación, la optimización de límites reguladores y las mejores prácticas de desempeño.
- **¿Controlando el gasto de licencia?** Utilice **Gestión de licencias** para la optimización de licencias, la asignación de usuarios y la gestión de asignaciones.
- **¿Reduciendo el almacenamiento y el consumo de API?** Utilice **Almacenamiento y Optimización** de API para la archivación de datos, la eficiencia de almacenamiento y la reducción de llamadas de API.
- **¿Establecer supervisión de costos?** Utilice **Gobernanza** para el seguimiento de costos, los controles presupuestarios, el monitoreo de uso y las decisiones de construcción contra compra.
- **¿Agentes operativos en producción?** Utilice **Patrones de agencia** para la eficiencia de tokens, la selección de modelos, el consumo de crédito y el monitoreo de costos de agentes.

## Categorías de patrones

### [Patrones genéticos](https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/resource-and-cost-optimization-agentic-patterns.md)
Patrones de optimización de recursos y costos para sistemas de agentes incluyendo eficiencia de token, selección de modelo, gestión de recursos de agentes, consumo de crédito, modelado de TCO y monitoreo de costos de agentes.

### [Arquitectura](https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/resource-and-cost-optimization-architecture-patterns.md)
Patrones para arquitectura ampliable, diseño de modelo de datos, eficiencia de integración y optimización del sistema.

### [Calidad de código](https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/resource-and-cost-optimization-code-quality-patterns.md)
Patrones para código eficiente, masificación, optimización de límites reguladores y mejores prácticas de desempeño.

### [Gestión de licencias](https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/resource-and-cost-optimization-license-patterns.md)
Patrones para la optimización de licencias, la asignación de usuarios, las licencias de funciones y la gestión de asignaciones.

### [Optimización de almacenamiento y API](https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/resource-and-cost-optimization-storage-api-patterns.md)
Patrones para archivación de datos, eficiencia de almacenamiento, reducción de llamadas de API y optimización de integración.

### [Gobernanza](https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/resource-and-cost-optimization-governance-patterns.md)
Patrones para el seguimiento de costos, controles de presupuestos, monitoreo de uso, asignación de costos y decisiones de construcción frente a compra.

## Recursos relacionados

- [Pilar Optimización de recursos](https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/resource-and-cost-optimization.md) y costos: los principios de diseño y la orientación arquitectónica que implementan estos patrones
- [Optimización de recursos y costos para Agentic Enterprise](https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/agentic-enterprise-resource-and-cost-optimization.md): directrices de optimización para soluciones basadas en agentes
- [Marco bien diseñado](https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/framework.md): cómo se ajusta Optimización de recursos y costos junto con los otros pilares
- [Patrones y antipatrones](https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/patterns-and-anti-patterns.md): la biblioteca de patrones completa entre todos los pilares
