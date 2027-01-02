---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ac31dfd2e31f7713dce7cfb98d21a2435eab039cf50e6ad9eef008f3e1868af8
title: Configurar la integración de Einstein Discovery
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/config_einstein_extensions.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/config_einstein_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2237c5c700bf36c5a3d3ee0dd297315c53cd26d6e4c7e57e087853d0ff9ace3b
description: Configure Einstein Discovery integration for dashboards, analytics, and Prep flows in Tableau Cloud.
---
[Saltar al contenido principal](#main-content)

# Configurar la integración de Einstein Discovery

A partir de la versión 2021.1.0, Tableau Server admite la integración con Einstein Discovery, lo que hace que las predicciones de Einstein Discovery estén disponibles para los autores y observadores de libros de trabajo y dashboards. A partir de la versión 2021.2.0, las predicciones de Einstein Discovery ahora también están disponibles al crear flujos en la web.

Einstein Discovery en Tableau funciona con [salesforce.com](https://www.salesforce.com/es/?ir=1). Consulte su acuerdo con [salesforce.com](https://www.salesforce.com/es/?ir=1) para conocer los términos aplicables.

Para integrar Einstein Discovery con Tableau Server, hay varios pasos que debe seguir, incluidos algunos en Tableau Server, y algunos en la organización de Salesforce que ejecuta Einstein Discovery. Este resumen describe estos pasos para las extensiones de dashboard, de análisis y de Tableau Prep y proporciona enlaces a temas específicos con pasos para completar la configuración del servidor.

Para obtener más información sobre cómo utilizar las predicciones de Einstein Discovery en Tableau, incluidos los requisitos de licencias y permisos, consulte [Integrar Einstein Discovery Predictions en Tableau](https://help.tableau.com/current/pro/desktop/es-es/einstein_discovery_predictions.htm), en Ayuda de Tableau Desktop y de la creación web. Para obtener información sobre cómo agregar predicciones en flujos, consulte [Agregar predicciones de Einstein Discovery a su flujo](https://help.tableau.com/current/prep/es-es/prep_predictions.htm) .

## Extensiones de dashboard de Einstein Discovery

La extensión de dashboard de Einstein Discovery permite a los autores de libros de trabajo exponer predicciones en tiempo real en Tableau. La extensión del dashboard ofrece predicciones de forma interactiva, bajo demanda, utilizando datos de origen en un libro de trabajo de Tableau y un modelo impulsado por Einstein Discovery implementado en Salesforce.

Para configurar Tableau Server para la extensión de dashboard de Einstein Discovery, debe hacer lo siguiente:

1. En Tableau Server:
    1. Habilite los tokens de OAuth guardados para las conexiones y extensiones de datos en Tableau Server. [Permitir tokens de acceso guardados](https://help.tableau.com/current/server-linux/es-es/allow_saved_tokens.htm)
    2. Habilite las extensiones de dashboard para el servidor. Consulte [Administrar extensiones de dashboard y visualización en Tableau Server](https://help.tableau.com/current/server-linux/es-es/dashboard_extensions_server.htm)
2. En Salesforce, en la organización que ejecuta Einstein Discovery:
    1. [Configurar CORS en Salesforce.com para la integración de Einstein Discovery en Tableau Server](https://help.tableau.com/current/server-linux/es-es/config_cors_sfdc.htm).
    2. En Salesforce, en la organización que ejecuta Tableau CRM, cree una aplicación conectada. Consulte [Paso 1: Configurar la integración de aplicaciones en Salesforce](https://help.tableau.com/current/server-linux/es-es/config_oauth_sfdc.htm#createSF-connectedApp).
3. En Tableau Server, configure el servidor para las credenciales guardadas de SF OAuth utilizando información de la aplicación conectada. [Paso 2: Configurar Tableau Server para OAuth de Salesforce.com](https://help.tableau.com/current/server-linux/es-es/config_oauth_sfdc.htm#configServerSF-SavedOAuth)

## Extensión de análisis de Einstein Discovery

La extensión de análisis de Einstein Discovery brinda a sus usuarios la capacidad de incrustar predicciones directamente en los campos calculados de Tableau. Un script de cálculo de tabla solicita predicciones de un modelo implementado en Salesforce pasando su ID de predicción asociado y los datos de entrada que requiere el modelo. Use Model Manager en Salesforce para generar automáticamente un script de cálculo de tabla de Tableau y, a continuación, pegue ese script en un campo calculado para su uso en un libro de trabajo de Tableau.

Para configurar Tableau Server para la extensión de análisis de Einstein Discovery, debe hacer lo siguiente:

1. En Tableau Server:
    1. Habilite los tokens de OAuth guardados para las conexiones y extensiones de datos en Tableau Server. [Permitir tokens de acceso guardados](https://help.tableau.com/current/server-linux/es-es/allow_saved_tokens.htm)
    2. Habilite las extensiones de análisis para el servidor y configure un tipo de conexión. Consulte [Configurar conexiones con extensiones de análisis](https://help.tableau.com/current/server-linux/es-es/config_r_tabpy.htm).
2. En Salesforce, en la organización que ejecuta Einstein Discovery, cree una aplicación conectada. Consulte [Paso 1: Configurar la integración de aplicaciones en Salesforce](https://help.tableau.com/current/server-linux/es-es/config_oauth_sfdc.htm#createSF-connectedApp).
3. En Tableau Server, configure el servidor para las credenciales guardadas de SF OAuth utilizando información de la aplicación conectada. [Paso 2: Configurar Tableau Server para OAuth de Salesforce.com](https://help.tableau.com/current/server-linux/es-es/config_oauth_sfdc.htm#configServerSF-SavedOAuth)

## Extensiones de Tableau Prep en Einstein Discovery

_Compatible con Tableau Server y Tableau Cloud a partir de la versión 2021.2.0_

La extensión de Tableau Prep en Einstein Discovery permite a los usuarios insertar predicciones de Einstein directamente en sus flujos al crear flujos en la web.

Para configurar Tableau Server o Tableau Cloud para la extensión de Tableau Prep en Einstein Discovery, debe hacer lo siguiente:

1. En Tableau Server:
    1. Habilite los tokens de OAuth guardados para las conexiones y extensiones de datos en Tableau Server. Consulte [Permitir tokens de acceso guardados](https://help.tableau.com/current/server-linux/es-es/allow_saved_tokens.htm)
    2. Habilite las extensiones de Tableau Prep para el servidor. Consulte [Habilitar extensiones de Tableau Prep](https://help.tableau.com/current/server-linux/es-es/web_author_flows.htm#prep_extensions).
2. En Salesforce, en la organización que ejecuta Einstein Discovery, cree una aplicación conectada. Consulte [Paso 1: Configurar la integración de aplicaciones en Salesforce](https://help.tableau.com/current/server-linux/es-es/config_oauth_sfdc.htm#createSF-connectedApp).
3. En Tableau Server, configure el servidor para las credenciales guardadas de SF OAuth utilizando información de la aplicación conectada. [Paso 2: Configurar Tableau Server para OAuth de Salesforce.com](https://help.tableau.com/current/server-linux/es-es/config_oauth_sfdc.htm#configServerSF-SavedOAuth)

## Otros artículos de esta sección