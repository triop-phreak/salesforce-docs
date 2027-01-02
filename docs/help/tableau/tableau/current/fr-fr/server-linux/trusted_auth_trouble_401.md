---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc56f2b945095f2723c3565910b43e679e02307bf13d737591977304704cd585
title: HTTP 401 - Non autorisé
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/trusted_auth_trouble_401.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/trusted_auth_trouble_401.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6f551aba7704ee567986a23d88e7be4bd61e9df8e9e20ab8e4b8d58a747ec1af
description: Understand the HTTP 401 Not Authorized error in trusted authentication.
---
[Passer au contenu principal](#main-content)

# HTTP 401 - Non autorisé

Si vous recevez une **erreur 401-Not Authorized**, cela peut être dû à l’une des raisons suivantes : 

- Vous avez peut-être configuré Tableau Server pour utiliser Active Directory avec SSPI. Si votre serveur Web utilise SSPI, vous n’avez pas besoin de configurer l’authentification fiable. Vous pouvez intégrer des vues et vos utilisateurs y auront accès tant qu’ils possèdent une licence Tableau Server et sont membres de votre Active Directory. Pour plus d’informations, consultez [tsm authentication sspi <commands>](https://help.tableau.com/current/server-linux/fr-fr/cli_authentication_tsm.htm#TSMSspi).
    
    **Remarque :** SSPI ne peut être configuré que sur Tableau Server pour Windows.
- Si vous voyez une **erreur de redirection - 302** après avoir déployé Tableau Server, il est probable que le code du ticket de confiance que vous avez programmé pour construire l’URL du client n’a pas été mis à jour de manière à prendre en compte le format d’URL en deux parties du ticket. Pour plus d’informations, consultez [Obtenir un ticket de Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/trusted_auth_webrequ.htm).