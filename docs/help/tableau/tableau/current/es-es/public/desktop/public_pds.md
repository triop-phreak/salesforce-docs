---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 57600ce4753312e118f608fb269314e5fce6b9471c1f8964cf1cce4dc53e00a6
title: Trabajar con fuentes de datos publicadas en Tableau Public
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/public_pds.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/public_pds.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b4d5ed7e2c0161ab98fa3fe2763383cd2da337e2a3da469709d101f70e582123
description: Para crear una visualización en Tableau Public, el primer paso es conectarse a los datos que desea visualizar
products:
  - Tableau Public
---
[Saltar al contenido principal](#main-content)

# Trabajar con fuentes de datos publicadas en Tableau Public

Para crear una visualización en Tableau Public, el primer paso es conectarse a los datos que desea visualizar.Tiene la opción de conectarse a un archivo, usar un conector a datos en la nube o conectarse a una fuente de datos publicada.Para obtener más información sobre la conexión a datos en Tableau Public, consulte [Creators: conectarse a datos en Internet](https://help.tableau.com/current/public/desktop/es-es/creator_connect.htm).

Si se conecta a un archivo o utiliza un conector, la extracción de datos y la información de conexión se insertan en la visualización. Para usar el mismo archivo como fuente de datos para varias visualizaciones, debe cargar el archivo por separado para cada visualización. Una fuente de datos publicada separa los datos de la visualización para que varias visualizaciones puedan conectarse a la misma fuente de datos y esa fuente de datos se administre como su propia entidad.Esto significa que si la fuente de datos publicada se actualiza, esos cambios están disponibles para todas las visualizaciones conectadas.

## Crear una visualización a partir de una fuente de datos publicada

Conectarse a una fuente de datos publicada facilita la experimentación en Tableau Public.Con una fuente de datos publicada, no tiene que preocuparse por encontrar los datos adecuados y ponerlos en la forma adecuada para usarlos con Tableau.Las fuentes de datos publicadas se enumeran en el sitio web de Tableau Public y están listas para conectarse.

**Nota:** No puede conectarse a fuentes de datos publicadas desde Tableau Public Desktop Edition.

1. En el sitio web de Tableau Public, vaya a [Fuentes de datos publicadas](https://public.tableau.com/app/published-data-sources).Asegúrese de estar usando un equipo de escritorio para acceder a esta página.No puede crear visualizaciones en un dispositivo móvil.
2. Lea las descripciones de las fuentes de datos para encontrar una que parezca interesante.
3. En Acciones de una fuente de datos, seleccione Crear visualización. Se le dirigirá directamente al lienzo de creación web de Tableau Public, donde podrá empezar a visualizar los datos.

También puede conectarse a una fuente de datos publicada al crear una visualización desde cero con la creación web de Tableau Public.En el cuadro de diálogo Conectarse a datos que aparece al crear una visualización, seleccione En Tableau Public para explorar las fuentes de datos publicadas.

## Crear una fuente de datos publicada

Para reutilizar la misma fuente de datos en varias visualizaciones, cree una fuente de datos publicada.Cuando publica una fuente de datos en Tableau Public, otros usuarios también pueden crear visualizaciones basadas en esa fuente de datos.Si no ve la opción para crear una fuente de datos publicada en su perfil, no tiene permiso para crear una.

1. En su perfil de Tableau Public, seleccione Crear > Fuente de datos.
2. En el cuadro de diálogo Conectarse a datos, seleccione el archivo o conector para su fuente de datos.
3. En la pestaña Fuente de datos, arrastre los datos al lienzo y configure las relaciones o uniones.Para obtener más información sobre cómo configurar una fuente de datos, consulte [Configurar fuentes de datos](https://help.tableau.com/current/public/desktop/es-es/datasource_prepare.htm).
4. Cuando haya terminado de configurar los datos, seleccione Publicar como…
5. Escriba el nombre de la fuente de datos y seleccione Publicar.
6. Añada la descripción y la categoría de la fuente de datos.Para el Descripción, escriba información sobre el contenido de la fuente de datos, la procedencia de los datos u otros detalles.La descripción ayuda a otros usuarios a decidir si usar la fuente de datos.Para Categoría, introduzca una sola categoría para categorizar la fuente de datos.

Se le redirigirá a la pestaña Fuentes de datos de su perfil.Desde la columna Acciones, puede editar la fuente de datos.

## Editar o eliminar una fuente de datos publicada

Las fuentes de datos que ha publicado se enumeran en su perfil de Tableau Public.Después de publicar una fuente de datos, puede editar los metadatos o la propia fuente de datos con las opciones de la columna Acciones.Cualquier cambio que realice en una fuente de datos publicada se reflejará en todas las visualizaciones conectadas a la fuente de datos.Si elimina una fuente de datos publicada y otros usuarios han creado visualizaciones basadas en esa fuente de datos, esas visualizaciones se interrumpirán.

1. En su perfil de Tableau Public, seleccione la pestaña **Fuentes de datos**.
2. En la columna Acciones, seleccione el menú Más acciones (⋮).
3. Seleccione la acción que desea realizar.Puede editar la fuente de datos, cambiar el nombre de la fuente de datos, cambiar la categoría de la fuente de datos, editar la descripción de la fuente de datos y eliminar la fuente de datos.