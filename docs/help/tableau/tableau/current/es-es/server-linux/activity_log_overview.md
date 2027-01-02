---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9ac3c258399d13e75179bf0b55c59f5576510da566e6c798d14efa62a8541546
title: Registro de actividad
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/activity_log_overview.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/activity_log_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0b2b4d9d69bc18524a3a7d8056005a817be4e01b9c1ac6c601c065c2bdfde490
description: Overview of Activity Log tenant and site events used to audit Tableau Cloud activity, with retention details.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Registro de actividad

Si dispone de Tableau Server con Advanced Management, los archivos de registro de actividad se registrarán automáticamente para realizar un análisis y una auditoría detallados.

Use estos registros para:

- **Ver y analizar datos de eventos:** Acceda a datos detallados de eventos para Tableau Server, capturando información de cumplimiento y rastreando actividades en todos sus sitios.Todos los eventos incluyen una marca de tiempo, la identificación del actor y, si es relevante, el ID del contenido afectado.
- **Cambios en los permisos de auditoría:** Realice un seguimiento y audite los cambios de permisos, como agregar o eliminar usuarios de un grupo, mover contenido entre proyectos y cambiar explícitamente los permisos de contenido.Esto es esencial para implementar controles sólidos para fines de cumplimiento.
- **Vistas administrativas complementarias:** Mejore la información proporcionada por Vistas administrativas para realizar un seguimiento de la actividad del sitio y las métricas de uso.Puede integrar los datos del registro de actividad con herramientas de supervisión, como Splunk o Amazon EventBridge, para consultar campos de registro y responder preguntas como las últimas 10 acciones realizadas por un usuario, quién realizó por última vez un evento en el contenido y cuál fue la última acción en el contenido.

## Acceso a eventos del Registro de actividad

Los eventos del registro de actividad se almacenan en las carpetas`vizportal` y `vizqlserver` del disco duro local, utilizando la ruta predeterminada.De forma predeterminada, las carpetas se encuentran en `/var/opt/tableau/tableau_server/data/tabsvc/logs/`.En cada directorio, encontrará archivos llamados `<process name>-cepp-canonical-events_*.log` que registran eventos y operaciones para su implementación.

Para ver una lista completa de eventos del registro de actividad, consulte [Referencia de tipo de evento de sitio de registro de actividad](https://help.tableau.com/current/server-linux/es-es/activity_log_schema.htm).

## Otros artículos de esta sección