---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0e384986954faa543a2228ea9e5a7148b32569c4f8290a1a4af63fef166f0b7f
title: Copia de seguridad y restauración
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/blueprint/bp_backup_restore.md
canonical_url: https://help.tableau.com/current/blueprint/es-es/bp_backup_restore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 00de7f2f0aa8a809c5814c8c0d02a02f06cb12dd41d87da14b51d382037af7f9
description: Blueprint guidance on performing daily Tableau Server backups to ensure reliable recovery.
---
[Saltar al contenido principal](#main-content)

# Copia de seguridad y restauración

> [!TIP]
> 
> Este contenido es parte de Tableau Blueprint, un marco de madurez que le permite ampliar y mejorar la forma en que su organización utiliza los datos para generar impacto. Para comenzar su recorrido, complete nuestra [evaluación](https://www.tableau.com/es-es/learn/webinars/tableaus-blueprint-self-assessment).

Nota: Este tema solo es aplicable a Tableau Server.

Un administrador de Tableau Server debe realizar copias de seguridad de Tableau Server y los datos cada día. De esta manera, podrá asegurarse de que Tableau Server se ejecute con una pérdida mínima. Deberá usar la herramienta de la línea de comandos Tableau Services Manager (TSM) a fin de realizar una copia de seguridad y restaurar los datos de Tableau, incluida la base de datos PostgreSQL de Tableau Server. Esta almacena los metadatos de los libros de trabajo y los usuarios, los archivos de extracción de datos, los datos de configuración del servidor y los archivos de registro ([Windows](https://help.tableau.com/current/server/es-es/db.htm) | [Linux](https://help.tableau.com/current/server-linux/es-es/db.htm)). A partir de la versión 2018.2, las versiones de Tableau Server para Windows y Linux utilizan TSM.