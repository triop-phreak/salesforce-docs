---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eb9c23ae9b51e314f8b002429667912fd723c29b3ec8ef132dd9f84b49496c3a
title: Habilitar Tableau Catalog
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/dm_catalog_enable.md
canonical_url: https://help.tableau.com/current/online/es-es/dm_catalog_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8eab0fd53ec0f47d476f0178a86eb78ee951a103fbe75666b43cd334b7efd331
description: Enable Tableau Catalog to discover and index content and metadata on your site.
products:
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Habilitar Tableau Catalog

[Tableau Catalog](https://help.tableau.com/current/online/es-es/dm_catalog_overview.htm) descubre e indexa todo el contenido de su sitio de Tableau Cloud o Tableau Server, incluidos libros de trabajo, fuentes de datos, hojas, métricas y flujos.(La funcionalidad heredada Métricas se retiró de Tableau Cloud en febrero de 2024 y Tableau Server en la versión 2024.2. Para obtener más información, consulte [Crear y solucionar problemas de métricas (Retirado)](https://help.tableau.com/current/online/es-es/metrics_create.htm).) La indexación se utiliza para recopilar información sobre el contenido, o los metadatos, el esquema y el linaje del contenido.Luego, a partir de los metadatos, Catalog identifica todas las bases de datos, los archivos y las tablas utilizadas por el contenido de su sitio de Tableau Cloud o Tableau Server.

El catálogo está disponible con la licencia de Data Management.Para obtener más información, consulte [Acerca de Data Management](https://help.tableau.com/current/online/es-es/dm_overview.htm)

Además de Catalog, también se puede acceder a los metadatos sobre su contenido desde la [API de metadatos de Tableau](https://help.tableau.com/current/api/metadata_api/es-es/index.html) y la API de REST de Tableau utilizando [métodos de metadatos](https://help.tableau.com/current/api/rest_api/es-es/REST/rest_api_ref_metadata.htm).

## Catalog en Tableau Cloud

Catalog se habilita automáticamente si su sitio de Tableau Cloud tiene Data Management.

Si tiene Tableau Cloud Standard y actualiza a una edición que incluye Data Management, un administrador de sitio debe activar Catalog cuando:

1. Inicie sesión en Tableau Cloud usando las credenciales de administrador.
2. En el panel de navegación de la izquierda, haga clic en Configuración.
3. En la pestaña General, en Tableau Catalog, seleccione la casilla de verificación Activar Tableau Catalog.

Cuando su sitio de Tableau Cloud tiene Data Management, se indexa el contenido que existe en su sitio de Tableau Cloud.El tiempo que se tarda en indexar el contenido depende de la cantidad que haya.Cuando se termina de realizar esta indexación inicial del contenido, Catalog monitoriza el contenido que se ha publicado recientemente y otros cambios en los activos y sigue indexando los archivos en segundo plano.

Si su sitio baja de categoría a Standard, Catalog se desactiva.

## Solución de problemas de Catalog

Es posible que usted o sus usuarios encuentren uno de los siguientes problemas al usar Catalog.

#### Mensajes de límite de tiempo de espera y de límite de nodos excedido

Para garantizar que las tareas de Catalog que tienen que devolver un gran número de resultados no ocupen todos los recursos del sistema de , Catalog implementa límites de tiempo de espera y de nodos.

- **Límite de tiempo de espera**
    
    Cuando las tareas de Catalog alcanzan el límite de tiempo de espera, usted y sus usuarios verán el siguiente mensaje:
    
    "_Mostrando resultados parciales. Se ha excedido el límite de tiempo de espera.Vuelva a intentarlo más tarde_" o TIME\_LIMIT\_EXCEEDED
- **Límite de nodos**
    
    Cuando las tareas de Catalog alcancen el límite de nodos, usted y sus usuarios verán el siguiente mensaje:
    
    NODE\_LIMIT\_EXCEEDED