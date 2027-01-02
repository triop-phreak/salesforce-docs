---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 13e7fed1c5cfd902f0ba3747f395bcdf3a943fe6bc25298c481f291bb53de45e
title: Establecer el acceso de creación web de un sitio
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/web_author_enable.md
canonical_url: https://help.tableau.com/current/online/es-es/web_author_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b2473289f07a6a8775562897f6f099c2a642752b4041d7fe62d9bab5788d5ad1
description: Set a site's web authoring access and functionality on Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Establecer el acceso y las funciones de creación web de un sitio

Los administradores de Tableau Server pueden especificar en el nivel de sitio si desean permitir que los usuarios editen las vistas publicadas en el entorno web. También pueden configurar otras funciones de creación web.

De forma predeterminada, la función de creación web está habilitada para todos los sitios por lo que los usuarios que dispongan de la capacidad Edición web pueden crear y editar los libros de trabajo directamente en el servidor. Desactive la creación web si desea que los usuarios puedan ver los libros de trabajo publicados e interactuar con ellos, pero que no puedan hacer cambios en la información esencial.

En los siguientes pasos se describe cómo configurar la creación web y otras funciones asociadas para todo un sitio. Para tener un mayor control sobre qué usuarios pueden usar la edición web, puede usar proyectos, grupos y permisos. Consulte [Establecer el acceso a contenido con capacidad para realizar edición web, guardar y descargar](https://help.tableau.com/current/server/es-es/web_author_who.htm).

Para obtener información sobre cómo habilitar la creación de flujos en la web, consulte [Crear e interactuar con flujos en la web](https://help.tableau.com/current/server/es-es/web_author_flows.htm) .

## Activar o desactivar la creación web en un sitio

**Nota:** Esta configuración solo está disponible para Tableau Server. La creación web está habilitada para Tableau Cloud y no se puede desactivar.

1. En un navegador web, inicie sesión en el servidor como administrador y acceda al sitio donde quiere habilitar la creación web. En ese sitio, haga clic en Configuración.
2. En la sección **Creación web**, seleccione Libros de trabajo. Permita que los usuarios editen libros de trabajo en su navegador para habilitar la funcionalidad.
    
    Desactive la casilla de verificación para desactivar la creación web en ese sitio.
    
    ![Haga que las vistas de su sitio no se puedan editar](/tableau/current/es-es/online/es-es/Img/web_author_disable4.png)
3. Si el sitio ya está en producción y desea modificarlo para que surta efecto, reinicie el servidor.
    
    En caso contrario, los cambios se aplicarán cuando expire el almacenamiento en caché de la sesión del servidor, o bien la próxima vez que un usuario inicie sesión después de haberla cerrado.

### Notas

- Al habilitar la creación web, asegúrese de que, en los libros de trabajo o las vistas adecuados, la regla de permisos de un usuario o grupo permita la capacidad **Edición web**.
- Si desactiva la creación web en un sitio de producción y no lleva a cabo el último paso para reiniciar el servidor, es posible que los usuarios sigan teniendo acceso de creación hasta que cierren la sesión o caduque su caché.

## Ver los sitios que admiten la creación web

Para confirmar los sitios que admiten la creación web, en el menú de selección del sitio que hay arriba, seleccione Administrar todos los sitios y, luego, vaya a la página Sitios.

![La página Sitios que muestra qué sitios permiten la creación de sitios web.](/tableau/current/es-es/online/es-es/Img/web_author_disable3.png)

## Acerca de las combinaciones entre bases de datos

Para mejorar el rendimiento de las uniones entre bases de datos, Tableau ahora decidirá de manera predeterminada si debe realizar uniones dentro de Tableau usando Hyper o mover datos a la base de datos en tiempo real conectada como una tabla temporal y realizar uniones allí.

La opción de Configuración de uniones entre bases de datos para cada sitio aún es visible, pero ya no se puede cambiar del valor predeterminado.

![Configuración de uniones entre bases de datos con opciones para realizar siempre uniones en la base de datos o dejar que Tableau decida dónde unir.](/tableau/current/es-es/online/es-es/Img/cross_database_join_web_setting.png)

Para obtener más información, consulte [Mejorar el rendimiento en uniones entre bases de datos](https://help.tableau.com/current/pro/desktop/es-es/joining_tables.htm#cross_dbase_joins_perf).