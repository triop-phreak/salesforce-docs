---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2fa6b20c4d43853b047559357e8400dd03862d04eaf2ecbfcaff63ff30707e8c
title: Configurar la caché de datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/config_cache.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/config_cache.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 78fbc24d82671b512dda7f2cef48264c88507f3ce348dded45068d4ab0247042
description: Configure the Tableau Server data cache to balance data freshness against performance.
---
[Saltar al contenido principal](#main-content)

# Configurar la caché de datos

Las vistas publicadas en Tableau Server son interactivas y, en ocasiones, tienen una conexión en tiempo real a una base de datos. A medida que los usuario interactúan con las vistas de un navegador web, los datos que se consultan son almacenados en un caché. Las visitas posteriores extraerán los datos de este caché si está disponible. De forma predeterminada, Tableau Server reutilizará los datos y los almacenará en caché todo el tiempo posible. Puede modificar este comportamiento configurando la opción de almacenamiento en caché a través del comando `[tsm data-access caching set](https://help.tableau.com/current/server-linux/es-es/cli_data-access.htm#caching-set)`.

1. Ejecute este comando:
    
    `tsm data-access caching set -r <value>`
    
    Donde <value> es una de estas opciones:
    
    - **cadena baja o vacía (“ )**. Este es el valor predeterminado e indica que Tableau Server debe configurar la caché y usar siempre los datos en caché cuando estén disponibles.
    - <value>. “<value>” especifica la cantidad máxima de minutos durante los que los datos se deben almacenar en caché.
    - **siempre** o **0** (cero). Estos valores indican que Tableau Server siempre debe obtener los datos más recientes y que la caché debe actualizarse cada vez que se recarga una página.
2. Aplique los cambios con el comando `tsm pending-changes apply`. Tableau Server se reiniciará.