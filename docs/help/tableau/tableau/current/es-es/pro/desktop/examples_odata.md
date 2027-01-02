---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1407da6abbce0242e81010976c91c9c674f313f85ada2251768b649f70e75b8a
title: OData
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_odata.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_odata.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 31e7f0fa6cb2a7fd05b5e3768e9335e95cc6200e1588c3f652207a081994fcc5
description: Connect Tableau to an OData data source (V1, V2, and V4).
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# OData

En este artículo se describe cómo conectar Tableau a una fuente de datos de OData. Tableau se conecta a OData V1, V2 y V4.

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- Dirección URL del servidor para los datos a los que desea conectarse
- Credenciales de inicio de sesión (nombre de usuario y contraseña), en caso de ser necesarias

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione OData. Para obtener una lista completa de conexiones de datos, seleccione Más en A un servidor. A continuación, siga estos pasos:
    1. En **Servidor,** escriba una de las siguientes opciones:
        - Una dirección URL de servicio para acceder a todas las fuentes dentro del servicio.
        - Una dirección URL de fuente para acceder a una fuente de datos específica.
    2. En la lista desplegable **Autenticación**, seleccione el modo de autenticación para esta conexión.
        
        - Si selecciona Nombre de usuario y Contraseña, escriba también un nombre de usuario y una contraseña.
        
        - De lo contrario, seleccione **Sin autenticación**.
    3. Seleccione Iniciar sesión.
        
        Si Tableau no puede establecer la conexión, compruebe que las credenciales sean correctas. Si sigue sin poder conectar, su equipo tiene problemas para encontrar el servidor. Póngase en contacto con el administrador de red o de base de datos para que le ayude.
2. En la página de la fuente de datos, haga lo siguiente:
    
    1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.
        
        Nota: Si publica la fuente de datos en Tableau Server o Tableau Cloud, el nombre de la fuente de datos está limitado a 255 caracteres. Un nombre más largo provocará un error `RepositoryException` .
    2. Seleccione la pestaña de la hoja para iniciar el análisis.
        
        Después de seleccionar la pestaña de la hoja, Tableau importa los datos creando una extracción. Para obtener más información sobre extracciones, consulte [Extraer los datos](https://help.tableau.com/current/pro/desktop/es-es/extracting_data.htm).
        
        **Nota:** Tenga en cuenta que Tableau Desktop solo admite extracciones de OData.

## Compatibilidad del conector OData

- El conector de OData solo admite extracciones, lo que significa que algunas funciones de OData V4 no son compatibles. Por ejemplo, argumentos de consulta interactivos como`$expand` o `$select`.
- Tableau admite estas versiones y formatos de OData:
    - OData V1 y V2: admitimos el formato XML/Atom de OData para respuestas de fuente.
    - OData V4 y V4.01: admitimos el formato JSON de OData para respuestas de fuente.
- Tableau asume que los documentos de metadatos de todos los servicios OData compatibles están en formato XML.
- Las propiedades con valores de colección no son compatibles, Tableau las interpreta como valores NULL.

**Nota:** Tableau no puede garantizar que el uso de un servicio o una fuente de OData de terceros, como Intelex, o que el uso de una fuente resulte en una conexión y extracción de datos satisfactoria. El servicio de atención al cliente de Tableau proporciona un nivel básico de solución de problemas para conexiones OData de terceros. El servicio de atención al cliente de Tableau no tiene acceso a la biblioteca de Apache Olingo. Comuníquese con el administrador del sistema para obtener información detallada sobre la solución de problemas de OData.

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.