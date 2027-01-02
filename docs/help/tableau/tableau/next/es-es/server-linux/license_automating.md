---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 521b9a792ad071fdf51e3dcfa98626f111f049285ba74b79ef4153ee3854a9f1
title: Automatizar las tareas de licencia
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/license_automating.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/license_automating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0e7f099321f22703f11689e273110a5f040af856452a3fce083e4226638d0977
description: Automate Tableau Server licensing tasks using command line tools and scripts.
---
[Saltar al contenido principal](#main-content)

# Automatizar las tareas de licencia

Puede usar `[tsm licenses](https://help.tableau.com/v0.0/server-linux/es-es/cli_licenses_tsm.htm)` para gestionar las tareas de licencia, como activar o desactivar una clave de producto de Tableau Server con o sin conexión u obtener los archivos que corresponda para la activación o desactivación sin conexión.Sin embargo, Tableau Server ya debe estar implementado y configurado.Puede automatizar estas tareas de licencia utilizando la [API de Tableau Services Manager](http://onlinehelp.tableau.com/v0.0/api/tsm_api/es-es/index.htm).

`C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\`