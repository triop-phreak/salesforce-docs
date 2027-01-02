---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6907fda955ba18c096812ac7f8554bcb1fd064cc1c26ab65c79a00237e74ccdc
title: Implementación de Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/blueprint/bp_deployment.md
canonical_url: https://help.tableau.com/current/blueprint/es-es/bp_deployment.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3787a4e8a4f3ebe5f7f388cc20355d5374a3c5de28180f22064d1851cf85aeac
description: Blueprint overview of planning a Tableau deployment to solve business problems at any scale.
---
[Saltar al contenido principal](#main-content)

# Implementación de Tableau

> [!TIP]
> 
> Este contenido es parte de Tableau Blueprint, un marco de madurez que le permite ampliar y mejorar la forma en que su organización utiliza los datos para generar impacto. Para comenzar su recorrido, complete nuestra [evaluación](https://www.tableau.com/es-es/learn/webinars/tableaus-blueprint-self-assessment).

Es el momento indicado para priorizar los datos y el análisis. Su organización, independientemente de su tamaño, ya recopila datos. Aun así, lo más probable es que solo analice una pequeña porción de estos para resolver los problemas del negocio, obtener una ventaja competitiva e impulsar la transformación empresarial. Con el crecimiento explosivo de los datos empresariales y las tecnologías de base de datos, además de la alta demanda de habilidades analíticas, actualmente, las organizaciones de TI más eficaces se están concentrando en el autoservicio. Mediante la implementación y el funcionamiento de Tableau de forma escalable, además de la organización, disposición y unificación de fuentes de datos diferentes, el autoservicio permite que tanto los usuarios corporativos como los expertos creen y consuman contenido.

La plataforma de Tableau está diseñada para adaptarse a la arquitectura de su empresa, no para imponerse. Tableau Server y Tableau Cloud aprovechan las inversiones existentes en tecnología y se integran en la infraestructura de TI. De esta manera, puede proporcionar una plataforma de análisis moderna de autoservicio a los usuarios. Con opciones en las instalaciones físicas, en la nube u hospedadas, existe una versión de Tableau que se ajusta a sus requisitos. A continuación se ofrece una comparación de las tres alternativas de implementación:

<table style="width: 100%;"><colgroup><col><col><col></colgroup><thead><tr><td>Tipo</td><td>Pros</td><td>Contras</td></tr></thead><tbody><tr><td>Tableau Server - En las instalaciones físicas</td><td><p>Control total del hardware y el software</p><p>La infraestructura y los datos permanecen detrás del firewall</p></td><td><p>Debe contar con administradores exclusivos para gestionar el hardware y el software</p><p>Se requiere infraestructura adicional para acceder sin conexión (acceso móvil, externo)</p></td></tr><tr><td>Tableau Server - Nube pública (IaaS)</td><td><p>Control total del software en el hardware administrado</p><p>La infraestructura se encuentra en el mismo lugar que los datos (para la migración a la nube)</p><p>Flexibilidad para incrementar o reducir el hardware según sea necesario</p></td><td><p>Debe contar con administradores exclusivos para gestionar el software</p><p>Se requiere infraestructura adicional para acceder sin conexión (acceso móvil, externo)</p></td></tr><tr><td>Tableau Cloud (SaaS)</td><td><p>Solución completamente hospedada (hardware, actualización de software)</p><p>Rápido de implementar</p><p>Fácil acceso para los usuarios externos</p></td><td><p>Único sitio en entorno multiinquilino</p><p>Las fuentes de datos multidimensionales no son compatibles</p><p>Sin acceso para cuentas de invitado</p></td></tr></tbody></table>

Durante la etapa de descubrimiento, TI completó la [Encuesta sobre arquitecturas empresariales de Tableau](https://help.tableau.com/current/blueprint/es-es/bp_enterprise_architecture.htm) para conocer el tipo de implementación. Además, recopiló la información de la [Encuesta sobre datos y análisis de Tableau](https://help.tableau.com/current/blueprint/es-es/bp_data_analytics_survey.htm) de los departamentos y equipos de la organización. La encuesta sobre arquitecturas empresariales le permite identificar los estándares y los procesos empresariales relacionados con las tecnologías y las plataformas que desea integrar con Tableau.

En función de los roles y las responsabilidades de la organización, un administrador de sistemas y el administrador de Tableau Server designado, junto con los miembros del equipo de TI correspondientes, son quienes deben instalar Tableau Server. En el caso de Tableau Cloud, deberá integrarlo con la tecnología existente y establecer los ajustes del sitio. La encuesta sobre datos y análisis que completa cada equipo de la empresa permite identificar y priorizar los casos de uso de los datos, el tamaño de la audiencia y los usuarios. Deberá utilizar la información recopilada en ambas encuestas para planear la estrategia de implementación, incluidos el tamaño, la instalación y la configuración de Tableau Server, o la integración y configuración de Tableau Cloud. Además de instalar Tableau Server o configurar Tableau Cloud, los administradores también deberán planear la instalación de Tableau Prep Builder, Tableau Desktop y Tableau Mobile en el software del cliente, así como Tableau Bridge para Tableau Cloud cuando corresponda.

En este documento se abordan las prácticas recomendadas de integración e implementación del sistema. Además, se ofrece información útil para planear la estrategia de implementación. Antes de realizar la instalación de Tableau Server, consulte Planificación ([Windows](https://help.tableau.com/current/server/es-es/plan.htm) | [Linux](https://help.tableau.com/current/server-linux/es-es/plan.htm)) y Configuraciones básicas ([Windows](https://help.tableau.com/current/server/es-es/server_baseline_config.htm) | [Linux](https://help.tableau.com/current/server-linux/es-es/server_baseline_config.htm)). Para acceder a toda la documentación, consulte Introducción a Tableau Server ([Windows](https://help.tableau.com/current/server/es-es/get_started_server.htm) | [Linux](https://help.tableau.com/current/server-linux/es-es/get_started_server.htm)). Los administradores de TI de Tableau Server Enterprise también deben consultar la[guía de implementación de Tableau Server Enterprise](https://help.tableau.com/current/guides/enterprise-deployment/es-es/edg_intro.htm). Esta incluye una guía de implementación prescriptiva para casos de uso empresariales en el contexto de una arquitectura de referencia. La arquitectura de referencia refleja implementaciones empresariales estándar del sector. Probamos la arquitectura de referencia para verificar el cumplimiento de los valores de referencia de seguridad, escalabilidad y rendimiento, que confirman las prácticas recomendadas estándar del sector.

Para obtener información sobre la configuración y administración de un sitio de Tableau Cloud, visite [Administrar un sitio](https://help.tableau.com/current/online/es-es/to_site_startup.htm).

## Otros artículos de esta sección