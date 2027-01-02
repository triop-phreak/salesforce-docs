---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f761a9a913356ad867464212b6bee0c6799d6b1cdd5727ff61978ffab9b72591
title: Solucionar problemas de advertencias de uso de disco en tablas de mensajería
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/rmt-troubleshoot-messaging-table-disk-usage-warning.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/rmt-troubleshoot-messaging-table-disk-usage-warning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e4b379ecb8152357be32ee8cd5a5525fe25aa1e7a7521e22080a8344fbbae4e7
description: Resolve RMT messaging table disk usage warnings.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Solucionar problemas de advertencias de uso de disco en tablas de mensajería

En raras situaciones, es posible que vea una advertencia de uso de espacio en disco en la línea de comandos después de ejecutar el comando `rmtadmin status`:

Internal RMT messaging tables total disk usage is now: <nn.nn> KB.

Aparece un mensaje cuando el espacio en disco alcanza o supera el umbral de advertencia de 4 GB.

La base de datos normalmente limpia las tablas innecesarias automáticamente, pero si aparece esta advertencia, siga estos pasos para limpiar las tablas manualmente:

1. Detener el servidor de RMT:
    
    rmtadmin stop
2. Iniciar el servicio de base de datos:
    
    rmtadmin start --db
3. Limpie las tablas innecesarias:
    
    rmtadmin query "DROP SCHEMA hangfire CASCADE;" --outfile=drop\_hangfire\_schema\_output.zip --commit
4. Iniciar el servidor de RMT:
    
    rmtadmin start

## ¿Quién puede hacer esto?

Necesita ser un administrador de Resource Monitoring Tool para ejecutar los comandos necesarios.