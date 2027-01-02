---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 57f6a37292776879d7207e61be4f9ca90c81421ac98d7310ab7b0191a41dfb30
title: Usar Bridge para mantener los datos actualizados
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/qs_refresh_local_data.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/qs_refresh_local_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 21c03e736c684edbaafb3dbcc5522c8058c290b4e9e1c43f0b3ba59a22857b3e
description: Use Tableau Bridge to keep data behind a firewall fresh in Tableau Cloud.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Usar Bridge para mantener los datos actualizados

Para las fuentes de datos o los datos de conexiones virtuales a las que Tableau Cloud no puede llegar directamente, puede usar Tableau Bridge para mantener los datos actualizados. Por ejemplo, utilice Bridge cuando la fuente de datos se conecte a datos alojados detrás de un firewall.

**Nota:** Si una fuente de datos se conecta a datos subyacentes alojados en la nube a los que se puede acceder desde una red de Internet, se ejecutan directamente desde Tableau Cloud.

## Qué es Bridge

Tableau Bridge es software de cliente que se ejecuta en un equipo de su red. El cliente funciona en conjunto con Tableau Cloud para mantener actualizadas las fuentes de datos que se conectan con los datos locales privados, a los que Tableau Cloud no puede acceder directamente. Los datos de la red privada incluyen datos locales y datosde la nube de red privada.

## ¿Cómo funciona?

Tableau Bridge funciona como un conducto entre datos locales privados, como archivos de Excel y datos de SQL Server y Tableau Cloud. El cliente se comunica con Tableau Cloud a través de una conexión cifrada saliente para habilitar la conectividad entre los datos detrás de un firewall y el sitio de Tableau Cloud.

![muestra la conectividad entre los datos detrás de un firewall y Tableau Cloud](/tableau/current/es-es/pro/desktop/es-es/Img/bridge_basic_overview_cloud2_sz.png)

Para obtener más información sobre cómo Bridge se comunica con Tableau Cloud, consulte [Seguridad de Tableau Bridge](https://help.tableau.com/current/online/es-es/to_bridge_security.htm).

## ¿Quién puede usarlo?

Aunque cualquier usuario autorizado de Tableau Cloud puede usar Bridge, Bridge está optimizado para usuarios que realizan las siguientes funciones en una organización: los administradores del sitio y los propietarios de fuentes de datos.

Los **administradores del sitio** o usuarios que tengan el rol de administrador del sitio o Creator del administrador de sitio en Tableau Cloud instalan y gestionan los clientes de Bridge. Para obtener más información, consulte [Planificar la implementación de Bridge](https://help.tableau.com/current/online/es-es/to_bridge_scale.htm).

Los **propietarios del contenido** o usuarios que tengan el rol Creator o Explorer (pueden publicar) en Tableau Cloud suelen publicar y administrar su propio contenido. Los propietarios de contenido usan Bridge para facilitar las conexiones en tiempo real y de extracción entre Tableau Cloud y los datos locales privados.

- En las **conexiones en tiempo real**, Bridge se detecta automáticamente como parte del proceso de publicación de la fuente de datos o la conexión virtual. La compatibilidad para conexiones en tiempo real se habilita a través de la agrupación.
    
    **Más sobre las fuentes de datos:** los usuarios ven la opción de publicar la fuente de datos con una conexión en tiempo real durante el proceso de publicación. Esta opción está disponible cuando se admiten conexiones en tiempo real en bases de datos relacionales o en la nube a las que solo se puede acceder desde dentro de la red.
    
    Después de que el usuario publique la fuente de datos, un cliente disponible en el grupo facilita las consultas en vivo. Eso es todo.
    
    Para empezar, los usuarios publican una fuente de datos en Tableau Cloud y seleccionan la opción para mantener una conexión en tiempo real. O publicar un libro de trabajo y luego especificar una conexión en tiempo real. Para obtener más información sobre la publicación de fuentes de datos, consulte [Publicar una fuente de datos de Bridge con una conexión en tiempo real](https://help.tableau.com/current/online/es-es/to_bridge_livequery.htm).
    
    **Nota:** Si publica una fuente de datos que se conecta a una base de datos privada en la nube, siga los pasos que se describen en [Publicar fuentes de datos privadas basadas en la nube](https://help.tableau.com/current/online/es-es/to_bridge_vpc.htm)para asegurarse de que Bridge se usa para facilitar las tareas de actualización de datos.
- Para las **conexiones de extracción**, los usuarios pueden configurar programas de actualización para fuentes de datos o conexiones virtuales. Para obtener más información, consulte [Configurar un programa de actualización de Bridge](https://help.tableau.com/current/online/es-es/to_sync_schedule.htm).
    
    **Nota:** si publica una fuente de datos que se conecta a una base de datos privada en la nube, siga los pasos que se describen en [Configurar programas para fuentes de datos privadas basadas en la nube](https://help.tableau.com/current/online/es-es/to_bridge_vpc.htm) para usar programas de actualización facilitados por Bridge.