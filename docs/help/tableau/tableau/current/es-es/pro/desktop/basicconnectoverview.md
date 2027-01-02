---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fc3035c469dfd362d9f657ba08e5df778798e7644499999f8b4abcb94fd26456
title: Conectarse a los datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/basicconnectoverview.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/basicconnectoverview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1bc248f19e99b7a367338c9caf7a43b5c32bde8a089aae7e4e3e51d1dbc7d2f8
description: Connect Tableau to data stored in files, databases, cubes, or cloud sources before building views.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Conectarse a los datos

Para poder crear una vista y analizar los datos, antes es necesario conectar Tableau Desktop a sus datos.Tableau Desktop permite conectarse a una amplia variedad de datos almacenados en diferentes ubicaciones.Así, los datos pueden estar almacenados en una hoja de cálculo o en un archivo de texto de su equipo, o bien en una base de datos relacional, de macrodatos o de cubo (multidimensional) en un servidor de la empresa.También existe la posibilidad de conectarse a datos de dominio público disponibles en Internet, como información de la oficina censal de EE. UU., o a una fuente de base de datos en la nube, como Google Analytics, Amazon Redshift, o Salesforce.Para ver un recorrido visual de este proceso, consulte el vídeo de formación [Conectarse a los datos con Tableau Desktop](https://www.tableau.com/es-es/learn/tutorials/on-demand/connecting-data-tableau-desktop) (3 min).

A partir de la versión 2019.3, Tableau Catalog está disponible como parte de la oferta de Data Management para Tableau Server y Tableau Cloud.Cuando Tableau Catalog está habilitado en su entorno, además de conectarse a fuentes de datos publicadas, puede conectarse a bases de datos y tablas desde Tableau Server en el panel Conectar de Tableau Desktop.(Para obtener más información sobre Tableau Catalog, consulte "Acerca de Tableau Catalog" en la ayuda de [Tableau Server](https://help.tableau.com/current/server/es-es/dm_catalog_overview.htm) o [Tableau Cloud](https://help.tableau.com/current/online/es-es/dm_catalog_overview.htm)).A partir de la versión 2021.4, Data Management incluye conexiones virtuales, un punto de acceso central a los datos.Para obtener más información, consulte "Acerca de las conexiones virtuales y las directivas de datos" en la ayuda de [Tableau Server](https://help.tableau.com/current/server/es-es/dm_vconn_overview.htm) o [Tableau Cloud](https://help.tableau.com/current/online/es-es/dm_vconn_overview.htm).

Para ver los recursos y vídeos relacionados, consulte [Conectarse a datos con Tableau Desktop](https://www.tableau.com/es-es/learn/tutorials/on-demand/connecting-data-tableau-desktop).

## Tableau Desktop y Tableau Studio

En Tableau Studio, puede conectarse a sus datos directamente desde la barra de herramientas seleccionando Conectar.En el menú Conectar, elija entre las siguientes opciones de conexión:

Fuentes de datos publicadas: vea o conéctese a su sitio designado de Tableau Server o Tableau Cloud.

Archivos: Conéctese a una hoja de cálculo, un archivo de texto o un archivo de datos local.En el cuadro de diálogo Conectarse a un archivo, puede arrastrar y soltar un archivo en la zona de carga o hacer clic en Examinar para buscar archivos en el equipo.

Conectores: Conéctese a un servidor, una base de datos o una aplicación en la nube.En el cuadro de diálogo Conectores, elija entre los conectores destacados, incluidos Microsoft SQL Server, MySQL, Oracle y Amazon Redshift, o use la barra de búsqueda para encontrar un conector en la lista completa de fuentes empresariales en la nube y de bases de datos.

Fuentes de datos guardadas: conéctese a una fuente de datos guardada.En el cuadro de diálogo Fuentes de datos guardadas, use la barra de búsqueda para filtrar sus conexiones guardadas o seleccione una tarjeta de la lista.

Cuando inicie Tableau Desktop, los conectores de datos que haya disponibles aparecerán recogidos en el panel **Conectar**, que es el panel que aparece a la izquierda en la página **Inicio**.En Buscar datos, seleccione Tableau Server para buscar datos mediante Tableau Server o Tableau Cloud.A continuación aparecen los tipos de archivo y, después, los tipos de servidor más habituales o los servidores a los que se ha conectado recientemente.Haga clic en **Más** para ver la lista completa de conectores de datos que se pueden usar.

Para conocer los archivos y las bases de datos admitidos, Tableau proporciona conectores nativos que se han creado y optimizado para tales tipos de datos.Si el tipo de archivo o de base de datos figura en la lista Conectar, utilice este conector nativo para conectarse a sus datos.En caso de no figurar, existe la posibilidad de crear su propia conexión usando las opciones Otras bases de datos (JDBC), Otras bases de datos (ODBC) o Conector de datos web o un Complemento de conexión creados con el SDK de conectores de Tableau.Tableau proporciona compatibilidad limitada con las conexiones creadas con estas opciones.

Los conectores de datos que su copia de Tableau Desktop admite dependen de la versión que haya adquirido.Para obtener más información, consulte la lista de [conectores de datos](https://help.tableau.com/current/pro/desktop/es-es/exampleconnections_overview.htm) en el sitio web de Tableau.Tras conectarse a los datos, puede guardar las conexiones para que aparezcan recogidas en la sección **Fuentes de datos guardadas** en el panel **Conectar**.

Por cada conexión de datos que quiera establecer, deberá proporcionar información distinta.Así, en la mayoría de las conexiones de datos, tendrá que indicar un nombre de servidor y la información de inicio de sesión.En algunas conexiones de datos, puede [Ejecutar SQL inicial](https://help.tableau.com/current/pro/desktop/es-es/connect_basic_initialsql.htm) y en los servidores habilitados para SSL deberá activar la casilla Requerir SSL al conectarse.En las siguientes secciones se indica la información específica que es preciso proporcionar en relación con cada tipo de datos al que quiera conectarse.

**Consejo:** en Tableau se puede crear una fuente de datos rápidamente. Basta con copiar y pegar los datos usando el Portapapeles.Para obtener más información, consulte [Crear una fuente de datos o añadir una nueva conexión con datos del portapapeles](https://help.tableau.com/current/pro/desktop/es-es/clipboard_datasource.htm).

## Creación web de Tableau Server y Tableau Cloud

Inicie sesión en el sitio de Tableau y seleccione Nuevo > Crear libro de trabajo en la página de inicio para abrir la página Conectar con datos.Las pestañas que ve en las páginas dependen del producto que tenga.

En Tableau Server, seleccione una de las siguientes pestañas para conectarse a los datos:

- **En este sitio**.Visite con el navegador o busque fuentes de datos publicadas.Si usted tiene Data Management, también puede conectarse a los datos mediante una conexión virtual.Si usted tiene Data Management con Tableau Catalog habilitado, también puede conectarse a recursos externos como bases de datos, archivos y tablas.
- **Archivos**.Cargue fuentes de datos basadas en texto o en Excel (.xlsx, .csv o .tsv) directamente en el navegador.
- **Conectores**.Conéctese a datos albergados en una base de datos en la nube o en un servidor de su empresa.

Para obtener más información sobre la conexión a datos, consulte [Creators: conectarse a datos en Internet](https://help.tableau.com/current/pro/desktop/es-es/creator_connect.htm).

En Tableau Cloud, seleccione una de las siguientes pestañas para conectarse a los datos:

- **En este sitio**.Visite con el navegador o busque fuentes de datos publicadas.Si usted tiene Data Management, también puede conectarse a los datos mediante una conexión virtual.Si usted tiene Data Management con Tableau Catalog habilitado, también puede conectarse a recursos externos como bases de datos, archivos y tablas.
- **Archivos**.Cargue fuentes de datos basadas en texto o en Excel (.xlsx, .csv o .tsv) directamente en el navegador.
- **Conectores**.Conéctese a datos albergados en una base de datos en la nube o en un servidor de su empresa.
- **Plantillas de inicio para dashboards**.Utilícelas para crear y analizar datos de Oracle Eloqua, Salesforce, ServiceNow ITSM y QuickBooks Online.

Para obtener más información sobre la conexión a datos, consulte [Creators: conectarse a datos en Internet](https://help.tableau.com/current/pro/desktop/es-es/creator_connect.htm).

Los conectores de datos que admite su sitio de Tableau los determina el servidor de su sitio y su nivel de licencia.Para obtener más información, consulte [¿Qué se puede hacer con un sitio de Tableau?](https://help.tableau.com/current/pro/desktop/es-es/web_author_overview.htm)

Tras conectarse a los datos, puede guardar las conexiones para que aparezcan en la sección **Fuentes de datos** de su sitio.

## Solicitar un nuevo conector

Si Tableau no tiene un conector nativo (integrado) para sus datos, considere la posibilidad de solicitar uno en la comunidad de Tableau.Use la opción [Ideas](https://community.tableau.com/community/ideas) en la comunidad para buscar el conector y ver si ya se ha solicitado y, de ser así, para votar por él.Si no aparece, añádalo.Tableau repasa periódicamente las ideas de la comunidad para averiguar qué características se deberían incorporar al producto.

## Otros artículos de esta sección