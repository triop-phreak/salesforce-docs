---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bf6dde4871071278d05aa2f41b6f98d1217652fb710fdcf00aca5e774d422ded
title: Planificar la fuente de datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/datasource_plan.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/datasource_plan.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 43178cc283e99b6b1ad08b42296555c404410f2a64faf03b0749cc8fdc9579eb
description: Plan a data source and choose how to combine data using relationships, joins, blends, or unions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Planificar la fuente de datos

En el centro de Tableau se encuentran sus datos. El éxito a la hora de explorar datos, responder preguntas y crear visualizaciones para que usted u otros puedan usarlas dependen de los datos subyacentes.

Si su objetivo es hacer una exploración rápida o análisis ad hoc, es posible que pueda entrar, conectarse a datos, arrastrar y soltar contenido para construir algunas visualizaciones y extraer la información que necesita. Pero si su objetivo es crear un análisis o fuente de datos que se usará regularmente, es mejor pensar y planificar en profundidad la fuente de datos.

## Fuentes de datos de Tableau

Las fuentes de datos de Tableau representan el vínculo entre sus datos originales y Tableau. Es, básicamente, la suma de sus datos (ya sea como una conexión en tiempo real o como una extracción), la información de las conexiones, los nombres de las tablas u hojas que contengan datos y las semánticas que les aplique. Esas semánticas incluyen aspectos como la forma en que se combinan los datos, los cálculos, campos renombrados y formatos predeterminados.

Una _fuente de datos_ de Tableau puede contener varias _conexiones de datos_ a diferentes bases de datos o archivos. La información de conexión incluye dónde se encuentran los datos, como un nombre de archivo y una ruta de acceso o una ubicación de red y detalles sobre cómo conectarse a los datos (como la información de inicio de sesión de la base de datos).

**Nota:** Los términos _fuente de datos_ y _conexión de datos_ se han utilizado indiscriminadamente en el pasado y pueden carecer de una distinción clara en varios materiales.  
  
También es importante tener en cuenta la diferencia entre la fuente de datos de Tableau (el acceso de Tableau a los datos y todas las personalizaciones que pueden estar implicadas) y los datos de origen en sí (como una base de datos o una hoja de cálculo de Excel). La planificación de una fuente de datos en el sentido de diseñar una base de datos no entra dentro del alcance de este tema.

