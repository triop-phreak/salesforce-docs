---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 144c54340f5e861a9743b4a73bbe7d29a6c3cc70a2c6f18b1905c66866cba8f0
title: Automatizar las tareas de actualización
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/extract_refresh.md
canonical_url: https://help.tableau.com/current/server/es-es/extract_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fa8f2d41607f242dbfa92a0c2d7eb76ef500361e7b862104eb0ffbd416c56070
description: Automate extract refresh tasks using schedules and tabcmd on Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Automatizar las tareas de actualización

Puede asociar las tareas de actualización de extracciones con programas de Tableau Server para automatizar la actualización de las extracciones. También puede automatizar las actualizaciones de extractos usando tabcmd, una utilidad de línea de comando que puede descargar para usarla con Tableau Server. En particular, puede usar el comando `refreshextracts` en combinación con otros comandos en su propio script. Por ejemplo:

`tabcmd login - http://mytabserver -u jsmith -p P@ssw0rd! refreshextracts --datasource salesq4`

**Nota:** Cuando se realiza una actualización en extracciones creadas en Tableau 10.4 y versiones anteriores (es decir, una extracción .tde), la extracción se actualiza al formato .hyper automáticamente. Aunque existen muchas ventajas al pasar al formato .hyper, los usuarios no podrán abrir la extracción con versiones anteriores de Tableau Desktop. Para obtener más información, consulte [Actualización de la extracción a formato .hyper](https://help.tableau.com/current/server/es-es/extracting_upgrade.htm). 

## Notas

- El subrango se convierte automáticamente a UTC. En entornos que utilizan zonas horarias distintas de UTC, configure el subrango en función de UTC.

Para obtener información sobre la utilidad tabcmd, consulte [tabcmd](https://help.tableau.com/current/server/es-es/tabcmd.htm).