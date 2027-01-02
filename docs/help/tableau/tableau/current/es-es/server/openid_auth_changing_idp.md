---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 23283ffbbb5f1c12f7d08731e73c194bf5ba5a3426b53369d0955b85f4b520c9
title: Cambiar los IdP en Tableau Server para OpenID Connect
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/openid_auth_changing_idp.md
canonical_url: https://help.tableau.com/current/server/es-es/openid_auth_changing_idp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 702bcf89dc868071f6fee28cd0b2925969107ace94e12cbb50371ee62f4619cf
description: Change the identity provider (IdP) for OpenID Connect on Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Cambiar los IdP en Tableau Server para OpenID Connect

Este tema proporciona información sobre cómo cambiar un proveedor de identidades (IdP) si se ha configurado Tableau Server para que use OpenID Connect.

## Cambiar proveedores

Puede cambiar el IdP que se ha configurado que Tableau Server use. Para ello, siga el procedimiento que ha usado para configurar el primer IdP: establezca una cuenta, obtenga un ID de cliente y un secreto, configure esa información en Tableau Server y proporcione la URL de redireccionamiento de Tableau Server al IdP. Para obtener más información, consulte [Configurar Tableau Server para OpenID Connect](https://help.tableau.com/current/server/es-es/openid_auth_server_config.htm).

### Restablecer identificadores de usuario

Aparte, también tiene que seguir un paso adicional: debe borrar todos los ID de usuario (valores o reclamaciones `sub`) que ya se hayan asociado a usuarios de Tableau Server. El nuevo IdP tendrá diferentes valores `sub` para cada usuario, y usted debe borrar los ya existentes para que Tableau Server pueda guardar un nuevo valor `sub` cuando el usuario inicie sesión con el nuevo IdP.

Para borrar valores sub de los usuarios, use el comando `tabcmd reset_openid_sub`. Puede restablecer (es decir, borrar) los valores `sub` de un usuario concreto, como en el ejemplo siguiente:

`tabcmd reset_openid_sub --target-username jsmith`

También puede borrar el valor sub de todos los usuarios. En este caso, use el comando siguiente:

`tabcmd reset_openid_sub --all`

**Nota:** No se permite borrar los identificadores de usuario para miembros de un [grupo de identidades](https://help.tableau.com/current/server/es-es/identity_pools.htm).