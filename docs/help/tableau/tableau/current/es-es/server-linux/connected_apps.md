---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d9704e0eacbb236b1fa3e11630ab41fa1784cab5731cee928bd2c72d855f1900
title: Usar aplicaciones conectadas de Tableau para la integración de aplicaciones
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/connected_apps.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/connected_apps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 641977d8bd68d4a0e519d137ac10a913f34fce2c83663d3f03c62e29f3523560
description: Use Tableau connected apps to establish trust for embedding content and authorizing REST API access.
---
[Saltar al contenido principal](#main-content)

# Usar aplicaciones conectadas de Tableau para la integración de aplicaciones

A prtir de Tableau Server 2022.1, las aplicaciones conectadas a Tableau permiten una experiencia de autenticación segura y sin problemas al facilitar una relación de confianza explícita entre el sitio de Tableau Server y las aplicaciones externas donde el contenido de Tableau está insertado. , las aplicaciones conectadas de Tableau ampliaron sus capacidades para admitir la autorización de API de REST. Y, a partir de octubre de 2023, la API de metadatos de Tableau respetará la autorización de la API de REST a través de aplicaciones conectadas. A partir de febrero de 2025, Tableau VizQL Data Service respetará la autorización de la API de REST a través de aplicaciones conectadas.

**Nota:** las aplicaciones conectadas de Tableau y las aplicaciones conectadas de Salesforce son diferentes y ofrecen funcionalidades distintas. Actualmente, las aplicaciones conectadas de Tableau están optimizadas para incorporar vistas y métricas de Tableau en aplicaciones externas y se usan para autorizar el acceso a la API de REST de Tableau. (En octubre de 2023, Tableau eliminó la capacidad de insertar métricas en Tableau Cloud y Tableau Server versión 2023.3).

Hay dos tipos de aplicaciones conectadas que puede configurar: confianza directa o confianza OAuth 2.0.

### Confianza directa

Con _confianza directa_, puede:

- Restringir el acceso a qué contenido se puede insertar y dónde se puede insertar ese contenido.
- Proporcionar a los usuarios la capacidad de acceder a contenido insertado mediante el inicio de sesión único (SSO) sin tener que integrarse con un proveedor de identidades (IdP).
- Proporcionar a los usuarios la capacidad de autenticarse directamente desde su aplicación externa.
- Autorizar mediante programación el acceso a la API de REST y la API de metadatos de Tableau (a partir de la versión de Tableau Server de octubre de 2023) en nombre de los usuarios utilizando un JSON Web Token (JWT).
- Autorizar mediante programación el acceso a la API de REST y Tableau VizQL Data Service (a partir de la versión de Tableau Server de febrero de 2025) en nombre de los usuarios utilizando un JSON Web Token (JWT).
- Establecer el alcance de las capacidades de la API de REST de Tableau que los usuarios o las aplicaciones pueden realizar
- Habilitar funciones adicionales, como las siguientes:
    - Pertenencia a grupos dinámicos mediante confirmaciones (a partir de Tableau Server 2024.2)
    - Funciones de atributos de usuario (a partir de Tableau Server 2025.1)
    - Tokens externos para SCIM (a partir de Tableau Server 2025.3)

Para obtener más información sobre este tipo de aplicación conectada, consulte [Configurar aplicaciones conectadas con confianza directa](https://help.tableau.com/current/server-linux/es-es/connected_apps_direct.htm).

### Confianza de OAuth 2.0

Con _la confianza de OAuth 2.0_, puede:

- Restringir el acceso a qué contenido se puede insertar y dónde se puede insertar ese contenido.
- Proporcionar a los usuarios la capacidad de acceder a contenido insertado mediante el inicio de sesión único (SSO) a través de su proveedor de identidades (IdP).
- Proporcionar acceso mediante el protocolo estándar estándar OAuth 2.0
- Autorice mediante programación el acceso a la API de REST de Tableau (y a la API de metadatos a partir de Tableau Server, octubre de 2023) en nombre de los usuarios
- Autorice mediante programación el acceso a la API de REST de Tableau (y a VizQL Data Service a partir de Tableau Server de febrero de 2025) en nombre de los usuarios
- Establecer el alcance de las capacidades de la API de REST de Tableau que los usuarios o las aplicaciones pueden realizar
- Habilitar funciones adicionales, como las siguientes:
    - Pertenencia a grupos dinámicos mediante confirmaciones (a partir de Tableau Server 2024.2)
    - Funciones de atributos de usuario (a partir de Tableau Server 2025.1)
    - Tokens externos para SCIM (a partir de Tableau Server 2025.3)

Para obtener más información sobre este tipo de aplicación conectada, consulte [Configurar aplicaciones conectadas con confianza de OAuth 2.0](https://help.tableau.com/current/server-linux/es-es/connected_apps_eas.htm).

## Otros artículos de esta sección