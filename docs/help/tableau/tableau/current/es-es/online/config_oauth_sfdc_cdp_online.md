---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a6f7220031c875747a598379d825c941505d6339d720d1ddfd9a7072bc97184f
title: Conectar la creación web de Tableau Cloud a Salesforce Data Cloud
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/config_oauth_sfdc_cdp_online.md
canonical_url: https://help.tableau.com/current/online/es-es/config_oauth_sfdc_cdp_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ede3137c9c4b66f873b50419761ad118858bc0895f4f31c0f78641c1a462fee1
description: Connect Tableau Cloud web authoring to Salesforce Data Cloud (Data 360) using the connector.
products:
  - Tableau Cloud
  - Data Cloud
---
[Saltar al contenido principal](#main-content)

# Conectar la creación web de Tableau Cloud a Salesforce Data Cloud

> [!WARNING]
> 
> A partir del 14 de octubre de 2025, Data Cloud pasará a llamarse Data 360. Durante esta transición, es posible que vea referencias a Data Cloud en nuestra aplicación y documentación. Si bien el nombre es nuevo, la funcionalidad y el contenido permanecen sin cambios.

El conector Salesforce de Data Cloud se lanzó en Tableau Cloud en octubre de 2023. Este conector permite conectar fácilmente Tableau con Data Cloud y está disponible para Tableau Desktop, Tableau Cloud, Tableau Server y Tableau Prep. En comparación con el conector CDP más antiguo, el conector Salesforce Data Cloud es más fácil de conectar, muestra etiquetas de objetos en lugar de nombres de API y está impulsado por consultas aceleradas.

**Nota:** Data Cloud anteriormente se llamaba Customer Data Platform (CDP). El conector de Customer Data Platform quedó obsoleto en octubre de 2023, dejó de estar disponible para nuevas conexiones en Tableau Cloud en junio de 2024 y se eliminó por completo de Tableau Cloud a partir de octubre de 2024. Los recursos existentes que utilizan el conector de CDP deben volver a crearse mediante el conector de Salesforce Data Cloud.

Para conectar la creación web de Tableau Cloud a Salesforce Data Cloud, realice los siguientes pasos.

1. En la página Explorar, seleccione Nuevo y luego elija Libro de trabajo. También puede seleccionar el menú Datos y después elegir Nueva fuente de datos.
2. En el panel Conectarse a datos, seleccione la pestaña Conectores.
3. Seleccione Salesforce Data Cloud.
4. Inicie sesión y permita el acceso cuando se le solicite.
5. Seleccione el espacio de datos. Los espacios de datos representan una segregación lógica de los datos de Data Cloud. Los espacios de datos no existían antes del lanzamiento de la versión de Salesforce del 23 de junio.
6. Use Objeto para filtrar en función del tipo de objeto de Data Cloud o seleccione Todos los objetos.