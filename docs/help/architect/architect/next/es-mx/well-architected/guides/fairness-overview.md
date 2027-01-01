---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: c0d5f8288557ebd61a42ae0c03035a970e3b81e739a554c10196f2b67010e491
title: "Justicia: Patrones"
collection: architect
version: next
locale: es-mx
portal_url: https://docs.salesforce.com/architect/next/es-mx/well-architected/guides/fairness-overview.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/fairness-overview.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: cc9d0eb6a2d93b2f7cd89072aab0aad4ae2b8027da8dec0f45fb9cdb071b108e
products:
  - Marco bien estructurado
  - Architect Site Content Repo
---
# Justicia: Patrones

El pilar Equidad se centra en la accesibilidad, la ética de la IA, la supervisión humana, la mitigación de sesgos y el diseño equitativo, de modo que las soluciones sirven a todos los usuarios de forma justa. Estos patrones convierten los principios de diseño del pilar en prácticas concretas y revisables: qué buscar en una solución, qué aspecto tiene y los antipatrones que la socavan.

## Principios de diseño

Estos patrones ponen en práctica los principios de diseño del pilar Justicia. Los principios informan las decisiones de arquitectura, pero no producen resultados justos por sí mismos; léalos junto con el [pilar Justicia](https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/fairness.md) para obtener la orientación completa detrás de cada uno.

- **Diseñar patrones de accesibilidad** Lightning: cree con SLDS y componentes web Lightning estándar examinados para WCAG 2.2 AA, y valide cualquier componente personalizado a través de pruebas de tecnología de asistencia.
- **Reduzca y monitoree el sesgo con las herramientas correctas para cada tipo de modelo**: valide resultados de modelo para resultados equitativos antes de la implementación y de forma continua en producción, utilizando la instrumentación adecuada para cada tipo de modelo.
- **Aproveche Shield Platform Encryption para controles de protección de datos**: proteja atributos confidenciales y enrute registros de Event Monitoring a un SIEM para seguimientos de auditoría a prueba de manipulaciones.
- **Diseñe flujos de trabajo de revisión para predicciones de alto riesgo**: configure procesos de aprobación y umbrales de confianza de modo que las predicciones resultantes reciban la revisión humana apropiada.
- **Aplique Valores predeterminados de toda la organización (OWD) y Seguridad a nivel de campo (FLS) para la no discriminación**: restrinja el acceso de forma predeterminada y otorgue solo lo que necesita cada función, evitando la exposición de atributos confidenciales.
- **Active la agencia de usuarios a través del consentimiento de plataforma**: realice un seguimiento del consentimiento de IA granular por caso de uso y permita a los usuarios anular la suscripción a funciones dirigidas por IA con alternativas humanas cuando sea posible.

## Cómo utilizar estos patrones

Cada categoría empareja **patrones** (con buen aspecto) con **antipatrones** (lo que debe evitar), organizados de modo que pueda revisar una solución área por área. Comience desde el resultado de equidad que necesita:

- **¿Hacer que la experiencia sea utilizable por todos?** Utilice la **accesibilidad** para el cumplimiento de WCAG, la compatibilidad con tecnología de asistencia y el diseño inclusivo.
- **¿Construir una IA responsable y equitativa?** Utilice la **ética de IA** para la mitigación de sesgos, mediciones de equidad, supervisión humana, no discriminación y consentimiento.
- **¿Agentes operativos en producción?** Utilice **Patrones de agencia** para la detección de sesgos, la IA transparente y el comportamiento equitativo de los agentes.

## Categorías de patrones

### [Accesibilidad](https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/fairness-accessibility-patterns.md)
Patrones para el cumplimiento de WCAG, asistencia técnica, diseño inclusivo y experiencias de usuario accesibles.

### [Patrones genéticos](https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/fairness-agentic-patterns.md)
Patrones de equidad para sistemas de agentes incluyendo detección de sesgos, IA transparente y comportamiento equitativo de agentes.

### [Ética de IA](https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/fairness-ai-ethics-patterns.md)
Patrones para el desarrollo de IA ética, mitigación de sesgos, mediciones de equidad, supervisión humana, no discriminación, consentimiento y prácticas de IA responsables.

## Recursos relacionados

- [Pilar de equidad](https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/fairness.md): los principios de diseño y la orientación arquitectónica que implementan estos patrones
- [Equidad para la compañía](https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/agentic-enterprise-fairness.md) agente: directrices sobre equidad para soluciones basadas en agentes
- [Marco bien estructurado](https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/framework.md): cómo encaja la equidad junto con los otros pilares
- [Patrones y antipatrones](https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/patterns-and-anti-patterns.md): la biblioteca de patrones completa entre todos los pilares
