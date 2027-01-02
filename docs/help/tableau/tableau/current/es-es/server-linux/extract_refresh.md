---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d3cac6504aa787b36fac0d345c012b4b177f70fdb3d82ab6c587833a38291ed8
title: Automatizar las tareas de actualización
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/extract_refresh.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/extract_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 757582f71026a7dfef8ee3b70fd7fabee6dfecde6170d4c14a3b9ef6c8f92c37
description: Automate extract refresh tasks using schedules and tabcmd on Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Automatizar las tareas de actualización

Puede asociar las tareas de actualización de extracciones con programas de Tableau Server para automatizar la actualización de las extracciones. También puede automatizar las actualizaciones de extractos usando tabcmd, una utilidad de línea de comando que puede descargar para usarla con Tableau Server. En particular, puede usar el comando `refreshextracts` en combinación con otros comandos en su propio script. Por ejemplo:

`tabcmd login - http://mytabserver -u jsmith -p P@ssw0rd! refreshextracts --datasource salesq4`

**Nota:** Cuando se realiza una actualización en extracciones creadas en Tableau 10.4 y versiones anteriores (es decir, una extracción .tde), la extracción se actualiza al formato .hyper automáticamente. Aunque existen muchas ventajas al pasar al formato .hyper, los usuarios no podrán abrir la extracción con versiones anteriores de Tableau Desktop. Para obtener más información, consulte [Actualización de la extracción a formato .hyper](https://help.tableau.com/current/server-linux/es-es/extracting_upgrade.htm). 

## Notas

- El subrango se convierte automáticamente a UTC. En entornos que utilizan zonas horarias distintas de UTC, configure el subrango en función de UTC.

Para obtener información sobre la utilidad tabcmd, consulte [tabcmd](https://help.tableau.com/current/server-linux/es-es/tabcmd.htm).