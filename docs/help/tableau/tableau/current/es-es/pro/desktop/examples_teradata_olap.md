---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8980cc3bc768cfefb7a93b43baff68732088b00ac77e84b1cee27d6c9ad9679
title: Conexión Teradata OLAP
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_teradata_olap.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_teradata_olap.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 63d578aedaf6dc29d1f02cdbe961f754b5c51c67062432ec1a2fc36083042d6a
description: Establish a Teradata OLAP connection in Tableau and set up the data source.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Teradata OLAP Connector

En este artículo se describe cómo establecer una conexión de Teradata OLAP.

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- Nombre de la conexión
- Nombre de usuario y contraseña

Use este conector con Tableau Desktop en un equipo Windows.

Al conectarse a datos de Teradata OLAP, se debe elegir entre una lista de conexiones, cada una de las cuales representa un nombre de fuente de datos de sistema (DSN). Se mostrará una conexión en la lista desplegable si existe un DSN de sistema para la conexión. Puede usar la utilidad Administrador de orígenes de datos ODBC de Windows para crear un DSN de sistema, o bien póngase en contacto con su administrador de base de datos.

### Controlador necesario

Este conector necesita un controlador para comunicarse con la base de datos. Si el controlador no está instalado en el equipo, Tableau muestra un mensaje en el cuadro de diálogo de conexión con un enlace a la página [Descarga de controladores](https://www.tableau.com/es-es/support/drivers), donde podrá encontrar enlaces de controladores e instrucciones de instalación.

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione Teradata OLAP Connector. Para obtener una lista completa de conexiones de datos, seleccione Más en A un servidor. A continuación, siga estos pasos:
    
    1. Seleccione una conexión en la lista desplegable.
    2. Escriba su nombre de usuario y contraseña para iniciar sesión en el servidor.
        
        Si Tableau no puede establecer la conexión, compruebe que las credenciales sean correctas. Si sigue sin poder conectar, su equipo tiene problemas para encontrar el servidor. Póngase en contacto con el administrador de red o de base de datos para que le ayude.
    3. Seleccione Iniciar sesión.
2. En la página de la fuente de datos, haga lo siguiente:
    
    1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.
    2. Busque o seleccione un catálogo.
    3. Busque o seleccione un cubo del catálogo.
    4. Seleccione la pestaña de la hoja para iniciar el análisis.

## Trabajar con datos de Teradata OLAP

Los conjuntos con nombre de una fuente de datos de Teradata OLAP se muestran en el área Conjuntos del panel Datos en Tableau. Puede interactuar con estos conjuntos con nombre de la misma manera en que interactúa con otros conjuntos personalizados en Tableau. Para obtener más información, consulte [Crear conjuntos](https://help.tableau.com/current/pro/desktop/es-es/sortgroup_sets_create.htm). Puede ver los datos subyacentes para las fuentes de datos Teradata OLAP, siempre que el administrador de la base de datos haya habilitado esta función. Para obtener más información, consulte [Ver datos subyacentes](https://help.tableau.com/current/pro/desktop/es-es/inspectdata_viewdata.htm).

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.