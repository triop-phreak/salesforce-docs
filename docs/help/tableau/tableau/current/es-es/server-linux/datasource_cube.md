---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 97b0c744ed2bd8720a66dc6092eecab4995d78a66a0a814e236584cc7a77c5d2
title: Fuentes de datos de cubo
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/datasource_cube.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/datasource_cube.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 117e27261bd9ac942237a99a7fa57ee6847a29477a7b178c0af7cef7fc02f40e
description: Understand the limitations of publishing cube (multidimensional) data sources to Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Fuentes de datos de cubo

Las fuentes de datos de cubo (multidimensionales) tienen características específicas que hacen que sean únicas en Tableau.

Las fuentes de datos de Cube no admiten las conexiones de paso. Esto implica que cuando se publica una fuente de datos, no podrá crear la conexión desde Tableau Server mediante la fuente de datos. También implica que no podrá crear un libro de trabajo con la fuente de datos en Tableau Server.

La publicación de una fuente de datos de cubo en Tableau Server permite almacenar la fuente de datos en el servidor. Sin embargo, para poder usar la fuente de datos, deberá descargar la fuente de datos en Tableau Desktop y usarla de forma local. Para descargar una fuente de datos publicada, necesitará lo siguiente:

- Permisos de Descargar/Guardar como para la fuente de datos. Para obtener más información, consulte [Permisos](https://help.tableau.com/current/server-linux/es-es/permissions.htm#permissioncapabilities).
- Controladores correctos instalados y puertos abiertos en el equipo que ejecute Tableau Desktop.

Para obtener información sobre las el uso de fuentes de datos de cubo con Tableau Desktop, consulte [Fuentes de datos de cubo](https://help.tableau.com/current/pro/desktop/es-es/cubes.htm).