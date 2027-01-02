---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f81d4a09d0cee356e7fe35062dc2b0a6c8a8e58361abaea2405579101842f0eb
title: Solución de problemas de copia de seguridad Tableau Services Manager (TSM)
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/trouble_backup_timeout.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/trouble_backup_timeout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 930735eacc8a7b35c4da9aaa70f3ebe9712d81d34986d9d00b39c2d76a94a578
description: Troubleshoot TSM backup failures on Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Solución de problemas de copia de seguridad Tableau Services Manager (TSM)

## La copia de seguridad no se inicia porque los servicios no se inician

Cuando se crea una copia de seguridad de Tableau Server, uno de los primeros pasos es confirmar que los servicios clave se están ejecutando y, si no lo están, iniciarlos. Si no se pueden iniciar estos servicios:

- Repositorio activo
- Almacén de archivos
- Controlador de clúster

Cualquier intento de realizar una copia de seguridad de Tableau Server generará uno de los errores siguientes:

An error occurred starting one or more of the following services: Active Repository, File Store, Cluster Controller.

One or more of the following services did not start in a timely fashion: Active Repository, File Store, Cluster Controller.

Para realizar correctamente copias de seguridad de Tableau Server, asegúrese de que estos procesos pueden iniciarse.