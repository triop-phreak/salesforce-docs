---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f17199805a12c0a291da31cfb146d8631bf13591a4b9991cb0c7b2c239cfce1e
title: Google BigQuery
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_googlebigquery.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_googlebigquery.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7ce855374afdc6bdd1c295e91e9eb227f96b7478e97a87e599f0c13dbb6bc74d
description: Connect Tableau to Google BigQuery and set up the data source with OAuth.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
  - Tableau Prep
---
[Saltar al contenido principal](#main-content)

# Google BigQuery

En este artículo se describe cómo conectar Tableau a Google BigQuery y cómo configurar la fuente de datos.

Nota: algunas de las funcionalidades y personalizaciones que se enumeran en este artículo no son compatibles con Tableau Prep Builder.Para obtener más información sobre la conexión de datos en Prep Builder, consulte [Conectarse a datos](https://help.tableau.com/current/prep/es-es/prep_connect.htm#connect-via-builtin-connectors-for-popular-data-types).

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- Correo electrónico o teléfono y contraseña de Google BigQuery

## Recomendación

### Configure un cliente OAuth personalizado para usar las políticas de TI de su empresa

Puede controlar completamente su configuración de OAuth de acuerdo con sus propias políticas de TI con un cliente de OAuth personalizado.La opción de usar su propio cliente OAuth lo libera de estar atado a los ciclos de lanzamiento de Tableau y al programa de rotación de clientes OAuth de Tableau.Para obtener información sobre cómo configurar su propio cliente OAuth, consulte [Configurar OAuth personalizado para un sitio.](https://help.tableau.com/current/server/es-es/config_oauth_google.htm#custom)

## Establecer la conexión y configurar la fuente de datos

**Nota:** Para usar las credenciales de la cuenta de servicio para una nueva fuente de datos de Google BigQuery, la conexión debe crearse en Tableau Desktop.

1. Inicie Tableau y, en Conectar, seleccione Google BigQuery.
    
    Complete una de las siguientes dos opciones para continuar.
    
    Opción 1:
    
    1. En Autenticación, seleccione **Iniciar sesión con OAuth**.
    2. Haga clic en **Iniciar sesión**.
    3. Especifique su contraseña para continuar.
    4. Seleccione **Aceptar** para que Tableau pueda acceder a sus datos de Google BigQuery.Se le pedirá que cierre el navegador.
    
    ![Ventana de autenticación de Google BigQuery con Iniciar sesión con OAuth seleccionado en el menú desplegable Autenticación.](/tableau/current/es-es/pro/desktop/es-es/Img/example_googlebigqueryoauth.png)
    
    Opcion 2:
    
    > [!TIP]
    > 
    > **Sugerencia:** si usa Tableau Server o Tableau Cloud para publicar, debe comenzar al iniciar sesión en el producto que está usando y luego añadir sus credenciales guardadas de Google BigQuery en la configuración de la cuenta.Esto evitará un "Error de credenciales no válidas".
    
    1. En Autenticación, seleccione **Iniciar sesión con el archivo de cuenta de servicio (JSON)**.
    2. Indique la ruta del archivo o use el botón **Examinar** para buscarlo.
    3. Haga clic en **Iniciar sesión**.
    4. Especifique su contraseña para continuar.
    5. Seleccione **Aceptar** para que Tableau pueda acceder a sus datos de Google BigQuery.Se le pedirá que cierre el navegador.

![Ventana de autenticación de Google BigQuery con Iniciar sesión con cuenta de servicio seleccionado en el menú desplegable Autenticación.](/tableau/current/es-es/pro/desktop/es-es/Img/example_googlebigquery2.1.png)

4. En la página de la fuente de datos, haga lo siguiente:
    
    1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.
    2. (Opcional) En la lista desplegable Proyecto de facturación, seleccione un proyecto de facturación.Si no selecciona un proyecto de facturación, aparece `EmptyProject` en el campo después de haber seleccionado los campos restantes.
    3. Seleccione un proyecto en la lista desplegable Proyecto.También puede seleccionar publicdata para conectarse a datos de ejemplo en BigQuery.
    4. Seleccione un conjunto de datos en la lista desplegable Conjunto de datos.
    5. En Tabla, seleccione una tabla.
        
        Use SQL personalizado para conectarse a una consulta específica, en lugar de conectarse a toda la fuente de datos. Para obtener más información, consulte [Conectarse a una consulta de SQL personalizada](https://help.tableau.com/current/pro/desktop/es-es/customsql.htm).
        
        **Nota:** A partir de la versión 2026.2 de Tableau, puede conectarse a columnas espaciales.Para obtener más información, consulte [Conectarse a datos espaciales en una base de datos](https://help.tableau.com/current/pro/desktop/es-es/maps_spatial_sql.htm).

Notas:  
Google BigQuery ha cambiado la compatibilidad de BigQuery de SQL heredado (BQL) a SQL estándar.Sus libros de trabajo se actualizarán para admitir SQL estándar cuando los abra en Tableau.  
\- Debido al gran volumen de datos de BigQuery, Tableau recomienda conectarse en tiempo real.  
\- La función Radians() no es compatible con Google BigQuery.

## Utilizar atributos de personalización para mejorar el rendimiento de las consultas

**Nota:** Los atributos de personalización no se admiten actualmente en Tableau Prep Builder.

Puede utilizar los atributos de personalización para mejorar el rendimiento de los conjuntos de resultados de gran tamaño que indica BigQuery a Tableau Cloud y Tableau Server, así como en Tableau Desktop.

Puede incluir estos atributos en el libro de trabajo o fuente de datos publicada, siempre y cuando especifique los atributos antes de publicar el libro de trabajo o la fuente de datos en Tableau Cloud o Tableau Server.

### Utilizar los atributos de personalización de Google BigQuery

Los atributos de personalización aceptan los valores enteros y afectan tanto a las consultas en tiempo real como a las actualizaciones de extractos de la conexión especificada.

Los siguientes atributos permiten aumentar en gran medida el rendimiento de los conjuntos de resultados de gran tamaño:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">bq-fetch-tasks</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Número de tareas de fondo paralelas que se utilizan al recuperar datos mediante HTTP.El valor predeterminado es 10.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">bq-large-fetch-rows</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Número de filas que se recuperan en cada lote de consultas de gestión de colas.El valor predeterminado es 50 000.</p></td></tr></tbody></table>

También están disponibles los siguientes atributos, que se utilizan en las consultas pequeñas:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">bq-fetch-rows</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Número de filas que se recuperan en cada lote de consultas que no son de gestión de colas.El valor predeterminado es 10 000.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">bq-response-rows</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Número de filas indicadas en consultas que no son de gestión de colas ni de lotes.El valor predeterminado es 10 000.</td></tr></tbody></table>

Esta opción de funcionalidad acepta los valores "yes" y "no" y puede resultar útil durante las pruebas:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">CAP_BIGQUERY_FORCE_SPOOL_JOB</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Obliga a todas las consultas a utilizar el método de las tablas temporales.El valor predeterminado es “no.” Cámbielo a “yes” para activar este atributo.</td></tr></tbody></table>

#### Cómo indica Tableau las filas de Google BigQuery

Tableau emplea dos métodos para indicar filas desde BigQuery: el método predeterminado sin gestión de colas y el método de tablas temporales (gestión de colas):

- En el primer intento, las consultas se ejecutan mediante la consulta predeterminada sin gestión de colas, que utiliza la opción bq-fetch-rows.
- Si el conjunto de resultados es demasiado grande, la API de BigQuery indica un error y el conector de BigQuery de Tableau vuelve a intentar a efectuar la consulta guardando los resultados en una tabla temporal de BigQuery.El conector de BigQuery lleva a cabo una lectura de dicha tabla temporal, que es un trabajo de gestión de colas que utiliza la opción bq-large-fetch-rows.

### Cómo especificar los atributos

Puede especificar los atributos de dos maneras: en un archivo `.tdc` de personalización de fuentes de datos de Tableau o en el XML del libro de trabajo o de la fuente de datos.

#### Especificar los atributos en un archivo `.tdc`

Para especificar los atributos de personalización durante una operación de publicación de un libro de trabajo o una fuente de datos desde Tableau Desktop, siga estos pasos:

1. Cree un archivo XML que contenga los atributos de personalización.
2. Guarde el archivo con la extensión `.tdc` , por ejemplo, `BigQueryCustomization.tdc`.
3. Guarde el archivo en la carpeta `My Tableau Repository\Datasources`.

Tableau Desktop lee e incluye los atributos de personalización de archivos `.tdc` en el momento de publicar el libro de trabajo o la fuente de datos en Tableau Cloud o Tableau Server.

Importante: Los archivos TDC se pueden utilizar para personalizar la funcionalidad de una conexión o para diagnosticar y resolver problemas relacionados con la conexión a sus datos.Tableau no puede probar exhaustivamente cada posible modificación que pueda realizar con estos archivos.La creación y el uso de archivos TDC requiere edición manual y es fundamental probarlos exhaustivamente antes de implementarlos en un entorno de producción.

##### Ejemplo de un archivo .tdc con las opciones recomendadas para extractos grandes

<connection-customization class='bigquery' enabled='true' version='8.0' >

  <vendor name='bigquery' />

  <driver name='bigquery' />

  <customizations>

    <customization name='bq-fetch-tasks' value='10' />

    <customization name='bq-large-fetch-rows' value='10000' />

  </customizations>

</connection-customization>

#### Incrustar atributos manualmente en el XML del archivo del libro de trabajo o la fuente de datos

Puede incrustar manualmente los atributos de personalización en la categoría "connection" del archivo workbook.twb o del archivo .tds de la fuente de datos.En el siguiente ejemplo, los atributos de personalización de BigQuery aparecen en negrita para que sean más fáciles de ver.

##### Ejemplo de atributos incrustados manualmente

`<connection CATALOG='publicdata' EXECCATALOG='some-project-123' REDIRECT_URI='some-url:2.0:oob' SCOPE='https://www.googleapis.com/auth/bigquery https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/userinfo.email' authentication='yes' bq-fetch-tasks='10' bq-large-fetch-rows='10000'bq_schema='samples' class='bigquery' connection-dialect='google-bql' connection-protocol='native-api' login_title='Sign in to Google BigQuery' odbc-connect-string-extras='' project='publicdata' schema='samples' server='googleapis.com/bigquery' server-oauth='' table='wikipedia' username=''>`

## Comprobar si el libro de trabajo usa SQL estándar o anterior

En 2016, Google actualizó las API de BigQuery para admitir SQL estándar además de BigQuery SQL (que ahora se llama SQL heredado).A partir de Tableau 10.1, el conector Google BigQuery se ha actualizado para admitir SQL estándar y aún sigue admitiendo SQL heredado.SQL estándar permite a los usuarios del conector BigQuery emplear expresiones de nivel de detalle, obtener una validación de metadatos más rápida y seleccionar un proyecto de facturación con la conexión.

Ahora, al crear un libro de trabajo nuevo, Tableau admite SQL estándar de forma predeterminada.Tableau también admite SQL heredado usando la opción Use Legacy SQL del panel Datos.Por ejemplo, al abrir un libro de trabajo que se creó con una versión anterior de Tableau Desktop y si el libro de trabajo utiliza SQL heredado, se selecciona la opción Usar SQL heredado.

La opción Usar SQL heredado se puede configurar por los siguientes motivos:

- Tiene un libro de trabajo que desea actualizar para utilizar SQL estándar con el objetivo de escribir expresiones de nivel de detalle o aprovechar otras mejoras.En este caso, compruebe que la opción Usar SQL heredado no esté seleccionada.
- Va a crear un libro de trabajo que se tiene que conectar a una vista de SQL heredada.Dado que no puede combinar SQL heredado con SQL estándar, debe seleccionar la casilla de verificación Usar SQL heredado para que el libro de trabajo funcione.

En Google BigQuery, las vistas se escriben en SQL estándar o en SQL heredado.Puede combinar vistas escritas en SQL estándar con vistas escritas en SQL estándar y viceversa, así como combinar cualquier versión de SQL con una tabla.No obstante, no se pueden combinar en un libro de trabajo vistas escritas en SQL estándar y vistas escritas en SQL heredado.Al combinar vistas, debe marcar la casilla de verificación Usar SQL heredado para que se corresponda con el tipo de SQL utilizado en la vista a la que se va a conectar.

Nota:Tableau Desktop impone ciertas limitaciones al trabajar con datos anidados cuando se usa SQL heredado o estándar.Por ejemplo, si una tabla contiene datos anidados y está utilizando SQL heredado o SQL estándar, Actualizar ahora no funcionará en la página de fuente de datos.

Para obtener más información sobre cómo migrar del SQL anterior al SQL estándar, consulte [Migrar desde SQL anterior](https://cloud.google.com/bigquery/sql-reference/migrating-from-legacy-sql) en el sitio web de la Plataforma en la nube de Google.

## Usar BigQuery BI Engine para analizar datos

Puede usar BigQuery BI Engine para realizar servicios de análisis rápidos y de baja latencia y análisis interactivos con informes y dashboards respaldados por BigQuery.Para obtener más información, incluidas instrucciones sobre cómo integrar BigQuery BI Engine con Tableau, consulte [Analizar datos de BigQuery mediante BI Engine y Tableau Desktop](https://docs.cloud.google.com/bigquery/docs/analyze-data-tableau?hl=en) en la documentación de Google.

## Solucionar problemas de Google BigQuery

### Conexiones a varias cuentas

Al usar la creación web o publicar en Internet, no puede usar varias cuentas de Google BigQuery en el mismo libro de trabajo.Puede tener varias conexiones de cuentas de Google BigQuery en Tableau Desktop.

Al publicar flujos, las credenciales que utiliza para conectarse a Google BigQuery en el paso de entrada deben coincidir con las credenciales configuradas en la pestaña Configuración de la página Configuración de mi cuenta para Google BigQuery en Tableau Server o Tableau Cloud.Si selecciona unas credenciales diferentes o ninguna en la configuración de autenticación al publicar el flujo, este fallará y se producirá un error de autenticación hasta que edite la conexión para el flujo en Tableau Server o Tableau Cloud para que coincida con esas credenciales.

### Creación web con Internet Explorer 11 y Edge

En Internet Explorer 11 y Edge, no puede acceder a un servidor usando una conexión no segura (http).Use una conexión segura (https) o cambie a otro navegador.

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.

- [Configurar Oauth para Google](https://help.tableau.com/current/server/es-es/config_oauth_google.htm): configure conexiones de Oauth para Tableau Server.
- [Conexiones de Oauth](https://help.tableau.com/current/online/es-es/protected_auth.htm): configure las conexiones de Oauth para Tableau Cloud.
- [Google BigQuery y Tableau: prácticas recomendadas](https://www.tableau.com/es-es/learn/whitepapers/google-bigquery-tableau-best-practices) - Lea el informe de Tableau (es necesario registrarse o iniciar sesión)