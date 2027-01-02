---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b1f316064c420fbb2de92885b195db64bff38db12b4052e1cc680f8fc2f3cfb9
title: Diferencias entre relaciones y uniones
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/datasource_relationships_learnmorepage.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/datasource_relationships_learnmorepage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 98ed67d65fbff667ec56d4e36521959f548bcb20583b209b1eb313666ecd4339
description: Understand how relationships differ from joins and when each is appropriate.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Diferencias entre relaciones y uniones

Las relaciones son una forma dinámica y flexible de combinar datos de varias tablas para su análisis. No es necesario definir tipos de unión para las relaciones, por lo que no verá un diagrama de Venn cuando las cree.

Piense en una relación como un contrato entre dos tablas. Al crear una visualización con campos de estas tablas, Tableau recopila sus datos con ese contrato para crear una consulta con las uniones de columnas adecuadas.

- **No hay tipo de unión inicial**. Solo tiene que seleccionar los campos coincidentes para definir una relación ([sin tipos de unión](#WhereAreJoins)). Tableau primero intenta crear la relación en función de las restricciones clave existentes y los nombres de campo coincidentes. A continuación, puede comprobar los campos para asegurarse de que son los que desea usar, o agregar más pares de campos para definir mejor cómo se deben relacionar las tablas.
- **Automáticas y basadas en el contexto**. Las relaciones difieren de las uniones en cuanto al tiempo y al contexto del análisis. Tableau selecciona automáticamente los tipos de unión en función de los campos que se utilizan en la visualización. Durante el análisis, Tableau ajusta los tipos de unión de forma inteligente y conserva el nivel de detalle original de los datos. Puede ver agregaciones en el nivel de detalle de los campos de la visualización en lugar de tener que pensar en las uniones subyacentes. No es necesario utilizar expresiones LOD como FIXED para deduplicar datos en tablas relacionadas.
- **Flexible**. Las relaciones pueden ser de varios a varios y admiten uniones externas completas. Cuando se combinan tablas mediante relaciones, es como crear una fuente de datos personalizada y flexible para cada visualización, todo en una misma fuente de datos para el libro de trabajo. Dado que Tableau solo consulta las tablas que se necesitan en función de los campos y filtros de una visualización, puede crear una fuente de datos que se pueda utilizar para una variedad de flujos analíticos.

Para obtener más información, consulte [Relacione sus datos](https://help.tableau.com/current/pro/desktop/es-es/relate_tables.htm) y [Las relaciones no deben asustarle](https://help.tableau.com/current/pro/desktop/es-es/datasource_dont_be_scared.htm).

> [!TIP]
> 
> Las uniones siguen siendo una buena opción para combinar sus datos. Haga doble clic en una tabla lógica para ir al lienzo de unión. Para obtener más información, consulte [¿Qué ha pasado con las uniones?](#WhereAreJoins)

**Vea un vídeo informativo**: para ver una introducción al uso de relaciones en Tableau, consulte este vídeo de 5 minutos.

**Nota**: la interfaz para editar relaciones que se muestra en este vídeo puede diferir ligeramente de la versión actual, pero tiene la misma funcionalidad.

Vea también podcasts de vídeo sobre relaciones de [Action Analytics](https://action-analytics.com/library/), como [Why did Tableau Invent Relationships?](https://action-analytics.com/ep-1-why-did-tableau-invent-relationships/) Haga clic en "Video Podcast" en [Library](https://action-analytics.com/library/) para ver más.

Para obtener información relacionada con el modo en el que funcionan las consultas de relaciones, consulte estas publicaciones del blog de Tableau:

- [Relaciones, parte 1: introducción al nuevo modelado de datos en Tableau](https://www.tableau.com/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)
- [Relaciones, parte 2: consejos y trucos](https://www.tableau.com/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [Relaciones, parte 3: hacer preguntas en varias tablas relacionadas](https://www.tableau.com/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

## Características de las relaciones y uniones

Las relaciones son una forma dinámica y flexible de combinar datos de varias tablas para su análisis. Recomendamos usar las relaciones como primer método para combinar los datos, ya que hace que la preparación y el análisis de datos sean más fáciles e intuitivos. [Utilice uniones solo cuando lo necesite](https://help.tableau.com/current/pro/desktop/es-es/datasource_datamodel_faq.htm#can-i-use-joins-between-logical-tables).

Estas son algunas ventajas de usar relaciones para combinar tablas:

- Facilite la definición, el cambio y la reutilización de la fuente de datos.
- Facilite el análisis de datos en varias tablas con el nivel de detalle (LOD) correcto.
- No es necesario el uso de expresiones LOD o cálculos LOD para el análisis en diferentes niveles de detalle.
- Solo se consultan datos de tablas con campos utilizados en la visualización actual.

### Relaciones

- Se muestran como hilos flexibles entre las tablas lógicas
- Requiere que seleccione los campos que coincidan entre dos tablas lógicas
- No es necesario que seleccione tipos de unión
- Haga que todos los datos de fila y columna de tablas relacionadas puedan estar disponibles en la fuente de datos
- Conserve el nivel de detalle de cada tabla en la fuente de datos y durante el análisis
- Se crean dominios independientes con múltiples niveles de detalle. Las tablas no se combinan en la fuente de datos.
- Durante el análisis, cree automáticamente las uniones adecuadas, en función de los campos en uso.
- No duplique valores agregados (cuando las opciones de rendimiento se establecen en varios a varios)
- Conserve valores de medida no coincidentes (cuando las opciones de rendimiento se establecen en Algunos registros coinciden)

### Uniones

Las uniones son una forma más estática de combinar datos. Las uniones deben definirse entre tablas físicas por adelantado, antes del análisis, y no se pueden cambiar sin afectar a todas las hojas que utilizan esa fuente de datos. Las tablas combinadas siempre se combinan en una sola tabla. Como resultado, a veces a los datos unidos no tienen los valores no coincidentes o se duplican los valores agregados.

- Se muestran con iconos de diagrama de Venn entre tablas físicas
- Se necesita que se especifiquen los tipos de unión y las cláusulas de unión
- Las tablas físicas unidas se combinan en una única tabla lógica con una combinación fija de datos
- Puede soltar valores de medida no coincidentes
- Puede provocar la duplicación de valores agregados si los campos están en diferentes niveles de detalle
- Se admiten situaciones que requieren una sola tabla de datos, como filtros de extracción y agregaciones.

## Requisitos para usar relaciones

- Al relacionar las tablas, los campos que definan las relaciones deben tener el mismo tipo de datos. Cambiar el tipo de datos en la página de fuente de datos no cambia este requisito. Tableau seguirá utilizando el tipo de datos de la base de datos subyacente para las consultas.
- No puede definir relaciones basadas en campos geográficos.
- Las relaciones circulares no se admiten en el modelo de datos.
- No puede definir relaciones entre fuentes de datos publicadas.

### Factores que limitan las ventajas del uso de tablas relacionadas

- Los datos sucios de las tablas (es decir, tablas que no se crearon teniendo en cuenta un modelo bien estructurado y que contienen una combinación de medidas y dimensiones en varias tablas) pueden hacer que el análisis de varias tablas sea más complejo.
- El uso de filtros de fuentes de datos limitará la capacidad de Tableau para realizar la separación de uniones en los datos. "Separación de uniones" es un término que explica la forma en que Tableau simplifica las consultas mediante la eliminación de uniones innecesarias.
- Tablas con una gran cantidad de valores no coincidentes entre relaciones.
- En las versiones 2020.2 hasta la 2024.1: Relación de varias tablas de hechos con varias tablas de dimensiones (intentando modelar dimensiones compartidas o compatibles). En la versión 2024.2 y posteriores, puede utilizar relaciones multifactor para abordar estos casos. Para obtener más información, consulte [Análisis multivariante con relaciones.](https://help.tableau.com/current/pro/desktop/es-es/datasource_datamodel.htm#multifact-analysis) y [Acerca de los modelos de datos de relaciones multivariante](https://help.tableau.com/current/pro/desktop/es-es/datasource_mfr_multiple_base_tables.htm).

## ¿Qué ha pasado con las uniones?

Todavía se pueden especificar uniones entre tablas en la capa física de una fuente de datos. Haga doble clic en una tabla lógica para ir al lienzo Unión de filas/Unión de columnas en la capa física y agregue uniones de filas o columnas.

Cada tabla lógica de alto nivel contiene al menos una tabla física. Abra una tabla lógica para ver, editar o crear uniones entre sus tablas físicas. Haga clic con el botón derecho en una tabla lógica y haga clic en Abrir. O bien, simplemente haga doble clic en la tabla para abrirla.

![Modelo de datos con dos uniones.](/tableau/current/es-es/public/desktop/es-es/Img/data_model_singletable_joins.gif)

Cuando crea una fuente de datos, esta tiene dos capas. La capa de nivel superior es la capa lógica de la fuente de datos. Se combinan los datos entre las tablas en la capa lógica usando relaciones.

La siguiente capa es la capa física de la fuente de datos. Puede combinar los datos entre las tablas en la capa física usando uniones. Para obtener más información, consulte [Tablas lógicas y tablas físicas en el modelo de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_datamodel.htm).

![Un diagrama de modelo de datos muestra una capa lógica con dos tablas vinculadas por una relación y una capa física que ilustra cómo se construyen las tablas lógicas a partir de tablas físicas.](/tableau/current/es-es/public/desktop/es-es/Img/data_model_layers_sm.png)