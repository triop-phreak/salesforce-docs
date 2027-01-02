---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dfedb7810864d8e2c982a13de89880d8a3ab2c1934055a957e10ec38b33bf66e
title: Une erreur est survenue lors de la communication avec le serveur (403)
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/current/server/fr-ca/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2de6c337eb1ccfbd95a0362817735cee6d12fb0dfa7551c4c8d15931e9091470
description: Resolve the server communication error 403 during trusted authentication.
---
[Passer au contenu principal](#main-content)

# Une erreur est survenue lors de la communication avec le serveur (403)

Si Tableau Server est configuré en protocole d’authentification de confiance, vous pouvez recevoir cette erreur après avoir ouvert une nouvelle vue dans un navigateur et avoir essayé de revenir aux vues que vous aviez ouvertes plus tôt.

Tableau Server fournit une protection contre la réutilisation non autorisée de sessions VizQL à travers l’option [Options tsm configuration set](https://help.tableau.com/current/server/fr-ca/cli_configuration-set_tsm.htm) `vizqlserver.protect_sessions`, qui est définie sur `true` par défaut. Étant donné que Tableau Server est configuré pour une authentification approuvée, vous n’aurez peut-être pas besoin de ce niveau de protection. Pour désactiver cette option, vous pouvez utiliser [Options tsm configuration set](https://help.tableau.com/current/server/fr-ca/cli_configuration-set_tsm.htm) pour changer `vizqlserver.protect_sessions` à `false`. À partir de la version 2024.2.0, Tableau Server empêche toujours la réutilisation des sessions VizQL après la déconnexion de l’utilisateur initial.