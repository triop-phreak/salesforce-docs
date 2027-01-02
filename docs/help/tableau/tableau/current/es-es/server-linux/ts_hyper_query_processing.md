---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 05209b2831fea21604eb6f09f307e143a6eed5ad83453391c300b1529253f043
title: Hyper Query Processing (Beta)
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/ts_hyper_query_processing.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/ts_hyper_query_processing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d1d646c9035404a5201d0dd6ed83ee5c3506e023a5f9df36d79c2be087d3c27
description: Understand and enable Hyper Query Processing (Beta) for the CDP connector.
---
[Saltar al contenido principal](#main-content)

# Hyper Query Processing (Beta)

**Nota:** Dado que Hyper Query Processing es una versión Beta, el nombre puede cambiar antes del lanzamiento general.

El conector de la plataforma de datos del cliente (CDP) ahora funciona con Hyper Query Processing Engine. Admite análisis interactivos con procesamiento rápido de consultas de datos y simplifica la experiencia de conexión a datos para ofrecer una exploración de datos más rápida. Hyper Query Processing Engine acelera el tiempo de consulta cuando se consultan datos de la plataforma de datos del cliente desde Tableau con conexiones en tiempo real y extracciones de datos de Tableau.

> [!IMPORTANT]
> 
> **Funcionalidad beta:** la funcionalidad beta de Hyper Query Processing ofrece funcionalidad adicional sin coste alguno. Puede optar por probar este servicio a su entera discreción. Cualquier uso del Servicio Beta está sujeto a los Términos de los Servicios Beta aplicables proporcionados en [Acuerdos y Términos](https://www.salesforce.com/company/legal/agreements/).

## Habilitar Hyper Query Processing en Tableau Server

Complete los siguientes pasos para habilitar Hyper Query Processing.

1\. Conectar a Salesforce CDP.

2\. Siga las instrucciones en pantalla para instalar el controlador hyper jdbc.

`-Salesforce-cdp-hyper-beta-1.15.0.jar` o descargue el archivo .jar desde [aquí](https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases).

3\. Mueva el archivo descargado a cualquiera de las siguientes rutas de directorio según su sistema.

Windows: `C:\Program Files\Tableau\Drivers`

macOS: `/Users/[user]/Library/Tableau/Drivers`

4\. Una vez que haya movido el controlador a la ruta correcta, vuelva a conectarse. Su conector de de plataforma de datos del cliente está listo para usarse en Tableau Server.

**Nota:** El soporte de Hyper Query Processing es una versión beta. Está disponible para Tableau Server. Tableau Desktop y Tableau Online serán compatibles a partir de diciembre de 2022. Estas fechas están sujetas a cambios.

### Consulte también

- Ayuda de Tableau: [Conectar Tableau Server a la plataforma de datos del cliente](https://help.tableau.com/current/server-linux/es-es/config_oauth_sfdc_cdp.htm)
- Ayuda de Salesforce: [Configurar Tableau en Customer Data Platform](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=en_US)
- Ayuda de Salesforce: [habilitar Customer Data Platform en Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_tableau_connector.htm&type=5&language=en_US)
- Ayuda de Salesforce: [Usar datos de Customer Data Platform en Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=en_US)