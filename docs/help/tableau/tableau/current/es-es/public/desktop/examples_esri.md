---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a926081bb2526eb56356ad15c60ed4c16fc61d4ce3d27ffb8afc0a36aa9d7432
title: Conector Esri
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/examples_esri.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/examples_esri.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8faebfc77991770c08c453d15313ddaab21c4ed953b39ee0fc1e3075086856ef
description: Connect Tableau to an Esri ArcGIS Server or ArcGIS Online and set up the data source.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Conector Esri

En Tableau, puede conectarse a un Servidor Esri (ArGIS) y ArcGIS Online.El conector llama a la API de REST del directorio de servicios de Esri para buscar todos los servicios de MapServer y FeatureServer.Puede elegir capas individuales de esos servicios descubiertos que se descargan y almacenan en una extracción.

**Nota:** Con la versión 2022.1 de Tableau, el conector Esri reemplazó al conector Esri ArcGIS Server.Los libros de trabajo que creó con Esri ArcGIS Server (incluidos los publicados) seguirán funcionando con normalidad.Todos esos libros de trabajo se basan en extractos que serán válidos indefinidamente.Puede crear nuevos libros de trabajo con el conector Esri .

## Descargar el controlador requerido

El conector de Esri requiere la instalación de un controlador.Si el controlador no está instalado en el equipo host, el cuadro de diálogo de conexión muestra un enlace a la [Descarga de controladores](https://www.tableau.com/es-es/support/drivers).Todos los sitios de Tableau Cloud ya tienen instalado el controlador.

## Conectarse a los servicios de Esri

Hay dos formas de conectarse a los servicios de Esri con el conector de Esri: a un servidor ArcGIS no autenticado (público) o a ArcGIS Online mediante la autenticación OAuth.

### Servidor ArcGIS sin autenticar

Puede usar este método sin autenticación si su servidor de Esri es de acceso público.Hay miles de estos puntos de conexión, muchos de los cuales [aparecen aquí](https://mappingsupport.com/p/surf_gis/list-federal-state-county-city-GIS-servers.pdf).Puede configurar capas en su servidor de Esri para que sean de acceso público.

Siga este ejemplo:

1. Desde Tableau Desktop o Tableau Server, instale el controlador.
2. Inicie Tableau y, en Conectar, seleccione Esri.
    
    Si crea en Tableau Cloud o Tableau Server, seleccione Nuevo libro de trabajo > Conectores > Esri.
3. Cambie el valor de `Connect to` a `A public-facing ArcGIS server.`
4. Para la URL de ArcGIS Server en este ejemplo, puede utilizar `https://services.arcgis.com/P3ePLMYs2RVChkJx/ArcGIS/rest/services/AGOL_Base_2018_Final/FeatureServer`
5. Seleccione Iniciar sesión (no se preocupe, en realidad no va a iniciar sesión).
6. Verá capas que representan niveles geográficos de detalle.Haga doble clic en Condado.
7. Vaya a Sheet 1.(Tableau crea una extracción de la capa).
8. Arrastre (o haga doble clic) en el campo Forma en el lienzo.Aparece un mapa de los condados de EE. UU.
9. Arrastre el campo Median Age Cy a color en la tarjeta Marcas.Aparece un gráfico de adultos de mediana edad del censo de 2018.

### OAuth (Tableau Desktop y Tableau Cloud)

Utilice el método OAuth si tiene una cuenta y datos guardados en ArcGIS Online.Puede recuperar capas de su cuenta escribiendo sus credenciales en el cuadro de diálogo del conector de Esri.

1. Desde Tableau Desktop, instale el controlador (ver arriba).
2. Inicie Tableau y, en Conectar, seleccione Esri.
    
    Si crea en Tableau Cloud o Tableau Server, seleccione Nuevo libro de trabajo > Conectores > Esri.
3. Seleccione Iniciar sesión.
4. Proporcione sus credenciales de Esri en el navegador y seleccione Iniciar sesión de nuevo.
5. Aparece una lista de servicios disponibles en su cuenta.

### OAuth (Tableau Server)

Para usar el modo OAuth para conectarse desde Tableau Server a ArcGIS Online, primero debe configurar la cuenta de ArcGIS Online y Tableau Server.

#### Configurar ArcGIS Online

1. Obtenga una cuenta de desarrollador de ArcGIS.
2. Registre una nueva aplicación OAuth siguiendo las instrucciones que se encuentran en el [sitio web de arcGIS](https://developers.arcgis.com/documentation/mapping-apis-and-services/security/tutorials/register-your-application/).
3. Especifique la URL de redirección como `https://<your Tableau Server Host>/auth/add_oauth_token`
4. Tome nota de la URL de redirección, el ID del cliente y el secreto del cliente, ya que los necesitará para configurar Tableau Server.  
      
    ![Cuadro de credenciales de OAuth 2.0 con ID de cliente, secreto de cliente, token temporal y campos de URL de redireccionamiento](/tableau/current/es-es/public/desktop/es-es/Img/esri_oauth_credentials.png)

#### Configurar Tableau Server

1. Desde Configuración, vaya hasta Registro de clientes de OAuth.
2. Seleccione Añadir cliente de OAuth.
3. En Tipo de conexión, seleccione Esri.
4. Complete la URL de redirección, el ID del cliente y el secreto del cliente del paso de configuración de ArcGIS Online mencionado anteriormente.
5. Guarde los cambios en la configuración.  
      
    ![cree un cuadro de cliente de OAuth con los campos de tipo de conexión, proveedor, URL de instancia, ID de cliente, secreto de cliente y URL de redirección](/tableau/current/es-es/public/desktop/es-es/Img/esri_oauth_create_client.png)

## Solución de problemas de conexiones de Esri

**Nota:** Es importante tener el controlador actual (versión 0.73.0 o posterior).

Es posible que las capas de ArcGIS Server con geometrías grandes no se descarguen correctamente o que la descarga tarde mucho tiempo.

### Limitaciones conocidas

- Cuando utiliza una conexión OAuth, solo se muestran los elementos de la cuenta Propietarios.
- El conector de Esri no admite consultas de definición.Así, la capa seleccionada se descarga en su totalidad.
- El conector de Esri no admite conexiones en tiempo real y siempre creará una extracción.Un libro de trabajo empaquetado con una conexión de ArcGIS se puede abrir en versiones de Tableau anteriores a 2022.1, pero no puede actualizar la extracción.
- El conector solo busca los tipos de servicio MapServer y FeatureServer.
- El conector omite los tipos esriFieldTypeBlob y esriFieldTypeRaster.
- Los tipos de geometría de Esri se limitan a los siguientes:
    - esriGeometryPoint
    - esriGeometryMultipoint
    - esriGeometryLine
    - esriGeometryPath
    - esriGeometryPolyline
    - esriGeometryPolygon
    - esriGeometryEnvelope

- Si ArcGIS Server contiene varias capas o tablas con nombres idénticos dentro de un servicio, solo se muestra una.

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/public/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/public/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.