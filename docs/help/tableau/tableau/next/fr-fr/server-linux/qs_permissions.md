---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ef8b097291755fd8f5203c57ef0d3c457ef9601683ff2059aa42abf659e4fc58
title: "Démarrage rapide : Autorisations"
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server-linux/qs_permissions.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-fr/qs_permissions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c74348b52d1350c16383cd3b42507afccda49d06168a3c323592de88a575bb2a
description: "Quick start: create group permission rules for projects."
products:
  - Tableau Server
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Démarrage rapide : Autorisations

Une règle d’autorisation est un ensemble de fonctionnalités qui définit l’accès d’un groupe ou d’un utilisateur à un élément de contenu, tel qu’un classeur, un projet ou une source de données.

Pour gérer efficacement les autorisations :

- Supprimez les autorisations du groupe Tous les utilisateurs avant de créer d’autres groupes
- Configurez les autorisations de modèle sur le projet **Par défaut** avant de créer d’autres projets
- Gérez les autorisations pour des groupes, et non des utilisateurs
- Gérez les autorisations pour les projets, et non le contenu

## Créer des règles d’autorisation de groupe pour les projets

Pour plus de détails sur les étapes suivantes, consultez l’[article principal sur les autorisations](https://help.tableau.com/current/server/fr-fr/permissions.htm). Ce guide de démarrage rapide est une vue d’ensemble et ne contient pas beaucoup de détails importants sur les autorisations et la gestion des autorisations.

### 1\. Ajouter des utilisateurs aux groupes

Une façon courante de gérer les autorisations consiste à utiliser des groupes pour les utilisateurs qui devraient avoir les mêmes autorisations.

1. Si nécessaire, ajoutez des utilisateurs au site.
2. Dans un site, sélectionnez **Groupes**.
3. Si nécessaire, créez un groupe à l’aide de l’option **Ajouter un groupe**.
4. Cliquez sur un nom de groupe pour l’ouvrir, puis utilisez le bouton **Ajouter des utilisateurs** pour ajouter des utilisateurs existants au groupe.

### 2\. Accéder aux paramètres d’autorisations au niveau du projet

La page Explorer affiche le contenu du site. Utilisez la liste déroulante pour afficher les projets de niveau supérieur ou tous les projets (pour voir également les projets imbriqués).

Accédez au projet que vous souhaitez mettre à jour, ouvrez son menu Actions (…) puis sélectionnez Autorisations.

![Un menu déroulant avec des options pour partager, ajouter aux collections, renommer, déplacer, modifier les autorisations, changer le propriétaire et supprimer le projet.](/tableau/next/fr-fr/server-linux/fr-fr/Img/project_permissions_actionmenu.png)

### 3\. Créer une règle

Sélectionner **\+ Ajouter une règle groupe/utilisateur** pour créer une nouvelle règle d’autorisation.

Le menu déroulant du modèle fournit un raccourci pour appliquer un ensemble initial de fonctionnalités au groupe.

Si vous le souhaitez, personnalisez la règle d’autorisation en cliquant sur une capacité en la définir sur **Autorisé** ou **Refusé**, ou la laisser **Non spécifié**.

![Niveaux d’autorisation pour le projet.](/tableau/next/fr-fr/server-linux/fr-fr/Img/permissionrule.jpg)

La possibilité pour un utilisateur de définir des autorisations dépend de son rôle sur le site, de la propriété du contenu et de la configuration de sa capacité Définir les autorisations.

### 4\. Afficher les autorisations effectives d’un utilisateur

Après avoir enregistré la règle d’autorisations pour le groupe, vous pouvez afficher les autorisations effectives pour chaque utilisateur. Cliquez sur un nom du groupe pour voir les utilisateurs du groupe et leurs autorisations. Passez le curseur sur une zone de fonctionnalité pour voir une info-bulle avec des détails afin de savoir si la fonctionnalité est autorisée ou refusée.

#### Rôles sur le site

Le rôle sur le site d’un utilisateur détermine les autorisations maximales autorisées pour cet utilisateur.

- Les administrateurs de serveur et de site peuvent accéder à tout le contenu du site et effectuer des actions sur ce contenu.
- Les propriétaires possèdent toujours tous les droits d’accès au contenu qu’ils ont publié. Lorsque les autorisations d’un projet parent ne sont pas verrouillées, les propriétaires peuvent modifier les autorisations pour le contenu publié.

Pour plus d’informations, consultez [Définir les rôles sur le site des utilisateurs](https://help.tableau.com/v0.0/server-linux/fr-fr/users_site_roles.htm) et [Utiliser des projets pour gérer l’accès au contenu](https://help.tableau.com/v0.0/server-linux/fr-fr/projects.htm).

#### Logique d’autorisation

- **Refusé** prévaut sur **Autorisé**.
- **Non spécifié** devient **Refusé** si aucune autre autorisation n’est spécifiée.
- Les autorisations de l’utilisateur sur le contenu priment sur les autorisations du groupe sur le contenu. En d’autres termes, les autorisations de l’utilisateur priment sur celles du groupe.

Pour plus d’informations, consultez [Autorisations effectives](https://help.tableau.com/v0.0/server-linux/fr-fr/permission_effective.htm).