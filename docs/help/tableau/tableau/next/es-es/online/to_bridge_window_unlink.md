---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 75977d4c1470b32c5a77bbd23fa8d263b3df6385c306568dfcf7a8d9bddba6ba
title: Detener la actualización de datos a través del cliente de Windows
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/online/to_bridge_window_unlink.md
canonical_url: https://help.tableau.com/v0.0/online/es-es/to_bridge_window_unlink.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 291688156cd6b2f96c129d948e119eee42c24ed532588f1214f2c6cfdbc1e9c6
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
    
    ![Desvincule para eliminar toda la información de datos y dejar de enviar actualizaciones a Tableau Cloud](/tableau/next/es-es/online/es-es/Img/to_sync_unlink.png)
    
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