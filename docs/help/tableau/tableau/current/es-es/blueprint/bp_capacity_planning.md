---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 59300187f2874e6c501348a68b1c7b5730a88faed63c66af3b0ed8c0625e2150
title: Planeamiento de la capacidad
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/blueprint/bp_capacity_planning.md
canonical_url: https://help.tableau.com/current/blueprint/es-es/bp_capacity_planning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3017e59b2f43dc0d223d133db98fd0ded78d97d114c0d98d647dd7241ff395c0
description: Blueprint guidance on capacity planning to sustain Tableau Server performance as workloads grow.
---
[Saltar al contenido principal](#main-content)

# Planeamiento de la capacidad

> [!TIP]
> 
> Este contenido es parte de Tableau Blueprint, un marco de madurez que le permite ampliar y mejorar la forma en que su organización utiliza los datos para generar impacto. Para comenzar su recorrido, complete nuestra [evaluación](https://www.tableau.com/es-es/learn/webinars/tableaus-blueprint-self-assessment).

Nota: Este tema solo es aplicable a Tableau Server.

A fin de garantizar un rendimiento óptimo de Tableau Server y una capacidad suficiente para abordar mayores cargas de trabajo, debe planear el crecimiento. El planeamiento de la capacidad le permite adaptar la infraestructura al aumento en el uso del análisis y la rápida adopción en toda la organización. Esto es posible al garantizar que se mantenga suficiente espacio libre y reducir la probabilidad de que ocurran problemas de contención de recursos y conflictos sobre recursos compartidos. Los datos de rendimiento, los programas de incorporación de usuarios y los resultados de las pruebas de carga se utilizan para determinar el tamaño futuro del servidor y el planeamiento de la capacidad.

Los siguientes factores, entre otros, pueden afectar el planeamiento de la capacidad:

- Un conjunto de fuentes de datos recientemente publicado junto con un dashboard que atrae la atención de toda la empresa.
- Aumento de las habilidades y el uso de análisis que se arraigan en las operaciones diarias de la empresa.
- Presentación de nuevas características de la plataforma, que pueden aumentar la interactividad de los usuarios en general.
- Cambio en la estrategia de datos subyacente que impulsa estos dashboards, ya sea en términos de volumen, complejidad, cambios en la tecnología de la base de datos, seguridad del usuario, etc.

Para completar la siguiente tabla, debe agregar el recuento de usuarios de la pestaña [Usuarios de Tableau](https://help.tableau.com/current/blueprint/es-es/bp_users.htm) en el [planeador de Tableau Blueprint](https://mkt.tableau.com/TableauBlueprintPlanner_es-ES.xlsx).

<table class="table--plain"><thead><tr><th><p>&nbsp;</p></th><th><p>Año 1*</p></th><th><p>Año 2</p></th><th><p>Año 3</p></th></tr></thead><tbody><tr><td><p>Total de usuarios</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr><tr><td><p>Nodos</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr><tr><td><p>Núcleos totales</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr></tbody></table>

Nota: Dependiendo del número de usuarios y la tasa de incorporación, puede considerar usar intervalos semestrales, trimestrales o mensuales.