---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dea969893d3d68ddcf9c846175e524f5fac38d37c6b934829e05654d900e9f47
title: Datos de uso del servidor
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/usage_data_server.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/usage_data_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6d256385f595fce4f6ecd608081b9b152f7db2a04f5318f9a25b0109697378b1
description: Control whether Tableau Server usage data is sent to Tableau.
---
[Saltar al contenido principal](#main-content)

# Datos de uso del servidor

El administrador del Tableau Server puede controlar si se envían a Tableau los datos de uso. De manera predeterminada, esta opción está habilitada. Se puede deshabilitar en la instalación inicial de Tableau Server o posteriormente, mediante la interfaz web de TSM o la línea de comandos. Para obtener más información sobre estos datos de uso, consulte [Datos de uso de productos de Tableau](http://tableau.com/derived-data).

Además de los datos de uso, los productos de Tableau envían datos básicos de producto a Tableau. Estos datos se envían independientemente de si ha deshabilitado o no el envío de datos de uso del producto. Puede deshabilitar el envío de datos básicos de producto de manera individual. Para obtener información detallada, consulte [Datos básicos de producto](https://help.tableau.com/current/server-linux/es-es/usage_data_basic_product_data.htm).

## Dejar de compartir los datos de uso

Puede dejar de compartir los datos de uso cuando instale Tableau Server, o en cualquier momento después de la instalación.

### Dejar de compartir los datos de uso en la instalación

Para dejar de compartir los datos de uso con Tableau durante la instalación de Tableau Server, desmarque la opción durante la configuración inicial del servidor. Para obtener más información, consulte [Datos de uso del producto](https://help.tableau.com/current/server-linux/es-es/config_general.htm#product_data).

### Dejar de compartir los datos de uso después de la instalación

1. Abra TSM en un navegador:
    
    https://<nombre-equipo-tsm>:8850. Para obtener más información, consulte [Iniciar sesión en la interfaz de usuario web de Tableau Services Manager](https://help.tableau.com/current/server-linux/es-es/sign_in_tsm.htm).
2. Haga clic en la pestaña Mantenimiento.
3. Dentro de Otras tareas de mantenimiento, en Datos de uso del servidor, desactive Enviar datos de uso para mejorar las funciones de Tableau:
    
    ![Mensaje de datos de uso del producto solicitando permiso para recopilar información sobre el uso de sus funcionalidades.](/tableau/current/es-es/server-linux/es-es/Img/tsm-ui-server-usage.png)
4. Cuando haya terminado, haga clic en Cambios pendientes y, luego, en Aplicar cambios y reiniciar.

Si no desea compartir los datos de uso del producto, deshabilite la opción utilizando este comando de configuración de tsm:

tsm configuration set -k shareproductusagedata.enabled -v false

tsm pending-changes apply

Si los cambios pendientes requieren un reinicio del servidor, el comando `pending-changes apply` mostrará un mensaje para informarle de que se producirá un reinicio. Este mensaje aparece aunque el servidor esté detenido, pero en ese caso no se reiniciará. Puede suprimir el mensaje con la opción `--ignore-prompt`, pero no se modificará el comportamiento de reinicio. Si los cambios no requieren un reinicio, se aplicarán sin ningún mensaje. Para obtener más información, consulte [tsm pending-changes apply](https://help.tableau.com/current/server-linux/es-es/cli_pending-changes.htm#pending-changes-apply).

## Otros artículos de esta sección