---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: de56b554c638a27439b96b395a9d0f13011a734737ca9751a9f009e1dd57e37b
title: Publicar una fuente de datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/publish_datasources.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/publish_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cfe17200095a50a4af0d2b0b6b7165f28641ffa0fbab8177bcad5b050539ddbc
description: Publish a data source to Tableau Server or Tableau Cloud to share it.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Publicar una fuente de datos

Cuando esté listo para compartir una fuente de datos con otros usuarios, puede publicarla en Tableau Server o Tableau Cloud. Si la fuente de datos está en un libro de trabajo que ha publicado en Tableau Server o Tableau Cloud, puede hacer que esté disponible guardándola, siempre que sea un archivo de Excel o de texto incrustado. Para obtener detalles, consulte [Publicar una fuente de datos en la Web](https://help.tableau.com/current/pro/desktop/es-es/publish_datasource_on_web.htm).

**Nota:** Si aún no ha leído los procedimientos recomendados para crear fuentes de datos y cuándo crear un extracto, consulte [Prácticas recomendadas para fuentes de datos publicadas](https://help.tableau.com/current/pro/desktop/es-es/publish_datasources_about.htm).

## Pasos generales de publicación

En los pasos siguientes se describe de manera general el proceso de publicación que se usará, independientemente del tipo de datos o el servidor donde publique el flujo de trabajo. Debajo de estos pasos encontrará información complementaria para los tipos de autenticación y cómo [usar Tableau Bridge](#bridge).

1. Seleccione Servidor > Publicar fuente de datos.
    
    Si el libro de trabajo está conectado a varias fuentes de datos, seleccione la que prefiera en el submenú Publicar fuentes de datos.
    
    ![](/tableau/current/es-es/pro/desktop/es-es/Img/publish_datasource_publish.png)
2. Si no ha iniciado sesión en Tableau Server o Tableau Cloud, inicie sesión ahora.
    
    El modo de iniciar sesión dependerá del modo en que el administrador haya configurado el entorno. Para obtener más información, consulte [Iniciar sesión en Tableau Server o Tableau Cloud desde Tableau Desktop](https://help.tableau.com/current/pro/desktop/es-es/sign_in_server.htm).
3. En el cuadro de diálogo Publicar fuente de datos, haga lo siguiente:
    
    - En Proyecto, seleccione el proyecto que desea publicar y escriba el nombre de la fuente de datos.
    - En Descripción y Categorías, añada una descripción y categorías para facilitar su búsqueda a otros usuarios.
        
        Separe las distintas categorías con una coma o un espacio. Para agregar una categoría que contenga un espacio, utilice comillas (por ejemplo, “Cotizaciones de ventas”).
    - En Programa de actualización, si publica una extracción, tiene la opción de seleccionar un programa de actualización para asegurarse de que los datos permanezcan actualizados. Si decide no seleccionar un programa en este paso, podrá seleccionar uno desde Tableau Server después de realizar la publicación.
        
        **Nota:** Esta opción no está disponible cuando se publica desde la página Fuente de datos o en Tableau Cloud.
    - En Permisos, acepte la configuración del proyecto predeterminada.
        
        Normalmente, un administrador de sitio administra los permisos en el servidor. Si cree que la fuente de datos es una excepción, trabaje con su administrador para determinar la acción más adecuada y consulte [Configurar permisos al publicar una fuente de datos o un libro de trabajo](https://help.tableau.com/current/pro/desktop/es-es/publish_workbooks_permissions_add.htm#permissions).
    - Para Autenticación, si necesita proporcionar credenciales para acceder a los datos, puede especificar cómo se debe administrar esta autenticación cuando se publiquen los datos en el servidor.
        
        ![](/tableau/current/es-es/pro/desktop/es-es/Img/publish_datasource_select_auth.png)
        
        Las opciones disponibles para acceder a la fuente de datos dependen del tipo de datos que publique y si va a publicar en Tableau Server o en Tableau Cloud.
        
        En la parte inferior del cuadro de diálogo, aparece información que le indica si necesita realizar alguna otra acción, como añadir Tableau Cloud a la lista autorizada del proveedor de datos.
        
        Para obtener más información acerca de los tipos de autenticación, consulte [Establecer las credenciales para acceder a los datos publicados](https://help.tableau.com/current/pro/desktop/es-es/publishing_sharing_authentication.htm#auth-types).
4. Si publica datos basados en archivos que se encuentren en una unidad asignada de Windows, o si usa imágenes que no estarán disponibles en el servidor, seleccione Incluir archivos externos.
    
    Cuando se incluyen archivos externos, se añade una copia de estos en el servidor como parte de la fuente de datos. Las copias de los archivos también se colocan en el servidor y se incluyen como parte de la fuente de datos al publicar extractos de fuentes de datos de varias conexiones que contengan una conexión a datos basados en archivos, como Excel. Para obtener más información sobre las implicaciones de publicar extractos de fuentes de datos de varias conexiones, consulte [Combinar datos](https://help.tableau.com/current/pro/desktop/es-es/joining_tables.htm#include).
    
    Si no desea publicar los archivos externos en el servidor, cambie la información de conexión de modo que la fuente de datos haga referencia a una ruta de UNC completa. Por ejemplo, en lugar de conectarse a D:\\datasource.xls, se conectaría a \\\\filesrv\\datasource.xls.
5. Durante el proceso de publicación, Tableau actualiza, de manera predeterminada, la conexión del libro de trabajo para usar la nueva fuente de datos publicada y cierra la fuente de datos local.
    
    Si prefiere seguir usando la fuente de datos local, desactive la casilla de verificación Actualizar libro de trabajo para usar la fuente de datos publicada.
    
    ![](/tableau/current/es-es/pro/desktop/es-es/Img/publish_datasource_replace.png)
    
    **Nota:** si selecciona Deshacer después de publicar la fuente de datos, Tableau volverá a usar la fuente de datos local, pero la fuente de datos permanecerá sin publicar. Además, Tableau no sustituye la fuente de datos local cuando se publica una fuente de datos de cubo (multidimensional) en un equipo de Tableau Server. (Tableau Cloud no admite la publicación de fuentes de datos de cubo).
6. Haga clic en Publicar.
    
    Una vez completada la publicación, el navegador web abre Pregunte a los datos para la fuente de datos, donde puede realizar preguntas para crear visualizaciones automáticamente. Para obtener más información, consulte [Crear vistas automáticamente con Pregunte a los datos](https://help.tableau.com/current/pro/desktop/es-es/ask_data.htm).
7. (Opcional) Configure un programa de actualización en el servidor. Para obtener más información, consulte los siguientes temas:
    
    - [Programar actualizaciones en Tableau Server](https://help.tableau.com/current/server/es-es/schedule_add.htm)
    - [Programar actualizaciones en Tableau Cloud](https://help.tableau.com/current/online/es-es/schedule_add.htm)
    - Programar actualizaciones con Tableau Bridge: consulte la sección siguiente.

## Publicar datos locales (solo Tableau Cloud)

Hace falta usar Tableau Bridge para mantener actualizadas las fuentes de datos que se conectan a los datos locales después de publicar en Tableau Cloud. Tableau Cloud se basa en Bridge para facilitar la conexión entre él y los datos a los que solo se puede acceder desde una red privada.

Como parte del proceso de publicación, Tableau Cloud detectará automáticamente si se necesita usar Bridge. Si se necesita usar Bridge, el flujo de trabajo de publicación puede diferir del proceso de publicación descrito anteriormente.

Consulte uno de los temas siguientes en función del tipo de fuente de datos que vaya a publicar:

- Si publica una fuente de datos que utiliza una conexión de extracción, consulte [Configurar un programa de actualización de Bridge](https://help.tableau.com/current/online/es-es/to_sync_schedule.htm) en el apartado de ayuda de Tableau Cloud. Si publica una fuente de datos que se conecta a una base de datos privada en la nube, consulte [Configurar programas para fuentes de datos privadas basadas en la nube](https://help.tableau.com/current/online/es-es/to_sync_schedule.htm#vpc).
- Si publica una fuente de datos que utiliza una conexión en tiempo real, consulte [Publicar una fuente de datos de Bridge con una conexión en vivo](https://help.tableau.com/current/online/es-es/to_bridge_livequery.htm) en el apartado de ayuda de Tableau Cloud. Si publica una fuente de datos que se conecta a una base de datos privada en la nube, consulte [Publicar fuentes de datos privadas basadas en la nube](https://help.tableau.com/current/online/es-es/to_bridge_livequery.htm#vpc)para asegurarse de que Bridge se usa para facilitar las tareas de actualización de datos.

## Publicar con un conector de datos web

Para publicar una fuente de datos de conector de datos web, necesita _importar_ el conector de datos web al servidor para poder configurar un programa de actualización. Esta acción solo se puede realizar en Tableau Server.

Puede actualizar algunas fuentes de datos de conector de datos web en Tableau Cloud mediante Tableau Bridge.

Para obtener información, consulte [Conectores de datos web en Tableau Server](https://help.tableau.com/current/server/es-es/help.htm#datasource_wdc.htm#refreshing_extracts) en la ayuda de Tableau Server o [Conectividad con Tableau Bridge](https://help.tableau.com/current/online/es-es/help.htm#to_sync_local_data.htm) en la ayuda de Tableau Cloud.

## Campos ocultos en libros de trabajo

Los libros de trabajo conectados a una fuente de datos publicada respetan el estado de los campos ocultos en la fuente de datos publicada.

- Si crea un libro de trabajo que usa una fuente de datos publicada con campos ocultos, esos campos siguen ocultos en el libro de trabajo y no se pueden usar en los cálculos, los conjuntos, los grupos ni en otras creaciones de objetos.
- Si trabaja con un libro de trabajo existente y en el que se usa una fuente de datos publicada que tiene campos ocultos, esos campos se muestran en rojo en el libro de trabajo para indicar que los campos no son válidos y que, por extensión, las vistas y los cálculos tampoco.

Puede solucionar este problema de una de estas maneras:

- Mostrar (dejar de ocultar) los campos pertinentes en la fuente de datos y, después, volver a publicarla.
- actualizar los libros de trabajo correspondientes para que se excluyan los campos ocultos.

Para obtener más información, consulte [Ocultar o mostrar campos](https://help.tableau.com/current/pro/desktop/es-es/datafields_dwfeatures.htm#HideUnhide).

## Consulte también

- [Mantener datos actualizados](https://help.tableau.com/current/online/es-es/help.htm#to_keep_data_fresh.htm) (Tableau Cloud)
- [Fuentes de datos](https://help.tableau.com/current/server/es-es/help.htm#datasource.htm) (Tableau Server)