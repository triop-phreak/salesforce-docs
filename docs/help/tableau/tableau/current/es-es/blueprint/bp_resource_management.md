---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 00cde873cc155ef0b53e78839ed01c2acbaa10163420ed0de7abfc1c2ba10ddf
title: Administración de recursos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/blueprint/bp_resource_management.md
canonical_url: https://help.tableau.com/current/blueprint/es-es/bp_resource_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 468514c0c71aa5ffde9fa3b2779d9857e38a645da770177987190eabbc7d477f
description: Blueprint guidance on resource management through stale content, size, and load-time audits.
---
[Saltar al contenido principal](#main-content)

# Administración de recursos

> [!TIP]
> 
> Este contenido es parte de Tableau Blueprint, un marco de madurez que le permite ampliar y mejorar la forma en que su organización utiliza los datos para generar impacto. Para comenzar su recorrido, complete nuestra [evaluación](https://www.tableau.com/es-es/learn/webinars/tableaus-blueprint-self-assessment).

Nota: Este tema solo es aplicable a Tableau Server.

Los administradores del sitio deben mantener contenido actualizado y relevante en los sitios, según se describe en [Medición de la interacción y la adopción de los usuarios de Tableau](https://help.tableau.com/current/blueprint/es-es/bp_measure_user_engagement.htm). Por su parte, los administradores del servidor supervisan todo el servidor y cómo se utilizan los recursos de este, según se describe en [Supervisión de Tableau](https://help.tableau.com/current/blueprint/es-es/bp_monitoring.htm). Deberá documentar los estándares que defina y publicarlos en la [Intranet de capacitación de Tableau](https://help.tableau.com/current/blueprint/es-es/bp_enablement_intranet.htm). En [Comunicaciones de Tableau](https://help.tableau.com/current/blueprint/es-es/bp_communications.htm) se explica cómo hacerlo. Recuerde que el rendimiento del sistema es responsabilidad de todos.

## Auditoría de contenido obsoleto

Si el contenido se publica con una actualización programada, pero los usuarios no acceden a este, consume recursos del sistema y posiblemente hace más difícil para los usuarios encontrar contenido más relevante en Tableau Server. El contenido que no se utiliza también se agregará a los tiempos de copia de seguridad y restauración en Tableau Server. Entre dos y cuatro veces al año, se debe eliminar el contenido obsoleto. Para obtener más información, consulte [Contenido obsoleto](https://help.tableau.com/current/server/es-es/adminview-stale-content.htm).

## Auditoría del tamaño

Establezca políticas en torno al tamaño de los libros de trabajo y las fuentes de datos a fin de supervisar el contenido. Configure [alertas basadas en los datos](https://help.tableau.com/current/pro/desktop/es-es/data_alerts.htm) en la vista Estadísticas de uso de espacio a fin de identificar qué libros de trabajo o fuentes de datos exceden el límite de tamaño esperado. Para hacerlo, use la versión del libro de trabajo de vistas de administración predeterminadas que descargó y publicó con fuentes de datos extraídas. Por ejemplo, si establece un límite estándar de 1 GB para el tamaño de las extracciones, pude crear una alerta para aquellas que superen este límite.

## Auditoría del tiempo de carga

Establezca políticas en torno a los tiempos de carga de los libros de trabajo a fin de supervisar el contenido. Configure [alertas basadas en los datos](https://help.tableau.com/current/pro/desktop/es-es/data_alerts.htm) para las vistas con tiempos de carga prolongados. Para hacerlo, use la versión del libro de trabajo de vistas de administración predeterminadas que descargó y publicó con fuentes de datos extraídas. Para los libros de trabajo con tiempos de carga prolongados, use el registro de rendimiento de [Tableau Desktop](https://help.tableau.com/current/pro/desktop/es-es/perf_record_create_desktop.htm) o [Tableau Server](https://help.tableau.com/current/server/es-es/perf_record_create_server.htm). Con esta funcionalidad, podrá analizar en profundidad los eventos y los tiempos.