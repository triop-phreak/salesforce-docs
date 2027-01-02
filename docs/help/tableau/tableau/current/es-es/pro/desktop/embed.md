---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0503bb0799a92c0c009d052aa4744e2c5e58186adae08e6ff5461bdc567d07c3
title: Incrustar vistas en páginas web
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/embed.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/embed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4567596cb0a8a50a93de9662d59757a2a139ae9e6c3003f71332b008dad859bd
description: Copy the embed code to embed Tableau views into webpages.
products:
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Incrustar vistas en páginas web

> [!TIP]
> 
> El código para insertar de Tableau Server 2022.3 y versiones posteriores y Tableau Cloud ha cambiado para usar la API de inserción 3. Este tema contiene información básica sobre cómo empezar a insertar. Para obtener una guía completa sobre cómo insertar vistas de Tableau, consulte la [ayuda de la API de inserción de Tableau](https://help.tableau.com/current/api/embedding_api/es-es/index.html). Para obtener información sobre cómo cambiar de una versión anterior de la API de inserción, consulte [Migración de la JSAPI de inserción 1 o 2 a la API de inserción 3](https://github.com/tableau/embedding-api-v3-guide/blob/main/README.md).

Puede insertar vistas interactivas de Tableau en páginas web, blogs, wikis, aplicaciones web y portales de intranet. Las vistas incrustadas se actualizan cuando cambian los datos subyacentes o cuando se actualizan sus libros de trabajo en Tableau Server o Tableau Cloud.

Las vistas incrustadas se atienen a las mismas restricciones de licencia y permisos que se aplican en Tableau Server y Tableau Cloud. Para consultar una vista de Tableau incrustada en una página Web, la persona que acceda a la vista también debe tener una cuenta en el sitio de Tableau desde el que se ha insertado. Para obtener más información, consulte [Autenticación y vistas insertadas](https://help.tableau.com/current/api/embedding_api/es-es/docs/embedding_api_auth.html).

Una excepción a la restricción de la cuenta es si su organización usa una licencia basada en núcleos en Tableau Server con una cuenta de invitado. Esto permite a las personas ver e interactuar con las vistas de Tableau insertadas en las páginas web sin tener que iniciar sesión en el servidor. Póngase en contacto con el administrador de Tableau para saber si el Usuario invitado está habilitado para su sitio de Tableau.

**Nota:** Su administrador de Tableau puede limitar los sitios en los que se permite la integración o deshabilitar la integración por completo. Si su vista insertada no se carga, consulte con su administrador para asegurarse de que el sitio donde la ha insertado esté en la lista de inserciones permitidas. Para obtener más información, consulte [Configuración del sitio de Tableau para la inserción](https://help.tableau.com/current/api/embedding_api/es-es/docs/embedding_api_site.html).

## Copia el código para insertar

La forma más sencilla de insertar una vista es copiando el código para insertar proporcionado por Tableau Server o Tableau Cloud. Puede acceder a este código desde el cuadro de diálogo Compartir en una vista.

1. Con una vista abierta, haga clic en el botón Compartir en la barra de herramientas.
    
    ![Herramienta de navegación](/tableau/current/es-es/pro/desktop/es-es/Img/shareview_menu.png)
2. Haga clic en Copiar código incrustado y, a continuación, pegue el código en la página web. Para personalizar su vista insertada, use las opciones documentadas en la [API de inserción de Tableau](https://help.tableau.com/current/api/embedding_api/es-es/index.html).
    
    ![Cope r](/tableau/current/es-es/pro/desktop/es-es/Img/share_embed_code.png)

## Uso de la API de inserción

Para modificar el código de inserción básico que copió del cuadro de diálogo Compartir o para crear aplicaciones insertadas personalizadas, use la [API de inserción de Tableau](https://help.tableau.com/current/api/embedding_api/es-es/index.html). Puede usar la API para habilitar el inicio de sesión único (SSO) para el contenido insertado y personalizar y controlar el acceso de los usuarios a los datos con las aplicaciones conectadas de Tableau, controlar las opciones de la barra de herramientas, aplicar filtros, activar acciones para eventos, habilitar la creación web insertada y más.