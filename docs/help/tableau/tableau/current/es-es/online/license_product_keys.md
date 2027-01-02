---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9a99a923c9a544fdfc8296b9571e0dfa2277879773ee22f237f89149ec6153b0
title: Comprender modelos de licencias
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/license_product_keys.md
canonical_url: https://help.tableau.com/current/online/es-es/license_product_keys.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f3b6a4bc0c6a834d4112dd43a9ab804535001b6b03b22c28953ea50b3d025009
description: Understand Tableau license models, editions, product keys, and subscriptions.
---
[Saltar al contenido principal](#main-content)

# Comprender modelos de licencias

En este tema se describen los diferentes modelos de licencias y las claves de producto o suscripciones asociadas a ellos. Una imagen útil de cómo se representan las claves de producto y las suscripciones en Tableau Cloud se puede encontrar en el [Portal del cliente de Tableau](http://customer.tableausoftware.com/).

Al ver claves de producto usando el Portal del cliente de Tableau (Tableau Desktop y Tableau Prep Builder), tenga en cuenta los prefijos específicos del producto.

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td>Prefijo de clave de producto</td><td>Descripción</td></tr><tr><td>TC</td><td>Clave de producto de Tableau Creator, se puede utilizar para activar o desactivar <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> y <span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span>.</td></tr><tr><td>TD</td><td>Clave de producto de <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, se puede utilizar para activar o desactivar <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> solamente. Esta es una clave de producto heredada que ya no se vende ni se proporciona.</td></tr></tbody></table>

## Modelos de duración de licencias

El modelo de duración de las licencias de Tableau se define por la métrica que permite usar Tableau Cloud. Las licencias temporales también se denominan licencias de suscripción. Tableau actualmente vende acceso a Tableau Cloud con licencias de suscripción. En el modelo de licencia de suscripción, los clientes pagan una suscripción anual. Si la suscripción caduca, el software dejará de funcionar.

Las licencias de suscripción de Tableau Cloud se basan en roles, núcleos o capacidades. Se puede comprar una única clave de licencia con todos los roles y funciones, y esta licencia se denomina Licencia de suscripción actualizable (USL). Solo es necesario activar una clave en Tableau Cloud para representar la compra completa.

- Una _licencia basada en roles_ le permite agregar usuarios según las licencias disponibles de cada tipo de rol.
- Una licencia _basada en el uso_ no impone restricciones en cuanto al número de cuentas Viewer en Tableau Cloud. En cambio, la licencia es por uso, más específicamente impresiones analíticas. Una _licencia basada en el uso de Análisis incorporado_ es un tipo de licencia basada en el uso.
- Una _licencia basada en capacidades_ proporciona usuarios Viewer ilimitados para Tableau Cloud, reemplazando las licencias Viewer por usuario por mes. En lugar de pagar por Viewer, compra unidades de capacidad que definen cuánto uso simultáneo puede admitir su implementación. Se requiere al menos una implementación de licencia de Creator. Los Creators y Explorers siguen teniendo licencias por usuario al mes.

### Modelo de licencia basado en roles

Tableau ofrece licencias de duración limitada basadas en roles que proporcionan una serie de funcionalidades a distintos precios. Hay cuatro tipos de licencias de términos basadas en roles disponibles: Display, Viewer, Explorer y Creator.

- _Las licencias de visualización_ permiten a los usuarios compartir y mostrar contenido de Tableau con una amplia audiencia interna de usuarios que consumen dashboards a través de pantallas compartidas sin interacción. No hay un rol en el sitio separado para las licencias de Display; cuando se usa una licencia Display, los administradores crean una cuenta de inicio de sesión dedicada para cada ubicación de Display con licencia, que no es lo mismo que la cuenta de inicio de sesión de un usuario individual, y asignan la función de sitio máxima de Viewer.
- Las _licencias Viewer_ permiten a los usuarios consultar libros de trabajo e interactuar con ellos en Tableau Cloud. También permiten a los usuarios acceder a Tableau Mobile, añadir comentarios a los libros de trabajo, descargar versiones .png y .pdf y datos de resumen de libros de trabajo, crear suscripciones y recibir alertas de datos.
- Las _licencias Explorer_ equivalen a las licencias de duración limitada basadas en usuarios que están disponibles en las versiones anteriores de Tableau Cloud e incluyen las funcionalidades que se proporcionan con las licencias Viewer. La licencia Explorer permite acceder a las funcionalidades de creación de libros de trabajo desde un navegador web, así como a varias funciones de colaboración.
- La _licencias Creator_ permiten usar una gran variedad de funcionalidades con Tableau Cloud. Además, permiten usar Tableau Desktop y Tableau Prep Builder. Una licencia Creator permite usar todas las funcionalidades disponibles de la licencia Explorer, así como las siguientes funciones al usar Tableau Cloud:
    - Crear y publicar libros de trabajo nuevos a partir de una fuente de datos nueva.
    - Editar fuentes de datos insertadas en el panel Datos.
    - Crear y publicar conexiones de datos nuevas.
    - Use la activación de Administración de licencias basadas en inicio de sesión en Tableau Desktop y Tableau Prep Builder.

### Modelo de licencia basado en el uso

En el modelo de licencia basado en el uso (UBL), los usuarios Viewer reciben una licencia por uso medida en impresiones analíticas, mientras que los roles Creator y Explorer se definen por usuario.

Una impresión analítica es aquella que se genera cuando un usuario Viewer con licencia basada en el uso (que debe ser externo a su organización) accede a uno o más análisis incorporados dentro de su aplicación externa (o relacionados con ella) o a una métrica de Pulse. Por ejemplo, cuando un espectador está realizando las siguientes acciones:

- Cargando un dashboard.
- Cargando una hoja de trabajo.
- Descargando o exportando una visualización (dashboard u hoja de trabajo) como una imagen, un PDF, un libro de trabajo de PowerPoint o Tableau a través de la API o la interfaz de usuario.
- Recibiendo una suscripción.
- Solicitudes exitosas de información detallada de Pulse. Una solicitud de detalles exitosa puede ocurrir ya sea por parte de usuarios que interactúan con la interfaz Pulse dentro de Tableau o por escenarios integrados donde una aplicación externa realiza solicitudes a la API Pulse Insights.
- Obtener una respuesta de una solicitud de VizQL Data Service.

**Nota:** Tableau Pulse estará disponible para sitios basados en el uso en el momento de su lanzamiento y empezará a medir impresiones analíticas en junio de 2024.

Los administradores del sitio recibirán [correos electrónicos de descripción general mensuales](https://help.salesforce.com/s/articleView?id=000390885&type=1) que informarán sobre el consumo de impresiones analíticas para que puedan realizar un seguimiento de su uso y administrar su presupuesto. También puede solicitar métricas de uso en cualquier momento a sus administradores de cuentas para supervisar el uso.

### Modelo de licencia basado en la capacidad

A partir de julio de 2026, el modelo de licencia basado en capacidad brinda a los clientes que necesitan expandir y escalar su acceso de análisis de manera más amplia la opción de comprar unidades basadas en capacidad.

En un modelo de licencia basado en la capacidad, los usuarios Viewer no tienen licencia por cuenta de usuario. En su lugar, puede comprar Bloques de Viewer basados en la capacidad que definen cuánto uso simultáneo debe admitir su implementación. Con este modelo, no hay límite en la cantidad de cuentas de usuario Viewer que puede agregar a Tableau Cloud.

Las licencias de Creators y Explorers se siguen otorgando por usuario y por mes. Se requiere al menos una licencia de Creator por implementación para poder comprar bloques de Viewer basados en la capacidad. Una implementación puede usar licencias de Viewer basadas en capacidad o basadas en roles, pero no ambas.

Cada Bloque de Viewer basado en la capacidad define límites para los siguientes tipos de acciones. Estos tipos están sujetos a cambios a medida que nuestra infraestructura evoluciona.

**Acciones de visualización:**

- Abrir y actualizar dashboards y vistas
- Llamadas a la API de VizQL Data Service (VDS)
- Explorar las métricas de Pulse
- Llamadas a la API de información de Pulse

**Acciones en segundo plano:** 

- Actualizaciones de extracciones concurrentes
- Llamadas a la API de extracción
- Llamadas a la API de publicación
- Suscripciones simultáneas
- Resúmenes de Pulse programados

Las licencias basadas en capacidad están disponibles en las ediciones Standard, Enterprise, Cloud+ y Tableau+ Bundle. La capacidad se aprovisiona a nivel de inquilino y los administradores de la nube de Tableau pueden asignarla a sitios individuales en Tableau Cloud Manager (TCM). Para obtener más información sobre tipos y límites de capacidad específicos, consulte [Capacidad de Tableau Cloud](https://help.tableau.com/current/online/es-es/to_site_capacity.htm).

## de licencia basado en el uso de Análisis incorporado

La oferta de análisis integrado de Tableau es una licencia de uso limitado para Tableau Cloud que se pone a disposición de los clientes que desean integrar el análisis de Tableau Cloud incorporado en una solución externa para proporcionar contenido y conocimientos de Tableau a clientes fuera de su organización.

**Nota:** Las licencias de Análisis incorporado no se pueden usar en el mismo entorno que las licencias de uso completo. Para cambiar a una licencia de análisis incorporado, primero desactive sus licencias de uso completo existentes y luego active la licencia de análisis incorporado.

Por ejemplo, usemos como ejemplo una organización que ejecuta un servicio donde analizan los datos de los consumidores y generan informes sobre patrones de comportamiento con respecto a diferentes datos demográficos de los consumidores. En este escenario, Tableau Cloud actúa para complementar una aplicación propietaria llamada "Analizador demográfico" y se conecta con archivos TXT exportados y una base de datos SQL. La organización pone las visualizaciones a disposición de sus clientes en un portal seguro, donde los clientes inician sesión para administrar su cuenta y ver los resultados. Los usuarios finales se identifican de forma exclusiva por la cuenta que utilizan para acceder al portal.

Para verificar la licencia, póngase en contacto con el equipo de [Éxito de los clientes](https://www.tableau.com/es-es/support/customer-success).

## Ediciones de licencia

Las ediciones de licencia incluyen un conjunto de características y funcionalidades a las que tienen derecho los usuarios. Las ediciones de licencia no se pueden combinar dentro de una implementación, lo que significa que todos los usuarios de una implementación deben tener la misma edición de licencia. Considere las necesidades de toda su implementación al seleccionar su edición de licencia.

### Ediciones de licencia de Tableau Cloud

- #### Licencia de Tableau Standard Edition
    
    La edición Standard de Tableau es la edición base de Tableau Cloud. Proporciona acceso a Tableau Cloud para cada usuario con licencia, así como gobernanza, colaboración, preparación de datos y funcionalidad de análisis visual.
- #### Licencia de Tableau Enterprise Edition
    
    La edición Enterprise está diseñada para entornos empresariales sofisticados en Tableau Cloud. Es ideal para organizaciones que requieren funciones avanzadas de administración, seguridad y gestión de datos para escalar a más usuarios en entornos de datos más complejos y cumplir con los estándares empresariales.
    
    Para obtener más información y una lista de funcionalidades incluidas con Tableau Enterprise, consulte [Acerca de Tableau Enterprise](https://help.tableau.com/current/online/es-es/to_tab_enterprise_features.htm).
- #### Licencia de Tableau Cloud+ Edition
    
    La edición de Tableau Cloud+ está disponible únicamente para Tableau Cloud. Está diseñada para la adopción integral de análisis de autoservicio impulsados por IA. Incluye funcionalidades premium diseñadas para implementaciones más grandes o complejas, como la funcionalidad de IA premium con Tableau Agent, un límite de 50 sitios, Release Preview y Premier Success para Tableau Cloud.
    
    Para obtener más información y una lista de funcionalidades incluidas con Tableau Cloud+, consulte [Acerca de la edición Tableau Cloud+](https://help.tableau.com/current/online/es-es/to_tab_cloud_plus_features.htm).
- #### Licencia de Tableau+ Bundle
    
    Tableau+ Bundle está disponible en Tableau Cloud. Incluye análisis de agentes con Tableau Next y la licencia de Tableau Cloud+ Edition.
    
    Para obtener más información y una lista de funcionalidades incluidas con Tableau+ Bundle, consulte [Acerca de Tableau+ Bundle](https://help.tableau.com/current/online/es-es/to_tab_plus_features.htm).

### Ediciones de licencia de Tableau Server

- #### Licencia de Tableau Standard Edition
    
    La edición Standard de Tableau es la edición base de Tableau Server. Proporciona acceso a Tableau Server para cada usuario con licencia, así como gobernanza, colaboración, preparación de datos y funcionalidad de análisis visual.
- #### Licencia de Tableau Enterprise Edition
    
    La edición Enterprise está diseñada para entornos empresariales sofisticados en Tableau Server. Es ideal para organizaciones que requieren funciones avanzadas de administración, seguridad y gestión de datos para escalar a más usuarios en entornos de datos más complejos y cumplir con los estándares empresariales.
    
    Para obtener más información y una lista de funcionalidades incluidas con Tableau Enterprise, consulte [Acerca de Tableau Enterprise](https://help.tableau.com/current/online/es-es/to_tab_enterprise_features.htm).
- #### Licencia de la edición Tableau Server+
    
    La edición Server+ está diseñada para organizaciones que desean aprovechar toda la potencia de Tableau Server con la flexibilidad y la inteligencia para escalar aún más. Es ideal para empresas que requieren entornos de implementación ampliados (1 entorno de producción y hasta 6 entornos de no producción adicionales para pruebas), configuración acelerada con contenedores prediseñados, y soporte de éxito premium para impulsar la adopción y maximizar el valor en toda la organización.
    
    Para obtener más información y una lista de funcionalidades incluidas con Tableau Server+, consulte [Acerca de la edición Tableau Server+](https://help.tableau.com/current/online/es-es/tab_server_plus_features.htm "Enlace a un tema sobre las funcionalidades de Tableau Server+") en la ayuda de Tableau Server.

## Licencias de Conexión privada

Si tiene Tableau Cloud con una edición de licencia de Tableau Enterprise, Tableau Cloud+ o Tableau Cloud+ Bundle, Private Connect está disponible para su compra como una licencia complementaria. Necesita una licencia complementaria para cada conexión privada.

También necesita comprar bloques de uso de datos para enviar y recibir datos a través de la conexión privada. El uso de datos de la conexión privada se factura por terabyte.

Los resúmenes mensuales de uso se envían como se describe en [Preguntas frecuentes sobre el resumen mensual de la cuenta](https://help.salesforce.com/s/articleView?id=000390885&type=1). Los administradores de la nube que desean estadísticas más frecuentes y granulares pueden usar el [Registro de actividad](https://help.tableau.com/current/online/es-es/activity_log_overview.htm) para obtener el uso. El ID de extremo de conexión privada que aparece en la lista de conexiones privadas en Tableau Cloud Manager se asigna a `endpointID` en los eventos del registro de actividad.

## Licencias de funcionalidades

**Importante:** A partir del 16 de septiembre de 2024, Advanced Management y Data Management dejarán de estar disponibles como opciones complementarias independientes. Las capacidades de Advanced Management y Data Management solo están disponibles si las compró previamente o si compra ciertas ediciones con licencia: Tableau Enterprise, Tableau Cloud+, o Tableau+ Bundle (disponible para Tableau Cloud), o Tableau Enterprise o Tableau Server+ (disponible para Tableau Server).

Las licencias de funcionalidades se venden de forma diferente que otras licencias. Las funcionalidades con licencias independientes deben tener licencia para cada usuario de la implementación.

Estas funcionalidades se licencian cada año, en el contexto de la concesión de licencias, la disponibilidad de estas funcionalidades para la base de usuarios es “todas o ninguna”:

- Data Management
- Advanced Management
- Administración de licencias basada en el inicio de sesión

**Nota:** Las licencias de suscripción actualizables incluyen funcionalidades y roles en una sola licencia. Ya no necesita activar varias licencias y claves de producto para diferentes funcionalidades y sus roles asociados.

### Data Management

La licencia de Data Management incluye Tableau Catalog y Tableau Prep Conductor. Para obtener más información, consulte [Acerca de Data Management](https://help.tableau.com/current/online/es-es/dm_overview.htm)

### Advanced Management

Tableau Cloud Advanced Management tiene una licencia por cada implementación. Para obtener más información sobre Advanced Management y las capacidades incluidas, consulte [Acerca de Tableau Advanced Management en Tableau Cloud](https://help.tableau.com/current/online/es-es/itm_intro.htm).

### Administración de licencias basada en el inicio de sesión

La administración de licencias basada en inicio de sesión (LBLM) simplifica las licencias para Tableau Desktop y Tableau Prep Builder. En lugar de que los usuarios finales necesiten activar claves de producto, los Creator de Cloud pueden activar y usar Tableau Desktop y Tableau Prep Builder iniciando sesión en el sitio de la nube (LBLM).

Para obtener más información, consulte [Activar Tableau utilizando la administración de licencias basada en el inicio de sesión](https://help.tableau.com/current/online/es-es/license_lblm.htm).