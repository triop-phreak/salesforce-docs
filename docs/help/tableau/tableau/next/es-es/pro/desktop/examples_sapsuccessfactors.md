---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 723dd5082ebd89dc1801668e344a151ad6e85e3f5b204692b40e84ed5c392afa
title: SAP SuccessFactors
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/pro/desktop/examples_sapsuccessfactors.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/es-es/examples_sapsuccessfactors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d643af10e854ad9b895ff21ed608a9a9ed05af84239ca11f6a10b89006722e18
description: Connect Tableau to the SAP SuccessFactors application and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Saltar al contenido principal](#main-content)

# SAP SuccessFactors

En este artículo se describe cómo conectar Tableau a la aplicación SAP SuccessFactors y cómo configurar la fuente de datos.

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- ID de cuenta de entorno
- Información de autenticación

### Controlador necesario

Este conector necesita un controlador para comunicarse con la base de datos. Si el controlador no está instalado en el equipo, Tableau muestra un mensaje en el cuadro de diálogo de conexión con un enlace a la página [Descarga de controladores](https://www.tableau.com/es-es/support/drivers), donde podrá encontrar enlaces de controladores e instrucciones de instalación.

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione SuccessFactors. Para obtener una lista completa de conexiones de datos, seleccione Más en A un servidor. A continuación, siga estos pasos:
    
    1. Indique el ID de la aplicación.
    2. Escriba la información de autenticación.
    3. Seleccione **Iniciar sesión**.
    
    **Nota:** Si Tableau no puede establecer la conexión, compruebe que las credenciales sean correctas. Si aún no puede conectarse, póngase en contacto con el administrador de red o con el administrador de la base de datos.
2. En la página de la fuente de datos, haga lo siguiente:
    
    1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios puedan deducir a qué fuente de datos deben conectarse.
    2. Seleccione una base de datos en la lista desplegable **Base de datos**.
    3. En **Tabla**, seleccione una tabla o use el campo de búsqueda para buscar una tabla por el nombre.
    
    ## Consulte también
    
    - [Configurar fuentes de datos](https://help.tableau.com/v0.0/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
    - [Crear gráficos y analizar datos](https://help.tableau.com/v0.0/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.