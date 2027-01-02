---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9a41d9faeb5cb4c0db1a8e907e95b7655d6d72f984101eb33365f55b4aaed9d8
title: Administrar un flujo
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/prep_conductor_manage_flow.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/prep_conductor_manage_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 73a850999f6c78598a12182889aa5ddeb2cc02c74e103ab41d5436ba8c994a72
description: Manage published flows on Tableau Server or Tableau Cloud.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Saltar al contenido principal](#main-content)

# Administrar un flujo

Una vez que ha publicado un flujo a Tableau Server o Tableau Cloud, puede administrar sus flujos y realizar cambios según sea necesario. En este tema se describen las distintas acciones que puede realizar para administrar los flujos.

**Nota**: El contenido de este tema se aplica tanto a Tableau Server como a Tableau Cloud y las excepciones se tratan específicamente.

## Administrar los flujos

**A continuación se presenta una lista de las acciones que puede realizar para administrar los flujos:**

- **Crear flujos:** a partir de la versión 2020.4, como Creator puede crear flujos directamente en la web. En la página de inicio, haga clic en Crear > Flujo o, en la página Explorar, haga clic en Nuevo > Flujo. Para obtener más información, consulte [Tableau Prep en la web](https://help.tableau.com/current/server-linux/es-es/prep_web_auth.htm).
- **Editar flujos:** a partir de la versión 2020.4, como Creator puede editar flujos directamente en la web. Vaya a la lista de flujos, seleccione Acciones y haga clic en Editar flujo o abra un flujo y haga clic en el botón Editar.
    
    Al editar un flujo, los cambios se mueven a un estado de borrador. Cuando haya terminado, publique el flujo para confirmar los cambios y crear una nueva versión del flujo. Para obtener más información, consulte [Guardar automáticamente y trabajar con borradores](https://help.tableau.com/current/server-linux/es-es/prep_web_auth.htm#autosave).
    
    Puede editar la conexión de datos utilizando la opción de menú Editar conexión de la vista Conexiones del menú Acciones (…) de la fuente de datos. La nueva conexión se guarda y se utiliza la próxima vez que se ejecuta el flujo en Tableau Prep Conductor. Sin embargo, cuando abre el flujo para verlo, la conexión original persiste y no se actualizará hasta que edite el flujo, actualice el conector y lo vuelva a publicar.
    
    Si abre, edita y vuelve a publicar el flujo sin cambiar la conexión original, cualquier cambio de conexión realizado mediante el menú Editar conexión se anulará y se reemplazará con la conexión original.
- **Cargar flujos** (versión 2026.2.4 y posteriores) Como Creator, puede cargar un archivo de flujo en Tableau Cloud desde las páginas Inicio o Explorar, al igual que los libros de trabajo de Tableau. Actualmente no se admite insertar credenciales. Una vez cargado el flujo, puede editar la conexión o editar el flujo y volver a publicarlo con las credenciales insertadas.
    
    Si carga un flujo que genera en un servidor diferente, después de cargarlo, deberá editar la salida para que apunte al proyecto correcto en el nuevo servidor antes de ejecutar el flujo.
- **Ejecutar flujos:** Como Creator, puede ejecutar manualmente un flujo además de crear tareas de flujos programadas que se ejecutan en una hora específica. Los usuarios Explorer (puede publicar) también pueden ejecutar flujos si el administrador del servidor ha concedido este permiso.
- **Nota:** no se necesita Data Management para ejecutar flujos manualmente, pero es necesario programar flujos para que se ejecuten.
- Vaya a la lista de flujos, seleccione uno o más flujos que desee ejecutar, seleccione Acciones y haga clic en Ejecutar ahora.
- **Categorizar:** las categorías son palabras clave que puede crear para los flujos con el fin de buscar, filtrar y categorizar contenido. Los autores pueden agregar categorías a flujos cuando los publican. Asimismo, puede agregar categorías a cualquier libro, vista o fuente de datos a los que pueda tener acceso y eliminar las categorías que haya agregado. Puede agregar una categoría a una lista de flujos.
    
    Vaya a la lista de flujos, seleccione uno o más elementos que desee categorizar, seleccione Acciones y haga clic en Categorizar. Si desea agregar una categoría a un flujo específico, puede hacerlo desde la lista de flujos tal y como se describe anteriormente. Abra el flujo, seleccione Acciones en la pestaña Descripción general y haga clic en Categorizar.
- **Cambiar propietario:** Los administradores y propietarios de flujos pueden cambiar propietarios a cualquier Creator de su sitio. En la versión 2025.1 y anteriores, solo podían cambiar el propietario a sí mismos. Para obtener más información, consulte [Administrar propiedad del contenido](https://help.tableau.com/current/online/es-es/owner.htm?).
- **Permisos:** puede establecer permisos para usuarios y especificar si pueden realizar acciones de edición como guardar, descargar, mover a un proyecto diferente y eliminar. Además, puede especificar quién puede ver y ejecutar el flujo.
- **Descargar:** puede descargar un flujo para verlo o modificarlo mediante Tableau Prep Builder. Para descargar un flujo, necesita permisos de descarga. De forma predeterminada, tendrá ese permiso si es el propietario, pero es posible que deba agregarlo para otros usuarios.
- **Historial de revisiones:** cuando realiza un cambio en el flujo y vuelve a publicarlo en el mismo proyecto con el mismo nombre, se crea una nueva versión del flujo. Para ver el historial de revisiones, seleccione el historial de revisiones en el menú Acciones. Los propietarios de flujos tienen permisos para restaurar una versión anterior de un flujo.
- **Mover:** puede mover flujos entre proyectos. Para mover un flujo, los usuarios necesitan permisos de traslado. De forma predeterminada, tendrá ese permiso para los flujos de los que sea propietario, pero es posible que deba agregarlo para otros usuarios.
- **Cambiar el nombre:** puede cambiar el nombre de un flujo. Para cambiar el nombre de un flujo, los usuarios necesitan el permiso de guardado. De forma predeterminada, tendrá ese permiso para los flujos de los que sea propietario, pero es posible que deba agregarlo para otros usuarios.
- **Eliminar:** puede eliminar un flujo. Para eliminar un flujo, los usuarios necesitan el permiso de eliminación. De forma predeterminada, tendrá ese permiso para los flujos de los que sea propietario, pero es posible que deba agregarlo para otros usuarios. A partir de la versión 2025.3, puede recuperar flujos eliminados de la Papelera de reciclaje. Para obtener más información, consulte [Recuperar flujos eliminados](https://help.tableau.com/current/prep/es-es/prep_save_share.htm#recover-deleted-flows).

### ¿Quién puede hacer esto?

Administrador de Tableau Server

**Puede realizar las tareas siguientes en todos los sitios:**

- Crear flujos
- Editar flujos publicados
- Cargar flujos
- Ver una lista de todos los flujos en borrador
- Ejecutar flujos
- Eliminar flujos
- Activar y configurar la Papelera de reciclaje
- Recuperar flujos eliminados
- Descargar flujos
- Cambiar el propietario
- Cambiar permisos
- Cambiar el proyecto
- Agregar o quitar categorías
- Cambiar la descripción
- Cambiar el nombre
- Actualizar una tarea de flujo
- Eliminar una tarea de flujo
- Crear una tarea de flujo\*
- Administrar versiones\*

\*Algunas condiciones adicionales se aplican a estas acciones:

- Para crear una tarea de flujo:
    
    - Debe haber un programa de flujo disponible. En Tableau Server, solo los administradores de servidor pueden crear un programa. En Tableau Cloud, los usuarios con permisos para programar tareas de flujo pueden crear un programa personalizado. Para obtener más información, consulte [Programar tareas de flujo](https://help.tableau.com/current/online/es-es/prep_conductor_schedule_flow_task.htm).
    - El flujo debe tener al menos un paso de salida.
    - La versión del flujo debe ser compatible con la versión de Tableau Server.
- Administración de versiones:
    
    - El historial de revisión debe estar habilitado en el sitio.
    - El rol de usuario puede publicar en el proyecto.

Administrador del sitio de Tableau

**Puede realizar las tareas siguientes en flujos publicados en los sitios para los que es administrador:**

- Crear flujos
- Editar flujos publicados
- Cargar flujos
- Ver una lista de todos los flujos en borrador
- Ejecutar flujos
- Eliminar flujos
- Activar y configurar la Papelera de reciclaje
- Recuperar flujos eliminados
- Descargar flujos
- Cambiar el propietario
- Cambiar permisos
- Cambiar el proyecto
- Agregar o quitar categorías
- Cambiar la descripción
- Cambiar el nombre
- Actualizar una tarea de flujo
- Eliminar una tarea de flujo
- Crear una tarea de flujo\*
- Administrar versiones\*

Algunas condiciones adicionales se aplican a estas acciones:

- Para crear una tarea de flujo:
    
    - Debe haber un programa de flujo disponible. En Tableau Server, solo los administradores de servidor pueden crear un programa. En Tableau Cloud, los usuarios con permisos para programar tareas de flujo pueden crear un programa personalizado. Para obtener más información, consulte [Programar tareas de flujo](https://help.tableau.com/current/online/es-es/prep_conductor_schedule_flow_task.htm).
    - El flujo debe tener al menos un paso de salida.
    - La versión del flujo debe ser compatible con la versión de Tableau Server.
- Administración de versiones:
    
    - El historial de revisión debe estar habilitado en el sitio.
    - El rol de usuario puede publicar en el proyecto.

Jefe del proyecto

**Puede realizar las tareas siguientes en los flujos publicados en los proyectos para los que tiene permisos de jefe del proyecto:**

- Crear flujos
- Editar flujos publicados
- Cargar flujos
- Ejecutar flujos
- Eliminar
- Descargar
- Cambiar permisos
- Cambiar el proyecto
- Agregar o quitar categorías
- Cambiar la descripción
- Cambiar el nombre
- Actualizar una tarea de flujo
- Eliminar una tarea de flujo
- Crear una tarea de flujo\*
- Administrar versiones\*

\*Algunas condiciones adicionales se aplican a estas acciones:

- Para crear una tarea de flujo:
    
    - Debe haber un programa de flujo disponible. En Tableau Server, solo los administradores de servidor pueden crear un programa. En Tableau Cloud, los usuarios con permisos para programar tareas de flujo pueden crear un programa personalizado. Para obtener más información, consulte [Programar tareas de flujo](https://help.tableau.com/current/online/es-es/prep_conductor_schedule_flow_task.htm).
    - El flujo debe tener al menos un paso de salida.
    - La versión del flujo debe ser compatible con la versión de Tableau Server.
- Administración de versiones:
    
    - El historial de revisión debe estar habilitado en el sitio.
    - El rol de usuario puede publicar en el proyecto.

Propietario del proyecto

**Puede realizar las tareas siguientes en los flujos publicados en los proyectos de los que es propietario:**

- Crear flujos
- Editar flujos publicados
- Cargar flujos
- Ejecutar flujos
- Eliminar
- Descargar
- Cambiar permisos
- Cambiar el proyecto
- Agregar o quitar categorías
- Cambiar la descripción
- Cambiar el nombre
- Actualizar una tarea de flujo
- Eliminar una tarea de flujo
- Crear una tarea de flujo\*
- Administrar versiones\*

\* Algunas condiciones adicionales se aplican a estas acciones:

- Para crear una tarea de flujo:
    
    - Debe haber un programa de flujo disponible. En Tableau Server, solo los administradores de servidor pueden crear un programa. En Tableau Cloud, los usuarios con permisos para programar tareas de flujo pueden crear un programa personalizado. Para obtener más información, consulte [Programar tareas de flujo](https://help.tableau.com/current/online/es-es/prep_conductor_schedule_flow_task.htm).
    - El flujo debe tener al menos un paso de salida.
    - La versión del flujo debe ser compatible con la versión de Tableau Server.
- Administración de versiones:
    
    - El historial de revisión debe estar habilitado en el sitio.
    - El rol de usuario puede publicar en el proyecto.

Propietario del flujo

**Puede realizar las tareas siguientes en los flujos de los que es propietario:**

- Crear flujos
- Editar borrador (flujos que poseen) y flujos publicados
- Cargar flujos
- Ejecutar flujos
- Eliminar flujos
- Recuperar flujos eliminados (con la Papelera de reciclaje activada por el administrador)
- Descargar flujos
- Cambiar el propietario
- Cambiar permisos
- Cambiar el proyecto
- Agregar o quitar categorías
- Cambiar la descripción
- Cambiar el nombre
- Actualizar una tarea de flujo
- Eliminar una tarea de flujo
- Crear una tarea de flujo\*
- Administrar versiones\*

\*Algunas condiciones adicionales se aplican a estas acciones:

- Para crear una tarea de flujo:
    
    - Debe haber un programa de flujo disponible. En Tableau Server, solo los administradores de servidor pueden crear un programa. En Tableau Cloud, los usuarios con permisos para programar tareas de flujo pueden crear un programa personalizado. Para obtener más información, consulte [Programar tareas de flujo](https://help.tableau.com/current/online/es-es/prep_conductor_schedule_flow_task.htm).
    - El flujo debe tener al menos un paso de salida.
    - La versión del flujo debe ser compatible con la versión de Tableau Server.
- Administración de versiones:
    
    - El historial de revisión debe estar habilitado en el sitio.
    - El rol de usuario puede publicar en el proyecto.

Usuario con licencia de Creador

**Puede realizar las tareas siguientes:**

- Crear flujos
- Editar borrador (flujos que poseen) y flujos publicados
- Cargar flujos
- Ejecutar flujos (con permisos de ejecución de flujos)
- Eliminar (con permisos de eliminación)
- Recuperar flujos eliminados (con la Papelera de reciclaje activada por el administrador)
- Descargar (con permisos de descarga o Guardar como y de lectura)
- Cambiar permisos (con permisos de cambio)
- Cambiar el proyecto (con permisos de traslado, y con permisos de escritura en el proyecto de destino)
- Agregar o quitar categorías (con permisos de lectura)
- Cambiar la descripción (con permisos de guardado)
- Cambiar el nombre (con permisos de guardado)
- Actualizar una tarea de flujo (con permisos de ejecución)
- Eliminar una tarea de flujo (con permisos de ejecución)
- Crear una tarea de flujo\* (con permisos de ejecución)
- Administrar versiones\* (con permisos de visualización, lectura, guardado como y descarga)

\* Algunas condiciones adicionales se aplican a estas acciones:

- Para crear una tarea de flujo:
    
    - Debe haber un programa de flujo disponible. En Tableau Server, solo los administradores de servidor pueden crear un programa. En Tableau Cloud, los usuarios con permisos para programar tareas de flujo pueden crear un programa personalizado. Para obtener más información, consulte [Programar tareas de flujo](https://help.tableau.com/current/online/es-es/prep_conductor_schedule_flow_task.htm).
    - El flujo debe tener al menos un paso de salida.
    - La versión del flujo debe ser compatible con la versión de Tableau Server.
- Administración de versiones:
    
    - El historial de revisión debe estar habilitado en el sitio.
    - El rol de usuario puede publicar en el proyecto.

Usuario con licencia Explorer

**Puede realizar las tareas siguientes:**

**Nota**: A partir de la versión 2020.4, los usuarios con licencia Explorer ya no pueden ejecutar flujos en Tableau Server, aunque el administrador del servidor asigne los permisos Ejecutar flujo: permitido.

- Los usuarios con licencia Explorer (puede publicar) con los permisos Ejecutar flujo: permitido pueden ejecutar flujos en Tableau Server y Tableau Cloud.
- Eliminar (con permisos de eliminación)
- Recuperar flujos eliminados (con los permisos de Explorer (puede publicar) y la Papelera de reciclaje activada por el administrador)
- Descargar (con permisos de descarga o Guardar como y de lectura)
- Cambiar permisos (con permisos de cambio)
- Cambiar el proyecto (con permisos de traslado y permisos de escritura en el proyecto de destino)
- Agregar o quitar categorías (con permisos de lectura)
- Cambiar la descripción (con permisos de guardado)
- Cambiar el nombre (con permisos de guardado)
- Actualizar una tarea de flujo (con permisos de ejecución)
- Eliminar una tarea de flujo (con permisos de ejecución)
- Crear una tarea de flujo\* (con permisos de ejecución)
- Administrar versiones\* (con permisos de visualización, lectura, guardado como y descarga)

\*Algunas condiciones adicionales se aplican a estas acciones:

- Para crear una tarea de flujo:
    
    - Debe haber un programa de flujo disponible. En Tableau Server, solo los administradores de servidor pueden crear un programa. En Tableau Cloud, los usuarios con permisos para programar tareas de flujo pueden crear un programa personalizado. Para obtener más información, consulte [Programar tareas de flujo](https://help.tableau.com/current/online/es-es/prep_conductor_schedule_flow_task.htm).
    - El flujo debe tener al menos un paso de salida.
    - La versión del flujo debe ser compatible con la versión de Tableau Server.
- Administración de versiones:
    
    - El historial de revisión debe estar habilitado en el sitio.
    - El rol de usuario puede publicar en el proyecto.

Usuario con licencia de Visor

Los visores no pueden administrar flujos, pero pueden ver el flujo y las distintas versiones del flujo.

Para obtener más información acerca de las funcionalidades completas que puede configurar en los flujos, consulte [Funcionalidades de permisos](https://help.tableau.com/current/server/es-es/permissions.htm).