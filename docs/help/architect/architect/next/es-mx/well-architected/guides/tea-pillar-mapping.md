---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 530148ccdd20922f7d3218f73facdde31f492ee0c86d7c738f82a40165725f16
title: Asignación de marco de trabajo heredado
collection: architect
version: next
locale: es-mx
portal_url: https://docs.salesforce.com/architect/next/es-mx/well-architected/guides/tea-pillar-mapping.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/tea-pillar-mapping.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: d14c654abc30dc745d82b67b2d37a3a771e777e36cdfda9e73ac9c80ddca12c5
products:
  - Marco bien estructurado
  - Architect Site Content Repo
---
# Asignación de marco de trabajo heredado

<br/>

El Marco bien estructurado heredado se organizó en tres funciones: **Confiable**, **Fácil** y **Adaptable**, cada una con sus propios subpilares. El marco actual reorganiza esa orientación en cinco pilares. Esta página asigna cada subpilar heredado al archivo único donde sus directrices se **dirigen más directamente**, de modo que puede saltar directamente desde un concepto existente a su página de inicio actual.

Cada destino vincula con una página en vivo. El nuevo marco divide varios subpilares en más de un pilar, de modo que vinculamos la casa principal (más dirigida) y llamamos a cualquier casa secundaria en las notas.

<div style="width: 95%; margin: 0 auto;">

## De confianza

<table style="width: 100%;">
<thead>
<tr><th style="width: 22%;">Subpilar</th><th style="width: 33%;">Ahora más dirigido</th><th style="width: 45%;">Notas</th></tr>
</thead>
<tbody>
<tr><td><strong>Seguro</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/trust">Confianza</a></td><td>Seguridad organizativa, de sesión y de datos; ampliada con autenticación de agente-usuario Agentforce y exposición de datos.</td></tr>
<tr><td><strong>Fiable</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/reliability">Fiabilidad</a></td><td>Disponibilidad, desempeño y escalabilidad; agrega Scale Center y ApexGuru. Los aspectos del ciclo de vida de los datos también aparecen en <a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/resource-and-cost-optimization">Optimización de recursos</a> y costos.</td></tr>
<tr><td><strong>Cumplimiento</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/fairness">Justicia</a></td><td>Estándares éticos, equidad de IA, accesibilidad y derechos de privacidad. La adhesión legal y la residencia de datos permanecen en <a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/trust">Fideicomiso</a>.</td></tr>
</tbody>
</table>

## Fácil

<table style="width: 100%;">
<thead>
<tr><th style="width: 22%;">Subpilar</th><th style="width: 33%;">Ahora más dirigido</th><th style="width: 45%;">Notas</th></tr>
</thead>
<tbody>
<tr><td><strong>Intencionado</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/operational-excellence">Excelencia operativa</a></td><td>Estrategia, prioridad y gobernanza. Mantenibilidad y legibilidad en vivo en <a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/resource-and-cost-optimization">Optimización de recursos</a> y costos.</td></tr>
<tr><td><strong>Automatizado</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/operational-excellence">Excelencia operativa</a></td><td>Diseño de procesos e integridad de datos. La mecánica de consulta/masificación y el valor de negocio/ROI pasan a <a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/resource-and-cost-optimization">Optimización de recursos</a> y costos.</td></tr>
<tr><td><strong>Participación</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/fairness">Justicia</a></td><td>UX relevante para la equidad: equivalencia de factor de forma/dispositivo, carga cognitiva de formularios, directrices deliberadas en aplicación, está en Justicia.</td></tr>
</tbody>
</table>

## Adaptable

<table style="width: 100%;">
<thead>
<tr><th style="width: 22%;">Subpilar</th><th style="width: 33%;">Ahora más dirigido</th><th style="width: 45%;">Notas</th></tr>
</thead>
<tbody>
<tr><td><strong>Resistente</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/operational-excellence">Excelencia operativa</a></td><td>Gestión del ciclo de vida de la aplicación, respuesta ante incidentes operativos. La recuperación/continuidad de desastres pasa a <a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/reliability">Fiabilidad</a>; respuesta de incidentes de seguridad a <a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/trust">Fideicomiso</a>.</td></tr>
<tr><td><strong>Componible</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/resource-and-cost-optimization">Optimización de recursos y costos</a></td><td>Separación de preocupaciones y eficiencia de arquitectura. Mensajería/noche y gestión de API en vivo en <a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/integration-patterns">Patrones de integración</a>; empaquetado en <a href="https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/operational-excellence">Operational Excellence</a>.</td></tr>
</tbody>
</table>

</div>

---

## Cómo leer este mapa

- **"Ahora más dirigido en"** es el archivo único donde reside la mayor parte de las directrices de ese subpilar: el mejor primer clic. No es el único lugar donde aparece el tema.
- Las **divisiones** se indican en Notas cuando un subpilar se dividió deliberadamente entre pilares (por ejemplo, Adhesión legal: infraestructura/seguridad en Trust, derechos personales en Fairness).
- **Participar (simplificado y útil)** contribuye con sus directrices relevantes para la equidad a la equidad (equivalencia de factores de forma/respuesta, carga cognitiva de formularios y directrices deliberadas en aplicación).
