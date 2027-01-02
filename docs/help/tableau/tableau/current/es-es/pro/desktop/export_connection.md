---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 02e308b22a611c67048a611e5208ce12668524a7516745dd88df9f5288d6e512
title: Guardar fuentes de datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/export_connection.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/export_connection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 40fabc28a62037fcdd2c1733f410df32dbbc7c24ecd5b7ced037e9b668c44dc1
description: Save a data source to a .tds or .tdsx file to reuse or share locally.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Guardar fuentes de datos

Si ha creado una conexión de datos que tal vez vaya a utilizar con otros libros de trabajo o compartir con compañeros, puede exportar (guardar) la fuente de datos a un archivo. Esto puede resultar útil si agregó tablas combinadas, propiedades predeterminadas o campos personalizados tales como grupos, conjuntos, campos calculados y campos agrupados al panel Datos.

**Nota:** En este tema se explica cómo guardar una fuente de datos que va a reutilizar localmente si no publica en Tableau Server ni en Tableau Cloud. Para obtener información sobre cómo compartir fuentes de datos en un servidor, consulte [Publicar fuentes de datos y libros de trabajo](https://help.tableau.com/current/pro/desktop/es-es/publish_overview.htm).

## Opciones para guardar una fuente de datos local

Una fuente de datos se puede guardar con cualquiera de los formatos siguientes:

![Icono de Exportar conexión.](/tableau/current/es-es/pro/desktop/es-es/Img/export_connection3.png)Fuente de datos (.tds): contiene solo la información que necesita para conectarse a la fuente de datos, a saber:

- Tipo de fuente de datos
- Información de conexión especificada en la página de la fuente de datos (por ejemplo, la dirección del servidor de bases de datos, el puerto, la ubicación de los archivos locales y las tablas)
- Grupos, conjuntos, campos calculados y agrupaciones
- Propiedades de campo predeterminadas (por ejemplo, formatos de número, agregación y orden de ordenamiento)

Use este formato si todas las personas que van a usar la fuente de datos tienen acceso al archivo subyacente o a la base de datos definida en la información de conexión. Por ejemplo, si los datos subyacentes están en un archivo CSV que está en el equipo y usted es la única persona que la usará o si los datos están hospedados en una plataforma en la nube y sus compañeros tienen el mismo acceso que usted.

![Icono de Exportar conexión.](/tableau/current/es-es/pro/desktop/es-es/Img/export_connection4.png)Fuente de datos empaquetada (.tdsx): contiene toda la información que figura en el archivo de fuente de datos (.tds) y una copia de los extractos o los datos locales de archivo.

Una fuente de datos empaquetada es un archivo único comprimido. Use este formato si quiere compartir la fuente de datos con personas que no tienen acceso a los datos subyacentes definidos en la información de conexión.

## Guardar una fuente de datos

1. En Tableau Desktop, abra el libro de trabajo que tiene la conexión a los datos que quiere guardar como archivo.
2. En la parte superior del panel Datos, haga clic con el botón derecho (Control + clic en un Mac) en el nombre de la fuente de datos y seleccione Añadir a fuentes de datos guardadas.
3. Escriba un nombre de archivo, seleccione el tipo de archivo (.tds o .tdsx) y, a continuación, haga clic en Guardar.

## Conectarse a la fuente de datos

De forma predeterminada, Tableau guarda los archivos .tds y .tdsx en la carpeta Fuentes de datos del repositorio de Tableau. Al usar la ubicación predeterminada, se puede conectar a la fuente de datos desde el panel Conectar.

![Un menú de conexión con un botón resaltado denominado Conexión de ventas.](/tableau/current/es-es/pro/desktop/es-es/Img/export_connection2.png)

Si especificó una ubicación distinta, puede conectarse a la fuente de datos seleccionando Archivo > Abrir y buscándola.

## Actualizar una fuente de datos después de haber cambiado la ubicación de los datos subyacentes

Si mueve un archivo de datos local al que hace referencia un archivo .tds, al intentar abrir la fuente de datos en Tableau, tendrá que buscar o reemplazar la fuente de datos original. Si reemplaza la fuente de datos original, los datos de reemplazo deben ser del mismo tipo (por ejemplo, Excel o MySQL). Para evitar guardar una ruta de archivo específica, guarde la fuente de datos como archivo .tdsx.