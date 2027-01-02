---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 58062ae7e305210789a2caf65c3b1dc4af23ae92ef47e17bccf2fec262093c2c
title: Navegar en las áreas de administración del entorno web de Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/navigate_admin_settings.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/navigate_admin_settings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 816c179ec6cac230a5e96c5b8a0ae7b9dd07536e64b1d8a843fd2804173ef17e
description: Navigate the admin areas of the Tableau web environment based on your role.
---
[Saltar al contenido principal](#main-content)

# Navegar en las áreas de administración del entorno web de Tableau

Como administrador de Tableau Server o Tableau Cloud, puede acceder a configuración de administración no disponible para otros usuarios con la que podrá configurar sitios, usuarios y proyectos y llevar a cabo otras tareas relacionadas con el contenido.

La configuración descrita en este artículo se refiere al entorno web de Tableau. Los administradores de Tableau Server con credenciales adecuadas también pueden cambiar la configuración del servidor, como el procesador, la memoria caché, la autenticación, la implementación distribuida y ajustes relacionados, mediante el entorno web de TSM. Para obtener más información, consulte [Iniciar sesión en la interfaz de usuario web de Tableau Services Manager](https://help.tableau.com/current/server-linux/es-es/sign_in_tsm.htm).

Si desea configurar la gestión de contenido publicado, consulte [Recorrido por el sitio de Tableau](https://help.tableau.com/current/pro/desktop/es-es/navigating.htm) y [Administrar contenido web](https://help.tableau.com/current/pro/desktop/es-es/qs_content_page.htm) en la Ayuda de usuario de Tableau.

## Acceso basado en el rol en el sitio y el número de sitios

Los menús mostrados al iniciar sesión en Tableau Server o Tableau Cloud dependen de las condiciones siguientes:

- Si es administrador de servidor o sitio.
    
    El acceso de administrador de sitio está disponible en Tableau Cloud y Tableau Server. El acceso de administrador de servidor solo está disponible en Tableau Server.
- Si tiene acceso a un sitio únicamente o a varios sitios.

### Administrador de servidor

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>En un servidor <strong>de un solo sitio</strong>, el selector de sitios no aparece y el resto de los menús son los mismos.</p></td><td><p><img src="https://help.tableau.com/current/server-linux/es-es/Img/gs_ms_serveradmin_default.png" alt=""></p></td></tr><tr><td><p>En un entorno <strong>multisitio</strong>, los menús de la izquierda le permiten modificar un sitio específico o todos los sitios, y configurar usuarios, grupos, programas, tareas y servidores.</p><p>Para obtener acceso a la configuración de administrador de servidor que afecta a todos los sitios, abra el menú del sitio haciendo clic en la flecha junto al nombre de sitio actual y, a continuación, seleccione <span class="uicontrol">Administrar todos los sitios</span>.</p><p>Las pestañas <span class="uicontrol">Contenido</span> y <span class="uicontrol">Grupo</span> desaparecen y el texto del menú del sitio cambia a <span class="uicontrol">Todos los sitios</span> para indicarle que está administrando la configuración global del servidor. Opciones como <span class="uicontrol">Estado del servidor</span> reflejan la vista de todo el servidor.</p><p>Para volver a los menús de administración del sitio, haga clic en <span class="uicontrol">Todos los sitios</span> y seleccione el sitio que quiera administrar.</p></td><td><p><img src="https://help.tableau.com/current/server-linux/es-es/Img/gs_ms_serveradmin_site.png" alt="Menú de servidor de un solo sitio sin selector de sitio."> <img src="https://help.tableau.com/current/server-linux/es-es/Img/gs_ms_srvadmin_manage.png" alt="Menú del sitio que muestra la opción seleccionada para Administrar todos los sitios."> <img alt="" src="https://help.tableau.com/current/server-linux/es-es/Img/gs_ms_serveradmin_allsites.png"></p></td></tr></tbody></table>

### Administrador de sitio

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>Si es administrador de sitio de Tableau Cloud o Tableau Server y tiene acceso a varios sitios, obtendrá menús para seleccionar el sitio que desea gestionar, administrar sus contenidos, usuarios, grupos, programas y tareas, y supervisar su estado.</p><p>En el selector de sitio se muestra el nombre del sitio actual. Para ir a otro sitio, seleccione el menú de sitio y, a continuación, seleccione el nombre de sitio.</p><p>Si solo tiene acceso a un sitio, el selector de sitio no aparece, pero el resto de los menú son los mismos.</p></td><td><img src="https://help.tableau.com/current/server-linux/es-es/Img/gs_ms_siteadmin_contentpage.png" alt="Menú de múltiples sitios con selector de sitios para sitios accesibles."></td></tr></tbody></table>

## Tareas del administrador de servidor

Los administradores de servidor (disponible únicamente con Tableau Server Enterprise) pueden llevar a cabo las acciones siguientes:

- Supervisar la actividad y el estado del servidor.
- Generar archivos de registro.
- Añadir sitios y editar la configuración correspondiente. Solo los administradores del servidor pueden añadir sitios al servidor.
- Añadir usuarios al servidor y asignar usuarios a los sitios.
- Añadir y administrar grupos de sitio.
- Agregar usuarios o eliminar usuarios de [grupos de identidades](https://help.tableau.com/current/server-linux/es-es/identity_pools.htm).

Para administrar la configuración únicamente de un sitio específico, primero debe navegar hasta el sitio. En cada sitio puede hacer lo siguiente:

- Administrar contenidos: cree proyectos, mueva contenidos de un proyecto a otro, asigne permisos, cambie la propiedad de un recurso de contenidos, etc.
- Administrar los programas de las suscripciones y actualizaciones de extracciones.
- Supervisar la actividad del sitio y registrar métricas de rendimiento de libro de trabajo.
- Administrar los límites de espacio de almacenamiento para el contenido publicado por los usuarios.
- Permitir la creación web.
- Habilitar el historial de revisiones.
- Permitir que los administradores de sitio añadan o quiten usuarios.
- Establezca el número máximo de licencias que el sitio puede consumir para cada tipo de licencia (Creator, Explorer, Viewer).
- Permitir a los usuarios suscribirse a libros de trabajo y vistas, y permitir a los propietarios de contenido suscribir a otros usuarios a libros de trabajo y vistas.
- Habilitar las instantáneas sin conexión para los favoritos (solo iOS).

## Tareas del administrador de sitio

Como administrador de sitio en Tableau Cloud o Tableau Server, puede llevar a cabo las tareas siguientes:

- Administrar contenidos: cree proyectos, mueva contenidos de un proyecto a otro, asigne permisos, cambie la propiedad de un recurso de contenidos, etc.
- Ver, gestionar y ejecutar de forma manual programas para actualizaciones de extracciones y suscripciones.
- Añadir y administrar usuarios de sitio (si el administrador de servidor lo permite; consulte [Referencia de configuración del sitio](https://help.tableau.com/current/server-linux/es-es/sites_add.htm)).
- Añadir y administrar grupos de sitio.
- Supervisar la actividad del sitio.