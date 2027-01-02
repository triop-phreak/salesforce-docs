---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1912a2044ec9118306b11ea3dcca348524fd4477f261bc86ce3ceabad47c3300
title: Tiempo de espera de los comandos de Tableau Services Manager (TSM)
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/trouble_command_timeout.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/trouble_command_timeout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2bdaf75177614b34fdbb57c6162c9294e3f2baa03342c355d929044203ad8ca8
description: Understand TSM command timeouts caused by repository failover.
---
[Saltar al contenido principal](#main-content)

# Tiempo de espera de los comandos de Tableau Services Manager (TSM)

Cuando Tableau Server se configura con dos instancias del repositorio y se produce una conmutación por error al repositorio de copia de seguridad, TSM intenta reiniciar el repositorio original a fin de que esté disponible como copia de seguridad. Si, por algún motivo, esto no se puede hacer, los siguientes comandos de TSM pueden fallar debido al agotamiento de los tiempos de espera cuando se esperaba la recuperación del repositorio original.

Los comandos que se pueden ver afectados son:

- tsm maintenance restore
- tsm maintenance reindex-search
- tsm reset
- tsm security regenerate-internal-tokens
- tsm sites export
- tsm sites import

Si alguno de estos comandos produce un error y tiene un repositorio que no se recupera, elimine el repositorio de la topología de servidores, aplique los cambios pendientes y vuelva a añadirlo.