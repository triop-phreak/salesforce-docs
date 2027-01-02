---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc12a137643f732dd5c6c3e51ce12ee632b5a03c65bef500e4a0bb2303b66fab
title: Dropbox
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_dropbox.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_dropbox.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e1bde5b6996407574338f088fc711f31f1f7f7174d987e709cb4e3d4d40a459
description: Connect Tableau to Dropbox data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
  - Tableau Prep
---
[Saltar al contenido principal](#main-content)

# Dropbox

En este artículo se describe cómo conectar Tableau a los datos de Dropbox y cómo configurar la fuente de datos.

**Nota:** Las carpetas "Equipo" no están disponibles actualmente a través del conector de Dropbox.

## Antes de empezar

Antes de empezar, busque la dirección de correo electrónico y la contraseña de la cuenta de Dropbox.

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione Dropbox. Para obtener una lista completa de conexiones de datos, seleccione Más en A un servidor. En la pestaña en que Tableau se abre en el navegador predeterminado, haga lo siguiente:
    
    1. Escriba su correo electrónico y contraseña y, luego, seleccione Iniciar sesión.
    2. Seleccione Permitir para que Tableau Desktop pueda acceder a sus archivos y carpetas de Dropbox.
    3. Cierre la ventana del navegador cuando se le indique.
    4. Busque o seleccione el archivo al que quiere conectarse y haga clic en Conectar.
        
        **Nota:** Es posible que este conector no sea compatible con todos los tipos de archivos. Los tipos de archivo no compatibles aparecen en gris.
2. En la página de la fuente de datos, haga lo siguiente:
    
    1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.
    2. Seleccione la pestaña de la hoja para iniciar el análisis.

Nota: Tableau no admite las tablas dinámicas de Dropbox.

## Utilizar el intérprete de datos para limpiar los datos

Si Tableau detecta que puede ayudar a optimizar la fuente de datos para el análisis, le solicitará que utilice el intérprete de datos. El intérprete de datos puede detectar subtablas que puede usar y eliminar formatos únicos que puedan causar problemas más adelante en el análisis. Para obtener más información, consulte [Limpiar datos de Excel, CSV, PDF y Hojas de cálculo de Google con el intérprete de datos](https://help.tableau.com/current/pro/desktop/es-es/data_interpreter.htm).

## Solucionar problemas de Dropbox

### Conexiones a varias cuentas

Al usar la creación web o publicar en Internet, no puede usar varias cuentas de Dropbox en el mismo libro de trabajo. Puede tener varias conexiones de cuentas de Dropbox en Tableau Desktop.

### Creación web con Internet Explorer 11 y Edge

En Internet Explorer 11 y Edge, no puede acceder a un servidor usando una conexión no segura (http). Use una conexión segura (https) o cambie a otro navegador.

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.