---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2413796b3c099a7b018b502651869cd67a9a5a5285faca02770abd8a2390cc25
title: Licencia de Data Management
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/dm_license.md
canonical_url: https://help.tableau.com/current/online/es-es/dm_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4fd0b92830bcde9fa973d96531af4045054233d8a2bd842f8abcf238ce350e8f
description: Understand Data Management licensing, including Catalog, Prep Conductor, and virtual connections.
products:
  - Tableau Data Management
---
[Saltar al contenido principal](#main-content)

# Licencia de Data Management

**Importante:** A partir del 16 de septiembre de 2024, Data Management ya no se venderá como una opción complementaria independiente. Las capacidades de Data Management solo están disponibles si compró previamente Data Managemet o si compra ciertas ediciones con licencia: Tableau Enterprise, Tableau Cloud+, o Tableau+ Bundle (disponible para Tableau Cloud), o Tableau Enterprise o Tableau Server+ (disponible para Tableau Server).

Data Management Incluye Tableau Catalog, Tableau Prep Conductor, conexiones virtuales y directivas de datos.Se incluye en las siguientes ediciones.

- **Tableau Server:** Enterprise, Server+
- **Tableau Cloud:** Enterprise, Cloud+, Tableau+ Bundle

Póngase en contacto con su administrador de cuentas (o vaya a la página [de precios](https://www.tableau.com/es-es/pricing/teams-orgs) de Tableau) para obtener más información.

## Tableau Prep Conductor

Cuando compra licencias de Enterprise, Cloud+ o Tableau+ Bundle, Prep Conductor se habilita automáticamente en su sitio de Tableau Cloud.Para obtener más información, consulte [Habilitar Tableau Prep Conductor en su sitio de Tableau Cloud](https://help.tableau.com/current/online/es-es/prep_conductor_configure_online.htm).

- Se requiere al menos un bloque de recursos para usar Tableau Prep Conductor en Tableau Cloud.Para obtener más información sobre los bloques de recursos, consulte [Bloques de recursos](https://help.tableau.com/current/online/es-es/to_resource_blocks.htm).
- Cuando Data Management está activa y habilitada, puede programar flujos en Tableau Server o Tableau Cloud y supervisarlos.
- Cuando se elimina o desactiva Data Management, o si Data Management caduca, se deshabilita la capacidad para programar flujos.
- Si su licencia de Tableau Server o Tableau Cloud sigue activa y es válida, puede descargar los flujos utilizando la API de REST de Tableau Server.Para obtener más información, consulte [Métodos de flujo](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_flow.htm).

## Tableau Catalog

Cuando compra licencias de Enterprise, Cloud+ o Tableau+ Bundle, Catalog se habilita automáticamente.Si su sitio se actualizó desde Standard, un administrador de sitio debe activar Catalog una vez.Para obtener más información, consulte [Habilitar Tableau Catalog](https://help.tableau.com/current/online/es-es/dm_catalog_enable.htm).

Cuando Data Management está activa y habilitada, puede utilizar Tableau Catalog para descubrir datos, conservar activos de datos, realizar análisis de impacto y rastrear la dependencia de los datos utilizados en el contenido de Tableau.

Cuando Data Management se elimina, se desactiva o la licencia caduca, se elimina la información específica de Catalog y se retira el acceso a la API de metadatos.

## Conexiones virtuales y directivas de datos

Cuando compra licencias de Enterprise, Cloud+ o Tableau+ Bundle, las conexiones virtuales y las directivas de datos se habilitan automáticamente en su sitio de Tableau Cloud.

- Cuando Data Management se activa y habilita, puede usar conexiones virtuales para crear recursos que se puedan compartir y que brinden un punto de acceso central a los datos.También puede crear directivas de datos que permitan filtrar datos para usuarios utilizando seguridad a nivel de fila centralizada.
- Cuando Data Management se elimina, se desactiva o la licencia caduca, la información permanece en el servidor, pero no se puede acceder a ella.
- Cuando Data Management se reactiva, la información se restaura en el servidor y es accesible.

## Otros artículos de esta sección