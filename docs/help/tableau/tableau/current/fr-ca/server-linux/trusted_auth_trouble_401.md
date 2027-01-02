---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6a16d0103a31a4bf39d5bdff8657c9ce0275f9abbbfa6bf69f21d722d3e399f9
title: HTTP 401 - Non autorisé
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/trusted_auth_trouble_401.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/trusted_auth_trouble_401.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 33a82393ee0e17e8b9508c43a4abaf711966e6c550f7ce7253f997a35cff5bd1
description: Understand the HTTP 401 Not Authorized error in trusted authentication.
---
[Passer au contenu principal](#main-content)

# HTTP 401 - Non autorisé

Si vous recevez une **erreur 401-Not Authorized**, cela peut être dû à l’une des raisons suivantes : 

- Vous avez peut-être configuré Tableau Server pour utiliser Active Directory avec SSPI. Si votre serveur Web utilise SSPI, vous n’avez pas besoin de configurer l’authentification fiable. Vous pouvez intégrer des vues et vos utilisateurs y auront accès tant qu’ils possèdent une licence Tableau Server et sont membres de votre Active Directory. Pour plus d’informations, consultez [tsm authentication sspi <commands>](https://help.tableau.com/current/server-linux/fr-ca/cli_authentication_tsm.htm#TSMSspi).
    
    **Remarque :** SSPI ne peut être configuré que sur Tableau Server pour Windows.
- Si vous voyez une **erreur de redirection - 302** après avoir déployé Tableau Server, il est probable que le code de l’authentification de confiance que vous avez programmé pour construire l’URL du client n’a pas été mis à jour de manière à prendre en compte le format d’URL en deux parties de l’authentification. Pour plus d’informations, consultez [Obtenir un billet de Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/trusted_auth_webrequ.htm).