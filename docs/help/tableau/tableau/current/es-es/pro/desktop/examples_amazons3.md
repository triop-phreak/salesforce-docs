---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 323b21c32ec1602f68e329bd8af3cd511675a7388d1f00f24bcc58dffaeb8093
title: Amazon S3
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_amazons3.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_amazons3.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b31bab5af13e6cb3f73ac6159679575fba63dd8fb968318583f065647f635647
description: Connect Tableau to the driverless Amazon S3 connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Saltar al contenido principal](#main-content)

# Amazon S3

En este artículo se describe cómo conectar Tableau al conector sin controlador de Amazon S3 y cómo configurar la fuente de datos.

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- La región de AWS de su depósito S3.
- El nombre del depósito S3.
- Su clave de acceso de AWS IAM para su depósito S3 (ID de clave y clave de acceso secreta).

### Permisos

Asegúrese de que su usuario de AWS IAM tenga permisos de lectura para su depósito S3.

### Recomendaciones

Las siguientes recomendaciones pueden ayudar a aumentar el rendimiento:

- El cliente se ejecuta en un entorno de AWS (por ejemplo, Tableau Server instalado en una instancia EC2 o utilizando Tableau Cloud).
- El acceso a la misma región tiene un mejor rendimiento que la compatibilidad con depósitos entre regiones. Los buckets de varias regiones pueden conllevar un coste adicional debido a las comisiones de egresión de datos.

### Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en **Conectar**, seleccione **Amazon S3** de la lista de **Conectores** **adicionales.**
2. Seleccione **Instalar y reiniciar Tableau** para instalar el conector.
3. Después de reiniciar Tableau, vaya a **Conectar** y seleccione **Amazon S3** de la lista de conectores instalados.
4. Escriba su Región de depósito, Nombre de depósito, ID de clave de acceso y Clave de acceso secreta.
5. Seleccione **Iniciar sesión**.
6. En el contenido de su depósito, seleccione un archivo al que desee conectarse.
7. Seleccione **Conectar.**

### Configurar la fuente de datos

Complete los siguientes pasos para configurar la fuente de datos.

1. (Opcional) Seleccione el nombre de la fuente de datos predeterminada en la parte superior de la página.
2. Escriba un nombre de fuente de datos único para usar en Tableau.
3. Arrastra uno o más archivos a los que quiera conectarse desde el panel izquierdo al lienzo.
4. Para comenzar su análisis, seleccione la pestaña Sheet 1.

### Unir filas de datos

Puede unir archivos desde su cubo S3. Para obtener más información sobre las uniones, consulte [Unir los datos](https://help.tableau.com/current/pro/desktop/es-es/union.htm).

**Uniones de caracteres comodín**

Para realizar una unión de carácter comodín que incluya archivos en subcarpetas, la carpeta raíz o el depósito debe tener al menos un archivo incluido en la unión que coincida con la estructura de los archivos de las subcarpetas. Este archivo es el primer archivo al que se conecta al crear la unión.

La unión de carácter comodín funciona para archivos CSV, pero no es compatible con archivos Excel.

### Limitaciones y problemas conocidos

Las siguientes secciones tienen problemas conocidos y limitaciones que pueden afectar su éxito al usar el conector de Amazon S3.

**Nota:** Este conector no es compatible actualmente con la creación web de Tableau Prep ni con las conexiones virtuales.

**Problemas conocidos y limitaciones de autenticación**

- Solo se admite la autenticación de clave secreta o clave de acceso de usuario de Amazon IAM sin token de sesión.

**Problemas conocidos y limitaciones de publicación**

- Los libros de trabajo y las fuentes de datos deben publicarse mediante la opción de autenticación "Contraseña integrada". "Preguntar al usuario" no se admite actualmente.

**Problemas conocidos y limitaciones de unión**

- Solo Tableau Desktop admite una unión de carácter comodín.
- La creación web solo admite la unión manual definida por el usuario (arrastrar archivos).
- La unión de carácter comodín no admite archivos de Excel.

**Problemas conocidos y limitaciones del tipo de archivo**

- Los archivos Parquet,.csv, comprimidos .gz y Excel son compatibles en este momento.
- Todos los datos, por diseño, se importan en formato de cadena.
- Solo se admite la codificación UTF-8.
- No puede unir columnas ni filas de varios tipos de archivos en una sola conexión (por ejemplo, Parquet y CSV juntos).
- Actualmente solo se admiten archivos .csv delimitados por comas.
- El límite de tamaño del archivo es 15 GB.
- El conjunto de resultados acumulativos de una unión de filas o columnas no puede superar los 15 GB.
- Actualmente, los archivos de Excel no pueden superar los ~100 MB debido a problemas de rendimiento con el analizador de archivos de Excel en el conector.

**Problemas conocidos y limitaciones adicionales del archivo Parquet**

- Los archivos Parquet deben tener el formato descrito en nuestra [Documentación de la API de Hyper](https://tableau.github.io/hyper-db/docs/sql/external/formats/#external-format-parquet).
- Las columnas anidadas y, por lo tanto, los tipos anidados MAP y LIST no son compatibles.
- Los tipos BSON, UUID y ENUM no son compatibles.
- No se admite el tipo físico FIXED\_LEN\_BYTE\_ARRAY sin ningún tipo lógico o convertido.
- El tipo DECIMAL solo se admite hasta 8 bytes (18 dígitos decimales). Considere usar el doble si necesita más de 18 dígitos decimales.
- Los tipos TIME\_MILLIS y TIME\_NANOS no son compatibles. Considere usar TIME\_MICROS en su lugar.
- La codificación obsoleta BIT\_PACKED no es compatible. Ningún archivo Parquet reciente debe usar esta codificación, ya que está obsoleta desde hace más de media década.
- La codificación DELTA\_LENGTH\_BYTE\_ARRAY y la codificación reciente BYTE\_STREAM\_SPLIT no son compatibles, ya que no están escritas por ninguna biblioteca.
- Las compresiones admitidas son SNAPPY, GZIP, ZSTD y LZ4\_RAW.

**Conexión a datos en regiones de China**

A partir de la versión 2.1.4 del conector de Amazon S3, es posible conectarse a datos en regiones de AWS China, con estas limitaciones:

- Tableau Desktop, Tableau Server y Tableau Cloud se pueden conectar a archivos de Excel sin restricciones.
- No se puede acceder a los archivos CSV ni Parquet en Tableau Desktop y Tableau Cloud.
- Tableau Server se puede configurar para acceder a archivos CSV y Parquet con el siguiente comando de TSM:
    
    tsm configuration set -k hyper.external\_allow\_custom\_endpoints -v 1 --force-keys

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.

- [Optimizing Your Amazon Redshift and Tableau Software Deployment for Better Performance](https://help.tableau.com/current/pro/desktop/es-es/%3Chttps://www.tableau.com/es-es/asset/optimize-tableau-amazon-redshift-deployment-whitepaper \(en inglés\)>) (Optimización de la implementación de Amazon Redshift y de Tableau Software para lograr un mejor rendimiento) - Informe de Tableau (es necesario registrarse o iniciar sesión)
- [Explorar análisis de big data con Amazon Redshift (en inglés)](https://help.tableau.com/current/pro/desktop/es-es/%3Chttps://www.tableau.com/es-es/learn/webinars/webinar-explore-big-data-analytics-amazon-redshift \(en inglés\)>) - Seminario web a pedido de Tableau (es necesario registrarse o iniciar sesión)