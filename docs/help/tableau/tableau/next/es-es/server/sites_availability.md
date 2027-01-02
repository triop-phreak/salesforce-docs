---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fabf77e9239e68ae7e6e15466fd3463596be4c496ab037ffc753311a76c526e9
title: Disponibilidad de sitio
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/sites_availability.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 16544ebd19a77e5faff6bedd55f6bcd20bd2b231b0963cac5f21b9a994e7d146
description: Activate or suspend a Tableau Server site.
---
[Saltar al contenido principal](#main-content)

# Disponibilidad de sitio

Un sitio puede suspenderse o bloquearse debido a un error de importación de sitio o porque un administrador de servidor decida suspender el sitio durante un periodo de tiempo.

Cuando se suspende un sitio, solo el administrador de servidor puede activarlo para que vuelva a estar disponible.

**Nota:** Si un sitio se bloquea y no puede obtener acceso a la página Sitios mediante la interfaz del servidor, use el comando [tsm sites unlock](https://help.tableau.com/v0.0/server/es-es/cli_sites_tsm.htm#TSMUnlock) para cambiar el estado activo.

## Para activar o suspender un sitio

1. En el menú del sitio, haga clic en Administrar todos los sitios y, a continuación, haga clic en Sitios.
2. Seleccione el sitio y luego seleccione Acciones > Activar o Suspender.
    
    ![Una lista de sitios de Tableau con un menú desplegable abierto, con la acción "Activar..." seleccionada.](/tableau/next/es-es/server/es-es/Img/sites_activate.png)