---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 11916146b77773d52131230790a3b9efc1253ddf81779828c6be794cd79a73cd
title: Restringir el acceso a los datos con filtros de usuarios y seguridad en el nivel de fila
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/publish_userfilters.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/publish_userfilters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6530daed62b717b7c88458846a142e40cebfb85c1c3ff4214dfa1d530ba4f94f
description: Restrict data access at the row level using user filters and row-level security.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Restringir el acceso en el nivel de fila de datos

Si comparte libros de trabajo con otros usuarios publicándolos en Tableau Server o en Tableau Cloud, de forma predeterminada, todos los usuarios que tengan acceso a estos podrán ver todos los datos que aparecen en las vistas. Puede anular este comportamiento aplicando un tipo de filtro que le permite especificar qué filas de datos puede ver en la vista una persona determinada que haya iniciado sesión en el servidor.

Este enfoque de protección de datos en el nivel de fila se aplica a las fuentes de datos que tienen conexiones en tiempo real y a las fuentes de datos de extracciones cuyas tablas se almacenan como tablas múltiples. Para obtener más información sobre cómo almacenar datos de extracciones utilizando tablas múltiples, consulte [Extraer los datos](https://help.tableau.com/current/pro/desktop/es-es/extracting_data.htm#storage).

**Nota:** Para obtener información sobre las alternativas que puede utilizar para implementar la seguridad de nivel de fila en Tableau, consulte una [Descripción general de las opciones de seguridad a nivel de fila en Tableau](https://help.tableau.com/v2021.4/server/es-es/rls_options_overview.htm) en la ayuda de Tableau Server.  
  
Para obtener información adicional relacionada, consulte el documento técnico [Prácticas recomendadas para la seguridad de nivel de fila con tablas de derechos](https://www.tableau.com/learn/whitepapers/row-level-security-entitlements-tables).

## Cómo funcionan los filtros basados en usuarios

Supongamos que ha creado un informe de ventas trimestral para un conjunto de productos a lo largo de varios años y en distintas regiones geográficas.

Cuando lo publica, desea que cada gerente regional pueda ver únicamente los datos relevantes de su región. En lugar de crear vistas independientes para cada gerente, puede aplicar un _filtro de usuarios_ que restrinja el acceso a los datos en función de las características de los usuarios, por ejemplo, su función.

Este tipo de restricción del acceso a los datos se denomina _seguridad de nivel de fila_ (RLS). Tableau ofrece los siguientes enfoques con respecto a este tipo de seguridad:

- [Crear un filtro de usuarios y asignar usuarios a valores manualmente](https://help.tableau.com/current/pro/desktop/es-es/publish_userfilters_create.htm#create-user-filter).
    
    Este método resulta práctico, pero requiere mucho mantenimiento, y la seguridad puede ser provisional. Debe hacerse por cada libro de trabajo y deberá actualizar el filtro y volver a publicar la fuente de datos a medida que cambie su base de datos de usuarios.
- [Crear un filtro dinámico usando un campo de seguridad en los datos](https://help.tableau.com/current/pro/desktop/es-es/publish_userfilters_create.htm#dynamic).
    
    Con este método, se crea un campo calculado que automatiza el proceso de asignación de usuarios a los valores de los datos. Para ello, los datos subyacentes deben incluir la información de seguridad que desee usar para el filtrado.
    
    La forma más habitual de hacerlo consiste en usar una tabla de referencias (“consulta”, “derechos” o “seguridad”) que contenga esta información. Por ejemplo, si quiere filtrar una vista para que solo puedan verla los supervisores, los datos subyacentes deberán estar configurados para incluir los nombres de usuario y especificar el rol de cada uno.
    
    Puesto que el filtrado se define en el nivel de los datos y se automatiza mediante el campo calculado, este método es más seguro que la asignación manual de usuarios a valores de datos.

### Añadir filtros de usuarios a fuentes de datos

Los dos métodos de la sección anterior describen formas de añadir filtros a los datos insertados en los libros de trabajo. Si varios libros de trabajo se conectan a los mismos datos, en lugar de establecer filtros en cada libro de trabajo, puede filtrar la fuente de datos y, a continuación, conectar los libros de trabajo a esta después de su publicación.

Los libros de trabajo que se conecten a la fuente de datos filtrada mostrarán solo los datos que el usuario que haya iniciado sesión en el servidor esté autorizado a ver. Además, todos los libros de trabajo conectados mostrarán las actualizaciones de datos a medida que se produzcan.

### Conexiones en tiempo real frente a conexiones de extracción con filtros de usuarios

Por lo general, al aplicar uno de los métodos que se han descrito, la RLS con extracciones se crea más rápido y tiene un mejor rendimiento que la RLS con fuentes de datos que utilizan conexiones en tiempo real.

Requisitos de la RLS con fuentes de datos de extracciones

Como ya se ha comentado, el primer requisito para utilizar la RLS con extracciones es que los datos de la extracción se deben almacenar utilizando múltiples tablas físicas. Para configurar la extracción para que sus datos se almacenen utilizando varias tablas físicas, siga las instrucciones de [Extraer los datos](https://help.tableau.com/current/pro/desktop/es-es/extracting_data.htm#storage).

Además del requisito anterior, debe tener en cuenta otros factores si tiene pensado utilizar la RLS con la extracción. Como los datos de extracciones almacenados mediante tablas múltiples no admiten los filtros de extracciones y otras funcionalidades que permiten reducir la cantidad de datos existente en la extracción, puede seguir una de estas recomendaciones:

- Conectarse a los datos mediante SQL personalizado
- Conectarse a una vista de base de datos que ya tiene el nivel de filtrado adecuado

Para obtener más información sobre estas sugerencias, consulte [Extraer los datos](https://help.tableau.com/current/pro/desktop/es-es/extracting_data.htm#normalized_altfilter).

**Prácticas recomendadas para la RLS con fuentes de datos de extracciones**

Para aplicar de forma efectiva una RLS con extracciones, Tableau recomienda mantener en dos el número de tablas (o de vistas de base de datos o de consultas SQL personalizadas) en las extracciones. Es decir, Tableau recomienda que las tablas de la extracción estén formadas por los siguientes tipos de tablas:

- Una tabla de datos: se trata de la tabla que contiene todos los datos que quiere mostrar.
- Una tabla de referencias (es la tabla de “consulta” o “derechos” que contiene la información de los usuarios y los grupos de seguridad a los que pertenecen los usuarios).

Si reduce a estas dos las tablas de su extracción, garantizará que la única unión de columnas que debe llevar a cabo Tableau sea entre estas dos tablas y, por lo tanto, evitará cualquier duplicación de datos o “explosión de unión de columnas”.

## Consulte también

- [Seguridad de datos](https://help.tableau.com/current/server/es-es/security_data.htm) en la Ayuda de Tableau Server
- [Descripción general de las opciones de seguridad a nivel de fila en Tableau](https://help.tableau.com/current/server/es-es/rls_options_overview.htm) en la ayuda de Tableau Server

## Otros artículos de esta sección