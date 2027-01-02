---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6f2d153da872b72b7d347fe534e6a4e5f01eea2a2143f978a9ecad1292215110
title: Configurar la página de inicio predeterminada para todos los usuarios
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/maintenance_startpg.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/maintenance_startpg.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b90aebc6cd830e46465648dc59c0136cd043e40e5229bfbdffb3abdc3811eb23
description: Set the default start page for all users on a Tableau Cloud site.
---
[Saltar al contenido principal](#main-content)

# Configurar la página de inicio predeterminada para todos los usuarios

En una nueva implementación, cuando los usuarios inician sesión en el entorno de creación web de Tableau Server, se los dirige a la pantalla de inicio, que muestra un banner de bienvenida en función del rol. Inicio también muestra las vistas recientes, los favoritos y el contenido más visto del sitio. Como administrador de servidor, puede cambiar la página de destino predeterminada de los usuarios en el nivel del servidor y del sitio. Por ejemplo, puede mostrar todos los libros de trabajo y, cuando el usuario inicie sesión, verá los libros de trabajo a los que tiene acceso.

### Para configurar la página de inicio predeterminada para todos los usuarios

1. Muestre la página o vista filtrada que desea que los usuarios vean como la página predeterminada cuando inicien sesión en el sitio.
2. Seleccione su icono de perfil en la esquina superior derecha de la página.
3. Para configurar la página de inicio para:
    
    - Todos los usuarios de un sitio: haga clic en Establecer como página de inicio y Para usuarios de este sitio.
    - Todos los usuarios del servidor: haga clic en Establecer como página de inicio y Para todos los usuarios del servidor.
    
    ![Menú para configurar la página de inicio para todos los usuarios del servidor.](/tableau/current/es-es/server-linux/es-es/Img/maintenance_set_defaultpg.png)

## Páginas de inicio y jerarquía configuradas por el usuario

Los usuarios pueden establecer sus propias páginas de inicio desde el icono de perfil y pueden restablecer la página de inicio en la configuración de la cuenta (consulte [Administrar la configuración de su cuenta](https://help.tableau.com/current/pro/desktop/es-es/help.htm#useracct.htm)).

Si un usuario establece su propia página de inicio, anulará cualquier página de inicio establecida por el administrador de servidor. La próxima vez que el usuario inicie sesión, aterrizará en la página de inicio que haya establecido. Si un administrador de servidor establece páginas de inicio tanto para un servidor como para un sitio, los usuarios utilizarán de forma predeterminada la página de inicio establecida para ellos (de haberla), después la página de inicio del sitio y, por último, la página de inicio del servidor. Si ni un usuario ni un administrador han establecido una página de inicio, los usuarios se dirigirán por defecto a Inicio.