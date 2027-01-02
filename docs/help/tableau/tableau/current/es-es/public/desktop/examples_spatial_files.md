---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5a0e231a2715727b2f13f96dbd41cab3d1f67cfe00f3fe5b34d2620b7cbc2e52
title: Archivo espacial
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/examples_spatial_files.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/examples_spatial_files.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 282e58b14c5ca753a5627db5005939baec7f10ebe54be3c7b1f9d6dbbc9fa300
description: Connect Tableau to spatial files such as Shapefiles, KML, GeoJSON, and Esri File Geodatabases.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Archivo espacial

En este tema, se describe cómo conectar Tableau a archivos de forma, tablas MapInfo, archivos KML (Keyhole Markup Language), TopoJSON y GeoJSON y bases de datos geográficos de archivos ESRI.

**Nota:** La conexión a datos espaciales se admite en la versión 10.2 de Tableau Desktop y en versiones posteriores.  

## Antes de conectarse

Antes de que pueda conectarse a archivos espaciales, asegúrese de incluir todos los archivos siguientes en el mismo directorio.

- **Para archivos de forma ESRI**: la carpeta debe contener los archivos `.shp`, `.shx`, `.dbf` y `.prj`, además de los archivos `.zip` del archivo de forma ESR.
    
    **Para las bases de datos geográficos de archivos ESRI**: la carpeta debe contener el archivo `.gdb` de la base de datos geográficos o el archivo `.zip` del `.gdb.`
- **Para tablas MapInfo** (solo Tableau Desktop): la carpeta debe contener archivos `.TAB`, `.DAT`, `.MAP` y `.ID`, o `.MID` y `.MIF`.
- **Para archivos KML**: la carpeta debe contener el archivo `.kml`.(No se necesita ningún otro archivo).
- **Para archivos GeoJSON**: la carpeta debe contener el archivo `.geojson` (no se necesita ningún otro archivo).
- **Para archivos TopoJSON**: la carpeta debe contener el archivo `.json` o `.topojson`.(No se necesita ningún otro archivo).

**Nota:** Los archivos planos extraerán el contenido de toda la carpeta.Por motivos de rendimiento, elimine los archivos innecesarios y reduzca la cantidad de datos de los archivos.  
  
Solo se puede conectar a geometrías de puntos, geometrías lineales y polígonos en versiones actuales de Tableau.No se puede conectar a tipos de geometrías mixtos.  
  
Si los datos no muestran correctamente los signos diacríticos (acentos en los caracteres), asegúrese de que el archivo está codificado con **UTF-8**.  

## Establecer la conexión y configurar la fuente de datos

En Tableau Desktop: haga clic en el icono Nueva fuente de datos y seleccione Archivo espacial.  
En Tableau Cloud o Tableau Server (rol de creador): seleccione Crear > Libro de trabajo.Seleccione la pestaña Archivos.

A continuación, siga estos pasos:

1. Vaya a la carpeta que contiene los datos espaciales y seleccione el archivo espacial al que desea conectarse.
2. Seleccione Abrir.

### Ejemplo de fuente de datos de archivo espacial

A continuación se muestra un ejemplo de una fuente de datos de un archivo espacial en la que se usa Tableau Desktop en un equipo Mac:

![Ejemplo de archivo espacial que muestra una tabla de datos con detalles sobre mamíferos terrestres.](/tableau/current/es-es/public/desktop/es-es/Img/examples_spatial_file1.png)

## Trabajar con la columna Geometría

De manera opcional, puede llevar a cabo muchas tareas en los datos antes de iniciar el análisis; por ejemplo, ocultar campos o cambiarles el nombre.No obstante, debe tener en cuenta las siguientes restricciones, que se aplican al trabajar con la columna Geometría:

- No puede ocultar la columna Geometría.
- No puede dividir la columna Geometría.
- En la página de fuente de datos no puede crear un campo calculado con la columna Geometría.

## Acerca de los archivos .ttde y .hyper en Tableau Desktop

Cuando navegue por el directorio de su equipo, verá que hay archivos .ttde o .hyper. Al crear una fuente de datos de Tableau que se conecta a sus datos, Tableau crea un archivo .ttde o .hyper. Este archivo, también denominado "extracción de respaldo", se utiliza para mejorar la velocidad a la que se carga la fuente de datos en Tableau Desktop. Aunque las extracciones de respaldo contienen datos subyacentes y otros datos similares al extracto estándar de Tableau, se guardan con otro formato y no se pueden utilizar para recuperar los datos.

**Nota**: Los archivos .tde ya no son compatibles con las versiones de Tableau posteriores a la 2024.2. Todas las extracciones están ahora en formato .hyper.

## Consulte también

[Crear mapas de Tableau a partir de archivos espaciales](https://help.tableau.com/current/public/desktop/es-es/maps_shapefiles.htm)