---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0fb49f78bdd43ead3c7c1c55ab54d0c89bab0d1ebf42e0db5b70655b5ab0b221
title: Disponibilidad de sitio
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/sites_availability.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a3a1e30a5b39fc5f81202cf144524dc3acb612a818723cb27cd7e7f2d25e20b5
description: Activate or suspend a Tableau Server site.
---
[Saltar al contenido principal](#main-content)

# Disponibilidad de sitio

Un sitio puede suspenderse o bloquearse debido a un error de importación de sitio o porque un administrador de servidor decida suspender el sitio durante un periodo de tiempo.

Cuando se suspende un sitio, solo el administrador de servidor puede activarlo para que vuelva a estar disponible.

**Nota:** Si un sitio se bloquea y no puede obtener acceso a la página Sitios mediante la interfaz del servidor, use el comando [tsm sites unlock](https://help.tableau.com/current/server-linux/es-es/cli_sites_tsm.htm#TSMUnlock) para cambiar el estado activo.

## Para activar o suspender un sitio

1. En el menú del sitio, haga clic en Administrar todos los sitios y, a continuación, haga clic en Sitios.
2. Seleccione el sitio y luego seleccione Acciones > Activar o Suspender.
    
    ![Una lista de sitios de Tableau con un menú desplegable abierto, con la acción "Activar..." seleccionada.](/tableau/current/es-es/server-linux/es-es/Img/sites_activate.png)