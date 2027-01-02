---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 54978b5035f2ed527c0754ccee934e92dcd21387de7d0b7d0ae0c81370b9de09
title: Une erreur est survenue lors de la communication avec le serveur (403)
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/v0.0/server/fr-fr/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d3452868b857a0ec8d21673241c7783b8122f66bce22fb44d3821612e5332cbf
description: Resolve the server communication error 403 during trusted authentication.
---
[Passer au contenu principal](#main-content)

# Une erreur est survenue lors de la communication avec le serveur (403)

Si Tableau Server est configuré en protocole d’authentification de confiance, vous pouvez recevoir cette erreur après avoir ouvert une nouvelle vue dans un navigateur et avoir essayé de revenir aux vues que vous aviez ouvertes plus tôt.

Tableau Server fournit une protection contre la réutilisation non autorisée de sessions VizQL à travers l’option [Options tsm configuration set](https://help.tableau.com/v0.0/server/fr-fr/cli_configuration-set_tsm.htm) `vizqlserver.protect_sessions`, qui est définie sur `true` par défaut. Parce que Tableau Server est configuré pour l’authentification de confiance, vous n’avez pas nécessairement besoin de ce niveau de protection. Pour désactiver cette option, utilisez [Options tsm configuration set](https://help.tableau.com/v0.0/server/fr-fr/cli_configuration-set_tsm.htm) pour modifier `vizqlserver.protect_sessions` sur `false`. À compter de la version 2024.2.0, Tableau Server empêche toujours la réutilisation des sessions VizQL après la déconnexion de l’utilisateur d’origine.