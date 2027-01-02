---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e9b9f4098c5703ea4f23a2712272ed819c80ace6a37811ebe649f4330a9cd8ae
title: Libros de trabajo empaquetados
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/save_savework_packagedworkbooks.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/save_savework_packagedworkbooks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b1987e76983c7b0e36841f03e9ec0b1b9cb62df2cfde6123ab5f01e5449180bf
description: Create or unpackage packaged workbooks (.twbx) in Tableau Desktop.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Libros de trabajo empaquetados

Los libros de trabajo con frecuencia citan a recursos externos. Por ejemplo, los libros de trabajo pueden hacer referencia a imágenes de fondo o fuentes de datos de archivo local, como archivos Excel, archivos Access y archivos de extracción de Tableau (.hyper).

Cuando guarda un libro de trabajo, los vínculos a estos recursos también se guardan. La próxima vez que abra el libro de trabajo, las vistas se actualizarán automáticamente con cualquier cambio que se haya realizado en los datos y las imágenes. En la mayoría de los casos, se recomienda que guarde el libro de trabajo de esta forma. No obstante, si tiene la intención de compartir el libro de trabajo con alguien que no tiene acceso a los recursos a los que se hace referencia o a Tableau Server, se recomienda guardar un libro de trabajo empaquetado.

Los libros de trabajo empaquetados contienen el libro de trabajo junto con una copia de cualquier fuente de datos de archivo local e imágenes de fondo. El libro de trabajo ya no está vinculado a las fuentes de datos e imágenes originales. Estos libros de trabajo se guardan con la extensión de archivo .twbx. Los demás usuarios pueden abrir el libro de trabajo empaquetado con Tableau Desktop o Tableau Reader.

**Nota:** El contenido del archivo .twbx se almacena en texto sin formato. Cualquiera que abra el archivo podrá leer todos los datos, incluidos los valores de filtro que pueden dar pistas semánticas sobre los datos.

## Crear un .twbx con fuentes de datos formadas con archivos

1. Seleccione Archivo > Guardar como.
2. Especifique un nombre de archivo para el libro de trabajo empaquetado en el cuadro de diálogo Guardar como.
3. Seleccione Libros de trabajo empaquetados de Tableau en la lista desplegable Guardar como tipo.
    
    ![Guardar el archivo como un libro de trabajo empaquetado de Tableau.](/tableau/current/es-es/public/desktop/es-es/Img/save_packaged3.png)
4. Haga clic en Guardar.

La ubicación predeterminada es la carpeta Libros de trabajo del Repositorio de Tableau. Sin embargo, puede guardar libros de trabajo empaquetados en cualquier directorio de su preferencia.

Se incluyen los siguientes archivos en los libros de trabajo empaquetados:

- Imágenes de fondo
- Geocodificación personalizada
- Formas personalizadas
- Archivos de cubo locales
- Archivos de Microsoft Access
- Archivos de Microsoft Excel
- Archivos de extracción de Tableau (.hyper)
- Archivos de texto (.csv, .txt, etc.)

