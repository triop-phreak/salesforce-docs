---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 623899d378deda26020e5bb469ee6860abdc188a9c1ba2eab5189e0537be3968
title: JDBC de Splunk
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/pro/desktop/examples_splunk_jdbc.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/es-es/examples_splunk_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ef0b8e89cfb255663501cd205ca5606143c67985fef65168c70d990b54e25c4b
description: Connect Tableau to Splunk data using the JDBC connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Saltar al contenido principal](#main-content)

# JDBC de Splunk

**Nota:** En lugar de este conector, le recomendamos que utilice el [conector JDBC de Splunk en Tableau Exchange](https://exchange.tableau.com/products/931 "Enlace a información sobre el conector JDBC de Splunk en Tableau Exchange").Siga las instrucciones de la página de Exchange para conectarse mediante el conector JDBC de Denodo.

En este artículo se describe cómo conectar Tableau a los datos de Splunk y cómo configurar una fuente de datos usando el conector de Splunk JDBC.

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- URL del servidor, incluido el nombre de la base de datos, si hay varias
- Nombre de usuario y contraseña
- Token de acceso
- HTTPEventCollectorToken

### Controlador necesario

Este conector necesita un controlador para comunicarse con la base de datos. Si el controlador no está instalado en el equipo, Tableau muestra un mensaje en el cuadro de diálogo de conexión con un enlace a la página [Descarga de controladores](https://www.tableau.com/es-es/support/drivers), donde podrá encontrar enlaces de controladores e instrucciones de instalación.

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione JDBC de Splunk.Para obtener una lista completa de conexiones de datos, seleccione Más en A un servidor.A continuación, siga estos pasos:
    
    1. Escriba la URL del servidor.Conecte con los datos de Splunk mediante HTTPS.
    2. Escriba su nombre de usuario y contraseña.
    3. Seleccione Iniciar sesión
        
        Si Tableau no puede establecer la conexión, compruebe que las credenciales sean correctas. Si sigue sin poder conectar, su equipo tiene problemas para encontrar el servidor. Póngase en contacto con el administrador de red o de base de datos para que le ayude.
2. En la página de la fuente de datos, haga lo siguiente:
    
    1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.
    2. En Búsqueda guardada, escriba un nombre de búsqueda guardado en el cuadro de texto o seleccione uno de la lista y arrástrelo al cuadro situado en la parte superior de la página de la fuente de datos.
    3. Seleccione la pestaña de la hoja para iniciar el análisis.

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/v0.0/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/v0.0/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.