---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 09073e7fd014b9606ae0d984490657776ac381d19eb28dc1b6e84c903acd782d
title: Solucionar problemas de errores en el trabajo debido a errores en el servicio
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/trouble_job_failures.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/trouble_job_failures.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ffb4bdea9bf5b7c3f0527790c9b0332349c2a6755e70604c4294bf05b1574022
description: Understand error messages for job failures caused by service failures.
---
[Saltar al contenido principal](#main-content)

# Solucionar problemas de errores en el trabajo debido a errores en el servicio

A partir de la versión 2021.1 de Tableau Server, un nuevo conjunto de mensajes de error ayuda a comprender cuándo fallan los trabajos debido a un problema con un servicio. Este tema explica los mensajes y lo que pueden significar.

Aparecerá un mensaje de error en este formato:

<nodeId>
<service>\_<instanceId>.<version>: <error>

Existen cuatro tipos de errores:

- **Falta el estado**: si un servicio no puede informar su estado, por ejemplo, si un nodo está inactivo, si tabadminagent no puede informar el estado o si un servicio ha fallado de una manera que hace que sus servicios dependientes no puedan ser instalado, esto aparecerá como un error "Falta el estado".
- **No se pudo actualizar la configuración**: si un servicio no puede actualizar su archivo de configuración, esto se muestra como un error "No se pudo actualizar la configuración". Esto puede ocurrir durante las actualizaciones, al intentar aplicar cambios pendientes a nuevos servicios. Consulte el registro de la aplicación de control del servicio `<dataDir>\tabsvc\logs\<service>\control-<service>_<nodeId>-<instanceId>` para obtener más información sobre el error.
- **No se pudo alcanzar el estado solicitado. Estado actual:<currentState>**: si un servicio no se puede instalar/eliminar/iniciar/detener, esto da como resultado un error "No se pudo alcanzar el estado solicitado". Esto puede suceder durante las actualizaciones cuando se instalan nuevos servicios y se eliminan los antiguos. Estas son las opciones para <currentState>: DEPLOY\_FAILED, INSTALL\_FAILED, DISABLE\_FAILED, ENABLE\_FAILED, CONFIGURE\_FAILED, UNINSTALL\_FAILED, REMOVE\_FAILED. Las más comunes son: INSTALL\_FAILED, UNINSTALL\_FAILED y REMOVE\_FAILED. Consulte el registro de la aplicación de control del servicio `<dataDir>\tabsvc\logs\<service>\control-<service>_<nodeId>-<instanceId>` para obtener más información sobre el error.
- **No se pudo iniciar/detener. Estado actual: <currentStatus>**: esto ocurre si se detiene un servicio que debería estar ejecutándose o si continúa ejecutándose un servicio que debería estar detenido. Estos son los posibles valores de <currentStatus>: ACTIVE, BUSY, PASSIVE, UNLICENSED, DOWN, STATUS\_UNAVAILABLE y DEGRADED. Los tres primeros (ACTIVE, BUSY, PASSIVE) se consideran estados "en ejecución". Los últimos cuatro son un estado "detenido". Consulte el registro de servicio principal `<dataDir>\tabsvc\logs\<service>\<service>_<nodeId>-<instanceId>.log` para obtener más detalles sobre el error.

Un ejemplo de un mensaje de error es:

This job failed due to unexpected error: 'ServiceOperationTimeoutException'
One or more services failed to reach their expected state.
node1:
     vizportal\_0.2021.4.0.0: Failed to reach requested state. Current state: INSTALL\_FAILED

A partir de la versión 2021.3, se agregó un mensaje de error adicional para el segundo y tercer tipo de error que coincidirá con los errores encontrados en los registros de la aplicación de control.