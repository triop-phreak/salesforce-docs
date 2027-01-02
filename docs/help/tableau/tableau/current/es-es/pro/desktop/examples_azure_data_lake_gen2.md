---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e725532cf80bf2531d15886f3b20a588aeae99f0c4e50883938616f2103cce22
title: Azure Data Lake Storage Gen2
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_azure_data_lake_gen2.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_azure_data_lake_gen2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1e71daa9ff8716fc5d8ef89035206903be3ec056c926f8a8fc4dac664e74a4e9
description: Connect Tableau to Azure Data Lake Storage Gen2 using OAuth and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Azure Data Lake Storage Gen2

En este artículo se describe cómo conectar Azure Data Lake Storage Gen2 y cómo configurar la fuente de datos.

## Antes de empezar

Antes de comenzar, revise los elementos de la siguiente lista.

- Obtenga sus credenciales de cuenta para Azure Active Directory a través de OAuth
- Obtenga la dirección URL del extremo de Azure Storage
- Tableau solo admite OAuth para la autenticación. Para permitir la autenticación, debe incluir en la lista segura "connectors.tableau.com".

**Nota:** Este conector usa solo el inquilino predeterminado para su cuenta de Azure. Para usar los recursos de Azure Data Lake Storage Gen2 con Tableau, deben estar asociados con el inquilino predeterminado.

## Recomendación

### Configure un cliente OAuth personalizado para usar las políticas de TI de su empresa

Puede controlar completamente su configuración de OAuth de acuerdo con sus propias políticas de TI con un cliente de OAuth personalizado. La opción de usar su propio cliente OAuth lo libera de estar atado a los ciclos de lanzamiento de Tableau y al programa de rotación de clientes OAuth de Tableau. Para obtener información sobre cómo configurar su propio cliente OAuth, consulte [Configurar OAuth personalizado para un sitio.](https://help.tableau.com/current/server/es-es/config_oauth_azure_ad.htm#custom)

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione Azure Data Lake Storage Gen2. Para obtener una lista completa de conexiones de datos, seleccione Más en A un servidor.
2. En la pestaña en que Tableau se abre en el navegador predeterminado, haga lo siguiente:
    
    1. Inicie sesión en Azure Data Lake Storage Gen2 con su cuenta de Azure. Elija una de la lista o seleccione Usar otra cuenta para especificar una dirección de correo electrónico o un número de teléfono.
    2. Seleccione Aceptar para que Tableau pueda acceder a sus datos de Azure Data Lake Storage Gen2.
    3. Cierre la ventana del navegador cuando se le indique.
3. En la página de la fuente de datos, haga lo siguiente:
    
    1. En la pestaña Explorar, escriba el extremo de Azure Storage de su cuenta de Azure.
        
        **Nota:** La cuenta de almacenamiento debe tener habilitada la opción "Data Lake Storage Gen2".
    2. Vaya al archivo que desee utilizar y selecciónelo.
    
    O
    
    - En la pestaña Dirección URL del archivo, escriba la dirección URL del archivo.

### Acerca de las cuentas de Azure Storage

Cuando usa Tableau con Azure Data Lake Storage Gen2, la cuenta de almacenamiento que utilice debe configurarse con al menos una de las siguientes opciones:

- Permiso de lectura concedido explícitamente para los archivos a los que desea acceder (Leer / Ejecutar para carpetas)
- El rol Reader (lector) u Owner (propietario) de Storage Blob Data asignado a la cuenta

Para obtener más información acerca de cómo configurar una cuenta de almacenamiento, vea [Creación de una cuenta de almacenamiento para su uso con Azure Data Lake Storage Gen2 habilitado](https://docs.microsoft.com/es-es/azure/storage/blobs/create-data-lake-storage-account) en el sitio de Microsoft.

Una cuenta de Azure Storage puede tener varios extremos asociados a varios servicios. En Tableau, se conectará al extremo de almacenamiento habilitado para "Data Lake Storage Gen2".

Cuando la cuenta de almacenamiento está configurada, debe habilitar estas opciones CORS para que Blob service permita el acceso desde Tableau:

Orígenes permitidos configurados en "\*" Métodos permitidos configurados en "GET, OPTIONS"

Encabezados permitidos establecidos en "\*"

Una cuenta de Azure Storage puede tener varios extremos asociados a varios servicios. En Tableau, se conectará al extremo de almacenamiento habilitado para "Data Lake Storage Gen2".

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.