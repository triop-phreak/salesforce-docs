---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0b69d720ac7630ca7e64b26bd50de03e6968fea4b5918781eb2e26bba209b563
title: Gérer les utilisateurs et l’authentification dans Tableau Resource Monitoring Tool (RMT)
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/rmt-server-roles.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/rmt-server-roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 24a76ece8c5df9d610f71080cf73c1a38a9f8be6aab237880f0c474d46474558
description: Manage users, authentication, and server roles in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Gérer les utilisateurs et l’authentification dans Tableau Resource Monitoring Tool (RMT)

Lorsque vous installez RMT, vous créez un utilisateur administrateur lors de la configuration. Cet utilisateur est autorisé à effectuer toutes les tâches sur le serveur RMT. Vous pouvez ensuite ajouter d’autres utilisateurs et spécifier les tâches qu’ils peuvent effectuer en rapport avec RMT.

## Ajouter un utilisateur local

Pour ajouter des utilisateurs à RMT, cliquez sur le menu Administrateur et sélectionnez Utilisateurs (cette option peut ne pas être disponible si vous n’avez pas configuré d’environnement).

Pour ajouter un nouvel utilisateur dans Resource Monitoring Tool :

1. Dans le menu **Admin**, sélectionnez Users.
2. Cliquez sur New User.
3. Entrez un nom d’utilisateur, un mot de passe et appliquez les rôles du serveur.
4. Cliquez sur Save.

## Ajouter un utilisateur délégué

À partir de la version 2023.1, les utilisateurs peuvent être authentifiés à l’aide des informations d’identification de leur compte de domaine plutôt qu’à l’aide d’un mot de passe séparé stocké localement dans RMT. Lorsqu’un utilisateur configuré pour l’authentification déléguée se connecte à RMT, RMT transmet l’utilisateur et le mot de passe saisis au système d’exploitation (OS) de l’ordinateur pour vérification.

**Remarque :** Depuis la version 2025.2, vous pouvez utiliser l’authentification PAM pour l’authentification déléguée. Pour plus d’informations, consultez [Authentification basée sur des PAM dans Tableau Resource Monitoring Tool (RMT)](https://help.tableau.com/current/server-linux/fr-ca/rmt-admin-authentication-PAM.htm)

Pour ajouter un nouvel utilisateur délégué dans Resource Monitoring Tool :

1. Dans le menu **Admin**, sélectionnez Users.
2. Cliquez sur New User. La valeur par défaut est un utilisateur local.
3. Sélectionnez Système d’exploitation (délégué).
4. Fournissez un Nom d’utilisateur.
    
    Assurez-vous de taper _juste_ le nom d’utilisateur. N’incluez aucun domaine.
    
    Lors de la connexion à RMT, l’utilisateur fournira son mot de passe réseau standard et le système d’exploitation le vérifiera.
5. Sélectionnez les rôles de serveur que l’utilisateur doit avoir. Pour en savoir plus sur les rôles de serveur, voir ci-dessous.
6. Cliquez sur Save.

## Modifier l’authentification de l’utilisateur

Avec la version 2023.1.0 ou ultérieure, vous pouvez modifier un utilisateur existant d’un type d’authentification à un autre. Pour modifier l’authentification d’un utilisateur existant :

1. Cliquez sur l’icône Modifier.
2. Sélectionnez le Mode d’authentification souhaité :
    - Si vous passez au mode Système d’exploitation (délégué), il vous suffit de saisir le nom d’utilisateur (sans domaine). L’utilisateur fournira son propre mot de passe lors de la connexion. Le mot de passe existant stocké dans RMT est supprimé et ne peut pas être restauré.
    - Si vous passez au mode RMT (Local), vous devez saisir un nom d’utilisateur et un mot de passe. Ceux-ci sont stockés localement par RMT.
3. Confirmez les Rôles de serveur sélectionnés pour l’utilisateur.
4. Cliquez sur **Enregistrer** pour enregistrer vos modifications.

## Rôles de serveur dans Tableau Resource Monitoring Tool

Le Tableau Resource Monitoring Tool fournit divers rôles de serveur que vous pouvez attribuer à un utilisateur afin qu’il dispose des autorisations nécessaires à certaines tâches.

Le tableau suivant répertorie les rôles disponibles et ce que chaque rôle permet à l’utilisateur de faire :

| Rôles de serveur | Description du rôle |
| --- | --- |
| Télécharger des lots de fichiers journaux | Générer des fichiers journaux. |
| Télécharger des fichiers TDS | Télécharger des fichiers **.tds.** |
| Générer des rapports de rétrofacturation | Créer des rapports de rétrofacturation. |
| Gestion du serveur/de l’environnement | Autorisé à mettre à jour toutes les configurations. |
| Gestion des utilisateurs | Créer et modifier des utilisateurs. |
| Gestion des webhooks | Gérer les paramètres de notification dans Slack. |

### Résoudre les problèmes d’authentification

Pour plus d’informations sur la résolution des problèmes de connexion et d’authentification des utilisateurs, consultez [Résoudre les problèmes d’authentification des utilisateurs](https://help.tableau.com/current/server-linux/fr-ca/rmt-troubleshoot-user-signin.htm).

## Autres articles de cette section