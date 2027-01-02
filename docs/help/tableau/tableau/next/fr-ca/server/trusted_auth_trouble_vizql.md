---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5bdcb9fdd2b0f48a98fc08acef47a25f89c440669924564690c0ea663a696ebc
title: Une erreur est survenue lors de la communication avec le serveur (403)
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/v0.0/server/fr-ca/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b60dba28a7d165ecd6fee80a4409d4ea3ca5d3d0ae241be40fef1a8f5b1fa72d
description: Resolve the server communication error 403 during trusted authentication.
---
[Passer au contenu principal](#main-content)

# Une erreur est survenue lors de la communication avec le serveur (403)

Si Tableau Server est configuré en protocole d’authentification de confiance, vous pouvez recevoir cette erreur après avoir ouvert une nouvelle vue dans un navigateur et avoir essayé de revenir aux vues que vous aviez ouvertes plus tôt.

Tableau Server fournit une protection contre la réutilisation non autorisée de sessions VizQL à travers l’option [Options tsm configuration set](https://help.tableau.com/v0.0/server/fr-ca/cli_configuration-set_tsm.htm) `vizqlserver.protect_sessions`, qui est définie sur `true` par défaut. Étant donné que Tableau Server est configuré pour une authentification approuvée, vous n’aurez peut-être pas besoin de ce niveau de protection. Pour désactiver cette option, vous pouvez utiliser [Options tsm configuration set](https://help.tableau.com/v0.0/server/fr-ca/cli_configuration-set_tsm.htm) pour changer `vizqlserver.protect_sessions` à `false`. À partir de la version 2024.2.0, Tableau Server empêche toujours la réutilisation des sessions VizQL après la déconnexion de l’utilisateur initial.