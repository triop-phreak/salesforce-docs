---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 65254e92101f276dcd56b97eabb1ddb872d0ac9935ed30d0e790b036c7160c36
title: Microsoft Fabric
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_ms_fabric.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_ms_fabric.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1b02cb58f3e8293e07a4c3e02fb908802852557f8f6254f4680c3530e0b1befe
description: Connect Tableau to Microsoft Fabric using the Azure SQL Database connector or Power BI.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Microsoft Fabric

En este artículo se describe cómo conectar Tableau a Microsoft Fabric.

## Conectarse mediante un punto de conexión MSFT Fabric Warehouse o Lakehouse SQL (recomendado)

Tableau se puede conectar de forma nativa al extremo de Microsoft Fabric Warehouse o Lakehouse SQL mediante el conector de [Azure SQL Database](https://help.tableau.com/current/pro/desktop/es-es/examples_azure_sql_database.htm) para Tableau. Esta es la configuración recomendada, ya que proporciona la experiencia de usuario más fiable y eficaz.

**Nota:** Para obtener información sobre la conexión a modelos semánticos de Power BI, consulte [Establecer la conexión de Power BI](#make_cx_powerBI) a continuación.

### Antes de empezar

Antes de conectar con Microsoft Fabric, compruebe que tiene lo siguiente:

- Una cuenta de Entra ID válida con permisos para configurar la autenticación de usuario. Para obtener más información, consulte [Configurar Azure AD para OAuth y autenticación moderna](https://help.tableau.com/current/server/es-es/config_oauth_azure_ad.htm) en la Ayuda de Tableau Server.
    
    - **Nota:** La autenticación SQL [no es compatible](https://learn.microsoft.com/es-es/fabric/data-warehouse/connectivity#considerations-and-limitations) con los puntos de conexión Microsoft Fabric SQL.
- Una capacidad de Microsoft Fabric con [los permisos necesarios](https://learn.microsoft.com/es-es/fabric/data-warehouse/share-warehouse-manage-permissions#manage-permissions) para acceder al espacio de trabajo de Fabric y compartir los conjuntos de datos relevantes.
- Un espacio de trabajo de Microsoft Fabric con un punto de conexión SQL de Lakehouse o Warehouse.
- Asegúrese de que ha [concedido acceso](https://learn.microsoft.com/es-es/fabric/data-warehouse/share-warehouse-manage-permissions) al punto de conexión de SQL.
- Ha instalado el controlador de [Azure SQL Database](https://www.tableau.com/es-es/support/drivers "Enlace a la página de descarga de controladores") para Tableau y ha leído la documentación de [Azure SQL Database](https://help.tableau.com/current/pro/desktop/es-es/examples_azure_sql_database.htm).

### Realizar la conexión de Microsoft Fabric

1. Inicie Tableau y, en **Conectar**, seleccione **Azure SQL Database**.
2. En la pestaña General del cuadro de diálogo de conexión, introduzca lo siguiente:
    1. Servidor: copie la [cadena de conexión SQL](https://learn.microsoft.com/es-es/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string) del extremo Fabric SQL.
    2. **Base de datos (opcional):** nombre del almacén de Fabric.
    3. Elija su método de autenticación:  
        Para obtener más información, consulte [Método de autenticación](https://help.tableau.com/current/pro/desktop/es-es/examples_azure_sql_database.htm#azure-auth-method).
    4. Haga clic en Iniciar sesión

Tableau mostrará las tablas disponibles. Puede comenzar el análisis igual que lo haría con cualquier conexión basada en SQL.

## Establecer la conexión de Power BI

También puede conectar Tableau a un modelo semántico de Power BI mediante el conector de [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/es-es/examples_msas.htm) existente en Tableau. Sin embargo, este conector no se recomienda para situaciones de producción y no es compatible con Tableau.

**Nota:** Los modelos semánticos de Power BI, anteriormente conocidos como conjuntos de datos de Power BI, se basan en modelos tabulares de SQL Server Analysis Services (SSAS) y exponen la conectividad a través de un punto de conexión XMLA. Debido a la naturaleza propietaria de SSAS Tabular y a la incompatibilidad del protocolo XMLA con SQL, existen limitaciones y no recomendamos este enfoque.

### Antes de empezar

Antes de conectarse a Fabric Semantic Models, asegúrese de tener:

- Una cuenta de Entra ID válida con permisos para configurar la autenticación de usuario. Para obtener más información, consulte [Configurar Azure AD para OAuth y autenticación moderna](https://help.tableau.com/current/server/es-es/config_oauth_azure_ad.htm) en la Ayuda de Tableau Server.
- Una cuenta de Entra ID válida con permisos para configurar la autenticación de usuario. Para obtener más información consulte [Configurar Azure AD para OAuth](https://learn.microsoft.com/es-es/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string) en la ayuda de Tableau Server.
- Una licencia de Microsoft Power BI Pro con contenido publicado en una capacidad de Microsoft Fabric.
- Configurado el [punto de conexión XMLA](https://learn.microsoft.com/es-es/power-bi/enterprise/service-premium-connect-tools#enable-xmla-read-write) en el espacio de trabajo de Fabric.
- Descargado el controlador requerido. Consulte [aquí](https://learn.microsoft.com/es-es/analysis-services/client-libraries?view=asallproducts-allversions) la biblioteca de cliente de Microsoft y, para obtener más información sobre la configuración del conector, consulte [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/es-es/examples_msas.htm).

### Para conectarse a Power BI:

1. Copie la URL de la cadena de conexión del extremo XMLA del espacio de trabajo de Fabric.
2. Abra Tableau Desktop.
3. En el panel Conectar , seleccione el conector de **Microsoft Analysis Services**.
4. Escriba lo siguiente:
    
    1. Servidor: copie la [cadena de conexión SQL](https://learn.microsoft.com/es-es/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string) del extremo Fabric SQL.
    2. Autenticación: seleccione su método de autenticación.  
        **Nota:** Tableau solo admite la autenticación de Windows y el nombre de usuario y contraseña.
5. Seleccione su base de datos (conjunto de datos) y cubos.
    
    **Nota:** Es posible que se encuentre con problemas de resolución de esquemas y diversas limitaciones de funcionalidad. Esto se debe a brechas de compatibilidad entre Tableau y el motor del modelo semántico de Power BI. Consulte [Fuentes de datos de cubo](https://help.tableau.com/current/pro/desktop/es-es/cubes.htm) para obtener más información.

## Información relacionada

- [Azure SQL Database](https://help.tableau.com/current/pro/desktop/es-es/examples_azure_sql_database.htm)
- [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/es-es/examples_msas.htm)
- [Conectividad de almacén en MSFT Fabric](https://learn.microsoft.com/es-es/fabric/data-warehouse/connectivity) (Microsoft)
- [Punto de conexión XMLA en Power BI](https://learn.microsoft.com/es-es/power-bi/connect-data/service-xmla-endpoint-connect-ssms) (Microsoft)

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.