---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f6b7b162990ee72cdbfdd4da67506524ca9a9f97696a717f97c8cfcecc1b0240
title: Archivo de texto
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_text.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_text.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 962617e5c33bbe3b876876f0e4eca11b6ed3fd2e160dc32ba1a25a282a4aa518
description: Connect Tableau to delimited text file data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Saltar al contenido principal](#main-content)

# Archivo de texto

En este artículo se describe cómo conectar Tableau a los datos de un archivo de texto y cómo configurar la fuente de datos. Tableau se conecta a archivos de texto delimitados (\*.txt, \*.csv, \*.tab, \*.tsv).

## Establecer la conexión y configurar la fuente de datos

1. Después de abrir Tableau, vaya a Conectar y haga clic en Archivo de texto.
2. Seleccione el archivo al que quiere conectarse y, a continuación, haga clic en Abrir.
    
    **NOTA:** a partir de Tableau 2020.2, las conexiones de Excel y texto heredadas ya no son compatibles. Consulte el documento [Legacy Connection Alternatives](https://community.tableau.com/s/question/0D54T00000CWdGaSAL/legacy-connection-alternatives) (Alternativas a las conexiones heredadas) en la Comunidad de Tableau para ver las alternativas a las conexiones heredadas.
3. En la página de la fuente de datos, haga lo siguiente:
    
    1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.El nombre predeterminado se genera automáticamente según el nombre de archivo.
    2. Haga clic en la pestaña de hoja para comenzar el análisis.
        
        Use SQL personalizado para conectarse a una consulta específica, en lugar de conectarse a toda la fuente de datos. Para obtener más información, consulte [Conectarse a una consulta de SQL personalizada](https://help.tableau.com/current/pro/desktop/es-es/customsql.htm).
        
        Nota: Para archivos de texto, el SQL personalizado solo está disponible al usar la conexión heredada o en libros de trabajo creados con versiones anteriores a Tableau Desktop 8.2.

### Ejemplo de fuente de datos de un archivo de texto

A continuación se muestra un ejemplo de fuente de datos de archivo de texto:

![Una tabla de texto con la Hoja 1 seleccionada y la opción Ir a la hoja de trabajo mostrada.](/tableau/current/es-es/pro/desktop/es-es/Img/example_text1.png)

## Configuración opcional

Puede establecer las opciones siguientes antes de crear la vista.

### Incorporar más datos

Incorpore más datos a la fuente de datos añadiendo otras tablas o conectándose a los datos de otra base de datos.

- **Añadir más datos desde el archivo actual:** desde el panel de la izquierda, arrastre más tablas al lienzo para combinar datos mediante una unión o combinación. Para obtener más información, consulte [Combinar datos](https://help.tableau.com/current/pro/desktop/es-es/joining_tables.htm) o [Unir los datos](https://help.tableau.com/current/pro/desktop/es-es/union.htm).
- **Añadir más datos de bases de datos diferentes:** en el panel de la izquierda, haga clic en Añadir, junto a Conexiones. Para obtener más información, consulte [Combinar datos](https://help.tableau.com/current/pro/desktop/es-es/joining_tables.htm).
    
    Si en el panel de la izquierda no figura un conector que desea, seleccione Datos > Nueva fuente de datos para añadir una fuente de datos nueva. Para obtener más información, consulte [Combinar datos](https://help.tableau.com/current/pro/desktop/es-es/multiple_connections.htm).

### Limpiar sus datos con el intérprete de datos

Si Tableau detecta que puede ayudar a optimizar la fuente de datos para el análisis, le solicitará que utilice el intérprete de datos. El intérprete de datos puede detectar subtablas que puede usar y eliminar formatos únicos que puedan causar problemas más adelante en el análisis. Para obtener más información, consulte [Limpiar datos de Excel, CSV, PDF y Hojas de cálculo de Google con el intérprete de datos](https://help.tableau.com/current/pro/desktop/es-es/data_interpreter.htm).

### Configurar las opciones del archivo de texto

En el lienzo, haga clic en la flecha desplegable de la tabla y seleccione si la primera fila contiene nombres de columna. Esta opción está seleccionada de forma predeterminada. También puede hacer que Tableau genere los nombres cuando se conecte. Estos nombres se pueden cambiar más adelante. También puede seleccionar Propiedades del archivo de texto para especificar lo siguiente:

- Seleccione el carácter que se usa para separar las columnas. Seleccione el carácter de la lista de caracteres o seleccione Otro para especificar un carácter personalizado.
- Seleccione el calificador de texto con el que se escriben los valores en el archivo de texto.
- Seleccione un conjunto de caracteres que describa la codificación de archivos de texto. Las codificaciones disponibles están basadas en el sistema operativo que utilice. Por ejemplo, en Windows, ANSI se muestra como windows-1252 y OEM como 437.
    
    **Nota:** En los libros de trabajo creados con versiones anteriores a Tableau Desktop 8.2 o que usen la conexión heredada, puede seleccionar ANSI, OEM, UTF-8, UTF-16 u Otro. Cuando seleccione Otro, deberá especificar el conjunto de caracteres en el campo de texto aprobado. Este valor se verificará cuando se intente la conexión.
- Seleccione la configuración regional con la que se debe analizar el archivo. Esta opción indica a Tableau qué separador de decimales y miles se debe usar.

### Revisar los datos, dinamizar, dividir y crear cálculos

Debajo del lienzo de la cuadrícula de datos, se muestran automáticamente las primeras 1000 filas de datos de la fuente de datos. Si añade o quita tablas, o si hace cambios en las condiciones de combinación, la cuadrícula de datos se actualiza con los cambios. También se puede realizar lo siguiente en la cuadrícula:

- Modificar el tipo de datos o la función geográfica de una columna haciendo clic en el icono de tipo de datos.
- Ocultar un campo haciendo clic en la flecha desplegable de la columna y seleccionando Ocultar.
- Cambiar el nombre de un campo haciendo doble clic en el nombre del campo.
- Restablecer un nombre de campo haciendo clic en la flecha desplegable de la columna y seleccionando Restablecer nombre.
- Ordenar los campos de la cuadrícula de datos y de la cuadrícula de metadatos seleccionando una opción de ordenación de la lista desplegable Ordenar campos.
- Ordenar las filas en la cuadrícula de datos haciendo clic en el botón de ordenación que hay junto al nombre de la columna.
- Usar campos dinámicos para transformar datos con un formato de tabulación cruzada en un formato en columnas. Esta opción solo está disponible para los tipos de conexiones no heredadas. Para obtener más información, consulte [Pivotar datos de columnas a filas](https://help.tableau.com/current/pro/desktop/es-es/pivot.htm).
- Dividir un campo de cadena en varios campos. Esta opción solo está disponible para los tipos de conexiones no heredadas. Para obtener más información, consulte [Dividir un campo en varios campos](https://help.tableau.com/current/pro/desktop/es-es/split.htm).
- Cree cálculos nuevos basados en campos presentes en la fuente de datos de Tableau. Haga clic en la flecha desplegable de la columna y seleccione Crear campo calculado.
- copie valores en la cuadrícula seleccionándolos y pulsando luego Ctrl+C (Comando-C en Mac). Como alternativa, para copiar valores en la cuadrícula de metadatos, seleccione los valores, haga clic con el botón derecho (Control+clic en un equipo Mac) y seleccione Copiar.

### Examinar la estructura de la fuente de datos y realizar tareas de mantenimiento

Utilice el área de metadatos para examinar la estructura general de la fuente de datos de Tableau y sus campos rápidamente. Si está trabajando con una fuente de datos especialmente grande, desde el área de metadatos puede realizar tareas comunes de administración de datos, como ocultar varios campos al mismo tiempo o cambiar el nombre de los campos o restablecerlos rápidamente.

### Conexión en tiempo real o utilización de un extracto

En la parte superior de la página Fuente de datos, seleccione Conexión en tiempo real o Extracto. Si elige crear un extracto, se mostrará el vínculo Editar. Haga clic en Editar para establecer filtros que definan el subconjunto de datos que quiera incluir en el extracto. Para obtener más información, consulte [Extraer los datos](https://help.tableau.com/current/pro/desktop/es-es/extracting_data.htm).

### Agregar filtros de la fuente de datos

En la parte superior de la página de la fuente de datos, haga clic en Añadir para añadir filtros de fuente de datos que controlen los datos que se incluyen en la fuente de datos y, por lo tanto, que restrinjan la visibilidad y el uso de los campos de la fuente de datos.

## Procedimientos recomendados

### Recopilar archivos en un directorio único

Recopile todos los archivos de texto relevantes para una conexión de varias tablas en un único directorio que contenga solamente dichos archivos, para que no haya ninguna posibilidad de que los usuarios seleccionen por error un archivo que no sea apropiado para la conexión.

### Consideraciones de tamaño y ancho de columna del archivo de texto

Si el archivo de texto contiene columnas de más de 254 caracteres de ancho, Tableau no puede usar estos campos para libros de trabajo creados con versiones anteriores a Tableau Desktop 8.2 o que usen la conexión heredada. Elimine las columnas, modifíquelas para que se ajusten a los 254 caracteres antes de conectarse con Tableau o actualice la fuente de datos de archivo de texto.

Los archivos de texto de gran tamaño no suelen ofrecer buen rendimiento como fuente de datos porque las consultas son lentas.

## Acerca de los archivos .ttde y .hyper

Cuando navegue por el directorio de su equipo, verá que hay archivos .ttde o .hyper. Al crear una fuente de datos de Tableau que se conecta a sus datos, Tableau crea un archivo .ttde o .hyper. Este archivo, también denominado "extracción de respaldo", se utiliza para mejorar la velocidad a la que se carga la fuente de datos en Tableau Desktop. Aunque las extracciones de respaldo contienen datos subyacentes y otros datos similares al extracto estándar de Tableau, se guardan con otro formato y no se pueden utilizar para recuperar los datos.

**Nota**: Los archivos .tde ya no son compatibles con las versiones de Tableau posteriores a la 2024.2. Todas las extracciones están ahora en formato .hyper.

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.