---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 89311d715dac09448ddc916a86692bf5521f18653545e396b6dd802ec2730e51
title: Conectores creados con el SDK de Conector de datos web 3.0
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/examples_wdc_connector_sdk.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/examples_wdc_connector_sdk.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 665edd4ecc730940b0bd68d4a5a8b7d27f37e40b66b7d70ffe1b060cb90ba4f5
description: Use and build connectors with the Web Data Connector 3.0 SDK for web data and APIs.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Saltar al contenido principal](#main-content)

# Conectores creados con el SDK de Conector de datos web 3.0

Web Data Connector 3.0 es la última versión del conector de datos web, la solución de Tableau para conectarse a datos en aplicaciones y servicios web que están expuestos a través de API en lugar de controladores ODBC/JDBC.

El SDK de Web Data Connector 3.0 proporciona las herramientas que necesita para crear su propio conector personalizado para datos web.Además, los conectores creados por socios se pueden usar desde Tableau Exchange.

**Nota:** Web Data Connector 3.0 fue parte de la versión 2022.3 de Tableau.

## Acerca del Conector de datos web 3.0

A diferencia de iteraciones anteriores del conector de datos web, y de forma análoga al SDK de Tableau Connector, Web Data Connector 3.0 le permite crear un conector personalizado para datos web y empaquetar el conector como un archivo .taco.Los conectores WDC 3.0 se pueden usar como cualquier conector basado en controladores creado con el SDK de Tableau Connector y no es necesario que aloje el conector en su propio servidor web.

Al igual que otros conectores .taco, los conectores WDC 3.0 son archivos .jar empaquetados y firmados que contienen un conjunto de archivos XML y Javascript/TypeScript.Estos archivos definen el aspecto y el comportamiento del conector, incluidas:

- Una interfaz de usuario de conector basada en web
- Llamadas API para recuperar datos de su aplicación o punto final de servicio
- Instrucciones para mapear los datos recuperados en extracciones de Tableau

### Limitaciones del conector WDC 3.0

- Cuando se utiliza una fuente de datos WDC 3.0 en una conexión en Tableau, _no_ se admite la adición de varias conexiones a otras fuentes de datos.
- Web Data Connector 3.0 sigue siendo solo de extracción, pero por lo demás le permite visualizar sus datos y publicar su análisis como cualquier otra fuente de datos.

## Crear su propio conector

Para comenzar a crear su propio conector personalizado, consulte la [documentación oficial de Web Data Connector 3.0](https://help.tableau.com/current/api/webdataconnector/es-es/index.html).

## Usar un conector creado con el SDK de Conector de datos web 3.0

Después de crear un conector con el SDK del Conector de datos web 3.0, siga estos pasos para usarlo con Tableau:

1. Descargue el archivo del conector: \[nombre del conector\].taco.
2. Coloque el archivo .taco en el siguiente directorio (ubicación predeterminada):
    - Para 2021.2 y posteriores:<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 264px;"><col style="width: 33%;"><col></colgroup><tbody><tr><th>Para <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></th><th>Para Tableau Prep Builder</th><th>Para Tableau Server</th></tr><tr><td><ul><li>Windows: C:\Users\[Windows User]\Documents\Mi repositorio de Tableau\Connectors</li><li>macOS: /Users/[user]/Documents/Mi repositorio de Tableau/Connectors</li></ul></td><td><ul><li>Windows: C:\Users\[Windows User]\Documents\My Tableau Prep Repository\Connectors</li><li>MacOS: /Usuarios//Documentos/Mi repositorio de Tableau Prep/Conectores</li></ul></td><td><ul><li><p>Windows: C:\Archivos de Programa\Tableau\Conectores</p></li><li><p>Linux: /opt/tableau/connectors</p></li></ul></td></tr></tbody></table>
    - Para 2021.1 y anteriores:<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 33%;"><col style="width: 33%;"><col></colgroup><tbody><tr><th>Para <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></th><th>Para Tableau Prep Builder</th><th>Para Tableau Server, Tableau Prep Conductor, Tableau Prep Flow Authoring</th></tr><tr><td><ul><li>Windows: C:\Users\[Windows User]\Documents\Mi repositorio de Tableau\Connectors</li><li>macOS: /Users/[user]/Documents/Mi repositorio de Tableau/Connectors</li></ul></td><td><ul><li>Windows: C:\Users\[Windows User]\Documents\My Tableau Prep Repository\Connectors</li><li>MacOS: /Usuarios//Documentos/Mi repositorio de Tableau Prep/Conectores</li></ul></td><td><ul><li>Tableau Server:&nbsp;[Tableau_Server_Installation_Directory]/data/tabsvc/vizqlserver/Connectors</li></ul><p>Para habilitar su conector para Prep, también debe agregar su archivo .taco a las siguientes ubicaciones:</p><ul><li>Tableau Prep Conductor: [Tableau_Server_Installation_Directory]/data/tabsvc/flowprocessor/Connectors</li><li>Creación de flujos de Tableau Prep: [Tableau_Server_Installation_Directory]/data/tabsvc/flowqueryservice/Connectors</li></ul></td></tr></tbody></table>

**Nota:** Una vez que haya instalado el conector, aparecerá en la lista de conectores de Tableau.

Si experimenta un problema con la biblioteca WDC, el simulador o una de las muestras para desarrolladores, [informe del problema en Github](https://github.com/tableau/wdc3/issues).

## Conectar Tableau a los datos

1. Inicie Tableau y, en Conectar, seleccione el nombre del conector que acaba de instalar.Para obtener una lista completa de conectores de datos, seleccione Más en A un servidor.
2. Escriba la información que se le solicita y, a continuación, seleccione Iniciar sesión.
3. Espere mientras el conector recupera los datos y los importa a Tableau.
4. Seleccione la pestaña de la hoja para iniciar el análisis.

## Orden de carga para conectores

Si un conector tiene la misma clase que un conector que ya se ha registrado, se rechazará el nuevo conector.Los conectores que se hayan cargado antes tienen prioridad cuando dos conectores comparten el mismo nombre.

Tableau carga conectores por directorio en el siguiente orden:

1. Conectores de Tableau integrados.
2. Conectores ubicados en `C:\Program Files\Tableau\Connectors` (Windows) o `/opt/tableau/connectors` (Linux)
3. Conectores ubicados en `My Tableau Repository/Connectors`
4. (Opcional) Los conectores de la ruta de desarrollo especificada por `-DConnectPluginsPath`

## Problemas conocidos(solo Tableau Server)

Al intentar conectarse a un conector basado en WDC 3.0 en Tableau Server, los usuarios podrían ver un mensaje de error "Tableau Server (versión <número de versión>) encontró un error al trabajar con esta hoja de trabajo".

Este error se produce porque el conector basado en Web Data Connector 3.0 con el que se creó el libro de trabajo no es compatible con un Tableau Server de varios nodos.Esto se resolvió en una versión de mantenimiento.Para obtener más información, consulte el artículo de conocimiento [Al crear sitios web con conectores basados en WDC 3.0, se recibe HTTP 503 junto con el error "se encontró un error"](https://help.tableau.com/current/public/desktop/es-es/%3Chttps://issues.salesforce.com/issue/a028c00000yDv5zAAC/unable-to-use-the-connector-created-by-customers-as-the-taco-file-with-wdc-30-sdk-and-receiving- http-código-de-estado-503>).

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/public/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/public/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.

- [SDK de Tableau Connector](https://github.com/tableau/connector-plugin-sdk): busque información y herramientas para crear y probar su propio conector personalizado.
- [Utilizar los conectores creados por socios desde Tableau Exchange](https://help.tableau.com/current/public/desktop/es-es/gallery_connectors.htm): busque e instale un conector desde Tableau Exchange.