Las fuentes de datos de Tableau pueden permanecer insertadas en el libro de trabajo donde se crearon originalmente o se pueden publicar por separado. Las fuentes de datos publicadas permiten centralizar y adaptar las fuentes de datos procesadas. Consulte [Prácticas recomendadas para fuentes de datos publicadas](https://help.tableau.com/current/pro/desktop/es-es/publish_datasources_about.htm) para obtener más información.

## Combinar datos

Si tiene una fuente de datos de tabla única, puede [conectarse a los datos](https://help.tableau.com/current/pro/desktop/es-es/basicconnectoverview.htm), arrastrar la tabla al lienzo y empezar a crear la vista. Pero si los datos se distribuyen entre varias tablas, o entre varias bases de datos, deberá combinarlos. La combinación de datos se produce en la página de la fuente de datos.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td>Base de datos única</td><td>Varias bases de datos</td></tr><tr><td><ol><li value="1">Conéctese a los datos. Esto crea una fuente de datos.</li><li value="2">Arrastre una tabla u hoja de datos al lienzo.</li><li value="3">Arrastre una segunda tabla u hoja al lienzo. Se formará un hilo, que indica que se ha formado una relación automática, o se abrirá el cuadro de diálogo Editar relación, lo que le pedirá que le diga a Tableau qué campo relacionan esas tablas con las otras dos tablas.</li><li value="4">Siga agregando tablas.</li></ol></td><td><ol><li value="1">Conéctese a los datos. Esto crea una fuente de datos.</li><li value="2">Arrastre una tabla u hoja de datos al lienzo.</li><li value="3">Después de sacar la primera tabla de datos, haga clic en el vínculo <b>Agregar</b> a la derecha del encabezado Conexiones del panel izquierdo.</li><li value="4">Cambie entre conexiones de datos en el panel izquierdo y, a continuación, arrastre la tabla deseada al lienzo. Se formará un hilo, que indica que se ha formado una relación automática, o se abrirá el cuadro de diálogo Editar relación, lo que le pedirá que le diga a Tableau qué campo relacionan esas tablas con las otras dos tablas.</li><li value="5">Siga agregando tablas, cambiando entre conexiones de datos según corresponda.</li></ol></td></tr></tbody></table>

**Nota:** Para relacionar tablas entre diferentes bases de datos, deben agregarse como **conexiones de datos** dentro de la misma fuente de datos, no como una nueva **fuente de datos**. Las conexiones de datos se agregan desde el vínculo Agregar del panel izquierdo. Se pueden crear nuevas fuentes de datos desde el menú Datos o el menú desplegable del icono situado junto al nombre de la fuente de datos, como se muestra en esta imagen:  
  
![Un menú desplegable que ofrece la opción de agregar una nueva fuente de datos.](/tableau/current/es-es/pro/desktop/es-es/Img/datasource_plan_connection_vs_source.png)

### Métodos de combinación de datos

Las relaciones son la forma predeterminada de combinar los datos en Tableau. Las relaciones son una forma dinámica y flexible de combinar datos de varias tablas para su análisis. Si es necesario, las tablas también se pueden unir mediante uniones de filas o columnas. Las fuentes de datos también se pueden combinar. Echemos un vistazo a las opciones de cómo se pueden combinar los datos en Tableau y algunas de las situaciones en las que cada método es útil.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Relaciones</td><td>Establezca la posibilidad de uniones entre dos tablas en función de campos relacionados. No combina datos para crear una nueva tabla fija. Durante el análisis, consulta las tablas relevantes automáticamente mediante uniones contextualmente adecuadas para generar una tabla de datos personalizada para ese análisis.<p>Mantiene el nivel de detalle adecuado, no pierde datos, mantiene las agregaciones adecuadas y controla los valores nulos.</p><p>Se puede utilizar en múltiples fuentes de datos publicadas.</p></td></tr><tr><td>Uniones</td><td>Combine dos tablas de datos basadas en una cláusula de unión y un tipo de unión para formar una nueva tabla fija de datos. A menudo se utiliza para agregar nuevas columnas de datos a través de la misma estructura de fila básica.<p>Puede provocar la pérdida de datos con algunos tipos de unión si los campos no están presentes en todas las tablas. Puede provocar la duplicación de datos si las tablas tienen diferentes niveles de detalle.</p></td></tr><tr><td>Uniones de filas</td><td>Combine dos o más tablas de datos para formar una nueva tabla fija de datos. Se utiliza para anexar, es decir, agregar nuevas filas de datos a través de la misma estructura de columna básica.</td></tr><tr><td>Combinaciones</td><td>Los datos permanecen separados. Tableau consulta las fuentes de datos de forma independiente y visualiza los resultados juntos en la vista, en función de los campos de vinculación establecidos para esa hoja. Imita el comportamiento de una unión a izquierdas y puede filtrar datos de fuentes de datos secundarias.</td></tr></tbody></table>

**Nota:** También es posible combinar datos con [SQL personalizado](https://help.tableau.com/current/pro/desktop/es-es/customsql.htm). La mayoría de las veces, es mejor combinar datos directamente en el lienzo o con la combinación de datos. Esto otorga a Tableau una mayor flexibilidad para la optimización. Sin embargo, en ciertos casos, puede haber razones para usar SQL personalizado. Tenga en cuenta que hacerlo puede afectar al rendimiento porque Tableau se ve obligado a ejecutar la instrucción del SQL personalizado tal como está escrita.

### Relaciones

Relacionar es un método para trabajar con datos de varias tablas basadas en campos compartidos (columnas) entre esas tablas. Una relación informa a Tableau de cómo se pueden conectar las filas entre tablas. Tableau contiene esa información, pero no reúne inmediatamente las filas, igual que sucede con una unión codificada. En su lugar, cuando se crea una visualización, los campos implicados en el análisis se rastrean a través de la relación y las uniones adecuadas se crean para devolver los datos correspondientes.

Dado que los datos nunca se integran forzosamente en una sola tabla fuera del contexto de una visualización, las relaciones son útiles cuando los datos están en diferentes niveles de detalle o granularidad. Por ejemplo, si necesita trabajar con datos sobre lluvias diarias en una tabla, pero temperaturas por hora en otra.

Para obtener más información sobre cómo combinar tablas usando relaciones, consulte [Relacione sus datos](https://help.tableau.com/current/pro/desktop/es-es/relate_tables.htm).

Para obtener más información acerca de cómo combinar tablas mediante relaciones, consulte [Relacione sus datos](https://help.tableau.com/current/pro/desktop/es-es/relate_tables.htm) y estas publicaciones del blog de Tableau:

- [Relaciones, parte 1: introducción al nuevo modelado de datos en Tableau](https://www.tableau.com/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)
- [Relaciones, parte 2: consejos y trucos](https://www.tableau.com/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [Relaciones, parte 3: hacer preguntas en varias tablas relacionadas](https://www.tableau.com/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

**Nota**: En la versión 2024.2 de Tableau y posteriores, el modelo de datos de Tableau admite análisis multivariante y dimensiones compartidas a través de relaciones multifactor. Para obtener más información, consulte [Acerca de los modelos de datos de relaciones multifactor](https://help.tableau.com/current/pro/desktop/es-es/datasource_mfr_multiple_base_tables.htm), [Cuándo utilizar un modelo de relación multifactor](https://help.tableau.com/current/pro/desktop/es-es/datasource_mfr_when_to_use.htm), y [Construir un modelo de datos de relaciones multifactor](https://help.tableau.com/current/pro/desktop/es-es/datasource_mfr_build.htm).

### Unión de columnas

La unión de columnas es un método que sirve para combinar tablas relacionadas por campos comunes (es decir, columnas comunes). El resultado de combinar los datos usando una combinación es una tabla que se extiende horizontalmente añadiendo columnas de datos.

![Las barras de color violeta claro y oscuro ilustran la combinación de datos mediante una unión de columnas.](/tableau/current/es-es/pro/desktop/es-es/Img/visual_join.png)

Para obtener más información sobre cómo combinar datos en Tableau, consulte [Combinar datos](https://help.tableau.com/current/pro/desktop/es-es/joining_tables.htm).

### Combinación de datos

Al utilizar la combinación de datos, lo hace en lo que se denomina “fuente de datos primaria” con campos comunes de una o varias fuentes de datos secundarias.

La combinación de datos es útil cuando:

- Debe cambiar la forma en que se configura la fuente de datos hoja por hoja
- Desea combinar bases de datos que no permiten relaciones o uniones, como fuentes de datos multidimensionales.

El resultado de combinar los datos usando una combinación de datos es una tabla virtual que se extiende horizontalmente añadiendo columnas de datos. Los datos de cada fuente de datos se agregarán a un nivel común antes de mostrarse juntos en la visualización.

![Las barras moradas y azules ilustran la combinación de datos mediante la combinación de datos.](/tableau/current/es-es/pro/desktop/es-es/Img/visual_blend.png)

Para obtener más información sobre el funcionamiento de la combinación de datos y sobre cómo combinar los datos en Tableau, consulte [Combinar datos](https://help.tableau.com/current/pro/desktop/es-es/multiple_connections.htm).

### Unión de filas

La unión de filas es un método que sirve para añadir valores (filas) a las tablas. Puede unir tablas si tienen las mismas columnas. El resultado de combinar los datos usando una unión es una tabla virtual que tiene las mismas columnas, pero que se extiende verticalmente añadiendo filas de datos.

![Las barras de color violeta claro y oscuro ilustran la combinación de datos mediante una unión de filas.](/tableau/current/es-es/pro/desktop/es-es/Img/visual_union.png)

Puede unir tablas de dos maneras: manualmente o mediante la búsqueda con comodines. Para obtener más información sobre cómo unir datos siguiendo uno de estos métodos en Tableau, consulte [Unir los datos](https://help.tableau.com/current/pro/desktop/es-es/union.htm).

## Premisas importantes de una fuente de datos de Tableau

Antes de cualquier otra cosa, asegúrese de que tiene claro el propósito de la fuente de datos. Una fuente de datos global para una amplia variedad de usuarios con preguntas amplias se crea de forma diferente a una fuente de datos centralizada y optimizada para conseguir un rendimiento idóneo. Es importante conocer el objetivo de la fuente de datos desde el principio.

Con ese objetivo en mente, hay varios elementos que debe tener en cuenta y planificar antes de crear una fuente de datos en Tableau:

- Ubicación y acceso
- Forma y limpieza
- El modelo de datos y la combinación de datos
- Semántica y personalización
- Adaptación, seguridad y capacidad de detección
- Rendimiento y actualizaciones

#### Ubicación y acceso

La ubicación de sus datos puede ser tan simple como un archivo de Excel o una hoja de cálculo de Google, o tan compleja como varias bases de datos utilizando tecnologías diferentes. El acceso también puede implicar controladores o conectores específicos para una base de datos o información de inicio de sesión para un servidor de base de datos.

**Cuestiones que se deben tener en cuenta:**

- ¿Los usuarios adecuados de Tableau tienen acceso y permisos a los datos y a Tableau?
- ¿Qué cuenta de usuario se debe usar para iniciar sesión en la base de datos?
- ¿Se necesitará el filtrado de usuarios o la [seguridad a nivel de fila](https://help.tableau.com/current/server/es-es/rls_bestpractices.htm)?
- ¿Los datos de origen se almacenan de forma local o en la nube?
    - Esto puede tener [importancia si los datos se publican en Tableau Cloud](https://help.tableau.com/current/online/es-es/to_publish.htm#tableau-online-data-connection-support).
- ¿Hay [Usar conectores proporcionados por Tableau](https://help.tableau.com/current/pro/desktop/es-es/exampleconnections_overview.htm)?
- ¿Hay alguna limitación para esa base de datos (admite todas las funcionalidades que espera utilizar)?

#### Forma y limpieza

Es posible que su organización ya tenga datos bien estructurados a los que pueda conectarse o procesos ETL que pueda usar. Como alternativa, es posible que deba utilizar Tableau Prep Builder para realizar operaciones de limpieza y modelado para obtener sus datos en un formato útil.

**Cuestiones que se deben tener en cuenta:**

- ¿Los datos están bien estructurados para su uso con Tableau?
- ¿Deberían usarse [Tableau Prep Builder](https://help.tableau.com/current/prep/es-es/prep_clean.htm) y Tableau Prep Conductor para limpiar y [automatizar](https://help.tableau.com/current/prep/es-es/prep_conductor_publish_flow.htm) los flujos de preparación de datos?
- ¿Qué cálculos o manipulaciones se harían mejor de forma nativa en Tableau?
- ¿Alguno de estos datos es innecesario? ¿Falta algún dato?

#### El modelo de datos y la combinación de datos

Tableau necesita saber cómo consultar los datos, que se establece en el [El modelo de datos de Tableau](https://help.tableau.com/current/pro/desktop/es-es/datasource_datamodel.htm). Si los datos proceden de varias tablas, los datos deben combinarse. Los métodos de combinación de datos incluyen las relaciones, las uniones de filas o columnas y las combinaciones.

**Cuestiones que se deben tener en cuenta:**

- ¿Los datos están repartidos en varios sistemas?
- ¿Cuál es la mejor manera de combinar cada tabla de datos?

#### Metadatos y personalización

Los datos a menudo se almacenan de una manera que no es fácil de usar para una persona cómodamente. Por ejemplo, los nombres de campo predeterminados pueden ser difíciles de controlar, que falten definiciones de abreviaturas o códigos o que los cálculos comunes no estén presentes en los datos subyacentes. Crear una capa semántica con esa información puede hacer que los datos sean mucho más fáciles de entender y usar.

**Cuestiones que se deben tener en cuenta:**

- ¿Qué cálculos se deben agregar?
- ¿Son comprensibles los nombres de tabla y campo?
- ¿Es útil la configuración predeterminada de los campos o se debe personalizar?
- ¿Hay algún ajuste que se deba realizar para admitir [Tableau Catalog](https://help.tableau.com/current/pro/desktop/es-es/qs_content_page.htm#add-or-edit-descriptions)?  
    _Tenga en cuenta que Explique los datos no admite fuentes de datos de varias tablas en este momento._

#### Adaptación, seguridad y capacidad de detección

Una fuente de datos puede permanecer en el libro de trabajo donde se creó (una [fuente de datos insertada](https://help.tableau.com/current/server/es-es/permissions.htm#data-access-for-published-tableau-data-sources)) o puede publicarse en Tableau Server o Tableau Cloud como un recurso de contenido en sí. Esta centralización de fuentes de datos publicadas tiene la ventaja añadida de su seguridad y capacidad de adaptación, lo que permite a varios usuarios acceder a una fuente de datos coherente. Las fuentes de datos publicadas también pueden aprovechar [Tableau Catalog](https://help.tableau.com/current/server/es-es/dm_catalog_overview.htm) y las recomendaciones y proporcionar una única fuente de información verídica para una organización.

**Cuestiones que se deben tener en cuenta:**

- ¿Debe la fuente de datos permanecer insertada en el libro de trabajo?

_(Las siguientes preguntas suponen que se publica la fuente de datos)_

- ¿Dónde se publicará la fuente de datos?
- ¿Quién será el propietario de la fuente de datos?
- ¿Qué [autenticación](https://help.tableau.com/current/pro/desktop/es-es/publishing_sharing_authentication.htm) y [permisos](https://help.tableau.com/current/pro/desktop/es-es/publish_workbooks_permissions_add.htm) debe tener?
- ¿Se [certificará](https://help.tableau.com/current/server/es-es/datasource_certified.htm)?

#### Rendimiento y actualizaciones

Además, las fuentes de datos de Tableau pueden ser conexiones en tiempo real a los datos de origen o los datos se pueden copiar como una extracción actualizable. Las extracciones pueden aumentar el rendimiento del análisis o evitar la fuga de recursos en los sistemas de base de datos.

**Cuestiones que se deben tener en cuenta:**

- ¿Debe la conexión de datos ser en tiempo real o una [extracción](https://help.tableau.com/current/pro/desktop/es-es/extracting_data.htm)?
- Si se extrae, ¿habrá un programa de actualización? ([Tableau Server](https://help.tableau.com/current/server/es-es/data_fresh_section.htm) | [Tableau Cloud](https://help.tableau.com/current/online/es-es/to_keep_data_fresh.htm))
- Si se publica en Tableau Cloud, ¿deberá utilizarse [Tableau Bridge](https://help.tableau.com/current/online/es-es/qs_refresh_local_data.htm)?

### Crear fuentes de datos de calidad

Hay muchos factores para crear una fuente de datos bien diseñada y con un rendimiento óptimo. Sin embargo, no tiene por qué publicar su primer intento. Al igual que crear una buena visualización, crear una fuente de datos puede ser un proceso continuo. Pruebe a combinar los datos que cree que necesita y luego ver si se puede construir la visualización que desea. Siempre puede volver atrás y escribir un nuevo cálculo o usar otra tabla de datos. Haga algunas pruebas con usuarios y pregunte a un colega si pueden averiguar sus nombres de campo.

Por supuesto, es mejor publicar únicamente las fuentes de datos en las que confía y solo certificar las que han superado los procesos de garantía de calidad. En el momento en que la fuente de datos está delante de los usuarios, deben poder confiar en ella.

## Otros artículos de esta sección