---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 685e704a9930ccc046c08dd2fb59266f652a616f46fe9cec5bda176a0d8ff5ee
title: Fuentes de datos de cubo
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/datasource_cube.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/datasource_cube.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 22e2ad3c3e3e53f3131a235547f00eb574b07abe69b17f6019391f105261ca9b
description: Understand the limitations of publishing cube (multidimensional) data sources to Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Fuentes de datos de cubo

Las fuentes de datos de cubo (multidimensionales) tienen características específicas que hacen que sean únicas en Tableau.

Las fuentes de datos de Cube no admiten las conexiones de paso. Esto implica que cuando se publica una fuente de datos, no podrá crear la conexión desde Tableau Server mediante la fuente de datos. También implica que no podrá crear un libro de trabajo con la fuente de datos en Tableau Server.

La publicación de una fuente de datos de cubo en Tableau Server permite almacenar la fuente de datos en el servidor. Sin embargo, para poder usar la fuente de datos, deberá descargar la fuente de datos en Tableau Desktop y usarla de forma local. Para descargar una fuente de datos publicada, necesitará lo siguiente:

- Permisos de Descargar/Guardar como para la fuente de datos. Para obtener más información, consulte [Permisos](https://help.tableau.com/v0.0/server/es-es/permissions.htm#permissioncapabilities).
- Controladores correctos instalados y puertos abiertos en el equipo que ejecute Tableau Desktop.

Para obtener información sobre las el uso de fuentes de datos de cubo con Tableau Desktop, consulte [Fuentes de datos de cubo](https://help.tableau.com/current/pro/desktop/es-es/cubes.htm).