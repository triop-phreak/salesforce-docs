---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aea37cf597177321a6721b290ef613426c4812e37daeb2fb3efd8f48c1dab29f
title: Fuentes de datos componibles
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/datasource_extend_compose.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/datasource_extend_compose.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 312901607ec858eeaa6969f3fe97c95ef856842271937e62ce63efe6b4fc4eb5
description: Compose and extend published data sources to combine and republish them without altering originals.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Fuentes de datos componibles

A partir de Tableau 2026.2, puede componer fuentes de datos publicadas (PDS) y ampliar y publicar una fuente de datos publicada.

- **Componer fuentes de datos publicadas**: relacione varias fuentes de datos publicadas en su modelo de datos y utilice el resultado combinado como una nueva fuente de datos publicable, dejando intactas las fuentes de datos originales.
- **Publicar una fuente de datos publicada ampliada**: conéctese a una fuente de datos publicada, anule las definiciones semánticas (como cambiar el nombre de los campos o crear nuevos cálculos) y, a continuación, publique la versión modificada como una nueva fuente de datos.

## Ejemplo de librería

Considere dos PDS existentes: (1) _Ventas de librería_ y (2) _Libro, Edición y Editorial_.Imagine que cada librería tiene su propia fuente de datos de ventas _Ventas de librería_ y la fuente de datos _Libro, Edición y Editor_ la mantiene de forma centralizada el almacén.

Si es un librero local, puede conectarse tanto a _Ventas de librería_ de su tienda como a _Libro, Edición y Editor_del almacén.En la pestaña Fuente de datos, la interfaz de usuario coloca contenedores alrededor de cada fuente de datos para mayor claridad.Puede crear una relación entre las fuentes de datos para crear la nueva fuente de datos compuesta _Ventas detalladas_.

![un modelo de datos llamado Ventas detalladas con dos PDS conectados por una línea de relación](/tableau/current/es-es/pro/desktop/es-es/Img/pds_detailedsales.png)

Si abre una hoja de trabajo y cambia la semántica en el panel Datos, está **ampliando** la fuente de datos _Ventas detalladas_.Por ejemplo, podría crear un campo calculado para **Precio de venta** con la fórmula `[Price]*(1-[Discount])`.El **precio** se encuentra en la tabla _Libro, Edición y Editorial_ y **Descuento** en la unión de ventas de _Ventas de librería_.

Para compartir su nueva fuente de datos con otros usuarios en su tienda, puede publicar su trabajo como una fuente de datos extendida y compuesta propia.

## Publicar una fuente de datos publicada ampliada

En Tableau 2026.2 y versiones posteriores, puede publicar sus anulaciones semánticas en un PDS en lugar de mantener esas modificaciones en un libro de trabajo como una fuente de datos local.

1. Conéctese a una fuente de datos publicada.
2. Realice sus modificaciones, como agregar cálculos, hacer conjuntos o cambiar los nombres y propiedades de campo.En el contexto de la ampliación de fuentes de datos, estas se denominan **anulaciones**.
3. Publique su versión de la fuente de datos con un nombre único y descriptivo.

## Componer fuentes de datos publicadas

En Tableau 2026.2 y versiones posteriores, varias fuentes de datos publicadas pueden estar relacionadas entre sí en un libro de trabajo o en el cuaderno de pruebas de una nueva fuente de datos publicada.Mejor aún, el modelo de datos que contiene varios PDS se puede publicar como una nueva fuente de datos publicada.

1. Conéctese a una fuente de datos publicada.
2. Desde el lienzo en la pestaña Fuente de datos, use el botón **Agregar fuente de datos publicada** para conectarse a fuentes de datos publicadas adicionales.
    
    **Nota**: La componibilidad solo se admite entre fuentes de datos publicadas.No puede componer un archivo plano local directamente en una fuente de datos publicada.Publique primero el archivo plano y, después, úselo como fuente de datos publicada.
3. Configure una relación entre las tablas de las fuentes de datos.
4. (Opcional) Amplíe las fuentes de datos según lo desee, como cambiar los nombres de campos o crear cálculos.
5. (Opcional) Publique con un nombre único y descriptivo.

## Herencia y actualización de datos

**Tipo de conexión**

Cuando utilice una fuente de datos publicada en una fuente de datos extendida o compuesta, piense detenidamente si desea conectarse en tiempo real o tomar una extracción.

