---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 64559152fc3a512d20a2b63898279e68d4a60ec1440d7590d67e6e8faeecf03c
title: Conexión privada
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/private_connect.md
canonical_url: https://help.tableau.com/current/online/es-es/private_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df9eac70d5a28c263e34f91615208db3bb2083bc6c63015d813efb1ba4c9bad0
description: Understand Private Connect for AWS, providing secure private connections to data.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Conexión privada

Conexión privada utiliza AWS PrivateLink para proporcionar conexiones seguras, privadas y dedicadas entre sus entornos de red y Tableau Cloud. Al enrutar el tráfico completamente a través del espacio de direcciones privadas, sus datos nunca atraviesan la Internet pública. Este aislamiento de red ayuda a cumplir con las estrictas políticas de seguridad y las regulaciones de cumplimiento, como RGPD, HIPAA y CCPA.

## Conexión privada saliente

La conexión privada saliente permite a los usuarios conectarse de forma segura desde Tableau Cloud a proveedores de datos alojados en la nube. Restringe el tráfico de datos a redes privadas y puede simplificar la arquitectura al eliminar la necesidad de otras herramientas como Tableau Bridge. Una vez establecida, los Creator simplemente usan una dirección de conexión especial exactamente como lo harían con una conexión de base de datos estándar.

Para obtener más información, consulte [Conexión privada saliente](https://help.tableau.com/current/online/es-es/private_connect_setup_overview.htm).

## Conexión privada entrante

La conexión privada entrante protege el tráfico que fluye desde la red de su organización a Tableau Cloud. Admite interacciones estándar a través de una conexión privada, incluido el acceso del navegador web, publicación de Tableau Desktop, conexiones de Tableau Bridge y llamadas API. Esto aísla completamente sus datos analíticos, sesiones de usuario y páginas de inicio de sesión de la web pública.

Para obtener más información, consulte [Conexión privada entrante](https://help.tableau.com/current/online/es-es/private_connect_inbound.htm).

## Otros artículos de esta sección