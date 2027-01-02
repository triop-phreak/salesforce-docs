---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fc8c83155c3ae13901eb4da29b922d37b20312ba620c69078a3b9247c94b79cd
title: Mantenimiento de bases de datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/blueprint/bp_database_maintenance.md
canonical_url: https://help.tableau.com/current/blueprint/es-es/bp_database_maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 233629357b4caaf4274149542e3af76d94bb94dfd984db33e9748f38b29f00d3
description: Blueprint guidance on Tableau Server database maintenance to free disk space by clearing old files.
---
[Saltar al contenido principal](#main-content)

# Mantenimiento de bases de datos

> [!TIP]
> 
> Este contenido es parte de Tableau Blueprint, un marco de madurez que le permite ampliar y mejorar la forma en que su organización utiliza los datos para generar impacto. Para comenzar su recorrido, complete nuestra [evaluación](https://www.tableau.com/es-es/learn/webinars/tableaus-blueprint-self-assessment).

Nota: Este tema solo es aplicable a Tableau Server.

El mantenimiento de la base de datos crea espacio libre en la implementación de Tableau Server. Para ello, elimina los archivos antiguos, incluidos los archivos de registro, los archivos temporales y las filas de la tabla http\_requests. Si Tableau Server se ejecuta en una implementación distribuida, ejecute el [comando de limpieza de mantenimiento tsm](https://help.tableau.com/current/server/es-es/cli_maintenance_tsm.htm#tsm-maintenance-cleanup) en el nodo responsable del proceso del controlador de TSM. De manera predeterminada, el controlador se encuentra en el nodo inicial del clúster ([Windows](https://help.tableau.com/current/server/es-es/cli_maintenance_tsm.htm) | [Linux](https://help.tableau.com/current/server-linux/es-es/cli_maintenance_tsm.htm)).

Nota: Si necesita datos históricos de http\_requests para análisis de auditoría, extraiga, transforme y cargue los datos de la tabla http\_requests a otra base de datos antes de ejecutar los comandos de limpieza. Si los comandos de limpieza son parte del script de copia de seguridad, los datos en la tabla http\_requests se truncan.