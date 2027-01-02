---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c342bb56b11a514b6ce039818ab1f50136fd8ebdfb4fd32a8e8ddc6a525e237
title: Editar conexiones en Tableau Cloud
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/to_connections_modify.md
canonical_url: https://help.tableau.com/current/online/es-es/to_connections_modify.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7faa5a3eea3c7f083ea2132317210aea0211ab588604aebfbba6ec46223e482c
description: Edit published data source connection information on Tableau Cloud.
---
[Saltar al contenido principal](#main-content)

# Editar conexiones en Tableau Cloud

Los administradores y los propietarios de fuentes de datos pueden administrar la información de conexión de una fuente de datos publicada. En la información de conexión se describe la fuente de datos, su propietario y cómo obtener acceso a los datos. Puede incrustar las credenciales de la base de datos en la conexión para permitir que los usuarios tengan acceso a los datos directamente o para habilitar actualizaciones programadas para los extractos. Como alternativa, puede configurar la conexión para que los usuarios tengan que iniciar sesión. También puede cambiar el nombre del servidor para los datos basados en la nube.

El propietario o el administrador de sitio de la fuente de datos puede administrar esta información directamente en el sitio. Por ejemplo, puede actualizar categorías o cambiar el propietario de la fuente de datos sin tener que volver a publicar la fuente de datos.

1. En el sitio que tiene la fuente de datos que desea modificar, abra la página Explorar y, a continuación, filtre para mostrar Todas las fuentes de datos.
    
    ![Explore filtrados a fuentes de datos](/tableau/current/es-es/online/es-es/Img/connections1.png)
    
    Si hay un gran número de fuentes de datos, utilice filtros para reducir la lista.
    
    ![Opciones de filtro](/tableau/current/es-es/online/es-es/Img/connection_filter.png)
2. Active la casilla de verificación situada junto a la fuente de datos que quiera actualizar y, en el menú Acciones, elija Editar conexión.
    
    **Nota:** Para editar el tipo de conexión de las actualizaciones de extracciones para programas en línea para usar Tableau Cloud en lugar de Bridge, consulte [Cambiar el tipo de conexión de una actualización para usar Tableau Cloud](https://help.tableau.com/current/online/es-es/to_sync_signout_unlink.htm#use_cloud).
3. Actualice la información de conexión y haga clic en Guardar.
    
    Para obtener conexiones que permitan el uso de credenciales guardadas para actualizar datos, consulte [Actualizar datos mediante credenciales guardadas](https://help.tableau.com/current/online/es-es/to_fresh_data_saved_credentials.htm).
    
    **Nota**: El botón Conexión de prueba no admite conexiones Bridge. Como alternativa a probar su conexión con este botón, considere ejecutar una actualización manual para probar la conexión. Para obtener más información sobre cómo ejecutar una actualización manual, consulte [Iniciar una tarea de actualización de forma manual](https://help.tableau.com/current/online/es-es/to_refresh_extract_manual.htm).
4. Actualice la página Conexiones de datos (presione F5 o Ctrl+R) para que los cambios tengan efecto.