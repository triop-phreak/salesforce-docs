---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0e0938c9e0206338468070896cddc7a58c8448cee62455e0e0b16b8b1373aab8
title: Medición de la interacción y la adopción de los usuarios de Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/blueprint/bp_measure_user_engagement.md
canonical_url: https://help.tableau.com/current/blueprint/es-es/bp_measure_user_engagement.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b2875912b1e238868d401c3c3c91eb674d62db061c933d4d28dd142977aabe5d
description: Blueprint guidance on measuring user engagement and adoption to keep content discoverable and relevant.
---
[Saltar al contenido principal](#main-content)

# Medición de la interacción y la adopción de los usuarios de Tableau

> [!TIP]
> 
> Este contenido es parte de Tableau Blueprint, un marco de madurez que le permite ampliar y mejorar la forma en que su organización utiliza los datos para generar impacto. Para comenzar su recorrido, complete nuestra [evaluación](https://www.tableau.com/es-es/learn/webinars/tableaus-blueprint-self-assessment).

A medida que Tableau se implementa en toda la organización para usuarios con diferentes niveles de habilidades, los administradores deben garantizar que el contenido que se selecciona y consume resulte fácil de identificar, esté actualizado y sea relevante para la audiencia. Para lograrlo, los administradores deben medir la interacción y la adopción de los usuarios.

Con las métricas, podrá adaptar la implementación y lograr que evolucione. Además, estas le permitirán comprender los comportamientos de los usuarios: quiénes crean y consumen el contenido, cuál es la calidad y la relevancia de las fuentes de datos y los dashboards publicados, y cuál es el uso de contenido certificado frente al contenido aislado. Si los usuarios no consumen cierto contenido, podrá identificarlo y tomar las medidas necesarias para archivarlo o eliminarlo.

PRÁCTICA RECOMENDADA:

Combine la medición de la interacción y la adopción de los usuarios de Tableau con los datos de [Supervisión de Tableau](https://help.tableau.com/current/blueprint/es-es/bp_monitoring.htm) para impulsar nuevos comportamientos y acelerar la consecución del objetivo de basarse más en los datos. Para ello, comparta esta información en las [Actividades internas de Tableau](https://help.tableau.com/current/blueprint/es-es/bp_internal_tableau_activities.htm), como las reuniones de grupos de administradores, usuarios y campeones.

Por ejemplo, supongamos que encontró un número limitado de fuentes de datos publicadas y ninguna estaba certificada. Agregar una sesión a la próxima reunión del grupo de usuarios sobre identificación de casos de uso, priorización de la publicación según el tamaño del público y certificación de las fuentes de datos mediante las prácticas recomendadas de la organización dará lugar a nuevas habilidades de selección de datos.

Comprender la relación entre las fuentes de datos y el contenido del libro de trabajo, los usuarios y el rendimiento, la escalabilidad y el tamaño del sistema es una forma confiable de analizar el uso actual y el crecimiento futuro. Es necesario establecer una comunicación abierta entre los administradores de sitio/líderes de proyecto y los administradores de Tableau Server o los líderes de proyecto y los administradores de sitio de Tableau Cloud para planear la incorporación de nuevos usuarios y casos de uso en la plataforma. Tenga en cuenta lo siguiente:

- Un equipo o grupo de usuarios tiene un conjunto conocido de fuentes de datos que pueden identificarse y prepararse para ellos como fuentes de datos publicadas o insertadas en el libro de trabajo.
- Las fuentes de datos publicadas, así como las fuentes de datos insertadas, se utilizan para completar los dashboards.
- Los dashboards tienen una audiencia específica o un grupo de usuarios que accederán a ellos.
- Específicamente para Tableau Server, la interacción de los usuarios impulsa las decisiones de adaptar el servidor o modificar su tamaño para definir los requisitos de hardware. Estos están alineados con el planeamiento del presupuesto y las solicitudes de adquisición. Dado que Tableau Cloud es una solución de análisis totalmente hospedada, Tableau realiza la adaptación.

![Un diagrama ilustra la relación entre las fuentes de datos, los dashboards, el acceso de los usuarios y el tamaño del servidor.](/tableau/current/es-es/blueprint/es-es/Img/bp_measure_user_engagement_691x194.png)

## Otros artículos de esta sección