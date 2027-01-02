---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 30a35a0cad2942fa0e0c3a5377957b0bc89e03db290eb2a201c6b78191bbde7c
title: Salesforce Marketing Cloud
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_salesforce_marketing_cloud.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_salesforce_marketing_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e0d03989b231409938bae0c7a806e0013872d27adf4c1ceeca68a8147f341cda
description: Connect Tableau to Salesforce Marketing Cloud and configure the instance for API connections.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Salesforce Marketing Cloud

En este artículo se describe cómo conectar Tableau al conector de Salesforce Marketing Cloud. Para comenzar, debe instalar el conector y configurar la instancia para aceptar conexiones de interfaz de programación de aplicaciones (API). El conector de Marketing Cloud necesita un complemento (archivo .taco) y un controlador.

**Nota:** No se admite la autenticación multifactor (MFA).

## Controlador necesario

Compruebe que el controlador está instalado en su equipo. Si el controlador no está instalado en el equipo, Tableau muestra un mensaje en el cuadro de diálogo de conexión con un enlace a la página [Descarga de controladores](https://www.tableau.com/es-es/support/drivers?_ga=2.20630968.1085652253.1659977445-2116059056.1644518172), donde podrá encontrar enlaces de controladores e instrucciones de instalación,

## Solución alternativa de MFA

Si tiene problemas al utilizar MFA con Salesforce Marketing Cloud. Primero debe habilitar MFA en el inicio de sesión de la interfaz de usuario web y luego seguir los pasos en Tableau Exchange. Para obtener las instrucciones, consulte:

[Salesforce Marketing Cloud](https://extensiongallery.tableau.com/products/695)

### Instale el conector

Complete los siguientes pasos para instalar el conector en Tableau.

1. En Tableau, en el panel **Conectar**, localice la sección **A un servidor**.
2. Seleccione Más y, en la lista de conexiones, seleccione **Salesforce Marketing Cloud**. Si es necesario, deje que Tableau instale el conector y reinicie.
3. En el cuadro de diálogo que aparece, introduzca la siguiente información:
    1. En Usuario, escriba el nombre del usuario de la API de Marketing Cloud.
    2. En Contraseña, escriba la contraseña asociada a la cuenta de usuario de API en Marketing Cloud.
    3. En Subdominio, escriba el subdominio que aparece como parte de la URI base de SOAP en el resumen de configuración de Marketing Cloud (por ejemplo, `https://<<SubDomain>>.soap.marketingcloudapis.com/`).
4. Haga clic en Iniciar sesión para terminar de hacer la conexión.

## Configurar la instancia de Marketing Cloud

El conector de Marketing Cloud necesita una integración de API para configurarse y recibir los privilegios adecuados. Una vez configurada, su instancia tiene un valor de subdominio que se puede introducir en el cuadro de diálogo del conector de Tableau.

Utilice la [documentación](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/your-subdomain-tenant-specific-endpoints.html "Enlace a la documentación del subdominio de Salesforce Marketing Cloud") de Salesforce Marketing Cloud para identificar su subdominio.

**Nota:** Solo los administradores de Marketing Cloud pueden configurar un subdominio.

## Actualizar los datos

Tableau solo admite conexiones de extracción de datos para el conector de Marketing Cloud. Puede actualizar los datos actualizando la extracción. Para obtener más información, consulte [Actualizar extracciones](https://help.tableau.com/current/pro/desktop/es-es/extracting_refresh.htm). Para obtener información sobre los programas de actualización, consulte [Programar actualizaciones de extracción al publicar un libro de trabajo](https://help.tableau.com/current/pro/desktop/es-es/publish_workbooks_schedules.htm).

#### Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Diseñar gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.
- Ayuda de Salesforce: [Configurar Tableau en Customer Data Platform](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=en_US)
- Ayuda de Salesforce: [habilitar Customer Data Platform en Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_tableau_connector.htm&type=5&language=en_US)
- Ayuda de Salesforce: [Usar datos de Customer Data Platform en Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=en_US)