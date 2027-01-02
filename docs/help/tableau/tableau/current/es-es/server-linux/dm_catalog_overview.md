---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2d12b3b2aa3fee1f17cd94e63a078cb49a66deb4c0873fa722ff15a17118fe50
title: Acerca de Tableau Catalog
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/dm_catalog_overview.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/dm_catalog_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0de7442faf3c0df160588fa8aface89d2de1db26d0722a2db0f3518fff3b1b39
description: Overview of Tableau Catalog for data discovery, lineage, and curation across your site.
products:
  - Tableau Data Management
---
[Saltar al contenido principal](#main-content)

# Acerca de Tableau Catalog

> [!WARNING]
> 
> A partir del 14 de octubre de 2025, Data Cloud pasará a llamarse Data 360. Durante esta transición, es posible que vea referencias a Data Cloud en nuestra aplicación y documentación. Si bien el nombre es nuevo, la funcionalidad y el contenido permanecen sin cambios.

Los datos aumentan en volumen, formatos e importancia, lo que genera entornos más complejos.Dado el rápido ritmo al que cambian los datos, su seguimiento y su utilización en entornos tan complejos puede resultar difícil.Al mismo tiempo, más usuarios necesitan acceder a más datos desde más lugares, y no es sencillo encontrar los datos correctos.En última instancia, esto provoca una falta de confianza en los datos, ya que la gente duda si se está usando la fuente correcta, o si está actualizada.

Tableau Catalog integra características como dependencia, análisis de impacto, diccionario de datos, advertencias de calidad de los datos y búsqueda en sus aplicaciones de Tableau, lo que ayuda a resolver estos problemas de manera diferente a un catálogo independiente.Se centra tanto en TI como en el usuario final, de modo que todos los usuarios de Tableau Server o Tableau Cloud tengan más confianza y visibilidad en los datos, a la vez que se facilita su detección.Tableau Catalog construye un catálogo a partir del contenido de Tableau que su organización emplea, lo que permite utilizar completas funciones como las siguientes:

- **Análisis de impacto y dependencia**.
    - Puede ver los libros de trabajo y otros contenidos de Tableau que dependen de determinadas columnas o campos de las tablas o fuentes de datos que administra.Cuando necesite hacer cambios en los datos, puede notificar a los creadores de Tableau afectados mediante un correo electrónico.
    - Como creador de un libro de trabajo, puede utilizar la dependencia de los datos para trazar los campos de los que depende.
    - Como usuario, cuando utiliza una visualización de Tableau, puede ver de dónde proceden los datos que se usaron para crear la vista.
- **Conservación y confianza**.Como administrador de datos, puede añadir metadatos útiles, como descripciones y certificación, de modo que los usuarios encuentren los datos correctos.Puede establecer advertencias de calidad de los datos, ver más información sobre ellos en el panel de detalles de los datos, certificar activos y eliminarlos del catálogo.
- **Descubrimiento de datos**.En Tableau Desktop o en la creación web de Tableau, puede usar Tableau Catalog para buscar en bases de datos, tablas, fuentes de datos y conexiones virtuales con el fin de analizar los resultados en Tableau y conectarse a ellos desde los resultados de la búsqueda.

A partir de la versión 2019.3, Tableau Catalog está disponible como parte de Data Management para Tableau Server y Tableau Cloud.Cuando la clave de producto está activa y habilitada, las funciones del catálogo arriba descritas se integran en el producto que está utilizando, para que pueda trabajar con los datos donde los encuentre.

## Cómo funciona Tableau Catalog

Tableau Catalog detecta e indexa todo el contenido de su sitio (libros de trabajo, fuentes de datos, hojas, conexiones virtuales y flujos) para recopilar metadatos sobre el contenido.A partir de los metadatos, se identifican los activos externos (bases de datos, tablas y otros objetos).Conocer las relaciones entre el contenido y los activos externos permite a Tableau mostrar la dependencia del contenido y los activos externos.Tableau Catalog también permite a los usuarios conectarse a activos externos mediante Tableau Server o Tableau Cloud.

Los usuarios de su sitio pueden publicar o eliminar contenido, pueden adjuntar advertencias o certificaciones de calidad de datos, o hacer cualquier otra cosa que cambie el contenido o sus metadatos en el sitio, y Tableau Catalog actualizará su información en consecuencia.

Para obtener información sobre cómo utilizar Tableau Catalog para admitir la gobernanza de datos en su organización, consulte [Gobernanza en Tableau](https://help.tableau.com/current/blueprint/es-es/bp_governance_in_tableau.htm) en la página de ayuda de Tableau Blueprint.

## Términos clave de Tableau Catalog

- Metadatos: Información sobre los datos.
- Contenido de Tableau: Contenido creado en Tableau, como libros de trabajo, fuentes de datos, conexiones virtuales y flujos.
- Recursos externos: Bases de datos (incluidos los archivos de datos) y tablas (incluidos los objetos similares a tablas) utilizadas por el contenido de Tableau, publicadas en Tableau Server o Tableau Cloud.

## Licencia de Tableau Catalog

Tableau Catalog tiene licencia a través de Data Management.Para obtener información sobre cómo funcionan las licencias Data Management, consulte [Licencia de Data Management](https://help.tableau.com/current/server-linux/es-es/dm_license.htm).

## Habilitar Tableau Catalog

Una vez que Tableau Server o Tableau Cloud tengan licencia con capacidades de Data Management, se puede habilitar Tableau Catalog realizando una de las siguientes tareas:

- **Para Tableau Cloud**, no es necesaria ninguna acción a menos que su sitio se haya actualizado desde Standard.Tableau Catalog está activado de forma predeterminada, configurado para el empleo de permisos derivados y listo para usar.Si su sitio se actualizó desde Standard, un administrador de sitio debe activar primero Catalog.Para obtener más información, consulte [Habilitar Tableau Catalog](https://help.tableau.com/current/server-linux/es-es/dm_catalog_enable.htm).Para obtener más información sobre los permisos derivados, consulte el tema [Permisos sobre los metadatos](https://help.tableau.com/current/server-linux/es-es/dm_perms_assets.htm#perms).
- **Para Tableau Server**, el administrador del servidor debe habilitar primero la API de metadatos de Tableau utilizando el comando `tsm maintenance metadata-services`.Para obtener más información, consulte [Habilitar Tableau Catalog](https://help.tableau.com/current/server-linux/es-es/dm_catalog_enable.htm).
    
    Después de habilitar la API de metadatos, Tableau Catalog está activado de forma predeterminada, configurado para el empleo de permisos derivados y listo para usar.Para obtener más información sobre los permisos derivados, consulte el tema [Permisos sobre los metadatos](https://help.tableau.com/current/server-linux/es-es/dm_perms_assets.htm#perms).

## Características y funcionalidad

Para obtener más información sobre las funciones que puede utilizar con Tableau Catalog, consulte los siguientes artículos de Ayuda:

### Descubrimiento de datos

- En el panel Conectar de Tableau Desktop, en Buscar datos, seleccione Tableau Server para [conectarse a los datos con Tableau Server o Tableau Cloud](https://help.tableau.com/current/pro/desktop/es-es/examples_tableauserver.htm).Cuando Tableau Catalog está habilitado, además de buscar fuentes de datos publicadas a las que conectarse, ahora puede buscar y conectarse a las bases de datos, tablas y objetos específicos empleados por fuentes de datos y libros de trabajo publicados en su sitio de Tableau Server o Tableau Cloud.
- La [búsqueda](https://help.tableau.com/current/pro/desktop/es-es/search.htm) se expande para incluir resultados basados en columnas, bases de datos, tablas y otros objetos cuando Tableau Catalog está habilitado.
- Si es autor en la web, además de las fuentes de datos publicadas, también puede [conectarse a bases de datos y tablas](https://help.tableau.com/current/pro/desktop/es-es/getstarted_web_authoring.htm#tableau-catalog-users-create-workbooks-from-external-assets).
- Si usa Tableau Prep en la web, puede [crear nuevos flujos basados en activos externos](https://help.tableau.com/current/prep/es-es/prep_startflow.htm#start-a-new-flow), como bases de datos y tablas.
- Si se [conecta a Salesforce Data Cloud](https://help.tableau.com/current/pro/desktop/es-es/examples_data_cloud.htm), verá que Tableau Catalog incluye compatibilidad con objetos nativos de Data Cloud.Los objetos de lago de datos (DLO), los objetos de modelo de datos (DMO) y la perspectiva calculada aparecen diferenciados en las páginas de búsqueda, conexión y linaje, lo que simplifica su descubrimiento, conexión y reutilización.

### Conservación y confianza

- [Certifique sus activos de datos](https://help.tableau.com/current/server/es-es/datasource_certified.htm) para ayudar a los usuarios a encontrar datos recomendados y de confianza.
- Establezca [advertencias de calidad de los datos](https://help.tableau.com/current/server/es-es/dm_dqw.htm) para alertar a los usuarios de problemas de calidad (por ejemplo, datos obsoletos).
- Agregue [etiquetas de confidencialidad](https://help.tableau.com/current/server/es-es/dm_labels_sensitivity.htm) para advertir a los usuarios sobre datos que deben manejarse con cuidado.
- Agregue [etiquetas personalizadas](https://help.tableau.com/current/server/es-es/dm_labels_custom_categories.htm) para clasificar datos de manera que se adapten a las necesidades de su organización
- [Administre las etiquetas de datos](https://help.tableau.com/current/server/es-es/dm_labels_manage.htm) para ampliar los nombres y categorías de etiquetas disponibles para los usuarios.
- Clasifique los elementos en Tableau Server y Tableau Cloud mediante [categorías](https://help.tableau.com/current/pro/desktop/es-es/tags.htm) para ayudar a los usuarios a filtrar activos externos.
- Comprenda mejor las visualizaciones publicadas utilizando la pestaña [Detalles de los datos](https://help.tableau.com/current/pro/desktop/es-es/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information) para ver información sobre los datos empleados.
- [Añada descripciones](https://help.tableau.com/current/pro/desktop/es-es/qs_content_page.htm#add-or-edit-descriptions) a bases de datos, tablas y columnas para ayudar a los usuarios a encontrar los datos que buscan.

### Análisis de dependencia e impacto

- Utilice la [dependencia](https://help.tableau.com/current/server/es-es/dm_lineage.htm) para rastrear la fuente de sus datos, analizar el impacto de los cambios e identificar qué usuarios podrían verse afectados.
- [Envíe un correo electrónico a los propietarios](https://help.tableau.com/current/server/es-es/dm_lineage.htm#email) de un libro de trabajo, fuente de datos o flujo con actualizaciones relacionadas con los datos.Haga lo mismo con los contactos de las bases de datos, las tablas u los objetos.

### Recursos para desarrolladores

Puede utilizar métodos de metadatos en la API de REST de Tableau para actualizar determinados metadatos mediante programación.Para obtener más información sobre los métodos de metadatos, consulte [Métodos de metadatos](https://help.tableau.com/current/api/rest_api/es-es/REST/rest_api_ref_metadata.htm) en la API de REST de Tableau Server.

Además de la API de REST, puede utilizar la [API de metadatos de Tableau](https://help.tableau.com/current/api/metadata_api/es-es/index.html) para realizar mediante programación consultas en los metadatos del contenido publicado en Tableau Server o Tableau Cloud.La API de metadatos es rápida y flexible, y funciona mejor cuando se busca información específica sobre la relación entre los metadatos y sus estructuras.Explore y pruebe consultas con la API de metadatos mediante una herramienta interactiva en el explorador denominada [GraphiQL](https://help.tableau.com/current/api/metadata_api/en-us/docs/meta_api_start.html#explore-the-metadata-api-schema-using-graphiql).

(Nota: Tableau Cloud requiere Data Management para acceder a la API de metadatos y GraphiQL, pero Tableau Server no.Este requisito comenzó con Tableau Cloud en octubre de 2026.Si utilizaba la API de metadatos sin Data Management en ese momento, puede seguir haciéndolo hasta junio de 2027).