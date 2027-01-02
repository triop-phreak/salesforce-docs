---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c5dcac62f58fd4a97be5bc0d6d2002c696b5a84819f312b1f288996c0fcc0f9
title: El conjunto de datos Librería
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/bookshop_data.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/bookshop_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 79c89b07ae06577ad58ca0b834d687e3daf0cac5876535347412e56ce3fbc06e
description: Download the Bookshop sample dataset and data dictionary to learn about relationships in Tableau.
---
[Saltar al contenido principal](#main-content)

# El conjunto de datos Librería

El conjunto de datos Librería se creó en Tableau Desktop 2020.2 para mostrar las relaciones: las nuevas funcionalidades de modelado de datos para combinar datos.

## Descargar los archivos

Puede descargar los datos sin procesar y empezar desde cero creando su propio modelo de datos. También puede descargar una de las fuentes de datos prediseñadas para ir directamente al análisis con las relaciones.

- Datos sin procesar (xlsx)
    - [Bookshop.xlsx](https://help.tableau.com/samples/en-us/bookshop/Bookshop.xlsx): datos sin procesar en un archivo .xlsx
    - [BookshopLibraries.xlsx](https://help.tableau.com/samples/en-us/bookshop/BookshopLibraries.xlsx): tablas de biblioteca adicionales que introducen relaciones de varios a varios (solo contiene las tablas de biblioteca adicionales)
- Archivos de fuente de datos empaquetada (tdsx)
    - [Bookshop.tdsx](https://help.tableau.com/samples/en-us/bookshop/Bookshop.tdsx): archivo .tdsx empaquetado con la fuente de datos relacionada actual y algunas personalizaciones de metadatos agregadas
    - [MinimalBookshop.tdsx](https://help.tableau.com/samples/en-us/bookshop/MinimalBookshop.tdsx): las mismas tablas que Bookshop.tdsx pero sin metadatos ni limpieza
    - [Bookshop\_libraries.tdsx](https://help.tableau.com/samples/en-us/bookshop/bookshop_libraries.tdsx): un archivo .tdsx empaquetado que agrega las tablas de biblioteca a Bookshop.tdsx (incluye todas las tablas).

_Para conectarse a un .tdsx descargado_

1. Abra Tableau Desktop.
2. En el panel Conectar de la izquierda, seleccione la opción **Más...** bajo el encabezado **A un archivo**.
3. Vaya a la carpeta donde descargó el .tdsx y haga doble clic en el archivo (o selecciónelo y, a continuación, haga clic en Abrir).

## Acerca del conjunto de datos

Librería consta de 13 tablas relacionadas de esta manera:

![Un esquema de base de datos para datos de libros.](/tableau/current/es-es/public/desktop/es-es/Img/Bookshop_schema.png)

**Nota:** Un concepto esencial para este conjunto de datos es la idea de un _libro_ frente a una _edición_. Un libro es un concepto con atributos como autor, título y género. Una edición es una versión física del libro, con atributos como el formato (tapa dura, tapa blanda), la fecha de publicación y el recuento de páginas.

### Diccionario de datos

Algunos campos pueden necesitar una pequeña explicación.

- El campo **Calificación** de la tabla Calificaciones está en una escala de 1-5, con 5 como el valor más alto.
- El campo **Formato** es un desglose detallado del formato. Todo lo que no sea "Tapa dura" podría considerarse "Tapa blanda".
- El **ISBN** es el número de libro estándar internacional y es un identificador único de 13 dígitos dado a cada edición de un libro. El ISBN aparece en el código de barras y está vinculado al precio.
- Los campos **ItemID** y **OrderID** son jerárquicos. Un pedido puede contener varios artículos.
- El campo **Comentario del personal** contiene resúmenes y reseñas de algunos de los libros.

### Si crea su propia fuente de datos

1. Las tablas **Editor** y **Ventas** deben estar relacionadas con la tabla **Edición**.
2. Las tablas **Libro** e **Información** pueden relacionarse o unirse, pero debe hacerse en el cálculo `BookID = [BookID1]+[BookID2]`.
    - Conviene hacer una unión interna.
    - La tabla **Serie** solo se puede utilizar una vez que la tabla Info forma parte de la fuente de datos.

- _opcional:_

1. Recomendamos cambiar el nombre de la tabla lógica de Libro unida a Info “Libro” o algo similar.
2. Las cuatro tablas de Ventas se pueden analizar de forma independiente, pero si están unidas, recomendamos cambiar el nombre de la unión a “Ventas” o algo similar.
3. La mayoría de los campos utilizados para formar relaciones no son necesarios para el análisis y se pueden ocultar una vez que se ha creado el modelo de datos

- Cualquier campo que termine con ID se puede ocultar. (Como ReviewID y ReviewerID de Calificación o ItemID y OrderID de Ventas).
- ISBN debe mantenerse, idealmente desde la tabla Edición, como identificador de cada edición. El campo ISBN de la tabla Ventas unida se puede ocultar.
- El campo Título de la tabla Premios se puede ocultar.
- Los campos de hoja y tabla de la unión tampoco contienen información única y se pueden ocultar.

5. Para simplificar el modelo de datos, las tablas principales son **Libro**, **Autor** y **Edición**. Las tablas más fáciles de dejar fuera con un impacto mínimo son **Compras finalizadas** y **Valoraciones,** seguidas de **Premios**, **Publicador**, **Ventas** o **Info** y **Series**.

## Librerías

El archivo BookshopLibraries.xlsx presenta nuevas tablas alrededor de las bibliotecas con el fin de admitir relaciones de varios a varios. La tabla Catálogo se relaciona con la tabla Edición de ISBN. La tabla Perfiles de biblioteca se relaciona con la tabla Catálogo como una relación de varios a varios (n:n) en el ID de biblioteca.

![](/tableau/current/es-es/public/desktop/es-es/Img/bookshop_libraries_schema.png)

### Diccionario de datos

Perfil de la biblioteca

- El campo **Biblioteca** es el nombre de la biblioteca.
- El campo **ID de biblioteca** es un ID que también se utiliza en la tabla Catálogo.
- El campo **Miembro del consorcio** es un campo de tipo sí/no que indica si la biblioteca forma parte de una red más grande de bibliotecas que ofrecen préstamos entre bibliotecas y comparten otros servicios.
- El campo **Privado** es un campo de tipo sí/no que indica si se trata de una biblioteca solo para miembros o una institución pública.
- El **tipo de personal** y el **número de personal** describen conjuntamente cuántos bibliotecarios, asistentes de biblioteca y técnicos de biblioteca trabajan en cada biblioteca.

Catálogo

- El **ID de préstamo** es un identificador único que resulta de la combinación del ISBN y la biblioteca, y que se utiliza para realizar un seguimiento del **Número de copias** que tiene una biblioteca. Por ejemplo, si la biblioteca "Idle Hour Library" tiene dos copias en papel y una copia en tapa dura de un título, habrá dos IDs de préstamo.
- El campo **ID de biblioteca** es un ID que también se utiliza en la tabla Perfil de biblioteca.

Estructura de la tabla Perfil de biblioteca

La tabla Perfil de biblioteca se formateó originalmente como una tabla dinámica deshecha con una columna para cada tipo de personal:

<table class="table--plain" style="width: 100%;"><colgroup><col><col><col><col><col><col><col></colgroup><tbody><tr><td>Biblioteca</td><td>ID de biblioteca</td><td>Miembro del consorcio</td><td>Privado</td><td>Bibliotecarios</td><td>Técnicos de biblioteca</td><td>Asistentes de biblioteca</td></tr><tr><td><p>Idle Hour Library</p></td><td>L-IHL</td><td>Sí</td><td>No</td><td>53</td><td>61</td><td>16</td></tr><tr><td><p>The Bibliophile’s Shelves</p></td><td>L-BS</td><td>Sí</td><td>Sí</td><td>4</td><td>3</td><td>0</td></tr><tr><td><p>Armchair Athanaeum</p></td><td>L-AA</td><td>No</td><td>Sí</td><td>6</td><td>0</td><td>0</td></tr><tr><td>Old Friend Library</td><td>L-OFL</td><td>Sí</td><td>No</td><td>3</td><td>5</td><td>17</td></tr><tr><td>Bide Awhile</td><td>L-BA</td><td>Sí</td><td>No</td><td>9</td><td>20</td><td>6</td></tr><tr><td>IndieUnBound</td><td>L-IUB</td><td>Sí</td><td>No</td><td>7</td><td>2</td><td>47</td></tr><tr><td><p>Page Station Book Exchange</p></td><td>L-PS</td><td>No</td><td>Sí</td><td>3</td><td>1</td><td>4</td></tr></tbody></table>

Se creó una tabla dinámica para las columnas Bibliotecarios, Técnicos de biblioteca y Asistentes de biblioteca. El formato final tiene una columna para Tipo de personal y otra para Número de personal. Sin embargo, esto significa que hay más de una fila en cada biblioteca. Por lo tanto, los valores de ID de biblioteca no son únicos y la versión dinámica de la tabla debe estar relacionada de varios a varios con la tabla Catálogo.

Aunque esto tiene la ventaja de permitir una relación de varios a uno entre Catálogo y Perfil, no es una estructura ideal para el [análisis de datos](https://help.tableau.com/current/pro/desktop/es-es/data_structure_for_analysis.htm).

## Explorar

Este conjunto de datos, aunque ficticio, admite varios escenarios analíticos y permite explorar en profundidad. Algunas sugerencias incluyen:

- ¿Qué libros son los más populares? ¿El menos popular? ¿Se basa en ventas, opiniones, pagos u otra métrica?
- ¿Quién fue el autor más joven en debutar? ¿Quién fue el más mayor?
- ¿Algunas editoriales parecen especializarse de alguna manera?
- ¿Cuál fue el tiempo más largo entre ediciones del mismo libro?
- ¿Existen tendencias estacionales de ventas? ¿Qué hay de las finalizaciones de compra? ¿Hay títulos o géneros que tengan fluctuaciones estacionales?
- ¿Hay alguna correlación entre las compras finalizadas, el tamaño de las tiradas de impresión, las calificaciones y reseñas de los libros y el volumen de ventas?
- ¿Los autores que pasan más tiempo escribiendo tienen los libros más exitosos? ¿Tienen el recuento de páginas más alto?
- ¿Cuándo se publican la mayoría de los libros? ¿Hay alguna anomalía?
- ¿Hay alguna tendencia de género, formato y precio?
- ¿Qué tipo de distribuciones tienen las calificaciones? ¿Esas distribuciones varían según el libro? ¿Por género? ¿Parecen alinearse con los premios?
- ¿Cómo calcularía el precio de venta, dado que a veces, pero no siempre, se da un descuento en el momento de la venta?
- ¿Las ventas se aproximan al principio de Pareto?
- ¿Hay algún patrón en los descuentos?
- ¿Alguna tabla en particular parece tener datos sucios?

Huevos de pascua del conjunto de datos Librería

- _Etaoin Shrdlu_ es una referencia a las linotipias. _Palimpsest_ es una referencia de fabricación de manuscritos.
- Los nombres de los autores se derivaron de una lista de autores estadounidenses famosos con sus nombres y apellidos.
- Las fechas de publicación de hoy suelen ser los martes. Esto se reflejó en los datos, que suponen que este estándar de la industria se mantiene hasta el año 2178.
- Un libro no tiene reseñas, compras finalizadas ni ventas.
- Los datos de compras finalizadas se basan en datos reales de la librería, con los identificadores BookID asignados a títulos, por lo que las tendencias de compras finalizadas son reales.
- Los datos de calificaciones se basan en los datos reales de calificación de libros, con identificadores BookID asignados a títulos, por lo que la distribución de las calificaciones de un libro determinado es real.
- La proporción de ventas de un solo libro frente a varios libros se basa en datos del mundo real de una librería independiente.
- Los datos de ventas con completamente inventados, pero se basan en las tendencias reales estacionales y de lunes a viernes para una ciudad con una economía basada en el turismo (proporcionalmente por mes y día de la semana y para las vacaciones de primavera y las vacaciones de invierno). 
    - Las ventas aumentan en fines de semana largos y vacaciones de primavera.
    - Las ventas son mucho más altas los fines de semana y alcanzan su nivel más bajo los martes y jueves.
    - La temporada alta es el verano, entre el 4 de julio y el Día del Trabajo en EE. UU.
    - Las ventas aumentan inmediatamente después del Día de Acción de Gracias y en las semanas previas a Navidad.
- Los ISBN del conjunto de datos son ficticios pero se construyen siguiendo los principios ISBN-13:
    - EAN: 989 (no se usa)
    - Número de grupo: 28
    - Elemento del registrador del editor: longitud variable (2-4 dígitos)
    - Elemento de título, longitud variable (3-5 dígitos, dependiendo de la longitud del elemento de registro)
    - Dígito de verificación, creado con el cálculo aritmético modular de dígitos de verificación ISBN-13
- Uno de los desarrolladores que trabajan en esta funcionalidad sugirió un libro sin ediciones, y el título _The Deep Grey_ , por lo que su BookID termina con los últimos tres dígitos de su número de teléfono de trabajo.
- Hay un error (intencional) en la tabla Edición, donde dos ediciones de BookID PA169 tienen la etiqueta Palimpsest Printing, pero el ISBN indica que en realidad fue Etaoin Shrdlu Press quien las imprimió.

La persona que creó este conjunto de datos se divirtió demasiado haciéndolo y claramente tiene una profunda obsesión con los libros. Espera que disfrute del conjunto de datos y que le ayude a apreciar la potencia, la elegancia y la belleza de las relaciones en Tableau.