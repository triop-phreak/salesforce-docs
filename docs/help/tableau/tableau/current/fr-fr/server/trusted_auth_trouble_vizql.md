---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4de47c4ee3bec0b1f88682116482c19fcdddf4fe69357df2abd0506864afaf03
title: Une erreur est survenue lors de la communication avec le serveur (403)
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/current/server/fr-fr/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 665a457db9707d1a6950f4c2e543bf0e436fc852b066c72549b286b2ced08e16
description: Resolve the server communication error 403 during trusted authentication.
---
[Passer au contenu principal](#main-content)

# Une erreur est survenue lors de la communication avec le serveur (403)

Si Tableau Server est configuré en protocole d’authentification de confiance, vous pouvez recevoir cette erreur après avoir ouvert une nouvelle vue dans un navigateur et avoir essayé de revenir aux vues que vous aviez ouvertes plus tôt.

Tableau Server fournit une protection contre la réutilisation non autorisée de sessions VizQL à travers l’option [Options tsm configuration set](https://help.tableau.com/current/server/fr-fr/cli_configuration-set_tsm.htm) `vizqlserver.protect_sessions`, qui est définie sur `true` par défaut. Parce que Tableau Server est configuré pour l’authentification de confiance, vous n’avez pas nécessairement besoin de ce niveau de protection. Pour désactiver cette option, utilisez [Options tsm configuration set](https://help.tableau.com/current/server/fr-fr/cli_configuration-set_tsm.htm) pour modifier `vizqlserver.protect_sessions` sur `false`. À compter de la version 2024.2.0, Tableau Server empêche toujours la réutilisation des sessions VizQL après la déconnexion de l’utilisateur d’origine.