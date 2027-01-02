---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cd52f96e01c170f6a507f5c8ca3b4f23165d3ec57d78121d79beff85956d2449
title: Automatizar las tareas de actualización
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/extract_refresh.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/extract_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c193523e19b22c0cee29aab06f460747a318f89f22eaa27675fff586746abbe7
description: Automate extract refresh tasks using schedules and tabcmd on Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Automatizar las tareas de actualización

Puede asociar las tareas de actualización de extracciones con programas de Tableau Server para automatizar la actualización de las extracciones. También puede automatizar las actualizaciones de extractos usando tabcmd, una utilidad de línea de comando que puede descargar para usarla con Tableau Server. En particular, puede usar el comando `refreshextracts` en combinación con otros comandos en su propio script. Por ejemplo:

`tabcmd login - http://mytabserver -u jsmith -p P@ssw0rd! refreshextracts --datasource salesq4`

**Nota:** Cuando se realiza una actualización en extracciones creadas en Tableau 10.4 y versiones anteriores (es decir, una extracción .tde), la extracción se actualiza al formato .hyper automáticamente. Aunque existen muchas ventajas al pasar al formato .hyper, los usuarios no podrán abrir la extracción con versiones anteriores de Tableau Desktop. Para obtener más información, consulte [Actualización de la extracción a formato .hyper](https://help.tableau.com/v0.0/server-linux/es-es/extracting_upgrade.htm). 

## Notas

- El subrango se convierte automáticamente a UTC. En entornos que utilizan zonas horarias distintas de UTC, configure el subrango en función de UTC.

Para obtener información sobre la utilidad tabcmd, consulte [tabcmd](https://help.tableau.com/v0.0/server-linux/es-es/tabcmd.htm).