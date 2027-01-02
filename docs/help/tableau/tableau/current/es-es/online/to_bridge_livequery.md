---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b49ffd84e79b3422122a35bd16dcc90ed3eb2dad569991191ac960e947af5286
title: Publicar una fuente de datos de red privada con una conexión en tiempo real
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/to_bridge_livequery.md
canonical_url: https://help.tableau.com/current/online/es-es/to_bridge_livequery.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0e7169a6c1d46537f0afef396b333ad026bdd32964a1c0b31d331f8116d0eb53
description: Publish a private network data source with a live connection using Bridge.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Publicar una fuente de datos de red privada con una conexión en tiempo real

En este tema se describe cómo un propietario de fuente de datos puede publicar una fuente de datos que utiliza una conexión en tiempo real a los datos de redes privadas. Las fuentes de datos que se conectan a datos de redes privadas (incluidas las nubes privadas) utilizan Tableau Bridge. Las tareas descritas en este tema suponen que Bridge ya se ha configurado y que lo está manteniendo el administrador del sitio.

- Bridge admite mantener los datos actualizados para las fuentes de datos que se insertan en los libros de trabajo. Para publicar un libro de trabajo con fuentes de datos insertadas, consulte [Usar fuentes de datos insertadas](https://help.tableau.com/current/online/es-es/to_bridge_eds.htm).
- Para publicar una fuente de datos privada basada en la nube que utilice una conexión en tiempo real, consulte [Conectarse a los datos de la nube privada](https://help.tableau.com/current/online/es-es/to_bridge_vpc.htm).
- Para publicar una conexión virtual con una conexión en tiempo real, consulte [Crear una conexión virtual](https://help.tableau.com/current/online/es-es/dm_vconn_create_conn.htm##select-table-mode-live-or-extract).

## Publicar una fuente de datos

El procedimiento siguiente describe el modo de publicar una fuente de datos que utiliza una conexión en tiempo real. Para admitir conexiones en tiempo real a fuentes de datos que se conectan a datos de redes privadas, Bridge usa una funcionalidad denominada consultas en tiempo real. Para mantener la fuente de datos actualizada, Bridge consulta la base de datos directamente y devuelve los resultados de la consulta para utilizarla en la fuente de datos.

1. En Tableau Desktop, cree la fuente de datos.
2. Seleccione Servidor > Publicar fuente de datos para iniciar el proceso de publicación. Si aún no ha iniciado sesión en Tableau Cloud, se le pedirá que lo haga.
3. En el cuadro de diálogo Publicar fuente de datos en Tableau Cloud, configure las opciones de su fuente de datos y asegúrese de hacer lo siguiente:
    
    - En Autenticación, haga clic en Editar y seleccione Contraseña insertada o Servidor ejecutado como cuenta, en función de la opción que vea.
    - Dependiendo de los datos a los que esté conectada la fuente de datos o de cómo haya configurado la fuente de datos, el cuadro de diálogo puede publicar de forma predeterminada una conexión en tiempo real o darle la opción de publicar una conexión o extracción en tiempo real. Si se le muestran distintas opciones, seleccione Realizar una conexión en tiempo real.
4. Haga clic en el botón Publicar. Se abrirá una ventana del explorador con la página de Tableau Cloud.
5. En el cuadro de diálogo Publicación completa, haga clic en el botón Listo.