Si comparte libros de trabajo empaquetados que contienen fuentes de datos de Microsoft Excel o Access 2007, las personas que abran el libro de trabajo deberán tener Microsoft Excel y Access 2007 o los componentes de conectividad de datos de Office 2007 instalados en sus equipos. Los componentes de conectividad de datos están disponibles en la página [Controladores de Tableau](http://www.tableau.com/es-es/drivers) de Tableau.

## Crear un .twbx con fuentes de datos no formadas con archivos

Si el libro de trabajo contiene conexiones con fuentes de datos empresariales o con fuentes de datos que no sean archivos (por ejemplo, Microsoft SQL, Oracle o MySQL), los datos se tienen que extraer de las fuentes de datos para que se incluyan en un libro de trabajo empaquetado (.twbx).

1. En el libro de trabajo, haga clic con el botón derecho en la fuente de datos del panel Datos y seleccione Extraer datos.
    
    ![Menú con opción para extraer datos.](/tableau/current/es-es/public/desktop/es-es/Img/SendingPackagedWorkbook_ExtractData.png)
2. En el cuadro de diálogo Extraer datos, haga clic en el botón Extraer para extraer todos los datos de la fuente de datos.
    
    ![Cuadro de diálogo Extraer datos con opciones para especificar la configuración de almacenamiento y extracción de datos.](/tableau/current/es-es/public/desktop/es-es/Img/extract1.png)
    
    Una vez completada la extracción, el icono de fuente de datos cambiará para indicar que hay un extracto activo para esa fuente de datos. En vez de un único cilindro, habrá dos conectados mediante una flecha.
    
    ![Icono Actualización de extracción en un panel Datos.](/tableau/current/es-es/public/desktop/es-es/Img/SendingPackagedWorkbook_ExtractIcon.png)
3. **Opcional:** repita los pasos anteriores para cada fuente de datos del libro de trabajo.
4. Seleccione Archivo > Guardar como.
5. En el menú desplegable Guardar como tipo, seleccione Libro de trabajo empaquetado de Tableau (\*.twbx).
    
    ![Guardar el archivo como un libro de trabajo empaquetado de Tableau.](/tableau/current/es-es/public/desktop/es-es/Img/save_packaged3.png)
    
    Cuando se hayan creado los extractos para todas las fuentes de datos no basadas en archivos y se haya guardado el libro de trabajo empaquetado, podrá enviar este último.

## Crear un .twbx con fuentes de datos de Tableau Server

Si el libro de trabajo contiene conexiones con una fuente de datos de Tableau Server publicada, puede descargar una copia local de la fuente de datos de Tableau Server, utilizarla para realizar un extracto y, a continuación, reemplazar la conexión con la copia local para que se incluya en un libro de trabajo empaquetado (.twbx).

1. En el libro de trabajo, haga clic con el botón derecho en la fuente de datos publicada del panel Datos y, a continuación, seleccione Crear copia local.
    
    ![Un menú con la opción "Crear copia local" seleccionada.](/tableau/current/es-es/public/desktop/es-es/Img/SendingPackagedWorkbook_localcopy.png)
    
    Se añadirá una copia de la fuente de datos publicada en el panel Datos.
2. Haga clic con el botón derecho en la copia local y seleccione Extraer datos.  
    **Nota:** Si la copia local es una extracción publicada, puede omitir este paso.
    
    ![Menú con opción para extraer datos.](/tableau/current/es-es/public/desktop/es-es/Img/SendingPackagedWorkbook_ExtractData.png)
3. En el cuadro de diálogo Extraer datos, haga clic en el botón Extraer para extraer todos los datos de la fuente de datos. La creación de un extracto de la fuente de datos permite que la persona con la que va a compartir el libro de trabajo tenga acceso a una copia de la fuente de datos.
    
    ![Cuadro de diálogo Extraer datos con opciones para especificar la configuración de almacenamiento y extracción de datos.](/tableau/current/es-es/public/desktop/es-es/Img/extract1.png)
4. En el panel Datos, haga clic con el botón derecho en la fuente de datos publicada y, a continuación, seleccione Reemplazar fuente de datos.
    
    ![Un menú desplegable con el cursor sobre "Reemplazar fuente de datos...".](/tableau/current/es-es/public/desktop/es-es/Img/SendingPackagedWorkbook_replacedatasource.png)
5. Verifique que la fuente de datos publicada se reemplazará por la local y, a continuación, haga clic en Aceptar.
    
    ![Un cuadro de diálogo del sistema para reemplazar una fuente de datos.](/tableau/current/es-es/public/desktop/es-es/Img/SendingPackagedWorkbook_replacedialogbox.png)
6. Haga clic con el botón derecho en la fuente de datos publicada y, a continuación, haga clic en Cerrar.
7. Seleccione Archivo > Guardar como.
8. En el menú desplegable Guardar como tipo, seleccione Libro de trabajo empaquetado de Tableau (\*.twbx).
    
    ![Opción para guardar el libro de trabajo como un libro de trabajo empaquetado de Tableau.](/tableau/current/es-es/public/desktop/es-es/Img/SendingPackagedWorkbook_Twbx1.png)
    
    Después de que se hayan creado la copia local y el extracto de la copia local, y de que el libro de trabajo empaquetado se haya guardado, puede enviar el libro de trabajo.

## Desempaquetar un archivo .twbx

Los libros de trabajo empaquetados pueden desempaquetarse.

En un equipo de Windows o macOS, renombre el archivo con una extensión .zip (por ejemplo, de myfile.twbx a myfile.zip) y haga doble clic en él.

Al desempaquetar un libro de trabajo, verá un archivo de libro de trabajo normal (.twb) junto con una carpeta que contiene las fuentes de datos e imágenes que se empaquetaron con el libro de trabajo.