---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 107a9000159c8cbb8f47af3e18cffcd2074ea65ad11a7332f9e1c01e7cf7f569
title: Automatizar las tareas de licencia
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/license_automating.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/license_automating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 312598e2c0dced7e07ed2d38752d7a95e9f052611c4067b5258ed766d2150762
description: Automate Tableau Server licensing tasks using command line tools and scripts.
---
[Saltar al contenido principal](#main-content)

# Automatizar las tareas de licencia

Puede usar `[tsm licenses](https://help.tableau.com/current/server-linux/es-es/cli_licenses_tsm.htm)` para gestionar las tareas de licencia, como activar o desactivar una clave de producto de Tableau Server con o sin conexión u obtener los archivos que corresponda para la activación o desactivación sin conexión.Sin embargo, Tableau Server ya debe estar implementado y configurado.Puede automatizar estas tareas de licencia utilizando la [API de Tableau Services Manager](http://onlinehelp.tableau.com/v0.0/api/tsm_api/es-es/index.htm).

`C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\`