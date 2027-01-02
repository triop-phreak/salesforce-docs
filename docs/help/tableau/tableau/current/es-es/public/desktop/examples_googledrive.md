---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0c227bf126aafaf870e47d51faee6c374b5e17645f24be27a58069c060e861dd
title: Google Drive
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/examples_googledrive.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/examples_googledrive.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 08dc3c83dc143e165209c576f5f0dc1098bdebe5dfca95b570063d98f937211a
description: Connect Tableau to Google Drive and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Prep
---
[Saltar al contenido principal](#main-content)

# Google Drive

En este artículo, se describe cómo conectar Tableau a Google Drive y cómo configurar la fuente de datos.

**Nota:**Google Drive admite archivos compartidos a partir de la versión 2023.1.

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- Dirección de correo electrónico y contraseña de Google

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione Google Drive. Para obtener una lista completa de conexiones de datos, seleccione Más en A un servidor. En la pestaña en que Tableau se abre en el navegador predeterminado, haga lo siguiente:
    
    1. Inicie sesión en Google Drive con su correo electrónico o teléfono, y seleccione Siguiente para escribir la contraseña. Si aparecen varias cuentas, seleccione la que tenga los datos de Google Drive a los que quiere acceder y escriba la contraseña (si todavía no ha iniciado sesión).
    
    ![Pantalla de inicio de sesión de Google Drive.](/tableau/current/es-es/public/desktop/es-es/Img/example_googlesheets_signin.png)
    
    3. Seleccione Permitir para que Tableau Desktop pueda acceder a sus datos de Google Drive.
    4. Cierre la ventana del navegador cuando se le indique.
    5. Seleccione un archivo de la lista o use el cuadro de texto para buscar un archivo por nombre o URL, después, seleccione **Conectar**. También puede seleccionar un archivo en la pestaña Compartido conmigo o Unidades compartidas".
        
        ![Conectar los datos de Google Drive a Tableau.](/tableau/current/es-es/public/desktop/es-es/Img/connect_to_google_drive.png)
        
        **Nota:** Es posible que este conector no sea compatible con todos los tipos de archivos. Los tipos de archivo no compatibles aparecen en gris.
2. En la página de la fuente de datos, haga lo siguiente:
    
    1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y, después, escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de los datos puedan deducir a qué fuente de datos deben conectarse.
    2. Si el archivo de Google Drive contiene una tabla, seleccione la pestaña de hoja para iniciar el análisis.

## Acerca de los archivos .ttde y .hyper

Cuando navegue por el directorio de su equipo, verá que hay archivos .ttde o .hyper. Al crear una fuente de datos de Tableau que se conecta a sus datos, Tableau crea un archivo .ttde o .hyper. Este archivo, también denominado "extracción de respaldo", se utiliza para mejorar la velocidad a la que se carga la fuente de datos en Tableau Desktop. Aunque las extracciones de respaldo contienen datos subyacentes y otros datos similares al extracto estándar de Tableau, se guardan con otro formato y no se pueden utilizar para recuperar los datos.

**Nota**: Los archivos .tde ya no son compatibles con las versiones de Tableau posteriores a la 2024.2. Todas las extracciones están ahora en formato .hyper.

## Solucionar problemas de Google Drive

**Nota:** La función de contraseña insertada está deshabilitada para Google Drive. Puede usar el <username> insertado en su lugar.

### Límite de datos en Google Drive

Google Drive es compatible con un número limitado de celdas (en millones) para hojas de cálculo creadas o convertidas a Hojas de cálculo de Google. Para obtener más información, consulte [Archivos que se pueden guardar en Google Drive](https://support.google.com/drive/answer/37603) en la ayuda de Google Drive.

### Conexiones a varias cuentas

Al usar la creación web o publicar en Internet, no puede usar varias cuentas de Google Drive, aunque use diferentes conexiones. Puede tener varias conexiones de cuentas de Google Drive en Tableau Desktop.

### Creación web con Internet Explorer 11 y Edge

En Internet Explorer 11 y Edge, no puede acceder a un servidor usando una conexión no segura (http). Use una conexión segura (https) o cambie a otro navegador.

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/public/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/public/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.