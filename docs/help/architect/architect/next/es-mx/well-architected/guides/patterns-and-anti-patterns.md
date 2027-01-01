---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 4d09356bf7448c05d6f99e72c49e8e73951c3f2a99f0eb8d812625bac0414507
title: Patrones y antipatrones
collection: architect
version: next
locale: es-mx
portal_url: https://docs.salesforce.com/architect/next/es-mx/well-architected/guides/patterns-and-anti-patterns.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/patterns-and-anti-patterns.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 556a83031512c0314f5c81c3850075e948c846b4a357dd5084cebc312044577b
products:
  - Marco bien estructurado
  - Architect Site Content Repo
---
# Explorador de patrones y antipatrones


Patrones arquitectónicos probados (✅) y riesgos comunes a evitar (⚠️) organizados por los seis pilares del Marco de trabajo bien diseñado.

---

## Trust

Proteja su solución, sus datos y sus usuarios a través de seguridad moderna, acceso con menos privilegios, controles de privacidad y una gobernanza clara.

<table>
<tr>
<th colspan="3">Trust - Patrones y antipatrones</th>
</tr>
<tr>
<td><b>Identidad y acceso</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/trust-identity-access-patterns">Autenticación, Autorización, Cuentas de impacto crítico, Ciclo de vida de identidad</a></li></ul></td>
<td><b>Privacidad y protección de datos</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/trust-data-protection-patterns">Clasificación de datos, Cifrado, Enmascaramiento, Privacidad por diseño, Residencia de datos</a></li></ul></td>
<td><b>Cumplimiento y gobernanza</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/trust-compliance-patterns">Cumplimiento normativo, Seguimientos de auditoría, Postura de seguridad, Gestión de riesgos</a></li></ul></td>
</tr>
<tr>
<td><b>Respuesta ante incidentes</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/trust-incident-response-patterns">Detección, Triaje, Forense, Recuperación, Revisión posterior al incidente</a></li></ul></td>
<td><b>Responsabilidad compartida</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/trust-shared-responsibility-patterns">Responsabilidades de plataforma frente a cliente, Certificaciones, Límites de cumplimiento</a></li></ul></td>
<td></td>
</tr>
</table>

---

## Fiabilidad

Diseño para disponibilidad continua, recuperación rápida de interrupciones y la capacidad de ampliación bajo demanda inesperada.

<table>
<tr>
<th colspan="3">Fiabilidad: patrones y antipatrones</th>
</tr>
<tr>
<td><b>Disponibilidad y desempeño</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/reliability-availability-performance-patterns">Gestión de riesgos, Mitigación de fallos, SLO, Alta disponibilidad, Latencia, Rendimiento</a></li></ul></td>
<td><b>Escalabilidad y capacidad</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/reliability-scalability-patterns">Modelado de datos, Volumen de datos, Cargas masivas, Límites reguladores, Escala horizontal</a></li></ul></td>
<td><b>Recuperación de desastres</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/reliability-disaster-recovery-patterns">Copia de seguridad y restauración, Continuidad de negocio, RPO/RTO, Redundancia</a></li></ul></td>
</tr>
</table>

---

## Excelencia operativa

Construya una observabilidad integral en su solución y gestione la misma a través de procedimientos y automatización bien definidos.

<table>
<tr>
<th colspan="3">Excelencia operativa: patrones y antipatrones</th>
</tr>
<tr>
<td><b>DevOps y Gestión de versiones</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/operational-excellence-devops-patterns">Desarrollo dirigido por origen, Estrategia de entorno, Gestión de versiones, CI/CD, Pruebas, Empaquetado</a></li></ul></td>
<td><b>Automatización y eficiencia</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/operational-excellence-automation-patterns">KPI, Lógica operativa, Diseño de procesos, Integridad de datos, Gestión de errores</a></li></ul></td>
<td><b>Observabilidad</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/operational-excellence-observability-patterns">Monitoreo, Registro, Alerta, SLI/SLO, Estado de plataforma</a></li></ul></td>
</tr>
<tr>
<td><b>Gestión de incidentes</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/operational-excellence-incident-patterns">Detección, On-Call, Distribución, Revisión posterior al incidente, Runbooks</a></li></ul></td>
<td></td>
<td></td>
</tr>
</table>

---

## Optimización de recursos y costos

Utilice recursos de forma eficiente, minimice la latencia, mantenga los sistemas componibles, mantenga el desempeño a lo largo del tiempo y alinee lo que gasta con el valor de negocio que entrega.

<table>
<tr>
<th colspan="3">Optimización de recursos y costos: patrones y antipatrones</th>
</tr>
<tr>
<td><b>Calidad y mantenimiento del código</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/resource-and-cost-optimization-code-quality-patterns">Estándar frente a Personalizado, Deuda técnica, Estándares de diseño, Documentación, Gobernanza</a></li></ul></td>
<td><b>Arquitectura y componibilidad</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/resource-and-cost-optimization-architecture-patterns">Unidades funcionales, Separación de preocupaciones, Gestión de estado, Gestión de API, Mensajería</a></li></ul></td>
<td><b>Optimización de licencias</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/resource-and-cost-optimization-license-patterns">Tamaño correcto, Complementos, Gobernanza, Contratos, Impacto entre múltiples organizaciones</a></li></ul></td>
</tr>
<tr>
<td><b>Almacenamiento y API</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/resource-and-cost-optimization-storage-api-patterns">Ciclo de vida de datos, Almacenamiento de archivos, Estrategia de sandbox, Eficiencia de API</a></li></ul></td>
<td><b>Gobernanza de costos</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/resource-and-cost-optimization-governance-patterns">Monitoreo, Presupuestos, FinOps, Construir frente a Comprar</a></li></ul></td>
<td><b>Patrones genéticos</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/resource-and-cost-optimization-agentic-patterns">Diseñar agentes para la eficiencia de recursos y costos</a></li></ul></td>
</tr>
</table>

---

## Justicia

Asegúrese de que su solución es accesible, no discriminatoria y transparente, con la supervisión humana apropiada de las decisiones dirigidas por la IA.

<table>
<tr>
<th colspan="2">Justicia: patrones y antipatrones</th>
</tr>
<tr>
<td><b>Accesibilidad y experiencia de usuario</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/fairness-accessibility-patterns">Cumplimiento de WCAG, Compatibilidad con lectores de pantalla, Navegación por teclado, Diseño visual, Pruebas de accesibilidad</a></li></ul></td>
<td><b>Ética y gobernanza de la IA</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/fairness-ai-ethics-patterns">Detección de sesgos, Mitigación, Explicabilidad, Supervisión humana, No discriminación, Consentimiento, Cumplimiento normativo, Seguimientos de auditoría</a></li></ul></td>
</tr>
</table>

---

