---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ad3e81a6a8217c38d3908bc219d12c6efe99018e22b31bae6672e6fed48e4e41
title: Tamaño y rendimiento del contenido
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/blueprint/bp_content_size_performance.md
canonical_url: https://help.tableau.com/current/blueprint/es-es/bp_content_size_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9ef48d792eced3c1765782f9864d02586185faec67e2f197c37b6e12be4a3d83
description: Blueprint guidance on managing workbook and data source size to protect Tableau performance.
---
[Saltar al contenido principal](#main-content)

# Tamaño y rendimiento del contenido

> [!TIP]
> 
> Este contenido es parte de Tableau Blueprint, un marco de madurez que le permite ampliar y mejorar la forma en que su organización utiliza los datos para generar impacto. Para comenzar su recorrido, complete nuestra [evaluación](https://www.tableau.com/es-es/learn/webinars/tableaus-blueprint-self-assessment).

En Tableau Server o Tableau Cloud, el rendimiento es responsabilidad de todos. Esto se debe a los efectos acumulativos que pueden tener en todo el sistema los dashboards lentos y las actualizaciones de extracción que tardan mucho en ejecutarse. Dependiendo de los umbrales de rendimiento que defina, deberá trabajar junto con los usuarios a fin de mejorar el rendimiento y cumplir con las expectativas. Puede acceder a los siguientes dashboards en las [vistas de administración predeterminadas](https://help.tableau.com/current/blueprint/es-es/bp_administrative_views.htm#default-administrative-views) de Tableau Server y Tableau Cloud. Para acceder a las vistas de administración en Tableau Server o Tableau Cloud, su [rol en el sitio](https://help.tableau.com/current/server/es-es/users_site_roles.htm) debe estar configurado como administrador de servidor o Creator del administrador de sitio.  

1. ¿Cuál es la distribución del tamaño de los libros de trabajo y las fuentes de datos? (cada semana)

![https://help.tableau.com/current/server/es-es/Img/adminview\_space.png](/tableau/current/es-es/blueprint/es-es/Img/bp_content_size_performance.png)

1. Solo Tableau Server: ¿Cuánto tardan en cargarse las vistas? (cada semana). ¿Definió una expectativa de tiempo de carga para identificar cuándo un libro de trabajo carga demasiado lento? ¿Cuenta con un procedimiento de excepciones?

![https://help.tableau.com/current/server/es-es/Img/adminview\_loadtime.png](/tableau/current/es-es/blueprint/es-es/Img/bp_content_size_performance_1.png)

1. ¿Cuál es el rendimiento de las extracciones? (cada semana). Explore las extracciones que se completaron correctamente y las que fallaron para determinar si está experimentando tiempos de actualización de extracción prolongados.

![https://help.tableau.com/current/server/es-es/Img/adminview\_extract.png](/tableau/current/es-es/blueprint/es-es/Img/bp_content_size_performance_2.png)

1. Solo Tableau Cloud: ¿Cuál es el rendimiento de los clientes de Tableau Bridge? (cada semana)

![https://help.tableau.com/current/online/es-es/Img/adminview\_bridge\_extracts.png](/tableau/current/es-es/blueprint/es-es/Img/adminview_bridge_extracts.png)

1. ¿Se están entregando las suscripciones a tiempo? (cada semana)

![https://help.tableau.com/current/server/es-es/Img/adminview\_nonextract.png](/tableau/current/es-es/blueprint/es-es/Img/bp_content_size_performance_3.png)

## Aceleradores de Tableau

Los [aceleradores de Tableau](https://help.tableau.com/current/pro/desktop/es-es/accelerators.htm) son dashboards prediseñados que puede usar para empezar a analizar sus datos. Nuestra biblioteca de aceleradores incluye dos dashboards que los administradores pueden usar para mejorar los tiempos de carga. Obtenga [más información al respecto en el blog de Tableau](https://www.tableau.com/es-es/blog/how-improve-dashboard-load-times-people-and-processes).  
  
Acceda a todos los aceleradores en [Tableau Exchange](https://exchange.tableau.com/) y en Tableau Desktop. Además, algunos aceleradores están disponibles cuando crea un libro de trabajo en Tableau Cloud.