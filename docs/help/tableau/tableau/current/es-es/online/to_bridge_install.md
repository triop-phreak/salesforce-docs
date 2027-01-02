---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d19143c7ce5d2cbe468f09bf0ed4c707b234e5b98828ffed522cc3c56eb92b57
title: Instalar Bridge
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/to_bridge_install.md
canonical_url: https://help.tableau.com/current/online/es-es/to_bridge_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 244e4da6b0b206ec6c25f6611e2654832a01ec0002b569dd4e3b954c2a9e9521
description: Install Tableau Bridge for use with Tableau Cloud.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Instalar Bridge

Tableau Bridge es un software que puede instalar y utilizar junto con Tableau Cloud. Instale la versión más reciente de Bridge para contar con las últimas actualizaciones de funcionalidades y seguridad.

Tableau Bridge está disponible para instalaciones de Windows y Linux para contenedores Docker.

**Nota**: La compatibilidad con tokens de actualización de un solo uso (a veces llamados tokens de actualización de uso único, tokens de actualización continuos o rotación de tokens de actualización) para conexiones OAuth se agregó en Tableau Cloud con la versión 2025.2 (verano de 2025) y se agregó en Tableau Server con la versión 2025.3 si el IdP del proveedor de la fuente de datos lo admite. Estos aún no son compatibles con las conexiones de Tableau Bridge a Tableau Cloud. Si usa la configuración de OAuth externo para la conexión, consulte la [documentación Configuración y uso de OAuth](https://tableau.github.io/connector-plugin-sdk/docs/oauth "Documentos de configuración de OAuth") en GitHub para obtener más información.

## Antes de instalar Bridge

No necesita una clave de producto para usar Bridge. El uso de Bridge está sujeto al Acuerdo de licencia de usuario final (EULA). Los usuarios de Bridge deben ser usuarios autorizados de Tableau Cloud.

Puede encontrar todas las versiones disponibles en la descarga del producto y en la página de notas de la versión de [Tableau Bridge](https://www.tableau.com/es-es/support/releases/bridge).

### Acceso de red

Dado que Bridge facilita la conexión entre los datos de redes privadas y Tableau Cloud, necesita poder establecer conexiones de salida a través de Internet. Después de la conexión saliente inicial, la comunicación es bidireccional.

#### Puertos requeridos

Tableau Bridge usa el puerto 443 para realizar solicitudes de Internet salientes a Tableau Cloud y al puerto 80 para la validación de certificados.

### Tableau con MFA

Bridge admite la autenticación multifactor (MFA). Para obtener más información sobre Tableau con MFA, consulte [Acerca de la autenticación multifactor y Tableau Cloud](https://help.tableau.com/current/online/es-es/security_auth.htm#mfa_requirement).

### Controladores de bases de datos

Bridge usa conectores de Tableau para conectarse a las distintas bases de datos con el objetivo de mantener los datos actualizados. Algunos de estos conectores requieren controladores para comunicarse con las bases de datos.

Para descargar los controladores para conectores compatibles con el cliente, consulte la página [Descarga de controladores](http://www.tableau.com/es-es/support/drivers) en el sitio web de Tableau. Asegúrese de filtrar la lista en el sistema operativo y de utilizar las instrucciones de la fuente de datos.

## Otros artículos de esta sección