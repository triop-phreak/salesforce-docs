---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 68db95040142f575673275aacfb5d25bd59897283dc72a08af341422f051b665
title: Conectarse a los datos de la nube privada
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/to_bridge_vpc.md
canonical_url: https://help.tableau.com/current/online/es-es/to_bridge_vpc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac0b5ced52b36540e88dcef01afde751feeb5aa5dbda84bd12dab1103dcba64d
description: Connect to private cloud data such as Amazon Redshift and Snowflake using Bridge.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Conectarse a los datos de la nube privada

En este tema se describe cómo un propietario de una fuente de datos puede publicar una fuente de datos que se conecta a datos en la nube, como Amazon Redshift y Snowflake, a los que solo se puede acceder desde una red privada.

Las fuentes de datos que se conectan a datos locales utilizan Tableau Bridge para mantener los datos actualizados. En la mayoría de los casos, Tableau Cloud detectará automáticamente que Bridge es necesario como parte del proceso de publicación. Sin embargo, en algunos casos, es posible que deba configurar manualmente la conexión para asegurarse de que Bridge se utiliza.

No se requieren pasos adicionales para usar Bridge al publicar [conexiones virtuales](https://help.tableau.com/current/online/es-es/dm_vconn_create_conn.htm) que se conectan a datos en la nube.

Las tareas descritas en este tema suponen que Bridge ya se ha configurado y que lo está manteniendo el administrador del sitio.

Bridge admite mantener los datos actualizados para las fuentes de datos que se insertan en los libros de trabajo. Consulte [Using Embedded Data Sources](https://help.tableau.com/current/online/es-es/to_bridge_eds.htm).

## Limitaciones

Bridge no admite conexiones en tiempo real para algunas fuentes de datos privadas basadas en la nube. Entre estas se incluyen: Google Drive, Box, OneDrive, Dropbox y Azure Data Lake Storage Gen2. Utilice conexiones de extracción para mantener los datos actualizados. Utilice la versión de cliente de Bridge 20224.23.0209.1653 o superior cuando se conecte a estas fuentes de datos privadas basadas en la nube. Después de actualizar el cliente, vuelva a publicar sus fuentes de datos.

## Configurar programas de fuentes de datos privadas basadas en la nube

Use el siguiente procedimiento para asegurarse de que los programas de Bridge se usan para mantener actualizadas las extracciones de las fuentes de datos privadas basadas en la nube.

1. Siga los pasos del 1 al 7 del tema [Publicar una fuente de datos](https://help.tableau.com/current/pro/desktop/es-es/publish_datasources.htm) de la ayuda del usuario de Tableau.
2. Si aún no ha iniciado sesión en Tableau Cloud, inicie sesión y vaya a su fuente de datos.
3. En la página de la fuente de datos, haga clic en la pestaña Conexiones y marque la casilla situada junto a la conexión.
4. En el menú desplegable Acciones situado junto a la conexión, seleccione Editar conexión.
5. En el cuadro de diálogo situado junto al tipo de red, seleccione el botón de selección Red privada y haga clic en Guardar .
    
    ![El cuadro de diálogo Editar conexión con las selecciones de Tipo de red resaltadas, incluidas dos opciones: Tableau Online o Red privada.](/tableau/current/es-es/online/es-es/Img/bridge_site_editconnection_private.png)
    
    **Acerca del cambio de tipos de red**
    
    Cambiar el tipo de red no cambia el tipo de red utilizado por los programas existentes para la fuente de datos.
    
    Si cambia el tipo de red para una fuente de datos que tiene un programa existente asociado, debe crear un nuevo programa. Esto también significa que si ha creado un programa de actualización antes de cambiar el tipo de red, debe eliminarlo antes de utilizar la opción Ejecutar ahora. Para obtener más información sobre cómo eliminar un programa de actualización, consulte [Eliminar un programa de actualización](https://help.tableau.com/current/online/es-es/to_sync_schedule.htm#schedule_delete).
    
    Puede continuar con el paso siguiente para que un programa de actualización de Bridge anterior se elimine automáticamente al crear un nuevo programa de actualización dependiente de Bridge.
6. Siga uno de los pasos a continuación en función del programa que necesite configurar:
    
    - Para un programa de Bridge, siga los pasos descritos aquí: [Agregar o actualizar un programa actual](https://help.tableau.com/current/online/es-es/to_sync_schedule.htm#new_change_after_publish).
    - Para un programa de Bridge heredado, siga los pasos descritos aquí: [Agregar o actualizar un programa de Bridge heredado](https://help.tableau.com/current/online/es-es/to_sync_schedule.htm#Add).
    
    **Nota:** si anteriormente había configurado un programa de actualización de Tableau Cloud, se eliminará automáticamente cuando guarde el programa dependiente de Bridge.
7. Haga clic en el botón Programar actualización.

## Publicar fuentes de datos privadas basadas en la nube que utilicen conexiones en tiempo real

Use el siguiente procedimiento para asegurarse de que las consultas en tiempo real de Bridge se utilizan para mantener las fuentes de datos privadas basadas en la nube actualizadas.

Bridge no admite la actualización de conexiones en tiempo real con grupos para algunas fuentes de datos privadas basadas en la nube. Para obtener más información, consulte [Limitaciones](#limitations).[Limitaciones](#limitations)

1. En Tableau Desktop, cree la fuente de datos.
2. Seleccione Servidor > Publicar fuente de datos para iniciar el proceso de publicación. Si aún no ha iniciado sesión en Tableau Cloud, se le pedirá que lo haga.
3. En el cuadro de diálogo Publicar fuente de datos en Tableau Cloud, configure las opciones de su fuente de datos y asegúrese de hacer lo siguiente:
    
    - En Autenticación, haga clic en Editar y seleccione Contraseña insertada.
    - Dependiendo de los datos a los que esté conectada la fuente de datos o de cómo haya configurado la fuente de datos, el cuadro de diálogo puede publicar de forma predeterminada una conexión en tiempo real o darle la opción de publicar una conexión o extracción en tiempo real. Si se le muestran distintas opciones, seleccione Realizar una conexión en tiempo real.
4. Haga clic en el botón Publicar. Se abrirá un cuadro de diálogo.
5. En el cuadro de diálogo, haga clic en el botón Publicar con Bridge. Se abrirá una ventana del explorador con la página de Tableau Cloud.
    
    ![Un mensaje de error de Tableau Cloud puede recomendar agregar Tableau Cloud a la lista de proveedores de datos autorizados.](/tableau/current/es-es/online/es-es/Img/bridge_publish_vpc_live.png)
6. En el cuadro de diálogo Publicación completa, haga clic en el botón Listo.
7. En la página de la fuente de datos, haga clic en la pestaña Conexiones y marque la casilla situada junto a la conexión.
8. En el cuadro de diálogo situado junto al tipo de red, si no está seleccionado de forma automática, seleccione el botón de selección Red privada y haga clic en Guardar .
    
    ![El cuadro de diálogo Editar conexión con las selecciones de Tipo de red resaltadas, incluidas dos opciones: Tableau Online o Red privada.](/tableau/current/es-es/online/es-es/Img/bridge_site_editconnection_private.png)

## Publicar fuentes de datos privadas basadas en la nube habilitadas para OAuth

Tableau Bridge admite OAuth cuando se conecta a datos privados que usan OAuth y datos públicos que usan OAuth cuando se unen a datos privados. Para la mayoría de las fuentes de datos, se admiten conexiones en tiempo real y datos extraídos. Para obtener una lista de conectores Bridge compatibles con OAuth, consulte [Autenticación](https://help.tableau.com/current/online/es-es/to_sync_local_data.htm#Authenti).

**Nota**: Para las fuentes de datos de Azure, la fuente de datos debe publicarse a través de Tableau Cloud en lugar de Tableau Desktop cuando se usa OAuth como tipo de autenticación.

Tanto las credenciales guardadas como los conectores de llavero administrados son compatibles con OAuth. El tipo de funcionalidad depende del conector que utilice.

1. En Tableau Desktop, conéctese a sus datos alojados en una base de datos en la nube privada.
2. Según el conector, es posible que se le solicite que elija el tipo de autenticación. Si se le muestran distintas opciones, seleccione Iniciar sesión usando OAuth.
3. Se abre la página Fuente de datos, donde puede preparar dichos datos para su análisis y empezar a crear la vista.
4. Elija si desea publicar como una conexión en tiempo real o una extracción. Algunas fuentes de datos, como Salesforce, no admiten conexiones en tiempo real.
5. Para las extracciones, haga clic en la pestaña Hoja para crear y guardar la extracción.
6. Seleccione Servidor > Publicar fuente de datos para iniciar el proceso de publicación. Si aún no ha iniciado sesión en Tableau Cloud, se le pedirá que lo haga.
7. En Autenticación, seleccione el tipo de autenticación. Las opciones que se muestran dependen de la fuente de datos. En la mayoría de los casos, se recomiendan Credenciales guardadas. Para obtener más información, consulte [Actualizar datos mediante credenciales guardadas](https://help.tableau.com/current/online/es-es/to_fresh_data_saved_credentials.htm).

- Si guardó la fuente de datos de credenciales en Configuración de la cuenta, seleccione Insertar <_nombre de la fuente de datos_\>.
- Para los datos extraídos, elija si desea permitir el acceso de actualización. Cuando permite el acceso de actualización para las extracciones, se le solicita que configure un cronograma. Para programar una actualización, debe usar credenciales insertadas.

9. Cuando se requiere Bridge, su conexión se detectará como Privada durante la operación de publicación. Para cambiar el estado de su conexión de red, haga clic en el menú Acciones y seleccione Editar conexión.