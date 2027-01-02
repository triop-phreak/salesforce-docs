---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2c6454925d8e1e436c62d2634d593fda6f4c6fa73298b8915c5a13ad3eedd332
title: Extensibilidad
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/blueprint/bp_extensibility.md
canonical_url: https://help.tableau.com/current/blueprint/es-es/bp_extensibility.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 424c848d18c20e1ddc623fac812f8f04f7530728de7a1047c261671893945e34
description: "Blueprint overview of Tableau extensibility APIs: REST, Hyper, WDC, JavaScript, Extensions, and TSM."
---
[Saltar al contenido principal](#main-content)

# Extensibilidad

> [!TIP]
> 
> Este contenido es parte de Tableau Blueprint, un marco de madurez que le permite ampliar y mejorar la forma en que su organización utiliza los datos para generar impacto. Para comenzar su recorrido, complete nuestra [evaluación](https://www.tableau.com/es-es/learn/webinars/tableaus-blueprint-self-assessment).

Tableau admite un marco de extensibilidad sólido para integraciones empresariales profundas y complejas, así como para soluciones de análisis incorporado. La extensibilidad abarca desde la automatización de tareas administrativas hasta la integración de visualizaciones relevantes y las aplicaciones del portal empresarial. Además, incluye la transformación de los datos de cualquier fuente a un formato compatible con Tableau y facilita la automatización del sistema con un conjunto cada vez mayor de API basadas en estándares. Para obtener más información, consulte las [herramientas de TI](https://www.tableau.com/es-es/enterprise-it/tools) y el [programa para desarrolladores de Tableau](https://www.tableau.com/es-es/developer).

## API de REST

Con la [API de REST](https://www.tableau.com/es-es/developer/automation#reveal) de Tableau, puede crear, leer, actualizar, eliminar y administrar las entidades de Tableau Server y Tableau Cloud mediante programación a través de HTTP. La API le permite acceder fácilmente a las funcionalidades subyacentes de las fuentes de datos, los proyectos, los libros de trabajo, los usuarios del sitio y los sitios en Tableau Server o Tableau Cloud. Puede usar este acceso a fin de crear sus propias aplicaciones personalizadas o scripts para las interacciones con recursos de Tableau.

## API de Hyper

Tableau Server proporciona soporte directo y conectividad para una gran cantidad de fuentes de datos. Sin embargo, en ciertas ocasiones, querrá procesar previamente los datos o acceder a ellos y recopilarlos desde otras aplicaciones antes de usarlos en Tableau. La [API de Hyper de Tableau](https://help.tableau.com/current/api/hyper_api/es-es/index.html) incluye un conjunto de funcionalidades que puede usar para automatizar las interacciones con los archivos de extracciones de Tableau (.hyper) para Tableau Server 10.5 y versiones posteriores y también Tableau Cloud. Estas funciones incluyen lo siguiente:

- Crear archivos de extracciones para fuentes de datos que no son compatibles con Tableau.
- Automatizar los procesos personalizados de extracción, transformación y carga (ETL). Por ejemplo, es posible implementar actualizaciones continuas definidas o incrementales personalizadas.
- Recuperar datos de un archivo de extracción.

La API de Hyper ofrece las mismas opciones para crear archivos de extracciones que la API de extracción 2.0 anterior y nuevas funcionalidades. Puede crear, leer, actualizar y eliminar datos (CRUD) en archivos .hyper y, al mismo tiempo, aprovechar la gran velocidad de Hyper para crear y actualizar archivos de extracción. Cargue datos directamente desde archivos CSV sin tener que escribir código. Con el potencial de SQL para interactuar con datos en archivos .hyper, la API ofrece métodos para ejecutar comandos de SQL arbitrarios en archivos .hyper.

## Conector de datos web

Puede usar el [SDK de conector de datos web](https://www.tableau.com/es-es/developer/data-connectivity#reveal) de Tableau a fin de crear conectores para fuentes de datos adicionales con JavaScript y HTML en Tableau Server y Tableau Cloud. Los conectores de datos web (WDC) son páginas web que ofrecen una conexión de datos accesible a través de HTTP para fuentes de datos que no tengan ya un conector en Tableau. Los WDC permiten a los usuarios conectarse a prácticamente cualquier dato accesible a través de la web y crear extracciones para sus libros de trabajo. Las fuentes de datos de un WDC pueden incluir servicios web internos, datos JSON, API de REST y otras fuentes accesibles a través de HTTP o HTTPS. Los usuarios pueden crear su propio WDC o utilizar conectores creados por terceros. Para obtener más información, visite [Cómo usar un conector de datos web en Tableau Server y Tableau Cloud](https://help.tableau.com/current/pro/desktop/es-es/examples_web_data_connector.htm#how-to-use-a-web-data-connector-on-tableau-server-and-tableau-online). Para obtener más información sobre los conectores de la comunidad, consulte el [foro sobre conectores de datos web](https://community.tableau.com/community/developers/web-data-connectors).

## API de JavaScript

La [API de JavaScript](https://help.tableau.com/current/api/js_api/es-es/JavaScriptAPI/js_api.htm) de Tableau permite integrar completamente las visualizaciones de Tableau en sus aplicaciones web. La API utiliza una arquitectura basada en eventos. Esta ofrece flexibilidad para controlar por completo las acciones de los usuarios en las visualizaciones de Tableau y sus interacciones. Por ejemplo, su empresa podría tener un portal web que conecte varias líneas de aplicaciones empresariales y dashboards. Para que resulte más fácil para los usuarios, es posible que prefiera tener una interfaz de usuario coherente en todas las aplicaciones. Con la API de JavaScript puede crear botones y otros controles según su estilo preferido a fin de administrar los elementos de los dashboards de Tableau.

## API de extensiones

Los desarrolladores pueden usar las [API de extensiones](https://www.tableau.com/es-es/developer/extensions) para crear extensiones de dashboards. Estas permiten a los clientes integrar datos de otras aplicaciones e interactuar con ellos directamente desde un dashboard de Tableau. Incluyen, por ejemplo, la funcionalidad de reescritura, las interfaces interactivas personalizadas y la integración de productos de terceros. Las extensiones del dashboard se ejecutan en áreas personalizadas del dashboard e interactúan con el resto de los elementos con la [API de extensiones de Tableau](https://tableau.github.io/extensions-api). En [Tableau Exchange](https://extensiongallery.tableau.com/) puede consultar las extensiones de terceros disponibles. Es necesario aprobar las extensiones para publicarlas en Tableau Server ([Windows](https://help.tableau.com/current/server/es-es/dashboard_extensions_server.htm) | [Linux](https://help.tableau.com/current/server-linux/es-es/dashboard_extensions_server.htm)). Los administradores de Tableau Server pueden habilitarlas por servidor o por sitio en función de la revisión del código y la evaluación de seguridad. Para obtener información sobre Tableau Cloud, visite [Administrar extensiones de dashboard en Tableau Cloud](https://help.tableau.com/current/online/es-es/dashboard_extensions_server.htm).

## API de documentación

La [API de documentación](https://www.tableau.com/es-es/developer/tools/document-api) proporciona una ruta compatible para modificar el libro de trabajo de Tableau y el XML de la fuente de datos. Con Python, puede crear una plantilla de un libro de trabajo en Tableau e implementarlo fácilmente en varios servidores, actualizar las fuentes de datos y las conexiones, y evaluar los campos dentro de una fuente de datos.

## API de TSM

Tableau Server incluye un conjunto de servicios de administración llamados Tableau Services Manager (TSM). En este conjunto de documentos se describe la versión preliminar de la [API de TSM (0.5 alfa)](https://help.tableau.com/v0.0/api/tsm_api/es-es/index.htm). Puede utilizarla para llevar a cabo una amplia variedad de tareas, entre otras, iniciar y detener Tableau Server, ver el estado de los servicios y los nodos, hacer una copia de seguridad de Tableau Server y restaurarla, realizar modificaciones en la configuración y la topología, cambiar la asignación de puertos para los servicios y crear archivos para los archivos de registro.

## API de metadatos

Es posible realizar consultas en las tablas, las fuentes de datos, los libros de trabajo y las hojas en Tableau Server y Tableau Cloud a través de la [API de metadatos de Tableau](https://help.tableau.com/current/api/metadata_api/es-es/index.html). La API es rápida y flexible e incluye atributos habituales como el nombre, el nombre de host y el URI, así como información específica del tipo, como el tipo de datos de los campos, y la certificación. Además, permite realizar consultas acerca de los elementos conectados, como por ejemplo las tablas y las columnas utilizadas por una fuente de datos específica. Además de la API de metadatos, hay otros métodos de metadatos disponibles en la API de REST de Tableau. Puede consultarlos en el tema [Metadata Methods](https://help.tableau.com/current/api/rest_api/es-es/REST/rest_api_ref_metadata.htm) (Métodos de metadatos).

## Arranque de aplicaciones móviles

Desarrolle aplicaciones móviles personalizadas con el arranque de aplicaciones móviles (MAB). El MAB es una aplicación móvil de código abierto de muestra. En esta aplicación, se indica cómo conectarse y permanecer conectado a los servidores de Tableau, e incorporar contenido de Tableau. Además, se explica cómo utilizar la API de JavaScript de Tableau para insertar el contenido de Tableau que desea tener a su alcance. Para obtener más información, consulte [Arranque de aplicaciones móviles: React Native](https://github.com/tableau/mobile-app-bootstrap-react-native), [Arranque de aplicaciones móviles: Cordova](https://github.com/tableau/mobile-app-bootstrap-cordova) o [Arranque de aplicaciones móviles: Objective-C](https://github.com/tableau/mobile-app-bootstrap-objc).

## API de Webhooks

Webhooks ofrece un método común para crear flujos de trabajo automatizados que respondan a eventos en la implementación de Tableau. Puede comenzar a crear flujos de trabajo con Tableau Server 2019.4 y versiones posteriores, y también con Tableau Cloud. Para obtener más información, visite [la documentación sobre Webhooks y algunas muestras](https://github.com/tableau/rest-api-samples/tree/master/postman).