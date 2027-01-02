---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 02ca0adadaa090d4f77e78dfd2a9eaccaf0c341ba1ceec50978bd0cd0b980a03
title: Modification des IdP dans Tableau Server pour OpenID Connect
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/openid_auth_changing_idp.md
canonical_url: https://help.tableau.com/current/server/fr-ca/openid_auth_changing_idp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6c912f8a7d882fe14aa148b0769dbe66a556df0a2995cf9fe9922eb8c053f9ba
description: Change the identity provider (IdP) for OpenID Connect on Tableau Server.
---
[Passer au contenu principal](#main-content)

# Modification des IdP dans Tableau Server pour OpenID Connect

Cette rubrique décrit comment modifier un fournisseur d’identité (IdP) si vous avez configuré Tableau Server pour utiliser OpenID Connect.

## Modification des fournisseurs

Vous pouvez décider de changer l’IdP configuré pour être utilisé par Tableau Server. Pour cela, suivez la procédure que vous avez utilisée pour configurer le premier IdP : établir un compte, obtenir un ID client et un code secret, configurer Tableau Server avec ces informations et fournir à l’IDP l’URL de redirection pour Tableau Server. Pour plus d’informations, consultez [Configuration de Tableau Server pour OpenID Connect](https://help.tableau.com/current/server/fr-ca/openid_auth_server_config.htm).

### Réinitialiser les identifiants des utilisateurs

Vous devez toutefois également effectuer une étape supplémentaire : vous devez supprimer tout identificateur d’utilisateur (valeurs ou réclamations `sub`) ayant déjà été associé avec des utilisateurs Tableau Server. Le nouvel IdP aura des valeurs `sub` différentes pour chaque utilisateur, et vous devez supprimer les valeurs existantes de manière à ce que Tableau Server puisse enregistrer une nouvelle valeur `sub` lorsque l’utilisateur se connecte en utilisant le nouvel IdP.

Pour effacer les valeurs sub pour les utilisateurs, utilisez la commande `tabcmd reset_openid_sub`. Vous pouvez réinitialiser (c’est-à-dire supprimer) les valeurs `sub` pour un utilisateur individuel, comme dans l’exemple suivant :

`tabcmd reset_openid_sub --target-username jsmith`

Vous pouvez également supprimer la valeur sub pour tous les utilisateurs à l’aide de cette commande :

`tabcmd reset_openid_sub --all`

**Remarque :** la suppression des identifiants d’utilisateur des membres d’un [pool d’identités](https://help.tableau.com/current/server/fr-ca/identity_pools.htm) n’est pas pris en charge.