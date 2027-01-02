---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 211e12052d8b93779e10e62aba6ba512bf108bc9ecd4d196a6c0edceb47bb74f
title: Configurar OAuth externo para Impala
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/config_oauth_impala.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/config_oauth_impala.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2e1f22193a84ce1bc8bef58d5a0f84e5f46f36ea5434e40c7df18db5d126e154
description: Configure external OAuth 2.0/OIDC identity federation for Impala in Tableau.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Configurar OAuth externo para Impala

A partir de Tableau 2025.3 para Tableau Desktop y Tableau Server, y 2026.1 para Tableau Cloud, puede utilizar OAuth 2.0/OIDC para federar la identidad de un proveedor de identidad externo a Impala.

Según el proveedor de identidad, se necesitan diferentes pasos para configurar la integración.Esta es una descripción general de alto nivel.

## Configuración del IdP en Impala

Para obtener más información sobre cómo configurar su IdP en Impala, consulte [Configuración de la autenticación OAuth](https://docs.cloudera.com/cdp-private-cloud-base/7.1.9/impala-secure/topics/impala-oauth.html "Enlace a la documentación de Cloudera para configurar OAuth en Impala") en la documentación de Cloudera.

## Configuración del IdP

1. Cree clientes OAuth en el IDP para Tableau Desktop, y Tableau Server o Tableau Cloud.El cliente de Tableau Desktop debe habilitar [`PKCE`](https://auth0.com/docs/get-started/authentication-and-authorization-flow/authorization-code-flow-with-pkce) y usar las redirecciones `http://localhost`.
2. Cree los archivos de configuración de OAuth para Tableau.Para obtener información sobre cómo hacerlo, consulte [Configuración y uso de OAuth](https://tableau.github.io/connector-plugin-sdk/docs/oauth) en [GitHub](https://tableau.github.io/connector-plugin-sdk/docs/oauth "Documentación de OAuth en GitHub"), y [estos ejemplos](https://github.com/tableau/connector-plugin-sdk/tree/master/samples/components/oauth "Ejemplos de OAuth en GitHub.").Agradeceremos cualquier ejemplo para otros IdP.
    
    1. Asegúrese de anteponer “`custom_`” a los ID de configuración de OAuth para Tableau.
        
        **Nota:** Los ID de configuración de OAuth tienen un límite máximo de 36 caracteres.Es posible que los identificadores más largos que esto no generen un error, pero no funcionarán.
    2. Si su IdP admite el puerto dinámico localhost, deshabilite `OAUTH_CAP_FIXED_PORT_IN_CALLBACK_URL`.Si su IdP no admite este puerto, asegúrese de agregar varias URL de devolución de llamada de localhost a la lista de permitidos del archivo de configuración y el IdP.
3. Instale los nuevos archivos de configuración de Tableau OAuth en la carpeta `OAuthConfigs` asociada con cada aplicación en los hosts de escritorio (Tableau Desktop, Tableau Prep Builder o Tableau Bridge) y en cada sitio de Tableau Server y Tableau Cloud que usará OAuth a través de la página de configuración.Para obtener más información, consulte [Configuraciones OAuth personalizadas en Tableau Desktop](https://tableau.github.io/connector-plugin-sdk/docs/oauth#custom-oauth-configs-on-desktop) y [Clientes OAuth a nivel de sitio](https://tableau.github.io/connector-plugin-sdk/docs/oauth#site-level-oauth-clients).

## Conectarse a Impala

El usuario debe seleccionar Iniciar sesión con OAuth y seleccionar el Proveedor de OAuth instalado anteriormente.

![](/tableau/current/es-es/server-linux/es-es/Img/impala_oauth_connect.png)