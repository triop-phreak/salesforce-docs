---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8e03810e7cb3bdb0391cc335f39492229b3fcfdf6a044efec973f8d5edb3fe31
title: Configurar el proveedor de identidades para OpenID Connect
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/openid_auth_idp_config.md
canonical_url: https://help.tableau.com/current/online/es-es/openid_auth_idp_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7851c806e3f0c750d9b993f78789f32eb95b1c0f3087470d19f85d8076b88b98
description: Configure the identity provider for OpenID Connect with Tableau Cloud or TCM.
---
[Saltar al contenido principal](#main-content)

# Configurar el proveedor de identidades para OpenID Connect

Este tema proporciona información sobre cómo cambiar un proveedor de identidades (IdP) para que use OIDC con Tableau Cloud o Tableau Cloud Manager (TCM). Este es uno de los pasos del proceso. Los temas siguientes contienen información sobre cómo configurar y usar OIDC con Tableau.

1. Descripción general de [OpenID Connect](https://help.tableau.com/current/online/es-es/openid_auth.htm)
2. Configurar el proveedor de identidades para OpenID Connect (se encuentra aquí)
3. [Configurar Tableau Cloud o TCM para OpenID Connect](https://help.tableau.com/current/online/es-es/openid_auth_server_config.htm)

Antes de poder usar OpenID Connect con Tableau Cloud y TCM, debe tener una cuenta establecida con un proveedor de identidad (IdP) y un proyecto o una aplicación también con el IdP. Cuando configure Tableau Cloud y TCM, tiene que poder facilitar la información siguiente:

- **ID de cliente:** es el identificador que el IdP ha asignado a su aplicación.
- **Secreto del cliente:** se trata de un token que Tableau usa para verificar la autenticidad de la respuesta por parte del IdP. Este valor es un secreto y se debe proteger.
- **URL de configuración:** es la URL del documento de detección de la configuración del proveedor que contiene los metadatos del proveedor de OpenID.

**Nota:** Habilitar la autenticación OIDC para TCM requiere una configuración e integración de aplicaciones independientes de Tableau Cloud.

#### URL de redireccionamiento

Algunos IdP necesitarán una URL de redireccionamiento para su sitio de Tableau Cloud o inquilino de TCM.

#### Algoritmo de firma

Tableau Cloud admite RS256 (RSA con SHA-256).