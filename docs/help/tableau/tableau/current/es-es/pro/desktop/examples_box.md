---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f620a8c2ed78b2f79bf113f80fe1603773af354ae4c7b40ea62e3d5e1bf3e49a
title: Box
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_box.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_box.htm
source_site: help.tableau.com
content_type: documentation
content_hash: becaf2c4fb8996981746e44e67aaeab5e546b483536ddbabde891a21ac58fd36
description: Connect Tableau to Box data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
  - Tableau Prep
---
[Saltar al contenido principal](#main-content)

# Box

En este artículo se describe como conectar Tableau a los datos de Box y cómo configurar la fuente de datos.

## Antes de empezar

Antes de empezar, busque la dirección de correo electrónico y la contraseña de la cuenta de Box.

## Establecer la conexión y configurar la fuente de datos

1. En la página de inicio, en Conectar, haga clic en Box. Para obtener una lista completa de conexiones, seleccione Más en A un servidor. En la pestaña en que Tableau se abre en el navegador predeterminado, haga lo siguiente:
    
    1. Escriba su correo electrónico y contraseña y, luego, haga clic en Autorizar.
    2. Haga clic en Conceder acceso a Box.
    3. Cierre la ventana del navegador cuando se le indique.
    4. Busque o seleccione el archivo al que quiere conectarse y seleccione Conectar.
        
        **Nota:** Es posible que este conector no sea compatible con todos los tipos de archivos. Los tipos de archivo no compatibles aparecen en gris.
2. En la página de la fuente de datos, haga lo siguiente:
    
    1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.
    2. Haga clic en la pestaña de hoja para comenzar el análisis.

## Utilizar el intérprete de datos para limpiar los datos

Si Tableau detecta que puede ayudar a optimizar la fuente de datos para el análisis, le solicitará que utilice el intérprete de datos. El intérprete de datos puede detectar subtablas que puede usar y eliminar formatos únicos que puedan causar problemas más adelante en el análisis. Para obtener más información, consulte [Limpiar datos de Excel, CSV, PDF y Hojas de cálculo de Google con el intérprete de datos](https://help.tableau.com/current/pro/desktop/es-es/data_interpreter.htm).

## Añadir Tableau a una cuenta de Box

Puede habilitar de manera oficial Tableau como una aplicación aprobada para su cuenta de Box. Para obtener información sobre cómo habilitar esta funcionalidad, consulte [Presentación de Box App Center](https://support.box.com/hc/en-us/articles/360043692634-Introduciendo-Box-App-Center "Enlace externo") en el sitio web de Box.

## Limitaciones y problemas conocidos

El conector de Box limita la conexión a un único archivo Excel, JSON o archivo de texto.

### Problemas conocidos

- Si hace clic en Conceder acceso a Box de forma repetida durante la fase de autenticación, se producirá un error.
- Los nombres de archivo largos provocan que la columna se salga de la alineación.
- La ventana de archivo no cambia de tamaño.
- Al usar la creación web o publicar en Internet, no puede usar varias cuentas de Box en el mismo libro de trabajo. Puede tener varias conexiones de cuentas de Box en Tableau Desktop.
- En Internet Explorer 11 y Edge, no puede acceder a un servidor usando una conexión no segura (http). Use una conexión segura (https) o cambie a otro navegador.

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.