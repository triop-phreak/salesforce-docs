---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2f09ad149fa9f44288fa7802bb8b5d5cd461f22aa32e3b98c5572c09c2be08ee
title: Crear segmentos visuales para Data 360
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/segments.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/segments.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b5f38a0f1257cca7792ec696fd90a0bbe10a8872a7ba8f9455a30eda1f9352c7
description: Create visual segments in Tableau and send them to Salesforce Data 360.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Crear segmentos visuales para Data 360

La segmentación permite a los analistas de datos seleccionar porciones de datos relevantes de sus análisis de Tableau y transferirlas fácilmente a [Salesforce Data 360](https://www.salesforce.com/es/products/data/). Una vez en Data 360, los profesionales de marketing pueden utilizar diferentes plataformas (como [Data 360 for Marketing \[en inglés\]](https://www.salesforce.com/products/data-cloud-marketing/)) para adoptar rápidamente medidas de alto impacto que contribuyan a impulsar las campañas de marketing con solo unos clics.

## Acerca de la segmentación

### Descripción general y ejemplos

La segmentación que comienza en Tableau ofrece a los analistas un medio de explorar visualmente su audiencia (normalmente clientes) y enviar datos sobre porciones relevantes de la población objetivo a Data 360. Una vez en Data 360, los especialistas en marketing pueden publicar en otras nubes o plataformas de Salesforce para profundizar en el análisis y adoptar medidas.

Para comprender mejor las ventajas de la segmentación y su funcionamiento, veamos un caso de uso habitual. Un analista de datos que revisa un análisis de datos sobre una campaña de marketing reciente en Tableau detecta un segmento con un nivel de interacción inferior al de la audiencia general de la campaña. El analista de datos sabe que se trata de un subconjunto importante de los datos generales que el equipo de marketing querrá abordar, por lo que se envía ese segmento de baja interacción a Data 360.

Una vez en Data 360, un miembro del equipo de marketing (o especialista en marketing) puede acceder al segmento para obtener una vista filtrada de los datos de la campaña relacionados con el grupo de baja interacción. Disponer de un fragmento enfocado de los datos generales facilita al especialista en marketing la tarea de determinar las acciones que deben adoptar para mejorar la interacción.

Una vez elaborado el plan de acción, el especialista publica el segmento en Salesforce Marketing Cloud o en una plataforma similar que utilizó para crear la campaña original.

En este ejemplo y en escenarios similares, el analista de datos se beneficia de las sólidas funcionalidades de análisis de Tableau y, al mismo tiempo, transmite sus hallazgos al especialista en marketing de forma eficiente. El especialista en marketing tiene la ventaja de poder acceder a una vista específica de los datos que son relevantes para él y que puede administrar y enviar a las herramientas de marketing que ya utiliza. Y lo que es más importante, los clientes disfrutan de campañas de marketing dirigidas a ellos de forma efectiva.

### Flujo de trabajo

Gracias a la segmentación, puede optimizar la colaboración entre los analistas de datos que trabajan en Tableau y los especialistas en marketing que trabajan en Data 360 y otras plataformas de marketing conectadas. El flujo de trabajo suele ser el siguiente:

1. El analista de datos utiliza una visualización en Tableau para analizar e identificar un subconjunto de datos del cliente que sea relevante, significativo y procesable para los especialistas en marketing.
2. Luego, crea un segmento de los datos de la audiencia a partir de la visualización de Tableau y lo envía a Data 360.
3. El especialista en marketing accede al segmento desde Data 360. A continuación, crea un plan para actuar sobre los datos del segmento y lo envía a su destino de activación. El destino de activación suele ser una plataforma o herramienta de marketing que el equipo de marketing utiliza para gestionar sus campañas, como [Data 360 for Marketing (en inglés)](https://www.salesforce.com/products/data-cloud-marketing/).
4. El especialista en marketing lanza la campaña de marketing desde el destino de activación y analiza los resultados desde la plataforma de su elección.

### Más información

Para obtener más información sobre la segmentación, consulte estos recursos útiles:

- [Segmentación](https://help.salesforce.com/s/articleView?id=sf.c360_a_create_segments.htm&type=5) (Ayuda de Salesforce): acceda a un artículo exhaustivo sobre la segmentación y la activación en Data 360.
- [Módulo Segmentación y activación (en inglés)](https://trailhead.salesforce.com/content/learn/modules/customer-360-audiences-segmentation?trailmix_creator_id=mcguide2&trailmix_slug=customer-360-audiences-and-the-ethical-use-of-data) (Trailhead): aprenda a crear, filtrar y activar segmentos de marketing con Data 360.
- [Ejemplos de filtro de segmentación](https://help.salesforce.com/s/articleView?id=sf.c360_a_examples_of_segmentation_filters.htm&type=5) (Ayuda de Salesforce): vea algunos casos de uso frecuentes de la segmentación y obtenga inspiración para crear sus propios segmentos.
- [Data 360 y el uso ético de los datos (en ingles)](https://trailhead.salesforce.com/users/mcguide2/trailmixes/customer-360-audiences-and-the-ethical-use-of-data) (Trailhead): aprenda a utilizar prácticas éticas a la hora de crear segmentos de marketing en Data 360.

## Requisitos para la segmentación

### Requisitos de licencia

Para crear un segmento en Tableau, los analistas de datos necesitan una licencia de Creator para Tableau Cloud.

Para publicar un segmento en Data 360, los especialistas en marketing necesitan:

- Salesforce Developer, Enterprise, Performance o Unlimited Edition
- Licencia del complemento de Data 360 Segmentation and Activation (**Nota:** Desde septiembre de 2025, esta licencia del complemento no es necesaria. Para obtener más información, consulte [Cambios en las licencias, créditos y conjuntos de permisos de Data 360 de septiembre a noviembre de 2025](https://help.salesforce.com/s/articleView?id=005131350&type=1 "Enlace a la ayuda de Salesforce Data 360").
- Conjunto de permisos estándar de Data 360 y los permisos específicos de marketing adecuados (consulte [Conjuntos de permisos estándar de Data 360](https://help.salesforce.com/s/articleView?id=sf.c360_a_userpermissions.htm&type=5) para obtener más información)
- (Recomendado) [Data 360 for Marketing](https://www.salesforce.com/products/data-cloud-marketing/) para activar segmentos
- (Opcional) La licencia del complemento de Data 360 Ad Audiences para activar segmentos en plataformas publicitarias.

### Requisitos de datos

#### Fuentes de datos y conexiones

Para crear un segmento, la [fuente de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm) debe utilizar solamente una[conexión directa a los datos en tiempo real](https://www.tableau.com/es-es/blog/tableau-cloud-tips-extracts-live-connections-cloud-data) (sin extracciones), y la visualización debe utilizar una única fuente de datos. No se admiten fuentes de datos publicadas, ni varias conexiones ni fuentes de datos.

#### Configuración del modelo de datos

Cuando configure el modelo de datos en Data 360, asegúrese de:

- conectarse a un objeto de modelo de datos (DMO) de perfil y establecer ese DMO como la tabla que aparece más a la izquierda en la pestaña Fuente de datos;
- utilizar una única[clave principal](https://help.salesforce.com/s/articleView?id=sf.c360_a_primary_key.htm&type=5).

Cuando configure el modelo de datos en Tableau, asegúrese de:

- usar una tabla que se utilice solo una vez en la fuente de datos;
- usar únicamente una tabla en la capa lógica (no se admiten varias tablas lógicas);
- evitar incluir uniones de filas o tablas en SQL personalizado;
- utilizar solo uniones de filas entre DMO que coincidan con las relaciones existentes en Data 360;
- Utilice uniones lineales entre DMO en las que cada objeto solo se une a un único objeto (en lugar de unir varios objetos al mismo objeto)  
      
    Por ejemplo, en lugar de:  
    ![Ejemplo de una unión incompatible que conecta varias tablas al mismo objeto](/tableau/current/es-es/pro/desktop/es-es/Img/segments_joins1.png)  
      
    Haga esto:  
    ![Ejemplo de una unión compatible compuesta por tres tablas unidas solo a un único objeto cada una](/tableau/current/es-es/pro/desktop/es-es/Img/segments_joins2.png)
- usar expresiones de unión que incluyan únicamente campos (no se admiten cálculos ni uniones múltiples en una sola tabla) y el operador igual (no se admiten otros operadores).

Cuando conecte el modelo de datos de Tableau al modelo de datos de Data 360, puede recrear las porciones necesarias del modelo usando [uniones de Tableau](https://help.tableau.com/current/pro/desktop/es-es/joining_tables.htm).

#### Autenticación

Para crear segmentos en Tableau, debe permitir que Tableau se conecte a Data 360 mediante el conector de Salesforce Data 360. Si el conector de Data 360 aún no está configurado en su sitio de Tableau, [sigue estos pasos](https://help.tableau.com/current/server/es-es/config_oauth_sfdc_cdp.htm).

Una vez conectada, agregue los siguientes ámbitos en la aplicación:

- Realizar consultas ANSI SQL en los datos de Salesforce Data Cloud (cdp\_query\_api)
- Administrar datos de perfil de Customer Data Platform (cdp\_profile\_api)
- Administrar datos de la API de ingesta de Customer Data Platform (cdp\_ingest\_api)
- Realizar segmentación en los datos de Data 360 (cdp\_segment\_api)

#### Requisitos de permisos de usuario

Para crear un segmento, trabaje con su administrador de Salesforce para confirmar que tiene acceso a las siguientes interfaces de programación de aplicaciones (API):

- Acceso de escritura para la [API de creación de segmentos (en inglés)](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_cdp_ssot_segments.htm)
- Acceso de lectura para la[API de metadatos de Data 360](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360a_api_metadata_api.htm)

#### Requisitos de campos

Cuando cree un segmento, use en los filtros campos de base de datos ya existentes (en lugar de campos creados por Tableau) o [grupos](https://help.tableau.com/current/pro/desktop/es-es/sortgroup_groups_creating.htm). Los campos que se convierten a otro tipo de datos pueden provocar errores.

Los filtros de segmento no admiten los siguientes tipos de campo:

- medidas con las agregaciones MEDIAN, PERCENTILE o ATTR
- cálculos de tablas
- cálculos
- agrupaciones
- grupos basados en conjuntos, cálculos o campos combinados
- campos generados por Tableau, como por ejemplo:
    
    - campos de metadatos (nombres o valores de medidas)
    - campos relacionados con mapas generados (latitud y longitud)
    - campos de tipo tabla (recuento de objetos o tabla lógica)
- información calculada
- clústeres

#### Requisitos de filtro

Cuando crea un segmento, se aplican múltiples filtros según su configuración. Los filtros de segmento pueden incluir una combinación de filtros de fuente de datos, filtros de contexto, filtros de vista y filtros basados en su selección de visualización.

Utilice filtros cuantitativos para:

- una medida (con o sin agregación)
- un rango de fechas

Utilice filtros categóricos para segmentos con valores individuales seleccionados.

Los segmentos no admiten los siguientes tipos de filtro:

- filtros categóricos con un filtro superior, comodín o de condición
- relativos a los filtros de fecha actual de algún modo distinto a la fecha y año de N siguientes o últimos
- relativos a los filtros de fecha actual de algún modo distinto a la fecha, mes y año del período actual
- filtros de fecha con el formato Mes/Día/Año
- filtros de fecha con truncado de fechas
- filtros de fecha con una comparación precisa entre dos campos de fecha y hora

Se admiten filtros de fecha relativa con una fecha fija especificada.

## Creación de un segmento con datos de participación

Para crear un segmento de Tableau para Data 360 utilizando datos de participación, debe configurar correctamente el modelado en Tableau mediante cláusulas de unión.

Utilice uniones de columnas en una única tabla lógica y únalas en el mismo campo siguiendo la definición de las relaciones de la pestaña Modelo de datos de Data 360.

Por ejemplo, para crear un segmento utilizando los datos de participación por correo electrónico de un individuo unificado en Tableau, configure el modelo de datos y asigne las relaciones como se muestra a continuación.

![Asignación del modelo de datos con datos de participación por correo electrónico y un individuo unificado](/tableau/current/es-es/pro/desktop/es-es/Img/UnifiedInd1.png)  
![Asignación del modelo de datos con datos de participación por correo electrónico y un individuo unificado](/tableau/current/es-es/pro/desktop/es-es/Img/UnifiedInd2.png)  
![Asignación del modelo de datos con datos de participación por correo electrónico y un individuo unificado](/tableau/current/es-es/pro/desktop/es-es/Img/UnifiedInd3.png) ![Asignación del modelo de datos con datos de participación por correo electrónico y un individuo unificado](/tableau/current/es-es/pro/desktop/es-es/Img/UnifiedInd4.png)

**Nota:** Este ejemplo se ofrece únicamente con fines ilustrativos. Los datos de su instancia de Data 360 pueden utilizar distintas relaciones.

## Crear un segmento en Tableau

1. En Tableau, seleccione la porción deseada de los datos en su visualización y luego haga clic con el botón derecho y seleccione Publicar segmento en Salesforce.
    
    ![Una visualización con una poción de datos seleccionada y la opción del menú Publicar segmento en Salesforce seleccionada.](/tableau/current/es-es/pro/desktop/es-es/Img/TableauSegmentMenu.png)
2. Configure el segmento en el cuadro de diálogo Crear segmento para Data 360.
    
    Es obligatorio especificar el Nombre del segmento. El nombre debe comenzar con una letra y sólo puede contener caracteres alfanuméricos y guiones bajos. No puede contener guiones bajos consecutivos ni terminar con un guión bajo, y no se permiten espacios. En Data 360, el nombre del segmento se muestra como el nombre que especifica en el campo Nombre del segmento, más una marca de tiempo del momento en que crea el segmento.
    
    Cuando agrega filtros en el cuadro de diálogo, los nombres de los campos de filtro aparecen debajo de Reglas.
    
    Puede pasar el cursor sobre una regla para obtener más información sobre ella, como el filtro o la selección de marca en la que se creó la regla. Es posible que se filtren varias reglas en el mismo campo, pero aprender más sobre los orígenes de una regla puede ayudar a identificar cualquier duplicado.
    
    A medida que agregue cada filtro, se mostrará el recuento de población del segmento. El recuento de población representa el recuento de puntos de datos individuales (normalmente clientes) que cumplen con los criterios de filtro. Puede utilizar el recuento de población para verificar que el segmento funciona según lo previsto asegurándose que el recuento es el mismo en Tableau y Data 360. Tableau cuenta todos los registros individuales de la visualización, pero el segmento cuenta únicamente individuos únicos. Para ver los individuos únicos de una visualización de Tableau que coincide con el recuento de segmentos, utilice la función agregada Conteo definido (COUNTD).
    
    Cuando agrega reglas, la Descripción se prerellena con detalles sobre ellas. Puede editar la descripción según sea necesario, pero hay un máximo de 255 caracteres. Una descripción es opcional, pero puede facilitar la búsqueda del segmento en Data 360.
3. Haga clic en Crear. Cuando se genera el segmento, aparece un mensaje de confirmación con un enlace para visualizar el segmento en Data 360.
    
    ![Mensaje de confirmación del segmento publicado con un enlace para visualizarlo en Data Cloud.](/tableau/current/es-es/pro/desktop/es-es/Img/SegmentToast.png)
    
    Si recibe un error después de hacer clic enCrear, confirme que cumple los [requisitos para publicar en Data 360](#Requirem) y [compruebe el estado de la instancia de Salesforce de su organización](https://help.salesforce.com/s/articleView?id=000384755&type=1).
4. En el mensaje de confirmación, haga clic en Ver en Data 360.
    
    Puede modificar las propiedades Segment Name (Nombre del segmento), Description (Descripción) y Publish Schedule (Programa de publicación) de los segmentos creados en Tableau en Data 360. Para ello, haga clic en Edit Properties (Editar propiedades).
    
    No puede revisar las reglas de un segmento después de publicarlo. En su lugar, debe [eliminar el segmento en Data 360](https://help.salesforce.com/s/articleView?id=sf.c360_a_delete_segment.htm&type=5) y crear uno nuevo en Tableau.
5. Desde Data 360, su equipo de marketing puede [publicar el segmento en los objetivos de activación apropiados](https://help.salesforce.com/s/articleView?id=sf.c360_a_publish_segment.htm&type=5).