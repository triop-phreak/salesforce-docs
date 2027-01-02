---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eca13eaa7ec77d1291e9686124df0b57203c21de2fb7d924c4849211a2e2f9b9
title: Prácticas recomendadas para fuentes de datos publicadas
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/publish_datasources_about.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/publish_datasources_about.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d5b90f026c634fa54b083b0532c59ce1a986110f3d4282ef16dc9d0b9485700b
description: Understand best practices for creating and publishing data sources.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Prácticas recomendadas para fuentes de datos publicadas

La publicación de fuentes de datos en Tableau Cloud o Tableau Server es integral para mantener una única fuente de los datos. Publicar también permite compartir datos entre compañeros, incluidos aquellos que no usan Tableau Desktop pero tienen permiso para editar libros de trabajo en el entorno de edición web. Las actualizaciones en una fuente de datos publicada se transmiten a todos los libros de trabajo conectados, tanto si los libros de trabajo en sí están publicados o no.

Este artículo trata sobre las fuentes de datos publicadas en Tableau Cloud y Tableau Server. Para obtener información sobre las fuentes de datos publicadas en Tableau Public, consulte [Trabajar con fuentes de datos publicadas en Tableau Public](https://help.tableau.com/current/public/desktop/es-es/public_pds.htm).

## De qué está compuesta una fuente de datos publicada

Una fuente de datos de Tableau está compuesta por:

**Información de conexión de datos** que describe qué datos desea llevar a Tableau para el análisis. Al conectarse a los datos en Tableau Desktop, puede crear combinaciones, incluso entre tablas de distintos tipos de datos. Puede cambiar el nombre de los campos en la página Fuente de datos para que sean más descriptivos para las personas que trabajan con la fuente de datos publicada.

**Un extracto**, si decide crear uno. Más adelante en este documento y en los recursos adicionales encontrará directrices sobre cuándo crear un extracto.

**Información sobre el acceso o la actualización de los datos**. La conexión también incluye información de acceso. A continuación se indican algunos ejemplos de esta clase de información:

- La ruta a un archivo de Excel original.
- Credenciales incrustadas o tokens de acceso de OAuth para acceder directamente a los datos.
- También puede que no se incluyan credenciales para que se solicite a los usuarios que las escriban al intentar acceder a los datos (tanto para ver un libro de trabajo que se conecta a los datos como para conectar a estos un libro de trabajo nuevo).

Para obtener más información, consulte [Establecer las credenciales para acceder a los datos publicados](https://help.tableau.com/current/pro/desktop/es-es/publishing_sharing_authentication.htm).

**Personalización y limpieza**, que ayudan a usar la fuente de datos de forma eficaz. Al trabajar con la vista, puede añadir cálculos, conjuntos, grupos, agrupaciones y parámetros; definir formato de campos personalizados; ocultar campos sin usar; etc.

Todos estos ajustes forman parte de los metadatos incluidos en la fuente de datos que publicará y mantendrá.

## Preparación de una fuente de datos para su publicación

Al publicar una fuente de datos, tenga en cuenta estos procedimientos recomendados:

- Cree la conexión para la información que quiera insertar en Tableau y realice las operaciones de personalización y limpieza que ayudarán a todos los usuarios a usar la fuente de datos con mayor eficiencia.
- Si lo considera oportuno, cree un extracto de los datos que desea publicar. Para obtener más información, consulte [Cuándo se deben usar los extractos](#when-extract).
- Desarrolle una nomenclatura para la fuente de datos.
    
    - Después de publicar una fuente de datos, puede cambiarle el nombre en Tableau Cloud o Tableau Server. Para cambiar el nombre de una fuente de datos publicada, elija el menú Más acciones junto al nombre de su fuente de datos. Luego, elija Renombrar e indique el nuevo nombre. También puede utilizar la [API de REST de actualización de fuente de datos](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#update_data_source) para cambiar el nombre de una fuente de datos publicada. Utilice una nomenclatura adecuada, para ayudar a que otros usuarios de los datos pueden deducir a qué fuente de datos deben conectarse.
    - Cuando se cambia el nombre de una fuente de datos publicada, todos los libros de trabajo que usan esa fuente de datos usarán el nuevo nombre después de que se complete la siguiente actualización de la fuente de datos. Al igual que el cambio de nombre de los libros de trabajo, el cambio de nombre de una fuente de datos publicada no se guarda en el historial de revisión de una fuente de datos.
    - Puede agregar y editar títulos para su fuente de datos, pero cambiar el título no cambia el nombre de la fuente de datos publicada subyacente. Si edita el nombre de la fuente de datos publicada subyacente, el título no se actualiza. Pero no se preocupe, todavía se hace referencia a la fuente de datos correcta. Verá el nombre de la fuente de datos publicada subyacente actualizada en la pestaña Fuente de datos.
- Considere la opción de asignar las siguientes funciones entre los usuarios de Tableau: 
    
    - Un administrador de datos (o equipo) que crea y publica las fuentes de datos para la comunidad de Tableau y que cumple con los requisitos de datos de la organización.
    - Un administrador de sitio que administra el contenido publicado, las actualizaciones de extractos y los permisos en el servidor donde publique (Tableau Server o Tableau Cloud).
    
    La administración central ayuda a evitar la proliferación de fuentes de datos. Los autores que se conectan a datos administrados pueden tener la seguridad de que las respuestas que encuentren en ellos reflejan el estado actual del negocio.

## Cuándo se deben usar los extractos

En las circunstancias siguientes, es posible que se le pida (o elija) publicar un extracto en lugar de conectarse en tiempo real.

### Publicar datos en Tableau Cloud a los que no se puede llegar directamente

Tableau Cloud en la nube no puede acceder a las fuentes de datos que se mantienen en la red local. En función de la conexión, puede que se le pida que publique un extracto y que configure una programación de actualización utilizando Tableau Bridge.

Algunas fuentes de datos hospedadas en la nube requieren siempre extractos. Son válidos para Google Analytics, Salesforce.com, Oracle, OData y algunas fuentes de datos ODBC. Puede configurar programaciones de actualización para algunas de estas fuentes de datos directamente en Tableau Cloud; para otras puede usar Tableau Bridge.

Las fuentes de datos del conector de datos web siempre necesitan extractos. Si se conecta a la fuente de datos con la autenticación estándar de nombre de usuario y contraseña, podrá actualizarla con Tableau Bridge. Si se conecta a la fuente de datos con la autenticación OAuth, tendrá que usar otro método para actualizarla.

Para obtener más información sobre cómo Tableau Bridge admite tanto conexiones de extractos como en tiempo real a datos a los que Tableau Cloud no puede acceder directamente, consulte [Usar Tableau Bridge para ampliar las opciones de actualización de datos](https://help.tableau.com/current/online/es-es/help.htm#to_sync_local_data.htm) en la ayuda de Tableau Cloud.

### Mejorar el rendimiento

Aunque el servidor admita conexiones a los datos en tiempo real, es posible que tenga más sentido usar un extracto. Por ejemplo, si la base de datos es de gran tamaño o la conexión es lenta, puede extraer un subconjunto donde solo se incluya la información necesaria. Puede resultar más fácil y rápido trabajar con el extracto que con una conexión en tiempo real.

En aquellos casos en que pueda usar tanto una conexión en tiempo real como un extracto que se actualiza siguiendo un programa, puede interesarle probar con las dos opciones para ver cuál le conviene más.

### Habilitar funcionalidades que la fuente de datos no admite intrínsecamente

Por ejemplo, suponga que quiere usar la función Mediana con datos de SQL Server.

Para obtener más información sobre la creación de extractos de datos, consulte [Extraer los datos](https://help.tableau.com/current/pro/desktop/es-es/extracting_data.htm).

## Publicar datos por separado o incrustados en libros de trabajo

Puede publicar fuentes de datos como recursos independientes a los que se conecten los libros de trabajo, o bien puede publicar libros de trabajo que tengan incluidas las fuentes de datos.

Al publicar un libro de trabajo, si cualquier conexión especifica algo que no sea una fuente de datos de Tableau publicada en el mismo proyecto, los datos se publican como parte del libro de trabajo (es decir, se _incrustan_ en el libro de trabajo).

Cuando los datos están incrustados en un libro de trabajo:

- El acceso a la fuente de datos está restringido al libro de trabajo en el que la publicó. Ni usted ni los demás usuarios pueden conectarse a dichos datos desde otro libro de trabajo.
- Puede configurar programas de actualización de extracción tal y como lo haría para las fuentes de datos que publica de forma independiente.

Cada método de publicación tiene sus ventajas. En la tabla siguiente se muestran algunos puntos comunes de comparación. No se trata de una lista exhaustiva, son generalizaciones. La forma en que estos y otros factores sean válidos en su caso son específicos del entorno.

<table style="width: 90%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><thead><tr><th>Publicadas de forma independiente</th><th>Incrustadas en un libro de trabajo</th></tr></thead><tbody><tr><td><p>La publicación de fuentes de datos es un paso pensado para la centralización de la administración de datos. Puede crear políticas pensadas para minimizar la proliferación de fuentes de datos y ayudar a los usuarios a encontrar los datos adecuados para sus tareas.</p></td><td><p>Cada fuente de datos insertada tiene una conexión independiente para los datos.</p><p>Cada una tiene el potencial para mostrar algo diferente a la otra en cualquier momento (y la proliferación de datos es habitual).</p></td></tr><tr><td><p>Pensada para compartirse; está disponible para que otros usuarios de Tableau se conecten.</p></td><td><p>Los datos solo están disponibles dentro del libro de trabajo; no están disponibles para que otros usuarios de <span class="mc-variable Variables.ProductName variable">Tableau Desktop</span> se conecten.</p></td></tr><tr><td><p>Sin la administración de contenido y las directrices de autoservicio, consultar una extensa lista de fuentes de datos a las que conectarse puede resultar confuso para los usuarios que se basan en los datos para hacer su trabajo. Además, resulta más complicado a la hora de administrarlas en el servidor.</p></td><td><p>Los usuarios crean sus propias conexiones y saben con exactitud los datos que van a obtener.</p></td></tr><tr><td><p>Alguien que cambia una fuente de datos compartida podría estar indeciso o desconocer las consecuencias que implican dichos cambios en los libros de trabajo conectados.</p></td><td><p>Para cambiar los datos se debe abrir el libro de trabajo, donde puede consultar el resultado del cambio.</p></td></tr><tr><td><p>Aunque las consecuencias de los cambios de las fuentes de datos en los libros de trabajo conectados estén planificadas, la actualización de dichos libros de trabajo es engorrosa.</p></td><td><p>Igual que en el caso anterior; sin embargo, si varios libros de trabajo utilizan datos parecidos y se deben actualizar, sería conveniente conectarse a una fuente de datos publicada.</p></td></tr><tr><td><p>Los extractos se pueden actualizar de forma periódica. Si configura un programa de actualización para el extracto, en todos los libros de trabajo que se conecten a este siempre se mostrarán los datos más actuales.</p></td><td><p>Los extractos incrustados que no estén actualizados pueden ser útiles para mostrar instantáneas a tiempo.</p><p>Si desea mantener los datos actualizados, cada libro de trabajo debe tener su propio programa de actualización.</p></td></tr><tr><td><p>Normalmente, le ayuda a optimizar el rendimiento en el servidor o en el sitio.</p></td><td><p>El rendimiento puede verse afectado cuando el servidor contiene varios libros de trabajo que se conectan a los mismos datos originales y cada libro de trabajo tiene su propio programa de actualización.</p></td></tr></tbody></table>

## Mantener actualizados los extractos

Cuando publica una fuente de datos con un extracto, puede actualizarlo siguiendo un programa. La manera en que se actualice el programa dependerá del tipo de fuente de datos y de si está publicando en Tableau Server o Tableau Cloud.

Para obtener más información, consulte los siguientes temas: 

- [Mantener datos actualizados](https://help.tableau.com/current/online/es-es/help.htm#to_keep_data_fresh.htm) en Tableau Cloud
- [Mantener actualizados los datos](https://help.tableau.com/current/server/es-es/data_fresh_section.htm) en Tableau Server