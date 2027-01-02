---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0d0d87a760952ea54eacb314a671c57f8626985bf1dee9d3074f40781d9b58dc
title: Solución de problemas de copia de seguridad Tableau Services Manager (TSM)
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/trouble_backup_timeout.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/trouble_backup_timeout.htm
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