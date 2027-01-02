---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 797656e5591ab23f4e6affe9d64501d6d5d34d672b390bb64a2c058ce1fa9074
title: Cambiar el servicio del cliente de Windows
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/to_bridge_site_settings_win.md
canonical_url: https://help.tableau.com/current/online/es-es/to_bridge_site_settings_win.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0fa65cbd1c3019b884d8bd72f91ac6b4c568078599463d1ab197052f8aabca11
description: Configure the Tableau Bridge Windows client to run as a service.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Cambiar el servicio del cliente de Windows

Para que un cliente se incluya en una agrupación, el cliente debería ejecutarse como un servicio de Windows (modo de servicio). De forma predeterminada, un cliente está configurado para ejecutarse como un servicio de Windows para que pueda equilibrar la carga de las consultas en tiempo real y las actualizaciones en segundo plano sin necesidad de que un usuario dedicado inicie sesión en el equipo. Para que un cliente se ejecute como un servicio de Windows, la cuenta de usuario de Windows que ejecuta el cliente debe ser un miembro del administrador del grupo local en el equipo.

**Nota:** Si es propietario de la fuente de datos y administra el cliente usted mismo, su cliente no se incluirá en la agrupación. Sin embargo, si desea que el programa de Bridge (heredado) se ejecute en segundo plano incluso cuando no haya iniciado sesión en el equipo, el cliente debe ejecutarse como un servicio de Windows(modo de servicio).

1. Abra la bandeja del sistema de Windows y haga clic en el icono de Bridge para abrirlo.
2. En el menú desplegable Modo, seleccione Servicio. Aparecerá una ventana de inicio de sesión.
    
    ![Ejecutar Tableau Bridge de forma continua como un servicio de Windows.](/tableau/current/es-es/online/es-es/Img/to_sync_run_as_service.png)
3. Introduzca sus credenciales de administrador local.
    
    En la lista de servicios de Windows, Tableau Bridge consta como Servicio de Tableau Bridge. Puede verlo en la consola de servicios de Windows o en la pestaña Servicios del Administrador de tareas.

### Reiniciar el cliente de Windows

La forma de reiniciar el cliente depende de si este se ejecuta en el modo de aplicación o en el de servicio.

- En el modo Aplicación: en el menú del cliente, seleccione Salir.
- En el modo de servicio: en el menú desplegable Modo, seleccione Aplicación; en el menú del cliente, seleccione Salir. En el cuadro de diálogo, active la casilla de verificación Salir del cliente y detener las actividades y haga clic en Cerrar.
- ![Un cuadro de diálogo con una advertencia de que al cerrar el cliente de Tableau Bridge se detendrán las consultas en tiempo real y las operaciones de actualización programadas.](/tableau/current/es-es/online/es-es/Img/bridge_exit_service.png)

### Desvincular el cliente de Windows

Haga clic con el botón derecho en el icono de Bridge en la bandeja del sistema de Windows y seleccione Desvincular.

![Un menú muestra opciones para Ayuda, Desvincular y Salir.](/tableau/current/es-es/online/es-es/Img/to_sync_unlink.png)

Para obtener más información sobre la opción Desvincular, consulte [Dejar de actualizar los datos a través de Bridge](https://help.tableau.com/current/online/es-es/to_sync_signout_unlink.htm#unlink-effects).

### Dejar de ejecutar Bridge como un servicio de Windows

Para evitar que el cliente se ejecute como un servicio, cambie su modo.

1. Abra la bandeja del sistema de Windows y haga clic en el icono de Bridge para abrirlo.
2. En el menú desplegable Modo, seleccione Aplicación.
    
    ![Ejecute Tableau Bridge como una aplicación en lugar de un servicio.](/tableau/current/es-es/online/es-es/Img/to_sync_revert_to_application.png)

Cuando el cliente se ejecuta en modo Aplicación, las consultas en tiempo real y las actualizaciones programadas solo se pueden ejecutar cuando el usuario inicia sesión en la cuenta de usuario de Windows en el equipo desde el que se ejecuta el cliente.

### Cambiar el sitio al que está asociado un cliente

Si quiere utilizar un cliente para mantener actualizado el contenido en otro sitio de Tableau Cloud, desvincule al cliente existente y autentifíquese en el nuevo sitio del cliente.

1. Abra la bandeja del sistema de Windows y haga clic en el icono de Bridge para abrirlo.
2. En el menú desplegable Modo, seleccione Desvincular.
    
    ![Desvincule para eliminar toda la información de datos y dejar de enviar actualizaciones a Tableau Cloud](/tableau/current/es-es/online/es-es/Img/to_sync_unlink.png)  
    
    Esto elimina la lista de fuentes de datos que usan programa de Bridge (heredados), los programas y la información de conexión del cliente.
3. Abra la bandeja del sistema de Windows y haga clic en el icono de Bridge para abrirlo.
4. Cuando se le solicite, inicie sesión en el nuevo sitio con sus credenciales de administrador del sitio.
5. Realice una o ambas de las siguientes acciones para configurar el cliente:
    
    - Si este cliente actualiza fuentes de datos asociadas a un cliente específico, pida a los propietarios de fuentes de datos que vuelvan a configurar sus fuentes de datos y actualicen los programas.
    - Si desea que este cliente facilite las conexiones en tiempo real o extraiga las conexiones que utilizan los programas en línea, asegúrese de que el nuevo cliente forme parte del grupo. Para obtener más información, consulte [Configurar agrupaciones](https://help.tableau.com/current/online/es-es/to_enable_bridge_live_connections.htm)

Al desvincular un cliente, es posible que también deba quitar los programas de Bridge (heredados) para las fuentes de datos que el cliente estaba actualizando. Las demás fuentes de datos seguirán teniendo tareas de actualización de datos realizadas por otros clientes registrados en el grupo.

Para obtener más información, consulte [Dejar de actualizar los datos a través de Bridge](https://help.tableau.com/current/online/es-es/to_sync_signout_unlink.htm#unlink-effects).