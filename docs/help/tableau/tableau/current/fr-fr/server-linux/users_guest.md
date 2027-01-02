---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 171565dc26a399e6b0cbbe19845922949863d23c6cc5f8577df090c5675f672e
title: Utilisateur invité
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/users_guest.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/users_guest.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c96c8191f0ec76514a78b3dd9a8c6518ff928cdf5fb78708657f773e0f2b130e
description: Enable or disable the Guest user for core-based Tableau Server licenses.
---
[Passer au contenu principal](#main-content)

# Utilisateur invité

Les licences basées sur les cœurs de Tableau Server incluent une option d’accès Invité que vous pouvez utiliser pour autoriser des personnes sans compte sur le serveur à accéder à des vues Tableau.

L’accès Utilisateur invité est activé par défaut lorsque Tableau Server est installé avec une licence basée sur le nombre de cœurs.Il n’est pas disponible pour les licences basées sur les utilisateurs.Si vous ne comptez pas utiliser l’accès Utilisateur invité, il est recommandé de le désactiver.

L’accès Invité permet aux utilisateurs uniquement de voir les vues Tableau et les commentaires sur ces vues, et d’interagir avec eux.L’utilisateur invité ne peut pas accéder à l’interface Tableau Server et ne voit pas les éléments de l’interface serveur dans la vue, par exemple le nom d’utilisateur, les paramètres de compte, etc.Pour plus d’informations sur les licences, consultez [Gérer les licences](https://help.tableau.com/current/server-linux/fr-fr/license_manage.htm).

**Conseil :** pour partager des vues avec les utilisateurs invités, fournissez les liens d’URL ou intégrez des vues dans des pages Web.Pour plus d’informations, [consultez l’aide utilisateur de Tableau](https://help.tableau.com/current/pro/desktop/fr-fr/shareworkbooks.htm).

## Autorisations de l’utilisateur invité

Un utilisateur invité peut disposer des fonctionnalités maximum suivantes :

- **Classeurs et vues** : affichage, exportation d’image, données résumées, affichage des commentaires, filtrage, données complètes, modification sur le Web, téléchargement (pour enregistrer une copie locale)
- **Sources de données** : affichage et téléchargement

Si vous ajoutez l’utilisateur invité à un groupe ayant un niveau d’accès supérieur à une ressource de contenu, l’accès de l’utilisateur invité ne dépasse pas les fonctionnalités énumérées ci-dessus. Par compte, le compte d’utilisateur invité se conformera à des paramètres d’autorisation plus restrictifs.

L’utilisateur invité peut uniquement accéder aux données avec des informations d’identification intégrées ou lorsque les informations d’identification ne sont pas requises.Une source de données qui demande à l’utilisateur des informations d’identification n’est pas accessible à l’utilisateur invité.Consultez [Accès aux données pour les sources de données publiées Tableau](https://help.tableau.com/current/server/fr-fr/permissions.htm#data-access-for-published-tableau-data-sources).

## Activer ou désactiver l’accès Invité

Vous devez être un administrateur de serveur pour modifier les paramètres du compte Invité au niveau du serveur ou du site.

**Remarque :** L’activation de l’utilisateur invité pour un site peut augmenter le nombre d’observateurs potentiels consultant la vue simultanément par rapport à celles qui se trouvent dans la liste des utilisateurs.La vue administrative Etat > Trafic vers les vues peut vous aider à évaluer l’activité.

1. Dans le menu Site, cliquez sur **Gérer tous les sites** puis cliquez sur Paramètres \> Général.
2. Pour Accès invité, sélectionnez ou désélectionnez **Activer l’accès invité**.
3. Cliquez sur **Enregistrer**.

L’accès Utilisateur invité est ainsi activé sur tous les sites.Vous pouvez ensuite accéder au même paramètre pour un site spécifique.Pour désactiver l’accès Utilisateur invité pour un site :

1. Dans le menu du site, sélectionnez un site.
2. Cliquez sur Paramètres, puis dans la page Général, désactivez la case à cocher Activer l’accès invité pour ce site.

Si le compte Utilisateur invité est activé sur certains sites ou sur tous les sites et que vous désactivez l’accès Utilisateur invité au niveau du serveur, celui-ci est également désactivé pour tous les sites.

Remarque : vous pouvez désactiver l’accès de l’utilisateur invité au niveau du serveur ou du site. Par contre, vous ne pouvez pas supprimer l’utilisateur.Ainsi, bien que personne ne puisse accéder aux données ou aux vues sans se connecter au serveur, l’utilisateur invité continue d’apparaître dans la liste des utilisateurs du site et les listes des groupes pour les groupes auxquels vous avez ajouté l’utilisateur invité.

## Caractéristiques supplémentaires du compte Utilisateur invité

L’utilisateur invité est unique pour les raisons suivantes :

- En tant que compte utilisateur unique, il représente tous les utilisateurs non authentifiés qui accèdent aux vues Tableau.
- Lorsqu’il est activé, il est membre du groupe Tous les utilisateurs.
- Vous pouvez l’ajouter en tant que membre d’autres groupes sur un site.
- Vous ne pouvez pas le modifier ou le sélectionner en tant que propriétaire d’une ressource de contenu.
- Le compte n’est pas autorisé à enregistrer des vues personnalisées.
- L’utilisateur invité ne peut pas être utilisé dans un filtre utilisateur.
- Vous ne pouvez pas supprimer le compte. Toutefois, vous pouvez désactiver l’accès à ce compte en décochant la case décrite dans les étapes ci-dessus.