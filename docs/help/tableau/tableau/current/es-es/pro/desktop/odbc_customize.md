---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f5dd1fc927bff4dba6dbab0a498ef101bbdc340802b6407fb92854312d8a6904
title: "Ejemplo: personalizar una conexión ODBC"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/odbc_customize.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/odbc_customize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: caa71b5b5e884c4bd494246df275a884a0fd5fdc6a3a4ea591712d5485599b65
description: Example of customizing an ODBC connection using a TDC file.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Ejemplo: personalizar una conexión ODBC

Si utiliza un conector para una base de datos que admite SQL, Tableau genera instrucciones SQL ajustadas a esa base de datos. Dado que Tableau no tiene representación del dialecto SQL que usa una fuente de datos ODBC, debe inferir la sintaxis soportada a través de una variedad de pruebas. Si un controlador entrega información incorrecta o incompleta sobre el dialecto SQL que soporta, puede usar personalizaciones de Tableau para ajustar esta información de conexión a fin de mejorar la funcionalidad y el rendimiento.

En este artículo creará una conexión ODBC, examinará el archivo de fuente de datos de Tableau (TDS) resultante y usará una parte de este archivo para crear un archivo de personalización de origen de datos de Tableau (TDC) que podrá usar posteriormente para personalizar la conexión ODBC. Antes de comenzar, debe familiarizarse con el contenido de [Tableau y ODBC](https://help.tableau.com/current/pro/desktop/es-es/odbc_tableau.htm).

Nota: Tableau proporcionará niveles razonables de atención al cliente para ayudarle a solucionar los problemas de conexiones con los controladores ODBC, pero no puede crear ni personalizar un conector para que funcione con un controlador ODBC específico.

## Crear una conexión ODBC

En esta sección se muestra, mediante un ejemplo, cómo crear una conexión ODBC. En el ejemplo, se conectará a una base de datos SQLite usando el controlador SQLite ODBC.

### Requisitos previos

La conexión ODBC de este artículo se basa en SQLite ([http://www.sqlite.org/](http://www.sqlite.org/)), una base de datos de código abierto.

Debe descargar los dos elementos siguientes:

Exención de responsabilidad: esta información hace referencia a un producto de terceros. Este ejemplo no es una recomendación del producto frente a otros productos de la competencia.

- El controlador SQLite 32-bit ODBC (requerido para Windows de 32-bit o 64-bit). Descargue e instale lo siguiente (seleccione los controladores para SQLite 2):
    
    [http://www.ch-werner.de/sqliteodbc/sqliteodbc.exe](http://www.ch-werner.de/sqliteodbc/sqliteodbc.exe)
- Se crea una base de datos SQLite a partir de la base de datos de ejemplo Northwind, de Microsoft. Descargue y expanda lo siguiente:
    
    [http://download.vive.net/Northwind.zip](http://download.vive.net/Northwind.zip)

### Crear una conexión

Para crear una conexión ODBC, debe conectarse a la base de datos Northwind usando el controlador SQLite3 ODBC y, a continuación, guardar la conexión como archivo de fuente de datos de Tableau (TDS).

1. Abra Tableau Desktop.
2. En la página de inicio, en Conectar, haga clic en Otras bases de datos (ODBC).
    
    **Nota:** Para una base de datos que ya tiene [un conector compatible con Tableau](https://help.tableau.com/current/pro/desktop/es-es/exampleconnections_overview.htm), puede hacer clic en el nombre de ese conector para crear una conexión.
3. En Conectarse mediante, seleccione Controlador y, después, en la lista desplegable, seleccione Controlador SQLite3 ODBC.
4. Haga clic en Conectar.
5. Junto al cuadro de texto Nombre de base de datos, haga clic en Examinar, vaya hasta la ubicación del archivo Northwind.sl3 y haga clic en Abrir.
6. Haga clic en Aceptar para cerrar el cuadro de diálogo y luego en Iniciar sesión.
7. En la página Fuente de datos, en el cuadro de texto Tabla, escriba `Orders`.
8. Arrastre la tabla Pedidos hasta el lienzo y, a continuación, haga clic en pestaña de la hoja.
    
    Se abre un cuadro de diálogo "Tableau identificó limitaciones para la fuente de datos ODBC". Puede revisar los detalles o cerrar el cuadro de diálogo y continuar. Para obtener más información, consulte [Cómo determina Tableau las funcionalidades del controlador ODBC](https://help.tableau.com/current/pro/desktop/es-es/odbc_tableau.htm#capabilities).
9. Seleccione Datos \> Pedidos \[ruta a Northwind.sl3\] > Agregar a fuentes de datos guardadas.
10. Haga clic en Guardar.
11. Cierre el libro de trabajo. Cuando se le pregunte si quiere guardar los cambios, haga clic en No.

Ahora puede abrir el archivo TDS para examinar la conexión SQLite.

## Revisar la estructura XML de un archivo TDS

Abra el archivo de fuente de datos de Tableau (TDS) en un editor de texto para ver su estructura XML. De forma predeterminada, el archivo que ha creado antes tiene el nombre `Northwind.sl3.tds` y se encuentra en la siguiente ruta:

Users\\\[your name\]\\Documents\\My Tableau Repository\\Datasources

o

Users\\\[your name\]\\Documents\\My Tableau Repository (Beta)\\Datasources

Esto es un documento XML que describe la conexión SQLite a la tabla Órdenes de Northwind. En la sección `<connection>`, busque el elemento `<connection-customization>`, que contiene los elementos `<customization>` que puede editar.

### Nombre de proveedor y de controlador

La sección de personalización de conexión comienza con los nombres detectados por Tableau para el controlador ODBC y el proveedor de la base de datos. Tableau usa esta información para asociar una personalización de conexión específica con un solo tipo de fuente de datos ODBC. La sección tiene este aspecto:

<connection-customization class='genericodbc' enabled='false' version='10.1'>
<vendor name='SQLite' />
<driver name='SQLite3 ODBC Driver' />
<customizations>

### Tipos de personalizaciones

Tableau le permite realizar dos tipos de personalizaciones: Capacidades específicas de Tableau y llamadas de la API ODBC a `SQLGetInfo`. Estas personalizaciones se componen de pares de nombre/valor, en los que los nombres siguen una convención de `CAP_` para las capacidades de Tableau y `SQL_` para las llamadas de la API a SQLGetInfo.

El archivo de fuente de datos guardado contiene ejemplos de ambos tipos de personalizaciones. Estas personalizaciones representan los valores que Tableau pudo detectar al consultar el controlador para realizar la conexión. Pero es posible que la lista de personalizaciones esté incompleta o sea incorrecta. Puede usar personalizaciones para modificar y definir el comportamiento de Tableau cuando se conecta a una fuente de datos ODBC.

Los siguientes artículos proporcionan una referencia completa sobre las personalizaciones. Debe conocer cómo necesita ajustar la conexión ODBC para que funcione según lo esperado en su entorno. Revise las listas para hacerse una idea sobre las personalizaciones que puede usar para ajustar su conexión ODBC.

- [Referencia de las personalizaciones de las capacidades de Tableau](https://help.tableau.com/current/pro/desktop/es-es/odbc_capabilities.htm)
- [Referencia de las personalizaciones de ODBC/SQL](https://help.tableau.com/current/pro/desktop/es-es/odbc_sql.htm)

### Formato de valores de personalización

- Todos los valores de personalización se representan mediante cadenas para cada par de nombre y valor.
- Las capacidades de Tableau son siempre valores booleanos representados por "yes" o "no".
- Los valores SQLGetInfo pueden ser un entero largo, un entero corto o datos en cadena, dependiendo del valor de retorno esperado de SQLGetInfo para el identificador dado.
- Muchos de los campos de enteros son máscaras de bits que representan una colección de capacidades.

## Globalizar las personalizaciones con un archivo TDC

Para que los cambios se apliquen en todas las conexiones de una fuente de datos ODBC específica, debe crear un archivo de personalización de fuente de datos de Tableau (TDC). Este archivo solo contiene la sección `<connection-customization>` y se aplicará a todas las nuevas conexiones de Tableau que coincidan con el nombre de proveedor de base de datos y el nombre de controlador indicados en el archivo TDC (como se indica en [Nombre de proveedor y de controlador](#Vendor)). Cualquier libro de trabajo o archivo de fuente de datos que ya tenga una sección de personalización habilitada solo usará las personalizaciones que esta suministra, no el archivo TDC.

Importante: Los archivos TDC se pueden utilizar para personalizar la funcionalidad de una conexión o para diagnosticar y resolver problemas relacionados con la conexión a sus datos. Tableau no puede probar exhaustivamente cada posible modificación que pueda realizar con estos archivos. La creación y el uso de archivos TDC requiere edición manual y es fundamental probarlos exhaustivamente antes de implementarlos en un entorno de producción.

### Crear un archivo TDC

Cuando crea un archivo TDC, debe guardarlo en la ubicación correcta para que la conexión pueda utilizarlo. Si crea un libro de trabajo que desea publicar en Tableau Server, deberá guardar el archivo TDC también en el servidor. Para obtener más información, consulte [Usar un archivo TDC con Tableau Server](http://kb.tableau.com/articles/howto/using-a-tdc-file-with-tableau-server?lang=es-es) en la Base de conocimiento de Tableau.

### Estructura de un archivo TDC

Cada archivo TDC sigue esta estructura básica:

<connection-customization class=DSCLASS enabled='true' version='10.0'>
    <vendor name=VENDOR />
    <driver name=DRIVER />
    <customizations>
        <customization name='CAP\_FAST\_METADATA' value='yes'/>
        <customization name='CAP\_SOMETHING\_ELSE' value='yes'/>
        ...
    </customizations>
</connection-customization>

Un archivo TDC tiene tres secciones principales:

- Variables de personalización de la conexión
- Nombres de proveedor y de controlador
- Las personalizaciones en sí mismas

La sección `connection-customization` de la conexión incluye lo siguiente:

- **class**: la fuente de datos a la que desea conectarse y que quiere personalizar.
- **enabled**: especifica si se aplican las personalizaciones de conexión de archivos TDC. En el archivo TDC, siempre se establece como "true".
- **version**: Tableau ignora el número de versión.

La siguiente sección es crucial porque identifica el nombre del proveedor y el nombre del controlador del proveedor de la base de datos para la fuente de datos de este archivo TDC. Cada archivo TDC puede enlazar con uno solo tipo de fuente de datos. Para nuestras fuentes de datos nativas, estos nombres deben coincidir con el nombre de clase de la fuente de datos; por ejemplo, "teradata" para nuestras conexiones Teradata. En el caso de las fuentes de datos ODBC, el nombre del proveedor y el nombre del controlador del archivo TDC deben coincidir con lo que la base de datos y el controlador comunican a Tableau; por ejemplo, "SQLite" y "SQLite3 ODBC Driver", respectivamente.

En la última sección se enumeran las personalizaciones de la conexión reales.

A continuación se muestran dos archivos TDC de ejemplo: primero, una conexión ODBC genérica y, segundo, una modificación de una conexión nativa de Salesforce. Tenga en cuenta que estos son solo para fines de ejemplo y las personalizaciones enumeradas no se seleccionan para lograr un objetivo específico.

<?xml version='1.0' encoding='utf-8' ?>  
<connection-customization class='genericodbc' enabled='true' version='8.10'>  
  <vendor name='Gen\_ODBC\_Vendor'/>  
  <driver name='Gen\_Driver'/>  
  <customizations>  
    <customization name='CAP\_FAST\_METADATA' value='yes' />  
    <customization name='CAP\_ODBC\_BIND\_FORCE\_MAX\_STRING\_BUFFERS' value='yes' />  
    <customization name='CAP\_ODBC\_BIND\_PRESERVE\_BOM' value='yes' />  
  </customizations>  
</connection-customization>

<?xml version='1.0' encoding='utf-8' ?>
<connection-customization class='salesforce' enabled='true' version='8.10'>
  <vendor name='salesforce'/> 
  <driver name='salesforce'/>
  <customizations>
    <customization name='CAP\_ODBC\_EXPORT\_CONTINUE\_ON\_ERROR' value='yes' />
    <customization name='CAP\_ODBC\_EXPORT\_FORCE\_SINGLE\_ROW\_BINDING' value='yes' />
    <customization name='CAP\_ODBC\_EXPORT\_SUPPRESS\_STRING\_WIDTH\_VALIDATION' value='no' />
  </customizations>
</connection-customization>

### Use el archivo TDC en Tableau Desktop.

1. Con un editor de texto, copie y pegue toda la sección `<connection-customization>` del archivo de fuente de datos guardado. Como referencia, consulte el [archivo TDC de SQLite de ejemplo](#sample_tdc).
2. Asigne al archivo el nombre `odbc-sqlite.tdc` y guárdelo en `Documents\My Tableau Repository\Datasources`.
    
    Nota: Puede asignar cualquier nombre al archivo, pero debe guardarlo con la extensión `.tdc`.
3. Reinicie Tableau Desktop para aplicar el cambio.
4. Cree una nueva conexión a SQLite como se describe en [Crear una conexión](#create_cx).
5. Localice y abra el archivo de registro de Tableau Desktop y busque un registro parecido al del ejemplo siguiente para comprobar que el archivo de personalización se ha aplicado a la nueva conexión.

| Ubicación del archivo de registro | Ejemplo de registro |
| --- | --- |
| De manera predeterminada, C:\\Users\\<user>\\Documents\\Mi repositorio de Tableau\\Logs | `Found matching TDC 'C:\\Users\\<name>\\Documents\\My Tableau Repository\\Datasources\\odbc-sqlite.tdc' for class='genericodbc', vendor='SQLite', and driver='SQLite3 ODBC Driver'` |

### Usar el archivo TDC con Tableau Prep Builder

1. Con un editor de texto, copie y pegue toda la sección `<connection-customization>` del archivo de fuente de datos guardado. Como referencia, consulte el [archivo TDC de SQLite de ejemplo](#sample_tdc).
2. Asigne al archivo el nombre `odbc-sqlite.tdc` y guárdelo en la siguiente ubicación:
    
    - Para Windows:
        
        `Documents\My Tableau Prep Repository\Datasource`
    - Para Mac:
        
        `Documents/My Tableau Prep Repository/Datasources`
    
    Nota: Puede asignar cualquier nombre al archivo, pero debe guardarlo con la extensión `.tdc`.
3. Reinicie Prep para que se aplique el cambio.
4. Localice y abra el archivo de registro y busque un registro parecido al del ejemplo siguiente para comprobar que el archivo de personalización se ha aplicado a la nueva conexión.

| Ubicación del archivo de registro | Ejemplo de registro |
| --- | --- |
| De manera predeterminada, C:\\Users\\<user>\\Documents\\My Tableau Prep Repository\\Logs | `Found matching TDC 'C:\\Users\\<name>\\Documents\\My Tableau Prep Repository\\Datasources\\odbc-sqlite.tdc' for class='genericodbc', vendor='SQLite', and driver='SQLite3 ODBC Driver'` |

### Usar el archivo TDC en Tableau Server

1. Con un editor de texto, copie y pegue toda la sección `<connection-customization>` del archivo de fuente de datos guardado. Como referencia, consulte el [archivo TDC de SQLite de ejemplo](#sample_tdc).
2. Asigne al archivo el nombre `odbc-sqlite.tdc` y guárdelo en la siguiente ubicación:
    
    - Para Windows:
        
        En versiones de Tableau Server anteriores a la 2018.2:
        
        `Program Files\Tableau\Tableau Server\<version>\bin`
        
        A partir de Tableau Server 2018.2:
        
        `Program Files\Tableau\Tableau Server\packages\bin.<build number>`
        
        Para todas las versiones de Tableau Server:
        
        `ProgramData\Tableau\Tableau Server\data\tabsvc\vizqlserver\Datasources`
        
        Para guardar el archivo, debe ser administrador de Windows en el equipo servidor.
    - Para Linux:
        
        `/var/opt/tableau/tableau_server/data/tabsvc/vizqlserver/Datasources/`
    
    Nota: Puede asignar cualquier nombre al archivo, pero debe guardarlo con la extensión `.tdc`. El archivo TDC se debe guardar en todos los nodos del servidor para que el comportamiento sea coherente.
3. Para Tableau Prep Conductor (ejecución de flujos) o creación web de Prep (edición de flujos en la web), el archivo TDC se debe colocar en directorios adicionales.
    
    Prep Conductor
    
    - Para Windows:
        
        `<data directory>\tabsvc\flowprocessor\Datasources`
    - Para Linux:
        
        `<data directory>/tabsvc/flowprocessor/Datasources`
    
    Creación web de Prep
    
    - Para Windows:
        
        `<data directory>\tabsvc\flowminerva\Datasources`
    - Para Linux:
        
        `<data directory>/tabsvc/flowmineva/Datasources`
4. Reinicie Tableau Server para aplicar el cambio.
5. Localice y abra el archivo de registro de Tableau Server y busque un registro parecido al del ejemplo siguiente para comprobar que el archivo de personalización se ha aplicado a la nueva conexión.

<table class="table--plain"><colgroup><col style="width: 465px;"><col></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Ubicación del archivo de registro</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Ejemplo de registro</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>&lt;ruta de instalación&gt;\Tableau Server\data\tabsvc\log\vizqlserver</p><p>&lt;ruta de instalación&gt;\Tableau Server\data\tabsvc\log\backgrounder</p><p>&lt;ruta de instalación&gt;\Tableau Server\data\tabsvc\log\dataserver</p><p>&lt;ruta de instalación&gt;\Tableau Server\data\tabsvc\log\vizportal</p></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>Found matching TDC 'C:\\ProgramData\\Tableau\\Tableau Server\\data\\tabsvc\\vizqlserver\\Datasources\\odbc-sqlite.tdc for class='genericodbc', vendor='SQLite', and driver='SQLite3 ODBC Driver'</code></td></tr></tbody></table>

### Archivo TDC de SQLite de muestra

<?xml version='1.0' encoding='utf-8' ?>
<connection-customization class='genericodbc' enabled='true' version='7.8'>
<vendor name='SQLite' />
<driver name='SQLite3 ODBC Driver' />
	<customizations>
		<customization name='CAP\_CREATE\_TEMP\_TABLES' value='yes' />
		<customization name='CAP\_QUERY\_BOOLEXPR\_TO\_INTEXPR' value='yes' />
		<customization name='CAP\_QUERY\_GROUP\_BY\_ALIAS' value='no' />
		<customization name='CAP\_QUERY\_GROUP\_BY\_DEGREE' value='yes' />
		<customization name='CAP\_QUERY\_JOIN\_ACROSS\_SCHEMAS' value='no' />
		<customization name='CAP\_QUERY\_JOIN\_REQUIRES\_SCOPE' value='no' />
		<customization name='CAP\_QUERY\_SUBQUERIES' value='yes' />
		<customization name='CAP\_QUERY\_SUBQUERIES\_WITH\_TOP' value='yes' />
		<customization name='CAP\_SELECT\_INTO' value='no' />
		<customization name='CAP\_SELECT\_TOP\_INTO' value='yes' />
		<customization name='SQL\_AGGREGATE\_FUNCTIONS' value='127' />
		<customization name='SQL\_SQL\_CONFORMANCE' value='4' />
	</customizations>
</connection-customization>

## Personalizar la conexión ODBC

Supongamos que ha creado una conexión ODBC a la fuente de datos y que ha comprobado que puede acceder a los metadatos y los datos que necesita. Ahora debe determinar si mediante la creación de un extracto o usando la conexión en tiempo real tal cual obtiene la funcionalidad que necesita. En ese caso, el archivo TDC que ha creado será suficiente y no necesitará personalizar la conexión.

Si el archivo TDC no funciona del modo que desea, puede personalizar la conexión. Debe conocer cómo necesita ajustar la conexión ODBC para que funcione según lo esperado en su entorno. Revise las listas para ver las personalizaciones que puede usar para ajustar su conexión ODBC.

- [Referencia de las personalizaciones de las capacidades de Tableau](https://help.tableau.com/current/pro/desktop/es-es/odbc_capabilities.htm)
- [Referencia de las personalizaciones de ODBC/SQL](https://help.tableau.com/current/pro/desktop/es-es/odbc_sql.htm)

### Personalizaciones comunes para mejorar la funcionalidad

Las siguientes personalizaciones pueden ayudar a mejorar la funcionalidad de las fuentes de datos cuyas capacidades predeterminadas no sean óptimas.

- `CAP_SUPPRESS_DISCOVERY_QUERIES`: al ajustar este valor en `true` se evita que Tableau realice consultas SQL al principio de la conexión para determinar las capacidades del controlador. Deberá considerar qué otras capacidades deben habilitarse explícitamente, ya que Tableau no podrá determinarlas automáticamente.
- `SQL_SQL_CONFORMANCE`: este ajuste indica qué nivel del estándar SQL admite por completo la fuente de datos. Tableau funciona mejor con compatibilidad de nivel de entrada como mínimo, de modo que este valor debe ser al menos de `1` si la fuente de datos lo admite.
- `SQL_AGGREGATE_FUNCTIONS`: este ajuste indica qué funciones de agregado se admiten, como `MIN`, `MAX`, `SUM`. Un valor de `'127'` indica que se admiten todas las funciones de agregados SQL estándar.

### Manejo de fuentes de datos muy limitadas

Algunas fuentes de datos están tan limitadas que Tableau no puede completar los pasos para crear una conexión. De manera ocasional, esto se debe a colisiones dentro del controlador, lo que causa que Tableau deje de funcionar. Puede usar un archivo TDC global para evitar que Tableau emita consultas o compruebe las capacidades que pueden estar asociadas a la inestabilidad.

Para crear este archivo necesita conocer el nombre del proveedor de la base de datos y el nombre del controlador ODBC.

1. Cree una nueva conexión en Tableau, abra el archivo de registro y busque una línea como la siguiente:
    
    GenericODBCProtocol::Connect: Detected vendor: 'SQLite' and driver: 'SQLite3 ODBC Driver'
2. Cree un archivo TDC con los nombres de `vendor` y `driver` indicados. Consulte [Nombre de proveedor y de controlador](#Vendor) para ver un ejemplo.
3. Use las personalizaciones, como `CAP_SUPPRESS_DISCOVERY_QUERIES`, para restringir la interacción de Tableau con una fuente de datos limitada.

### Configurar los ajustes del controlador ODBC

Los controladores ODBC proporcionan cuadros de diálogo para suministrar detalles de conexión como servidor, nombre de usuario y contraseña. Existen muchas ofertas de opciones avanzadas para controlar la conducta de la conexión. Debe considerar estas opciones cuando explore formas de mejorar la funcionalidad o rendimiento de su conexión ODBC. En especial, busque ajustes que controlen los elementos que se muestran a continuación, ya que estos han sido la causa de problemas pasados con las conexiones ODBC en Tableau:

- Aislamiento de transacción: elija `READ`, `COMMITTED` o `SERIALIZABLE` para asegurarse de que las consultas no incluyan datos de transacciones pendientes en sus resultados.
- Cursores: elija cursores sostenibles o desplegables antes que de transmisión. Ya que Tableau cierra una transacción después de cada consulta analítica de solo lectura, los cursores de transmisión pueden truncarse y llevar a resultados incompletos en Tableau.
- Búferes de fila y conjunto de resultados: elija tamaños de búfer grandes para mejorar el rendimiento de la recuperación de muchas filas, lo que puede mejorar bastante la velocidad de la creación de extractos. Esto se denomina a veces tamaño de memoria caché o tamaño de respuesta.
- Conjunto de caracteres: en orden de preferencia decreciente sonUTF-16, UTF-8 y ASCII.

### Personalizaciones SQLite avanzadas

Tableau cuenta con personalizaciones especiales para SQLite integradas en el producto. Estas personalizaciones prevalecen sobre cualquier personalización de conexión para SQLite en el archivo de libro de trabajo, de fuente de datos o TDC global. Para efectuar cambios avanzados en las personalizaciones de conexión SQLite, deberá engañar a Tableau para que ignore su propio dialecto SQLite. Puede hacerlo cambiando el nombre informado del proveedor de la base de datos (`<customization name='SQL_DBMS_NAME' value='SQLite' />`) a un valor distinto, como `SQLite-Tableau`.

## Referencia de la documentación de ODBC

MSDN de Microsoft ofrece documentación para el estándar ODBC. Los [Apéndices ODBC](http://msdn.microsoft.com/es-es/library/ms710927\(v=VS.85\).aspx) son los más importantes como recursos para la información de este artículo, específicamente:

- Apéndice C: [Gramática SQL](http://msdn.microsoft.com/es-es/library/ms709391\(v=VS.85\).aspx) (especialmente [Gramática mínima SQL](http://msdn.microsoft.com/es-es/library/ms709391\(v=VS.85\).aspx) y [Secuencias de escape ODBC](http://msdn.microsoft.com/es-es/library/ms711838\(v=VS.85\).aspx))
- Apéndice D: [Tipos de datos](http://msdn.microsoft.com/es-es/library/ms713607\(v=VS.85\).aspx)
- Apéndice E: [Funciones escalares](http://msdn.microsoft.com/es-es/library/ms711813\(v=VS.85\).aspx)

### Consulte también

[Otras bases de datos (ODBC)](https://help.tableau.com/current/pro/desktop/es-es/examples_otherdatabases.htm): describe cómo conectar los datos con el conector ODBC.

[Tableau y ODBC](https://help.tableau.com/current/pro/desktop/es-es/odbc_tableau.htm): en este artículo se proporciona información general sobre ODBC, se describe cómo determina Tableau la funcionalidad de un controlador ODBC y se enumeran las preguntas más frecuentes.

[Referencia de las personalizaciones de las capacidades de Tableau](https://help.tableau.com/current/pro/desktop/es-es/odbc_capabilities.htm): en este artículo se enumeran las personalizaciones que puede usar para definir las capacidades de Tableau que admite la fuente de datos.

[Referencia de las personalizaciones de ODBC/SQL](https://help.tableau.com/current/pro/desktop/es-es/odbc_sql.htm): en este artículo se enumeran las personalizaciones que representan las partes de los estándares ODBC y SQL admitidas por los informes del controlador ODBC.

[Personalizar la cadena de conexión para un conector nativo](https://community.tableau.com/s/question/0D54T00000CWdGZSA1/customize-the-connection-string-for-a-native-connector): en este artículo de la comunidad de Tableau se describe cómo modificar la conexión realizada con un conector nativo usando la personalización `odbc-connect-string-extras`.