En el ejemplo anterior, si el almacén añadiera nuevos títulos a la fuente de datos _Libro, Edición y Editorial_, esos títulos aparecerían en la fuente de datos _Ventas detalladas_ en función del tipo de conexión.

- Si se ha conectado en tiempo real, a medida que el almacén actualiza su fuente de datos, las _ventas detalladas_ reflejan los nuevos datos cada vez que se recargan o actualizan.
- Si tomó una extracción, _Ventas detalladas_ contiene una extracción de _Libro, Edición y Editorial_, no una extracción nueva de su fuente de datos subyacente.Al buscar los nuevos títulos en _Ventas detalladas_, tenga en cuenta cuándo se actualizarán _Libro, Edición y Editorial_.

**Anulaciones**

Al ampliar una fuente de datos, se superponen los cambios en el PDS subyacente, no se cambia la fuente directamente.Si anula los atributos de la fuente de datos subyacente (por ejemplo, cambiar el nombre de un campo), una actualización de la fuente de datos subyacente no anula los cambios.

En cualquier momento puede abrir el menú de la fuente de datos local y revisar las modificaciones realizadas.

![el menú de fuente de datos que muestra la opción Revisar anulaciones](/tableau/current/es-es/pro/desktop/es-es/Img/pds_reviewoverridesmenu.png)

El cuadro de diálogo **Revisar anulaciones** proporciona un resumen de lo que se ha agregado, cambiado o modificado de otro modo.Puede seleccionar varias anulaciones para restablecerlas con un solo clic.

![Un cuadro de diálogo de anulaciones de revisión de muestra, que muestra las anulaciones agregadas, modificadas y ocultas](/tableau/current/es-es/pro/desktop/es-es/Img/pds_reviewoverridesdialog.png)

En Tableau 2026.2, el cuadro de diálogo Revisar anulaciones muestra lo siguiente:

- Cambiar el nombre de campos
- Crear cálculos
- Crear grupos
- Creación de agrupaciones
- Combinar campos
- Ocultar campos

**Nota**: La hoja de ruta incluye planes para invalidaciones adicionales, como la modificación de las descripciones de los campos; cambios entre discreto/continuo y medida/dimensión; tipo de datos; inicio del año fiscal; y valores predeterminados para ordenación, color y forma.Sin embargo, a partir de Tableau 2026.2, no se hace un seguimiento de estos cambios.

## Detalles terminológicos

Una **fuente de datos publicada (PDS)** es una fuente de datos publicada en Tableau Cloud o Tableau Server como un recurso independiente.Las PDS se pueden crear en la web o publicar desde Tableau Desktop.Las fuentes de datos publicadas se pueden ampliar o componer.Ampliar significa anular (es decir, añadir o cambiar) definiciones semánticas.La composición implica combinar varias fuentes de datos publicadas.

Una fuente de datos local es la fuente de datos tal como existe en un libro de trabajo.Una fuente de datos local puede ser un archivo sin formato, una conexión directa o virtual a una base de datos o una conexión a una fuente de datos publicada.La **ampliación** se realiza dentro de la fuente de datos local.El nuevo comportamiento en Tableau 2026.2 es la capacidad de publicar la fuente de datos extendida en lugar de mantener las extensiones localmente en el libro de trabajo como una fuente de datos local.

Una **fuente de datos compuesta** es una fuente de datos cuyo modelo de datos contiene dos o más fuentes de datos publicadas.Antes de Tableau 2026.2, la combinación de fuentes de datos publicadas solo era posible hoja por hoja con la combinación de datos, que solo se podía publicar como un libro de trabajo y no como un PDS.En Tableau 2026.2 y versiones posteriores, puede relacionar las fuentes de datos publicadas entre sí y publicar el resultado como una nueva fuente de datos.

## Acceder a fuentes de datos

Al trabajar con fuentes de datos extendidas o compuestas, debe tener acceso a todas las fuentes de datos implicadas.No hay acceso parcial a una fuente de datos compuesta.Es decir, si un usuario no tiene permiso para conectarse a la fuente de datos de _Ventas de librería_ del ejemplo anterior, ese usuario no puede tener acceso a la fuente de datos compuesta por _Ventas detalladas_.

## Límites de dependencia

Las fuentes de datos compuestas o extendidas se basan en otras fuentes de datos publicadas, formando una cadena de dependencias.Para proteger el rendimiento y la fiabilidad, Tableau limita la cantidad de fuentes de datos publicadas de las que puede depender una fuente de datos compuesta o extendida y la profundidad con la que se pueden anidar.

