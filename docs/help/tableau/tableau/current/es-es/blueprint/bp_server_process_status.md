---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2612d4bf3bc63385358bc9fae4881909b11c4ec5fd6236a79d71616492a9149e
title: Estado del proceso de Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/blueprint/bp_server_process_status.md
canonical_url: https://help.tableau.com/current/blueprint/es-es/bp_server_process_status.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 873cad5c44522918e1538abd11d7e105e55a92318117abc2a36c76f0e479657a
description: Blueprint reference for interpreting Tableau Server process statuses such as Active, Busy, and Passive.
---
[Saltar al contenido principal](#main-content)

# Estado del proceso de Tableau Server

> [!TIP]
> 
> Este contenido es parte de Tableau Blueprint, un marco de madurez que le permite ampliar y mejorar la forma en que su organización utiliza los datos para generar impacto. Para comenzar su recorrido, complete nuestra [evaluación](https://www.tableau.com/es-es/learn/webinars/tableaus-blueprint-self-assessment).

Nota: Este tema solo es aplicable a Tableau Server.

Cuando Tableau Server funciona correctamente, la mayoría de los procesos se mostrarán como Active (Activo), Busy (Ocupado) o Passive (Pasivo) (repositorio). En la siguiente lista se muestran los posibles estados del proceso:

- Active (Activo): el proceso funciona de la manera esperada. Consulte Almacén de archivos en [Solución de problemas de los procesos del servidor](https://help.tableau.com/current/server/es-es/service_status_troubleshoot.htm) para obtener detalles sobre los posibles estados activos.

- Busy (Ocupado): el proceso se encuentra completando una tarea. Consulte Almacén de archivos y Repositorio en [Solución de problemas de los procesos del servidor](https://help.tableau.com/current/server/es-es/service_status_troubleshoot.htm) para obtener más información.

- Passive (Pasivo): el repositorio está en modo pasivo.

- Unlicensed (Sin licencia): el proceso no cuenta con una licencia.

- Down (Error): el proceso no funciona. Las implicaciones difieren en función del proceso de servidor.

- Status unavailable (Estado no disponible): Tableau Server no puede determinar el estado del proceso.

Para conocer el estado de los procesos, acceda a la página de estados de [Tableau Server](https://help.tableau.com/current/server/es-es/service_viewstatus.htm) o [Tableau Services Manager](https://help.tableau.com/current/server/es-es/sign_in_tsm.htm). Estas páginas incluyen los procesos de Tableau Server, junto con enlaces a la documentación para solucionar problemas si un proceso no se ejecuta de la manera esperada. Si sitúa el puntero del ratón sobre el indicador de estado de un proceso, se mostrará una descripción emergente con el nombre del nodo y el puerto donde se ejecuta el proceso.  
  
![/var/folders/9n/n72\_qt994kb\_ds5srmg219ld6pmw9\_/T/com.microsoft.Word/WebArchiveCopyPasteTempFiles/1\_updated.png](/tableau/current/es-es/blueprint/es-es/Img/bp_server_process_status_635x369.png)

A partir de la versión 2019.3 e incluida con la licencia de [Tableau Advanced Management](https://help.tableau.com/current/server/es-es/itm_intro.htm), [Tableau Resource Monitoring Tool](https://help.tableau.com/v0.0/server/es-es/rmt-intro.htm) proporciona una visión integral del estado de Tableau Server con una interfaz de usuario web para todas sus funcionalidades, incluido el estado del proceso. Tableau Resource Monitoring Tool sondea la página http://{TableauServerUrl}/admin/systeminfo.xml de Tableau Server cada 15 segundos (valor predeterminado) para comprobar el estado. Si se encuentra en un estado sin conexión o no responde en 30 segundos, durante tres intervalos de sondeo consecutivos, se crea un incidente crítico. Para obtener más información, consulte [Entorno caído](https://help.tableau.com/current/server/es-es/rmt-incidents-environment-down.htm).

Para integrarla con herramientas externas de supervisión empresarial, use la API de REST de TSM para conocer el [estado](https://help.tableau.com/v0.0/api/tsm_api/en-us/docs/tsm-reference.htm#status) de cada proceso.

PRÁCTICA RECOMENDADA:

Si ocurre un error, consulte [Solución de problemas de los procesos del servidor](https://help.tableau.com/current/server/es-es/service_status_troubleshoot.htm) en la ayuda en línea. Si necesita ponerse en contacto con el soporte de Tableau, tome una instantánea del registro del error para recibir asistencia adicional.