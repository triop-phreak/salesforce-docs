---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 85ff9a69bfcbee2aa4eaa264213d0d9e35b562be352d0c22ce8dbb9ac904dc4e
title: Programar actualizaciones de extracciones al publicar un libro de trabajo
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/publish_workbooks_schedules.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/publish_workbooks_schedules.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 44d240bbd116f26d7126cdc2c1254d3c416f22571f43353e1dd7af3993ac950e
description: Schedule extract refreshes when publishing a workbook that uses extracts.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Programar actualizaciones de extracciones al publicar un libro de trabajo

Cuando publica libros de trabajo que se conectan a extractos, puede configurar un programa de actualización para esos extractos, de tal forma que las vistas de dichos libros de trabajo siempre estén actualizadas.

Las formas en que puede configurar y administrar los programas de actualización de extracción dependen de dónde publique y del tipo de datos original.

- Cuando efectúa una publicación en **Tableau Server**, el programa se ejecuta y se administra en el servidor.
- Cuando publica en **Tableau Cloud**:
    
    - Si los extractos proceden de datos en la nube (como Google Analytics o Salesforce), los programas se ejecutan y se administran en Tableau Cloud.
    - Si los extractos proceden de datos locales o de datos del conector de datos web (WDC), debe configurar y administrar los programas de actualizaciones mediante Tableau Bridge.

**Nota:** en muchas organizaciones hay un administrador de contenido de servidor que gestiona todos los programas de actualizaciones. Se recomienda que, antes de hacer la publicación, consulte a su administrador si dispone de las pautas para llevar a cabo dichos programas.

## Configurar un programa al publicar contenido

Durante el proceso de publicación, al hacer clic en el botón Publicar, aparecen las opciones de programa adecuadas para sus tipos de datos y su destino de publicación.

Si va a publicar una fuente de datos multiconexión, debe establecer un programa de actualización para cada conexión de extracto de la fuente de datos.

Para utilizar los programas de actualización con conexiones a una base de datos en la que debe iniciar la sesión, debe almacenar (incrustar) las credenciales de un usuario de base de datos en la conexión. Para obtener más información, consulte [Establecer las credenciales para acceder a los datos publicados](https://help.tableau.com/current/public/desktop/es-es/publishing_sharing_authentication.htm).

**Publicar y actualizar en Tableau Cloud** 

Para ver las opciones detalladas sobre la actualización de cada tipo de datos publicado en Tableau Cloud, consulte [Mantener los datos actualizados](https://help.tableau.com/current/online/es-es/help.htm#to_keep_data_fresh.htm). A continuación se muestran algunos ejemplos de aspectos que debe tener en cuenta:

- Si su libro de trabajo se conecta a datos en la nube, añada Tableau Cloud a la lista autorizada (lista permitida) de su proveedor de datos en la nube. El rango de direcciones IP de la ubicación de su sitio aparece en [Autorizar el acceso a datos publicados en Tableau Cloud](https://help.tableau.com/current/public/desktop/es-es/publish_tableau_online_ip_authorization.htm).
- Tableau Bridge se inicia durante el proceso de publicación si la fuente de datos o el libro de trabajo se conectan a datos locales.
    
    Tableau Bridge es compatible con la autorización de base de datos estándar, aunque no puede actualizar los datos a los que se conecta mediante OAuth. Para obtener más información, consulte [Usar Tableau Bridge para ampliar las opciones de actualización de datos](https://help.tableau.com/current/online/es-es/help.htm#to_sync_local_data.htm).
- Cuando publica una fuente de datos multiconexión en Tableau Cloud, si alguna conexión requiere el uso de Tableau Bridge, debe utilizarlo para actualizar _todas_ las conexiones en la fuente de datos.
    
    Por ejemplo, supongamos que publica una fuente de datos con una conexión de extracto a datos de MySQL hospedados en la nube, así como una conexión en tiempo real a una base de datos de SQL Server. Aunque Tableau Cloud admite la actualización de datos de MySQL hospedados, en este caso debería usar el cliente de Bridge para mantener actualizadas las conexiones de SQL Server y de MySQL.
    
    Para obtener información sobre el uso tanto de conexiones en tiempo real como de extracto en una fuente de datos, consulte [Acerca de trabajar con fuentes de datos multiconexión](https://help.tableau.com/current/pro/desktop/es-es/joining_tables.html%23aboutmulticonnection).

### Actualizar extractos del conector de datos web

Al publicar un libro de trabajo con una fuente de datos WDC (conector de datos web), deberá _importar_ el conector de datos web en Tableau Server antes de configurar un programa de actualización. Esta acción solo se puede realizar en Tableau Server. Para obtener más información, consulte [Conectores de datos web en Tableau Server](https://help.tableau.com/current/server/es-es/help.htm#datasource_wdc.htm#refreshing_extracts) en la ayuda de Tableau Server.

Para obtener información sobre cómo actualizar las fuentes de datos del conector de datos web publicadas en Tableau Cloud, consulte [Usar Tableau Bridge para ampliar las opciones de actualización de datos](https://help.tableau.com/current/online/es-es/help.htm#to_sync_local_data.htm) en la ayuda de Tableau Cloud.