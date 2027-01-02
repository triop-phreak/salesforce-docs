---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fd6280239d5ffc27e1d8781e4b597649d3ae803dfd0987e0415273a2d01a424b
title: Dejar de actualizar los datos a través de Bridge
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/to_sync_signout_unlink.md
canonical_url: https://help.tableau.com/current/online/es-es/to_sync_signout_unlink.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d3bc0a6ef4c231f09d8cc1b10df9020a9179ed6f003a169c9206740c52ff2e7a
description: Stop keeping data fresh through Tableau Bridge.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Dejar de actualizar los datos a través de Bridge

Puede dejar de actualizar datos mediante Tableau Bridge cuando ejecuta programas de Bridge.

Si deja de usar Bridge, las vistas que dependen de fuentes de datos que dependen de Bridge ya no mostrarán datos y generarán páginas en blanco en su lugar.

Los programas de Bridge heredados no admiten actualizaciones para conexiones virtuales.

## Cambiar el tipo de conexión de una actualización para usar Tableau Cloud

De manera predeterminada, Tableau Cloud usa Bridge cuando una fuente de datos publicada tiene varias conexiones de datos. Los tipos de conexión de datos múltiples son fuentes de datos que tienen al menos una conexión a la nube pública y una conexión local. Puede editar el tipo de conexión de las actualizaciones de extracción para programas de actualización de Bridge para usar Tableau Cloud en lugar de Bridge.

Para cambiar el tipo de conexión:

1. En la pestaña Conexiones de la fuente de datos, haga clic en Editar conexión.
    
    ![En la lista de conexiones de datos aparece una fuente de datos denominada Indicadores Mundiales.](/tableau/current/es-es/online/es-es/Img/bridge_network_edit.png)
2. Para dejar de usar Bridge para el tipo de conexión de red, seleccione **Tableau Cloud**. Para usar Bridge como tipo de conexión, seleccione **Red privada**.
    
    **Nota**: Debe cambiar todas las conexiones de datos relacionadas con la fuente de datos al mismo tipo de conexión.
    
    ![El cuadro de diálogo Editar conexión de datos le permite editar una conexión de datos y elegir entre Tableau Cloud o una red privada.](/tableau/current/es-es/online/es-es/Img/bridge_network_edit_private.png)

## Otros artículos de esta sección