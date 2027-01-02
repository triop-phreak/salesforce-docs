---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 976ce83748218a86545040b397f103df44f57494232ed208422ba1b97a24a639
title: Une erreur est survenue lors de la communication avec le serveur (403)
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3c200fc0306ea16603097b70e6637de16654d34501e4e125b7c8bfbac6d5bd62
description: Resolve the server communication error 403 during trusted authentication.
---
[Passer au contenu principal](#main-content)

# Une erreur est survenue lors de la communication avec le serveur (403)

Si Tableau Server est configuré en protocole d’authentification de confiance, vous pouvez recevoir cette erreur après avoir ouvert une nouvelle vue dans un navigateur et avoir essayé de revenir aux vues que vous aviez ouvertes plus tôt.

Tableau Server fournit une protection contre la réutilisation non autorisée de sessions VizQL à travers l’option [Options tsm configuration set](https://help.tableau.com/current/server-linux/fr-fr/cli_configuration-set_tsm.htm) `vizqlserver.protect_sessions`, qui est définie sur `true` par défaut. Parce que Tableau Server est configuré pour l’authentification de confiance, vous n’avez pas nécessairement besoin de ce niveau de protection. Pour désactiver cette option, utilisez [Options tsm configuration set](https://help.tableau.com/current/server-linux/fr-fr/cli_configuration-set_tsm.htm) pour modifier `vizqlserver.protect_sessions` sur `false`. À compter de la version 2024.2.0, Tableau Server empêche toujours la réutilisation des sessions VizQL après la déconnexion de l’utilisateur d’origine.