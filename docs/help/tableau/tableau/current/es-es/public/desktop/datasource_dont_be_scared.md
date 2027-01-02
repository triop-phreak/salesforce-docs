---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5a53518003600f3551222313ccbaf58d8c3027e9c04b0a1defbbab73975864ec
title: Las relaciones no deben asustarle
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/datasource_dont_be_scared.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/datasource_dont_be_scared.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 225f67cf976ddb51003d16285d5c00b50524491ba3e435b3c779f70c4194c0f6
description: Get comfortable with relationships that combine tables without flattening them into one table.
---
[Saltar al contenido principal](#main-content)

# Las relaciones no deben asustarle

Las nuevas funcionalidades de modelado de datos crean fuentes de datos flexibles basadas en relaciones.

Las relaciones combinan datos de tablas diferentes examinando qué columnas (campos) tienen en común esas tablas para reunir información de cada tabla en el análisis.

A diferencia de las uniones de filas o columnas, las relaciones forman una fuente de datos sin acoplar varias tablas en una sola tabla. Por esto, las fuentes de datos relacionadas saben de qué tabla procede cada campo. Esto significa que cada campo mantiene su contexto o nivel de detalle. Por lo tanto, las fuentes de datos relacionadas pueden controlar tablas con granularidad diferente sin problemas de duplicación o pérdida de datos.

En una fuente de datos relacionada, las uniones no se ajustan por adelantado. En lugar de combinar todos los datos (y tener que trabajar con todos los datos independientemente de lo que requiera cada visualización), solo se combinan los datos relevantes, por hoja y según sea necesario. A medida que arrastra y suelta, Tableau evalúa las relaciones de los campos y tablas relevantes. Estas relaciones se usan para escribir consultas con los tipos correctos de combinación, agregaciones y control de valores nulos.

Puede pensar en cómo encajan los datos y qué preguntas desea responder, en lugar de cómo combinar los datos o compensar los artefactos de la fuente de datos.

Las relaciones no reemplazan las formas anteriores de combinar datos: uniones de filas, uniones de columnas y combinaciones. Más bien, las relaciones son una forma nueva y flexible de reunir datos de varias fuentes. Los métodos existentes no desaparecen y siguen siendo útiles en escenarios específicos.

**Nota:** Para obtener información relacionada con el modo en el que funcionan las consultas de relaciones, consulte estas publicaciones del blog de Tableau:

- [Relaciones, parte 1: introducción al nuevo modelado de datos en Tableau](https://www.tableau.com/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)
- [Relaciones, parte 2: consejos y trucos](https://www.tableau.com/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [Relaciones, parte 3: hacer preguntas en varias tablas relacionadas](https://www.tableau.com/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

Vea también podcasts de vídeo sobre relaciones de [Action Analytics](https://action-analytics.com/library/), como [Why did Tableau Invent Relationships?](https://action-analytics.com/ep-1-why-did-tableau-invent-relationships/) Haga clic en "Video Podcast" en [Library](https://action-analytics.com/library/) para ver más.

## Usar relaciones

En este tema se describe la creación de una fuente de datos relacionada cómo usar una para el análisis. Si desea seguir, puede [descargar el conjunto de datos de Librería](https://help.tableau.com/current/pro/desktop/es-es/bookshop_data.htm). Seleccione Bookshop.xlsx para que los datos sin procesar comiencen desde cero o MinimalBookshop.tdsx para empezar con los conceptos básicos de una fuente de datos relacionada configurada para usted.

**Nota:** Las relaciones se pueden utilizar en Tableau 2020.2 y versiones posteriores.

### Vídeo: Datos migrados

Si abre un libro de trabajo existente desde la versión 2020.1 o anteriores de Tableau en Tableau 2020.2 o posteriores, la pestaña de la fuente de datos podría mostrar una tabla Datos migrados.

Hay varios vídeos insertados en este tema. Para su comodidad, se proporciona una transcripción en la sección desplegable debajo de cada vídeo.

Transcripción de vídeo de datos migrados

En un libro de trabajo creado antes de que las relaciones estuvieran disponibles (antes de la versión 2020.2), la fuente de datos puede tener un aspecto diferente. Si había tablas con uniones de filas o columnas, aparecerán como una única tabla lógica denominada Datos migrados. Haga doble clic para ver las tablas subyacentes: siguen ahí y el análisis se comportará según lo esperado.

Tenga en cuenta que cuando solo utiliza la tabla Datos migrados, el panel Datos se comporta igual que en las versiones anteriores de Tableau Desktop.

Incluso puede relacionar nuevas tablas con la tabla Datos migrados directamente para ampliar el modelo de datos.

Una vez que haya agregado relaciones al modelo de datos, el panel Datos se actualiza al nuevo diseño, con dimensiones y medidas mantenidas dentro de cada tabla, y la tabla Datos migrados se muestra como una única tabla combinada.

### Vídeo: Opciones de rendimiento

**Nota**: la interfaz para editar relaciones que se muestra en este vídeo difiere ligeramente de la versión actual, pero tiene la misma funcionalidad.

Transcripción del vídeo Opciones de rendimiento

Para cualquier relación, hay opciones de rendimiento, así como campos relacionados. Tableau elige automáticamente valores predeterminados seguros para estas opciones. Sin embargo, si está seguro de las características de los datos, cambiar estas opciones puede proporcionar a Tableau más información sobre cómo configurar mejor las uniones automáticas durante el análisis. Establecer las opciones de cardinalidad e integridad referencial proporciona a Tableau más información sobre cómo optimizar las consultas.

#### Cardinalidad

La cardinalidad indica si los registros de campo de vinculación son únicos o no. Si varios libros pueden tener el mismo autor, pero cada autor aparece una sola vez en la tabla de autor, la cardinalidad de AuthID sería Varios para libros y Uno para autor entre esas dos tablas. Esta configuración afecta a la forma en que Tableau gestiona la agregación antes o después de la unión.

#### Integridad referencial

La integridad referencial indica si se garantiza o no que un registro de una tabla tenga una relación en otra tabla. Si cada libro tiene un autor, Libro tiene integridad referencial para Autor. Si no todos los autores tienen un libro, el autor no tiene integridad referencial para Libro. Esta configuración afecta a la forma en que Tableau elige un tipo de unión y gestiona los registros no coincidentes.

Para obtener más información, consulte [Cardinalidad e integridad referencial](https://help.tableau.com/current/public/desktop/es-es/cardinality_and_ri.htm).

## Ejemplo: Datos de librería

Haremos un análisis con esta fuente de datos en un momento, hablemos primero un poco de los datos.

El conjunto de datos trata libros (ficticios) y es importante tener en cuenta la distinción entre un libro y una edición. Un libro es la obra conceptual en sí, con atributos como el título, el autor y el género. También hay ediciones de un libro, con atributos como un precio y un formato (tapa dura o tapa blanda), que se identifican con un ISBN. Una edición de un libro tiene un editor y un recuento de páginas, mientras que un libro puede haber ganado un premio o pertenecer a una serie.

Puede seguir estas instrucciones descargando [MinimalBookshop.tdsx](https://help.tableau.com/samples/en-us/bookshop/MinimalBookshop.tdsx), o construir el modelo usted mismo con el archivo [Bookshop.xlsx](https://help.tableau.com/samples/en-us/bookshop/Bookshop.xlsx). Tenga en cuenta que puede ocultar muchos de los campos de ID una vez que se combinan las tablas.

![Un esquema de base de datos para datos de libros.](/tableau/current/es-es/public/desktop/es-es/Img/Bookshop_schema.png)

### Vídeo: Trabajar con varias tablas

**Nota**: la interfaz para editar relaciones que se muestra en este vídeo difiere ligeramente de la versión actual, pero tiene la misma funcionalidad.

Transcripción del vídeo Trabajar con varias tablas

### La página Fuente de datos

Antes de ir a la pestaña de una hoja, observe que la vista de cuadrícula de datos, a continuación, muestra solo los campos de una tabla cada vez. Si hacemos clic en otra tabla, veremos los datos que contiene. No hay una vista general porque los datos relacionados no se agrupan hasta que se usan en un análisis. Por ahora, los datos permanecen en cada tabla y, por lo tanto, se muestran por tabla.

Si hacemos clic en una tabla con una unión de filas o columnas subyacente, vemos que los datos combinados, con los valores NULL que puedan implicar.

### El panel Datos

Al hacer clic en una hoja, puede observar que el panel Datos tiene un aspecto diferente al de las versiones anteriores de Tableau. En lugar de la organización principal de dimensiones y medidas, ahora se centra en las tablas. Cada tabla tiene su propio desglose para dimensiones y medidas, indicado por esta línea. Es posible seguir agrupando por carpetas en su lugar, si lo desea.

### Número de registros y recuento

Tampoco hay ningún campo **Número de registros**. Esto se debe a que el concepto de Número de registros ha cambiado. No hay un solo número de registros para la fuente de datos. Cada tabla tiene un campo **Recuento**, que se puede considerar como un número local de registros para esa tabla.

Para tener una idea del número de registros para varias tablas al mismo tiempo, puede usar Nombres de medida y Valores de medida o seleccionar varios campos de recuento y usar Mostrarme para crear una visualización.

### Vídeo: Cálculos básicos

Transcripción del vídeo Cálculos básicos

Hay algunos cálculos que podemos hacer para que este conjunto de datos sea un poco más fácil de usar. En primer lugar, podemos crear un cálculo para el nombre completo del autor que reúne el nombre y el apellido. Crearemos un cálculo llamado **Nombre del autor** que es simplemente el nombre, un espacio y el apellido. Tenga en cuenta que este cálculo permanece en la tabla Autor porque utiliza campos solo de esa tabla.

\[First Name\] + " " + \[Last Name\]

Cuando realizamos una venta, el importe de venta es una combinación del precio (fijado por el editor y específico de la edición o el ISBN) y cualquier descuento en el momento de la venta. Así que el cálculo **Importe de ventas** será el precio por uno menos el descuento. Tenga en cuenta que estamos usando la función ZN (o Zero Null) para gestionar las ventas sin descuentos para que no obtengamos valores nulos. Este cálculo va al área compartida en la parte inferior del panel Datos, ya que usa campos de varias tablas. Los cálculos agregados también irán a la parte inferior del panel Datos.

\[Price\] \* (1-ZN(\[Discount\]))

### Vídeo: Conjuntos y grupos

Transcripción del vídeo Conjuntos y grupos

Crearemos un conjunto para que los libros identifiquen si pertenecen a una serie. En el tabla Libro, haga clic con el botón derecho en Título y seleccione Crear > Conjunto. Lo llamaremos **De una serie**. En la pestaña **Condición**, seleccione **Por campo** con **Nombre de serie**, **Recuento**, como >= 1.

En la tabla Edición, el campo Formato es bastante detallado, incluye datos de la versión de tapa blanda comercial. A veces ese detalle es útil, pero a veces queremos generalizar entre tapa dura y tapa blanda. Haga clic con el botón derecho en el campo **Formato** en el panel Datos y seleccione Crear > Grupo. Lo llamaremos **Cubierta**. Pulse Control y haga clic para seleccionar todo excepto Tapa dura y, a continuación, haga clic en **Agrupar**. El nombre del grupo se resalta automáticamente y podemos llamarlo **Tapa blanda**.

Al igual que con el cálculo de nombre de autor, estos elementos que acabamos de crear son relevantes dentro de una sola tabla y, por lo tanto, permanecen dentro de esas tablas en el panel Datos.

## Analizar datos relacionados

Vamos a hacer una comparación del aspecto del análisis entre las relaciones y las uniones. Le recomendamos que descargue el [libro de trabajo complementario](https://help.tableau.com/samples/en-us/bookshop/dontbescaredq2.twbx) en lugar de continuar con su propia fuente de datos anterior.

### Pregunta: Para autores con libros de una serie o saga, ¿quién tiene más eventos de gira de libros?

### Vídeo: Trabajar con diferentes niveles de detalles

Transcripción del vídeo

Veamos con qué autores trabajaremos. Con la fuente de datos relacionada, llevaremos **Nombre de autor** y **Nombre de serie** a Filas.

Dado que las fuentes de datos relacionadas reducen los datos no coincidentes en tablas que solo contienen dimensiones, nos centramos en los datos que son relevantes para nosotros. Podemos ver que hay siete autores, dos de los cuales han escrito para dos series. Si no desea ver solo los valores coincidentes, puede restaurar esos valores no coincidentes (que se parece más al comportamiento heredado) desde el menú Análisis > Diseño de tabla y marcando Mostrar filas vacías.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 690px;"><col style="width: 50%;"></colgroup><tbody><tr><td style="font-weight: bold;">Relacionada</td><td style="font-weight: bold;">Unida</td></tr><tr><td><p>Utilizar la fuente de datos relacionada:</p><ol><li value="1">Lleve el conjunto <b>En una serie</b> de la tabla Libro al estante Filtros. El valor predeterminado es filtrar solo a los miembros del conjunto.</li><li value="2">Lleve <b>Nombre del autor</b> a Filas.</li><li value="3">Lleve <b>Eventos de gira del libro</b> a Columnas.</li></ol></td><td><p>Usar la fuente de datos unida:</p><ol><li value="1">Lleve el conjunto <b>En una serie</b> al estante Filtro.</li><li value="2">Lleve <b>Nombre del autor</b> a Filas.</li><li value="3">Lleve <b>Eventos de gira del libro</b> a Columnas.</li></ol><p>Nuestros números no parecen los correctos.</p></td></tr></tbody></table>

Para los datos unidos, sabemos que hay una duplicación debida a la unión y también sabemos que algunos autores abarcan diferentes series. Debido a esto, no podemos simplemente cambiar la agregación a, por ejemplo, MIN o MAX, porque perderíamos información para los autores con obras en varias series.

Lo que realmente queremos es el número de eventos por serie, visualizados por autor. Este es un caso clásico para expresiones de nivel de detalle (LOD). Crearemos un cálculo **Eventos de serie**:

{FIXED \[Series Name\] : MIN (\[Book Tour Events\])}

Tenga en cuenta que MIN debe controlar la duplicación de eventos para una sola serie.

Ahora, si llevamos este nuevo campo a Columnas en lugar del campo de eventos original, obtendremos los valores correctos.

Para los datos relacionados, no necesitábamos hacer nada de eso. Las relaciones son lo suficientemente inteligentes como para comprender el nivel de detalle nativo y la forma en que la tabla Autor se relaciona a través de las tablas Libro e Info a través de la tabla Series, y para unir y agregar correctamente la medida Eventos al Nombre del autor, todo ello sin tener que escribir cálculos de nivel de detalle.

Así que no tenga miedo de relacionar sus datos. Pruébalo. Puede [descargar los datos de Librería](https://help.tableau.com/current/pro/desktop/es-es/bookshop_data.htm) o utilizar algunos de los suyos. Intente filtrar, usar cálculos de tablas, crear una variedad de tipos de gráficos, configurar opciones de rendimiento e insertar relaciones en la medida de lo posible.

### Consejos para trabajar con datos relacionados

- [Ver datos subyacentes](https://help.tableau.com/current/public/desktop/es-es/inspectdata_viewdata.htm) a menudo para comprobar qué datos representa una marca.
- Si no necesita crear una unión, aunque hay [razones](https://help.tableau.com/current/pro/desktop/es-es/relate_tables.htm#features-of-different-options-for-combining-data-relationships-joins-and-blends) por las que podría necesitarlo, usar una relación le dará una mayor flexibilidad.
- Si no desea ver solo los valores coincidentes, puede restaurar esos valores no coincidentes en el menú Análisis > Diseño de tabla > Mostrar filas vacías.

## Recursos relacionados

¿Listo para abordar los cálculos con las relaciones? Consulte [Los cálculos en las relaciones no deben asustarle](https://help.tableau.com/current/public/desktop/es-es/datasource_dont_be_scared_calcs.htm).

¿Quiere seguir explorando cómo hacer análisis complejos con relaciones? Consulte [Las relaciones más profundas no deben asustarle](https://help.tableau.com/current/public/desktop/es-es/datasource_dont_be_scared_deeper.htm).

Para obtener más información sobre los fundamentos técnicos de las relaciones directamente de la mano del equipo de gestión de productos, consulte la serie sobre relaciones en el blog de Tableau.

- [Relaciones, parte 1: introducción al nuevo modelado de datos en Tableau](https://www.tableau.com/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)
- [Relaciones, parte 2: consejos y trucos](https://www.tableau.com/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [Relaciones, parte 3: hacer preguntas en varias tablas relacionadas](https://www.tableau.com/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

Vea también podcasts de vídeo sobre relaciones de [Action Analytics](https://action-analytics.com/library/), como [Why did Tableau Invent Relationships?](https://action-analytics.com/ep-1-why-did-tableau-invent-relationships/) Haga clic en "Video Podcast" en [Library](https://action-analytics.com/library/) para ver más.

## Otros artículos de esta sección