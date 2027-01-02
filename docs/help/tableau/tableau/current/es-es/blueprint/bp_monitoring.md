---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8bf6258622f941ed579af9154ad1d13d5d630451e96095a76e5228efd867c2c1
title: Supervisión de Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/blueprint/bp_monitoring.md
canonical_url: https://help.tableau.com/current/blueprint/es-es/bp_monitoring.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4ac6e87ed57a2cc5133c80f450aa45103c0e469781bd9eca79fbb73b3ddbc3ce
description: Blueprint guidance on why monitoring is essential as Tableau becomes mission-critical for decisions.
---
[Saltar al contenido principal](#main-content)

# Supervisión de Tableau

> [!TIP]
> 
> Este contenido es parte de Tableau Blueprint, un marco de madurez que le permite ampliar y mejorar la forma en que su organización utiliza los datos para generar impacto. Para comenzar su recorrido, complete nuestra [evaluación](https://www.tableau.com/es-es/learn/webinars/tableaus-blueprint-self-assessment).

A medida que se incorporan más usuarios y aumenta el uso del análisis en toda la empresa, Tableau se convierte en una herramienta clave para la toma de decisiones basadas en los datos. Sin la supervisión, una implementación descuidada podría incluir recursos inadecuados que no admiten la carga de trabajo de los usuarios con una participación alta. Se requiere una supervisión proactiva y continua para garantizar el correcto funcionamiento de la implementación y el soporte a escala, y cumplir con las expectativas de la comunidad de usuarios.

Tableau se integra en la arquitectura de su empresa, incluido el hardware, la red, las bases de datos y las aplicaciones. Por esta razón, comprender cómo interactúan todos los componentes es clave para la supervisión de rutina, desde el rendimiento hasta la resolución de problemas. La función de supervisión se centra en estos sistemas y su integración con Tableau Server o Tableau Cloud. Es esencialmente técnica y la llevan a cabo los roles del equipo de TI. Los administradores de Tableau Server o los administradores de sitio de Tableau Cloud trabajan juntos para garantizar que la plataforma sea capaz de satisfacer las necesidades cambiantes del negocio.

PRÁCTICA RECOMENDADA:

Combine los datos de la supervisión con [Medición de la interacción y la adopción de los usuarios de Tableau](https://help.tableau.com/current/blueprint/es-es/bp_measure_user_engagement.htm). Así podrá impulsar nuevos comportamientos y acelerar la evolución de su organización para lograr el objetivo de basarse más en los datos. Para ello, comparta esta información en las [Actividades internas de Tableau](https://help.tableau.com/current/blueprint/es-es/bp_internal_tableau_activities.htm), como las reuniones de grupos de administradores, usuarios y campeones.

Por ejemplo, si encontró numerosas fuentes de datos con actualizaciones programadas y libros de trabajo a los que no se accedió en los últimos 180 días, puede agregar una sesión en la directiva de administración de contenido para archivar o eliminar el contenido obsoleto.

Para Tableau Server, puede combinar la supervisión del uso del hardware, los datos del repositorio de Tableau Server y herramientas externas para comprender y controlar el estado de Tableau Server y cómo se lleva a cabo el análisis. [Tableau Resource Monitoring Tool](https://help.tableau.com/v0.0/server/es-es/rmt-intro.htm) es una aplicación de supervisión basada en agentes que se incluye con la licencia de [Tableau Advanced Management](https://help.tableau.com/current/server/es-es/itm_intro.htm). Tableau Resource Monitoring Tool ofrece información optimizada acerca del estado y el rendimiento de un clúster de Tableau Server. Para ello, analiza los registros generados a partir del uso global de Tableau Server y combina este análisis con la supervisión del uso del sistema físico (uso de CPU, memoria RAM, E/S de disco, etc.). Asimismo, para la supervisión, se pueden usar plataformas de supervisión empresarial estándar, como Splunk, New Relic u otras utilidades basadas en agentes. Con todos los datos que recopilan Tableau y estas soluciones, se debe usar Tableau Desktop a fin de analizar la actividad en Tableau Server.

Es igualmente importante supervisar los aspectos que funcionan de la manera esperada como los que no lo hacen. Con la adopción masiva de Tableau en su organización, deberá responder al aumento de las cargas de trabajo y escalar de manera proactiva para evitar las limitaciones de recursos. Por otra parte, en una implementación inicial con una configuración de hardware del tamaño correcto, ciertos factores pueden tener un gran impacto en el rendimiento del servidor y la experiencia del usuario. Estos incluyen, por ejemplo, el uso sin supervisión del hardware y las cargas de trabajo de los usuarios, los libros de trabajo de baja calidad, un diseño de las extracciones de datos deficiente y programas de actualización durante las horas pico. Como resultado acumulado de estos incidentes aislados, el rendimiento empeora.

Para la supervisión y las operaciones de Tableau Server, los administradores de sistemas y los administradores de Tableau Server deben realizar las siguientes tareas:

- Configurar las herramientas destinadas a supervisar el uso del hardware y mantener espacio suficiente para el crecimiento futuro y los picos de uso.
- Configurar alertas incorporadas e incidentes a fin de recibir notificaciones sobre eventos y umbrales.
- Usar las vistas de administración predeterminadas para identificar las tareas en segundo plano que se completaron correctamente o fallaron, las colas de trabajo, los libros de trabajo lentos, el uso del disco y las asignaciones de licencias.
- Crear vistas de administración personalizadas de los datos del repositorio para un análisis más profundo de la implementación y configurar alertas basadas en los datos personalizadas para las políticas y los objetivos de la organización.
- Solucionar problemas con los registros de Tableau Server.

Tableau Cloud es una plataforma de análisis SaaS. Por lo tanto, Tableau supervisa la infraestructura y las operaciones. Sin embargo, las implementaciones de Tableau Cloud también tienen tareas de supervisión:

- Suscríbase a [Salesforce Trust](https://status.salesforce.com/products/tableau) para recibir notificaciones por correo electrónico o SMS cuando Tableau cree un incidente, lo actualice o lo resuelva. En cualquier momento, puede visitar la página de [](https://trust.tableau.com/)[Salesforce Trust](https://status.salesforce.com/products/tableau) para ver el estado del sistema.
- Supervisar otros sistemas integrados con Tableau Cloud, como la autenticación, las bases de datos y la conectividad de red.
- Usar las vistas de administración predeterminadas para identificar las tareas en segundo plano que se completaron correctamente o fallaron, las colas de trabajo, los libros de trabajo lentos, el uso del disco y las asignaciones de licencias.
- Crear vistas de administración personalizadas a partir de Información de administración de Tableau Cloud para un análisis más profundo de la implementación y configurar alertas basadas en los datos personalizadas para las políticas y los objetivos de la organización.

## Otros artículos de esta sección