---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c55ad939be308ee4404966fe01ebb1e50b5546e270603cb5e1217644a00cccb
title: Configurar la integración de Einstein Discovery
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/config_einstein_extensions.md
canonical_url: https://help.tableau.com/current/online/es-es/config_einstein_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 117242ba5acf1f48354b708331f8e6ed12ef62c2506360e377c584b3365c5ea9
description: Configure Einstein Discovery integration for dashboards, analytics, and Prep flows in Tableau Cloud.
---
[Saltar al contenido principal](#main-content)

# Configurar la integración de Einstein Discovery

A partir de marzo de 2021, Tableau Cloud admite la integración con Einstein Discovery, lo que hace que las predicciones de Einstein Discovery estén disponibles para los autores y observadores dashboards. A partir de la versión 2021.2.0, las predicciones de Einstein Discovery ahora también están disponibles al crear flujos en la web.

Einstein Discovery en Tableau funciona con [salesforce.com](https://www.salesforce.com/es/?ir=1). Consulte su acuerdo con [salesforce.com](https://www.salesforce.com/es/?ir=1) para conocer los términos aplicables.

Para obtener más información sobre cómo utilizar las predicciones de Einstein Discovery en Tableau, incluidos los requisitos de licencias y permisos, consulte [Integrar Einstein Discovery Predictions en Tableau](https://help.tableau.com/current/pro/desktop/es-es/einstein_discovery_predictions.htm), en Ayuda de Tableau Desktop y de la creación web. Para obtener información sobre cómo agregar predicciones en flujos, consulte [Agregar predicciones de Einstein Discovery a su flujo](https://help.tableau.com/current/prep/es-es/prep_predictions.htm) .

## Extensión de dashboard de Einstein Discovery

La extensión de dashboard de Einstein Discovery permite a los autores de libros de trabajo exponer predicciones en tiempo real en Tableau. La extensión del dashboard ofrece predicciones de forma interactiva, bajo demanda, utilizando datos de origen en un libro de trabajo de Tableau y un modelo impulsado por Einstein Discovery implementado en Salesforce.

De forma predeterminada, la configuración del sitio de Tableau Cloud permite tokens de acceso OAuth guardados, por lo que el único paso necesario es configurar el uso compartido de recursos de origen cruzado (CORS) en la organización de Salesforce que aloja Einstein Discovery. Esto requiere permisos en la organización de Salesforce. Para obtener detalles sobre las licencias y los permisos necesarios, consulte [Requisitos de acceso: Einstein Discovery](https://help.tableau.com/current/pro/desktop/es-es/einstein_discovery_predictions.htm#Requirem). Para obtener información sobre la configuración de CORS en Salesforce, consulte [Configurar CORS en Salesforce.com para la integración de Einstein Discovery en Tableau Cloud](https://help.tableau.com/current/online/es-es/config_cors_sfdc.htm).

## Extensión de análisis de Einstein Discovery

La extensión de análisis de Einstein Discovery brinda a sus usuarios la capacidad de incrustar predicciones directamente en los campos calculados de Tableau. Un script de cálculo de tabla solicita predicciones de un modelo implementado en Salesforce pasando su ID de predicción asociado y los datos de entrada que requiere el modelo. Use Model Manager en Salesforce para generar automáticamente un script de cálculo de tabla de Tableau y, a continuación, pegue ese script en un campo calculado para su uso en un libro de trabajo de Tableau.

De forma predeterminada, la configuración del sitio de Tableau Cloud permite tokens de acceso OAuth guardados, por lo que el único paso necesario es configurar el uso compartido de recursos de origen cruzado (CORS) en la organización de Salesforce que aloja Einstein Discovery. Esto requiere permisos de administrador en la organización de Salesforce. Para obtener más información, consulte [Configurar CORS en Salesforce.com para la integración de Einstein Discovery en Tableau Cloud](https://help.tableau.com/current/online/es-es/config_cors_sfdc.htm).

## Extensión de Tableau Prep en Einstein Discovery

_Compatible con Tableau Server y Tableau Cloud a partir de la versión 2021.2.0_

La extensión de Tableau Prep en Einstein Discovery permite a los usuarios insertar predicciones de Einstein directamente en sus flujos al crear flujos en la web.

De forma predeterminada, la configuración del sitio de Tableau Cloud permite tokens de acceso de OAuth guardados, por lo que el único paso necesario es habilitar las extensiones de Tableau Prep para el servidor. Esto requiere permisos de administrador en la organización de Salesforce. Para obtener más información, consulte [Habilitar las extensiones de Tableau Prep](https://help.tableau.com/current/server/es-es/web_author_flows.htm).

## Otros artículos de esta sección