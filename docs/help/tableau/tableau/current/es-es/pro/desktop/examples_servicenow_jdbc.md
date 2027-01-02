---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 38859ef1109cde7556f50cc5b0edc78087eeb5683e9fa04c06fd1fa4014ddaab
title: ServiceNow
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_servicenow_jdbc.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_servicenow_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b45cb8859bae9b178c9d890e3333989e30b20a049371a2f302032def411f7b41
description: Connect Tableau to the ServiceNow JDBC connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# ServiceNow

En este artículo se describe cómo conectar Tableau al conector JDBC de ServiceNow y cómo configurar la fuente de datos.

**Nota:** No se admite la autenticación multifactor (MFA) con este conector.

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- La instancia de ServiceNow a la que desea conectarse: basada en la nube o local
- Nombre de usuario y contraseña con acceso a datos apropiados.

## Establecer la conexión y configurar la fuente de datos

### Instalación de conexión

Puede instalar el conector desde [Tableau Extension Gallery](https://exchange.tableau.com/products/826) o haciendo clic en Instalar en Tableau Desktop.

Este conector requiere un complemento (archivo taco) y un controlador para comunicarse con la instancia. Es posible que ya tenga el controlador necesario instalado en el equipo. Si el controlador no está instalado en el equipo, Tableau muestra un mensaje en el cuadro de diálogo de conexión con un enlace a la página [Descarga de controladores](https://www.tableau.com/es-es/support/drivers), donde podrá encontrar enlaces de controladores e instrucciones de instalación.

1. Inicie Tableau y, en Conectar, seleccione ServiceNow. Para obtener una lista completa de conexiones de datos, seleccione Más en A un servidor. A continuación, siga estos pasos:
    
    1. Escriba su instancia de ServiceNow, su nombre de usuario y su contraseña.
    2. Seleccione Iniciar sesión.
    3. Seleccione Conectar.  
        Si Tableau no puede establecer la conexión, compruebe que las credenciales sean correctas. Si sigue sin poder conectar, su equipo tiene problemas para encontrar el servidor. Póngase en contacto con el administrador de su red o de ServiceNow.
2. En la página de la fuente de datos, haga lo siguiente:
    
    (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.
    
    a. En Tabla, seleccione una tabla y arrástrela a la parte superior del lienzo.
    
    b. Seleccione la pestaña de la hoja para iniciar el análisis.  
    Después de seleccionar la pestaña de la hoja, Tableau importa los datos creando una extracción.
    
    ## Actualizar los datos
    
    Tableau solo admite conexiones de extracciones para ServiceNow y no conexiones en tiempo real. Para actualizar los datos, actualice el extracto. Las actualizaciones incrementales no se admiten. Para obtener más información, consulte [Actualizar extracciones](https://help.tableau.com/current/pro/desktop/es-es/extracting_refresh.htm). Para obtener información sobre los programas de actualización consulte [Programar actualizaciones de extracción al publicar un libro de trabajo](https://help.tableau.com/current/pro/desktop/es-es/publish_workbooks_schedules.htm).

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.