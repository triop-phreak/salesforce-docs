---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c7e128c1f1f5a601edac9070a36803aafbf494ad0d7768eac29ff6b0b0083f90
title: Résoudre les problèmes liés à OpenID Connect
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/openid_auth_troubleshooting.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/openid_auth_troubleshooting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 642adb71f345565b5f82e5a3f5d7878c5019c5eac62f4f26cf1050ba4633c201
description: Troubleshoot OpenID Connect sign-in and configuration issues in Tableau Server.
---
[Passer au contenu principal](#main-content)

# Résoudre les problèmes liés à OpenID Connect

Utilisez les rubriques suivantes pour résoudre les problèmes que vous rencontrez avec OpenID Connect (OIDC) dans Tableau Server.

Le protocole OIDC est pris en charge par de nombreux fournisseurs d’identité. Le protocole OIDC est un norme ouverte et flexible, et de ce fait, les implémentations de la norme ne sont pas toutes identiques. La plupart des erreurs que les administrateurs rencontrent lors de la configuration de Tableau Server pour OIDC proviennent de la différence d’implémentation d’OIDC selon les fournisseurs d’identité. Si vous rencontrez des erreurs lorsque vous configurez OIDC avec Tableau Server, nous vous recommandons de faire appel à votre fournisseur d’identité pour les résoudre.

## Activation de la journalisation OpenID améliorée

Pour résoudre efficacement les problèmes OpenID Connect dans Tableau Server, activez la journalisation améliorée en définissant le niveau de journalisation sur débogage et la journalisation complète pour OpenID à l’aide de la clé de configuration `vizportal.openid.full_server_request_logging_enabled` sur `true` à l’aide des commandes TSM suivantes :

`tsm configuration set -k vizportal.log.level -v debug`

`tsm configuration set -k vizportal.openid.full_server_request_logging_enabled -v true`

`tsm pending-changes apply`

Une fois votre dépannage terminé, nous vous recommandons de rétablir les valeurs par défaut des deux clés de configuration afin de limiter l’information collectée dans les fichiers journaux et de réduire la taille des fichiers journaux.. Pour plus de détails sur la réinitialisation des clés de configuration aux valeurs par défaut, consultez [Réinitialisation d’une clé de configuration aux valeurs par défaut](https://help.tableau.com/current/server-linux/fr-ca/cli_configuration-set_tsm.htm#Reset2Default).

**Remarque :** L’amélioration de la journalisation pour les [pools d’identités](https://help.tableau.com/current/server-linux/fr-ca/identity_pools.htm) n’est pas prise en charge. Toutefois, la journalisation `vizportal.log.level debug` est prise en charge.

## Connexion à partir de la ligne de commande

Même si Tableau Server est configuré de manière à utiliser OIDC, OIDC n’est pas utilisé lorsque vous vous connectez à Tableau Server à l’aide de [tabcmd](https://help.tableau.com/current/server-linux/fr-ca/tabcmd.htm), de l’[API REST de Tableau](https://help.tableau.com/current/api/rest_api/fr-ca/help.htm) ou de l’[utilitaire de ligne de commande de Tableau Data Extract](https://help.tableau.com/current/pro/online/fr-ca/help.htm) (fourni avec Tableau Desktop).

## Échec de la connexion

La connexion peut échouer avec le message suivant :

`Login failure: Identity Provider authentication unsuccessful for user <username from IdP>. Failed to find the user in Tableau Cloud.`

Cette erreur signifie généralement qu’un nom d’utilisateur stocké dans Tableau Server ne correspond pas à celui fourni par le fournisseur d’identité. Pour corriger cette erreur, assurez-vous qu’ils correspondent. Par exemple, si le nom d’utilisateur de Jeanne Dupont est stocké dans votre fournisseur d’identité sous la forme , il doit également être stocké dans Tableau Server sous la forme .

## Erreur 69 : "Impossible de se connecter"

Une erreur 69 peut s’afficher si vous tentez de vous connecter à Tableau Server avec un navigateur Web et que vous recevez le message d’erreur suivant : « Impossible de se connecter. Échec de la connexion. Communiquez avec votre administrateur Tableau Server ». L’URL qui retourne ce message est `https://example.com/#/error/signin/69?redirectPath=%2`.

Si vous voyez s’afficher cette erreur, adressez-vous à votre fournisseur d’identité pour vérifier qu’il attend `client_secret_post` au lieu de `client_secret_basic` (paramètre par défaut de Tableau).

Si l’IdP attend `client_secret_post`, vous devez configurer le paramètre `vizportal.openid.client_authentication` sur `client_secret_post`.

Par exemple, si vous rencontrez cette erreur et que vous avez configuré OIDC comme fournisseur d’identité de Salesforce, vous devez définir le paramètre `vizportal.openid.client_authentication`.

Consultez [Options tsm configuration set](https://help.tableau.com/current/server-linux/fr-ca/cli_configuration-set_tsm.htm) pour plus d’informations.

## Fichier journal des erreurs d’OpenID

L’authentification OpenID intervient hors de Tableau Server, ce qui peut rendre la résolution des problèmes d’authentification difficile. Toutefois, les tentatives de connexion sont journalisées par Tableau Server. Vous pouvez créer un instantané des fichiers journaux et les utiliser pour dépanner les problèmes. Pour plus d’informations, consultez [Fichiers journaux et emplacement des fichiers journaux Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/logs_loc.htm).

**Remarque :** Pour journaliser des événements liés à OpenID, `vizportal.log.level` doit être défini sur `debug` avec [Options tsm configuration set](https://help.tableau.com/current/server-linux/fr-ca/cli_configuration-set_tsm.htm).

Vérifiez les erreurs OpenID dans les fichiers suivants situés dans l’instantané du fichier journal décompressé :

`\vizportal\vizportal-<n>.log`

## Utilisateur introuvables

Une erreur « utilisateur introuvable » peut être renvoyée si les « sous »-revendications ont changé après la connexion initiale des utilisateurs. Vous pouvez vérifier ce problème si vous voyez ce qui suit dans les journaux de Vizportal : `Possible conflicting or stale account: <username> A different user already owns this account`.

Si vous continuez à rencontrer ce problème, réinitialisez les « sous »-revendications pour cet utilisateur ou pour tous les utilisateurs de Tableau Server. Pour plus d’informations, consultez [Réinitialiser les identifiants des utilisateurs](https://help.tableau.com/current/server-linux/fr-ca/openid_auth_changing_idp.htm#reset_sub).