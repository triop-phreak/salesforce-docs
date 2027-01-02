---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d6ba7074276d8d914be3d64d4d23f1a77ec04b0172e7e3f333e2479fe21b073a
title: Disponibilidad de sitio
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/sites_availability.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fe20c9b27c808bb3e26e1b468081a4a2aacb0acf00cc791483a43f51b74d0894
description: Activate or suspend a Tableau Server site.
---
[Saltar al contenido principal](#main-content)

# Disponibilidad de sitio

Un sitio puede suspenderse o bloquearse debido a un error de importación de sitio o porque un administrador de servidor decida suspender el sitio durante un periodo de tiempo.

Cuando se suspende un sitio, solo el administrador de servidor puede activarlo para que vuelva a estar disponible.

**Nota:** Si un sitio se bloquea y no puede obtener acceso a la página Sitios mediante la interfaz del servidor, use el comando [tsm sites unlock](https://help.tableau.com/v0.0/server-linux/es-es/cli_sites_tsm.htm#TSMUnlock) para cambiar el estado activo.

## Para activar o suspender un sitio

1. En el menú del sitio, haga clic en Administrar todos los sitios y, a continuación, haga clic en Sitios.
2. Seleccione el sitio y luego seleccione Acciones > Activar o Suspender.
    
    ![Una lista de sitios de Tableau con un menú desplegable abierto, con la acción "Activar..." seleccionada.](/tableau/next/es-es/server-linux/es-es/Img/sites_activate.png)