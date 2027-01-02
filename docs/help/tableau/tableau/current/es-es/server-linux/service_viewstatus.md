---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 593e90c6bfe050d678867987f1f9f28c783bc5ad36073404f634ab999b24a2e3
title: Ver el estado de los procesos de servidor
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/service_viewstatus.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/service_viewstatus.htm
source_site: help.tableau.com
content_type: documentation
content_hash: be63e03b62067bd8892e19c4295e2fe609e8af4fb7075fd92bd52b3b3f36845f
description: View Tableau Server process status using TSM CLI or web UI.
---
[Saltar al contenido principal](#main-content)

# Ver el estado de los procesos de servidor

Puede ver el estado del proceso del servidor ejecutando un comando de interfaz de línea de comandos de TSM o accediendo a la interfaz de usuario web de TSM o a las páginas de administración de Tableau Server.

## Visualizar el estado del proceso con la interfaz de línea de comandos de TSM

Ejecute el comando siguiente:

`tsm status -v`

Este comando genera todos los procesos que están configurados en la instancia y su estado correspondiente.

## Visualizar el estado del proceso en la interfaz de usuario web

Hay dos ubicaciones en Tableau Server o en Tableau Services Manager (TSM) donde los administradores pueden ver el estado de los procesos de Tableau. Es posible que pueda obtener acceso a una o dos de estas ubicaciones, según la configuración de la cuenta y el servidor. La mayoría de la información de estado de proceso que se muestra está duplicada en ambas páginas de estado. En esta sección, se explica cada página y se identifica lo que es único para cada una.

**Nota:** Las páginas de estado que se visualizan en las ubicaciones de interfaz de usuario web muestran un subconjunto de los procesos totales configurados en un nodo determinado. Para ver todos los procesos, debe ejecutar el comando de interfaz de línea de comandos de TSM, `tsm status -v`

- Se puede acceder a la página de estado de Tableau Services Manager (TSM) desde TSM y pueden verla los administradores de TSM. Para ver esta página, debe poder iniciar sesión en TSM. Para obtener información sobre cómo iniciar sesión en TSM, consulte [Iniciar sesión en la interfaz de usuario web de Tableau Services Manager](https://help.tableau.com/current/server-linux/es-es/sign_in_tsm.htm).
- La página de estado de Tableau Server se muestra en la interfaz de usuario web de Tableau Server y es accesible para los administradores de Tableau Server. En esta página, se muestran los procesos de Tableau Server, así como enlaces a documentación de solución de problemas si el proceso no se ejecuta del modo previsto. Si sitúa el puntero del ratón sobre el indicador de estado de un proceso, se mostrará una descripción emergente con el nombre del nodo y el puerto donde se ejecuta el proceso. La página de estado de Tableau Server no muestra los procesos de TSM. Para obtener información sobre cómo iniciar sesión en Tableau Server como administrador, consulte [Iniciar sesión en el área de administración de Tableau Server](https://help.tableau.com/current/server-linux/es-es/sign_in_server_admin.htm).

### Página de estado de Tableau Services Manager (TSM)

En la página de estado de TSM, se muestra el estado de los procesos del servidor, incluido el controlador de TSM y el servidor de licencias. Estos dos procesos no se muestran en la página de estado de Tableau Server.

![Una tabla que muestra el estado de los procesos en tres nodos de servidor.](/tableau/current/es-es/server-linux/es-es/Img/statusTSM.png)

Los posibles indicadores de estado aparecen en la parte inferior de la tabla:

![Cinco iconos de estado del sistema: Activo, Ocupado, Degradado, Error y Detenido.](/tableau/current/es-es/server-linux/es-es/Img/statusTSM-icons.png)

### Página de estado de Tableau Server

![Estado del proceso del servidor.](/tableau/current/es-es/server-linux/es-es/Img/statusServer.png)

Los posibles indicadores de estado aparecen en la parte inferior de la tabla:

![Seis marcadores de estado diferentes: activo, ocupado, pasivo, sin licencia, inactivo y estado no disponible.](/tableau/current/es-es/server-linux/es-es/Img/statusServer-icons.png)

Cuando Tableau Server funcione correctamente, la mayoría de los procesos aparecerán como Activo, Ocupado o Pasivo (Repositorio):

- **Active**: el proceso funciona del modo esperado. Consulte Almacén de archivos en [Solución de problemas de los procesos del servidor](https://help.tableau.com/current/server-linux/es-es/service_status_troubleshoot.htm) para obtener detalles sobre los posibles estados activos.
- **Busy**: el proceso está completando alguna tarea. Consulte Almacén de archivos y Repositorio en [Solución de problemas de los procesos del servidor](https://help.tableau.com/current/server-linux/es-es/service_status_troubleshoot.htm) para obtener más información.
- **Pasivo**: el repositorio está en modo pasivo o un proceso no puede recibir tráfico. Consulte Repositorio e Index and Search Server en [Solución de problemas de los procesos del servidor](https://help.tableau.com/current/server-linux/es-es/service_status_troubleshoot.htm) para obtener más información.
- **Sin licencia**: el proceso no tiene licencia.
- **Down**: el proceso está inactivo. Las implicaciones difieren en función del proceso de servidor.
- **Status unavailable**: Tableau Server no puede determinar el estado de proceso.

Si hay información adicional, se mostrará un mensaje de bajo del icono de estado y enlaces a la documentación correspondiente:

![El archivo está listo para ser eliminado.](/tableau/current/es-es/server-linux/es-es/Img/status_filestore_ready.png)

**Nota:** Tableau Server está diseñado para autocorregirse. Si un servicio o proceso deja de responder o deja de funcionar, Tableau Server intenta reiniciarlo. Esto puede tardar entre 15 y 30 minutos en completarse. Debido a esto, reaccionar inmediatamente a las alertas de servicio o proceso puede ser contraproducente, especialmente en una instalación con servicios redundantes que pueden manejar solicitudes mientras se reinicia.

Para obtener más información sobre la solución de problemas del estado de los procesos, consulte [Solución de problemas de los procesos del servidor](https://help.tableau.com/current/server-linux/es-es/service_status_troubleshoot.htm).

### Nodo externo

Algunos procesos se pueden configurar de forma externa a Tableau Server. Por ejemplo, el Almacén de archivos se puede configurar en una solución SAN o NAS, el repositorio se puede desplegar en una instancia RDS de AWS. En tales casos, la página de estado de Tableau Server mostrará estos procesos en el **nodo externo** con estado **E** y la página de estado de Tableau Services Manager (TSM) mostrará estos procesos como **externo** con una marca de verificación para indicar que el proceso está configurado externamente.

**Página de estado de Tableau Server Manager (TSM) que muestra el Almacén de archivos como configurado de forma externa a Tableau Server:**

![Ventana de estado de Tableau Server Manager con el almacén de archivos externo seleccionado.](/tableau/current/es-es/server-linux/es-es/Img/tsm-status-external-file-store.png)

**Página de estado de Tableau Server, que muestra el Almacén de archivos como configurado de forma externa a Tableau Server:**

![Una tabla que muestra el estado actual de los procesos de Tableau Server.](/tableau/current/es-es/server-linux/es-es/Img/server-status-external-file-store.png)

## Otros artículos de esta sección