- **Dependencias totales**: El número de fuentes de datos publicadas en el linaje ascendente de una fuente de datos (en sí misma más cada PDS en el que se basa).
    
    - Si la misma fuente de datos publicada aparece varias veces en la cadena de dependencia de los PDS, Tableau la cuenta una vez por cada uso.Una fuente de datos que reutiliza el mismo PDS ascendente en varios lugares puede alcanzar el límite de dependencias totales incluso cuando el número de PDS distintos es menor.
- **Profundidad de anidamiento**: La longitud de la cadena más larga de fuentes anidadas.Una fuente de datos que se basa directamente en una fuente de datos publicada tiene una profundidad de 1.

<table style="width: 100%;"><colgroup><col><col><col><col></colgroup><tbody><tr><td>Límite</td><td>Predeterminado</td><td>Mensaje de error</td><td>Se marca cuando</td></tr><tr><td>Fuentes de datos por fuente de datos compuesta</td><td>500</td><td>Hay demasiadas fuentes de datos en esta fuente de datos compuesta.</td><td>Abra o use una fuente de datos compuesta, incluida la carga de un libro de trabajo usando la fuente de datos.</td></tr><tr><td>Dependencias totales</td><td>100</td><td>No se admite la publicación de una fuente de datos con más de 100 dependencias de PDS.</td><td>Publica una fuente de datos compuesta.</td></tr><tr><td>Profundidad de anidamiento</td><td>20</td><td>No se admite la publicación de una fuente de datos con más de 20 capas anidadas.</td><td>Publica una fuente de datos compuesta.</td></tr></tbody></table>

Es importante tener en cuenta que estos límites de dependencia son protecciones de ingeniería y la mayoría de las fuentes de datos nunca los alcanzarán.

### Por qué los límites de publicación son más bajos que los límites generales

Mantener los límites de publicación (100/20) por debajo del límite general (500) evita errores si una fuente ascendente agrega sus propias dependencias más adelante.Este búfer ayuda a que sus fuentes descendentes sigan funcionando incluso cuando surgen complejidades ascendentes.

### Limitaciones en las fuentes de datos publicadas compuestas

**Extracciones**

En Tableau 2026.2, solo las fuentes de datos compuestas en tiempo real se pueden publicar como un recurso de fuente de datos independiente.Sin embargo, puede publicar un libro de trabajo que contenga una fuente de datos compuesta y extraída de .La extracción debe aceptarse en Tableau Desktop, ya que la extracción de fuentes de datos compuestas en la web no está disponible en esta versión.Estas limitaciones de extracciones están en la hoja de ruta que se levantará en futuras versiones.

**Conexiones de datos**

No todos los conectores de datos admiten fuentes de datos compuestas.Las fuentes de datos compuestas no están disponibles en cubos ni en conexiones mediante procedimientos almacenados.Además, un requisito previo para admitir fuentes de datos componibles, un conector debe admitir uniones entre bases de datos, uniones izquierdas y expresiones de nivel de detalle (LOD).

Los conectores de datos incompatibles específicos incluyen:

- Firebird 3
- Google Analytics
- JSON (porque JSON solo se admite como una sola tabla)
- Servicios de análisis de Microsoft SQL Server
- OData
- Oracle Essbase
- Salesforce
- SAP NetWeaver Business Warehouse (BW)
- Splunk
- Teradata OLAP Connector

**Uniones entre bases de datos en fuentes de datos compuestas**

En Tableau 2026.2, las uniones entre bases de datos se utilizan en las fuentes de datos compuestas en todos los casos, incluso si los PDS utilizan las mismas conexiones y credenciales de base de datos.Las optimizaciones de rendimiento para evitar este comportamiento en conexiones idénticas están en la hoja de ruta de futuras versiones.

**Credenciales insertadas**

En la primera versión de fuentes de datos componibles (junio y julio de 2026), las credenciales insertadas no se conservan para las fuentes de datos publicadas en fuentes de datos compuestas.En su lugar, se solicita a los usuarios el nombre de usuario y la contraseña de la base de datos a pesar de las credenciales insertadas de la fuente de datos subyacente.Este problema se ha resuelto en Tableau Cloud 2026.2.5 y versiones posteriores, y en la versión de mantenimiento 2026.2.1 y versiones posteriores de Tableau Server y Tableau Desktop.