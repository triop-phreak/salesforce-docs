---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f88cc2d2ea6dfc7aa2044570e604be10758c4cf5dc3c348d615427e2d7947c30
title: "Démarrage rapide : Utiliser la gestion des licences basée sur la connexion avec Tableau Server"
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/license_lblm_quick_start.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/license_lblm_quick_start.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f634bbe70b1c7446fdaa284e0f4042c6227dab86bc99d7104e02534607537395
description: Quick start for using login-based license management with Tableau Server.
---
[Passer au contenu principal](#main-content)

# Démarrage rapide : Utiliser la gestion des licences basée sur la connexion avec Tableau Server

Vous pouvez appliquer la procédure suivante pour être rapidement opérationnel avec Gestion des licences basée sur la connexion.

### Étape 1 : Installer Tableau Server

Si vous souhaitez utiliser Gestion des licences basée sur la connexion pour activer Tableau, vous devez installer Tableau Server version 2021.1 ou ultérieure, et l’activer avec une clé produit activée pour Gestion des licences basée sur la connexion. Gestion des licences basée sur la connexion permet aux utilisateurs de Tableau Creator de se connecter et d’activer Tableau Desktop ou Tableau Prep Builder.

**Remarque :** si votre la clé produit Tableau Server n’est pas activée pour Gestion des licences basée sur la connexion dans le portail client Tableau, contactez votre représentant de compte Tableau.

Les rubriques suivantes fournissent des informations supplémentaires sur l’installation de Tableau Server et l’utilisation de Gestion des licences basée sur la connexion pour activer Tableau Desktop et Tableau Prep Builder :

- [Installer et configurer Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/install_config_top.htm)
- [Démarrer avec Tableau Server sur Linux](https://help.tableau.com/current/server-linux/fr-ca/get_started_server.htm)

Pour modifier les paramètres de configuration de Gestion des licences basée sur la connexion, ou pour désactiver Gestion des licences basée sur la connexion sur Tableau Server, consultez [Modifier les paramètres de gestion des licences basée sur la connexion](https://help.tableau.com/current/server-linux/fr-ca/license_lblm.htm#Step_2).

### Étape 2 : Ajouter des utilisateurs autorisés à Tableau Server

Après avoir activé Tableau Server, vous pouvez [ajouter des utilisateurs autorisés](https://help.tableau.com/current/server-linux/fr-ca/users_add.htm). Lors de l’ajout d’utilisateurs, vous devrez sélectionner le rôle sur le site pour cet utilisateur, par exemple Creator, Explorer ou Administrateur de site. Les utilisateurs qui activeront Tableau Desktop ou Tableau Prep Builder doivent avoir reçu un rôle sur le site Creator (Creator ou Administrateur de site - Creator). Pour en savoir plus sur les rôles sur le site, consultez [Définir les rôles sur le site des utilisateurs](https://help.tableau.com/current/server-linux/fr-ca/users_site_roles.htm).

### Étape 3 : Activer Tableau Desktop ou Tableau Prep Builder

Un utilisateur Creator doit télécharger et installer Tableau Desktop et/ou Tableau Prep Builder sur son ordinateur avant de pouvoir les activer à l’aide de Gestion des licences basée sur la connexion. Pour plus d’informations, consultez [Installer Tableau Desktop ou Tableau Prep Builder depuis l’interface utilisateur](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_download_and_install.htm).

1. Lancez Tableau Desktop ou Tableau Prep Builder.
    
    Si c’est la première fois que vous exécutez Tableau Desktop ou Tableau Prep Builder, vous avez la possibilité de démarrer un essai gratuit de Tableau Prep Builder, d’une durée de 14 jours, de télécharger Tableau Desktop Free Edition ou d’activer Tableau.
2. Cliquez sur Activer Tableau.
3. Sur l’écran Activer Tableau, cliquez sur Activer en se connectant à un serveur pour vous connecter et activer Tableau à l’aide de Gestion des licences basée sur la connexion.
4. Lorsque vous y êtes invité, spécifiez l’URL de Tableau Server pour vous connecter à l’aide de vos identifiants.
5. Après que vous vous êtes authentifié par Tableau Server, Tableau Desktop et/ou Tableau Prep Builder sont activés et prêts à l’emploi.