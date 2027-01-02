---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b99a84ebee325c326ad054b91a5d5ce9d1e1f0e75c65a0597c1923b162c3ec1c
title: Detener la actualización de datos a través del cliente de Windows
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/to_bridge_window_unlink.md
canonical_url: https://help.tableau.com/current/online/es-es/to_bridge_window_unlink.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a2c0836a62ae254ef704529f1f72d824387056dd42f0e4082b3682f21bb71ee5
description: Stop refreshing data through the Tableau Bridge Windows client.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Detener la actualización de datos a través del cliente de Windows

En este tema se describen las formas en que el propietario de una fuente de datos puede detener la actualización de datos a través del cliente de Windows de Tableau Bridge al ejecutar programas de Bridge.

## Eliminar una fuente de datos

Una forma de impedir que un cliente actualice una fuente de datos que use el programa de Bridge (heredado) es eliminar la fuente de datos del cliente.

1. Abra la bandeja del sistema de Windows y haga clic en el icono de Bridge para abrirlo.
2. Pase el cursor sobre el nombre de la fuente de datos y haga clic en el icono Eliminar situado al lado del nombre de la fuente de datos.

## Dejar de usar Bridge de forma provisional o permanente

- Para dejar de usar un cliente y suspender provisionalmente sus actualizaciones de las fuentes de datos, abra el cliente desde la bandeja del sistema y, en el menú de configuración situado en la esquina superior derecha, seleccione Salir.
    
    Al salir, las fuentes de datos y su configuración de conexión permanecerán intactas.
- Para detener un cliente y eliminar de forma definitiva las fuentes de datos que el cliente enlaza con Tableau Cloud, haga clic con el botón derecho en el icono de Bridge en la bandeja del sistema y, después, seleccione Desvincular.
    
    ![Desvincule para eliminar toda la información de datos y dejar de enviar actualizaciones a Tableau Cloud](/tableau/current/es-es/online/es-es/Img/to_sync_unlink.png)
    
    Si desvincula un cliente, también se eliminará toda la información de conexión del cliente, incluidas las credenciales de base de datos y las credenciales de la cuenta de Tableau Cloud.

### Efectos de salir y desvincular

Si sale del cliente y la siguiente actualización se produce mientras el cliente se detiene temporalmente, el propietario de la fuente de datos verá una alerta en Tableau Cloud y recibirá una notificación por correo electrónico.

Si desvincula un cliente, le recomendamos que elimine los programas de Bridge (heredados) que ejecuta el cliente. Para obtener más información, consulte [Elimine el programa de Bridge (heredado) después de desvincular un cliente](#Delete), a continuación.

### Elimine el programa de Bridge (heredado) después de desvincular un cliente

Cuando desvincule al cliente, también debe eliminar los programas de actualización de Bridge (heredados) que ejecuta el cliente. Si no se elimina un programa, la actualización intentará ejecutarse según lo programado. En casos así, es posible que reciba notificaciones de error de actualización.

1. Inicie sesión en Tableau Cloud y vaya a su fuente de datos.
2. En la página de fuente de datos, haga clic en la pestaña **Actualizaciones de extracciones**.
3. Marque la casilla de verificación junto al programa y seleccione Acciones > Eliminar.

## Eliminar un cliente de un sitio de forma permanente

Puede quitar permanentemente un cliente de un sitio, lo que hará que el cliente ya no sea visible al configurar un programa de Bridge (heredado).

1. Inicie sesión en Tableau Cloud y vaya a la página de configuración de la cuenta.
2. En Clientes conectados, haga clic en Eliminar junto al cliente que quiera eliminar de forma permanente del sitio.