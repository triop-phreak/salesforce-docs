---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 524da08db94d5d4d59379aedee4f78681d5239ef3f3330f4e1c4c157284e20ff
title: Configurar el proveedor de identidades para OpenID Connect
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/openid_auth_idp_config.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/openid_auth_idp_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c9f7596fa692c5b3b64f0372665fd3b89f430bde563f512aa6bffbf82455c374
description: Configure the identity provider for OpenID Connect with Tableau Cloud or TCM.
---
[Saltar al contenido principal](#main-content)

# Configurar el proveedor de identidades para OpenID Connect

Este tema proporciona información sobre cómo cambiar un proveedor de identidades (IdP) para que use OIDC con Tableau Server. Este es uno de los pasos del proceso. Los temas siguientes contienen información sobre cómo configurar y usar OIDC con Tableau.

1. Descripción general de [OpenID Connect](https://help.tableau.com/current/server-linux/es-es/openid_auth.htm)
2. Configurar el proveedor de identidades para OpenID Connect (se encuentra aquí)
3. [Configurar Tableau Server para OpenID Connect](https://help.tableau.com/current/server-linux/es-es/openid_auth_server_config.htm)
4. [Iniciar sesión en Tableau Server con OpenID Connect](https://help.tableau.com/current/server-linux/es-es/openid_auth_signing_in.htm)

Antes de poder usar OpenID Connect con Tableau Server, debe tener una cuenta establecida con un proveedor de identidad (IdP) y un proyecto o una aplicación también con el IdP. Cuando configure Tableau Server, tiene que poder facilitar la información siguiente:

- **ID de cliente:** es el identificador que el IdP ha asignado a su aplicación.
- **Secreto del cliente:** se trata de un token que Tableau usa para verificar la autenticidad de la respuesta por parte del IdP. Este valor es un secreto y se debe proteger.
- **URL de configuración:** es la URL del documento de detección de la configuración del proveedor que contiene los metadatos del proveedor de OpenID.

#### URL de redireccionamiento

Algunos IdP necesitarán una URL de redireccionamiento para su Tableau Server.

Puede crear manualmente la URL para el IdP utilizando la siguiente sintaxis:

`<protocol>://<host>/vizportal/api/web/v1/auth/openIdLogin`

Por ejemplo, `https://tableau.example.com/vizportal/api/web/v1/auth/openIdLogin`.

#### Algoritmo de firma

Tableau Cloud admite RS256 (RSA con SHA-256).

#### Proceso de IdP de ejemplo

El procedimiento siguiente ofrece un resumen de los pasos que debe seguir con el proveedor. A modo de ejemplo, en el procedimiento se utiliza Google como proveedor. Sin embargo, cada proveedor tiene un flujo con ciertas diferencias, de modo que los detalles de los pasos (así como el orden) pueden variar en función del proveedor.

1. Regístrese en el sitio para desarrolladores del proveedor e inicie sesión. En el caso de Google, por ejemplo, puede ir a Developers Console, en esta URL: [https://console.developers.google.com](https://console.developers.google.com)
2. Cree un proyecto, una aplicación o una cuenta de usuario de confianza.
3. En el panel de control de desarrollador, siga los pasos para obtener un ID de cliente y un secreto de cliente de OAuth 2.0. Anote estos valores para más adelante.
    
    **Nota:** Guarde el secreto de cliente en un lugar seguro.
4. Vaya al sitio web para desarrolladores, busque la URL del extremo que el IdP usa para la detección de OpenID Connect. Google, por ejemplo, usa la URL [https://accounts.google.com/.well-known/openid-configuration](https://accounts.google.com/.well-known/openid-configuration). Anote esta URL para más adelante.
    
    Como alternativa, si su IdP le ha proporcionado un documento de detección estática, copie ese archivo en el directorio local de Tableau Server para su uso posterior.