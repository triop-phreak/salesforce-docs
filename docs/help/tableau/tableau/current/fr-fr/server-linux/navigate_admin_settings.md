---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f8e13175f56853e40d5f4691321abd57bae0d474e3b7db60d6b2e81cf18b161f
title: Accéder aux zones d’administration de l’environnement Web de Tableau
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/navigate_admin_settings.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/navigate_admin_settings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b23c64bff169f6c8213d5948709aa8e72738ba3d264147b8904aaf6ed13fd8f0
description: Navigate the admin areas of the Tableau web environment based on your role.
---
[Passer au contenu principal](#main-content)

# Accéder aux zones d’administration de l’environnement Web de Tableau

En tant qu’administrateur sur Tableau Server ou Tableau Cloud, vous pouvez accéder aux paramètres administratifs qui ne sont pas disponibles à d’autres utilisateurs pour configurer les sites, les utilisateurs, les projets et pour effectuer d’autres tâches relatives au contenu.

Les paramètres de cet article se réfèrent à l’environnement Web Tableau. Les administrateurs Tableau Server disposant d’informations d’identification appropriées peuvent également modifier les paramètres serveur tels que le processeur, la mise en cache, l’authentification, le déploiement distribué et les configurations associées en utilisant l’environnement Web TSM. Pour plus d’informations, consultez [Se connecter à l’interface utilisateur Web Tableau Services Manager](https://help.tableau.com/current/server-linux/fr-fr/sign_in_tsm.htm).

Si vous recherchez des paramètres de gestion du contenu publié, consultez [Naviguer dans Tableau sur le Web](https://help.tableau.com/current/pro/desktop/fr-fr/navigating.htm) et [Gérer le contenu Web](https://help.tableau.com/current/pro/desktop/fr-fr/qs_content_page.htm) dans l’aide utilisateur de Tableau.

## Accès basé sur le site et le nombre de sites

Les menus accessibles lorsque vous vous connectez à Tableau Server ou Tableau Cloud dépendent des conditions suivantes :

- Selon que vous êtes un administrateur de site ou de serveur.
    
    L’accès d’administrateur de site est disponible sur Tableau Cloud et Tableau Server. L’accès de l’administrateur de serveur est uniquement disponible sur Tableau Server.
- Selon que vous avez accès à un seul site ou à plusieurs sites.

### Administrateur de serveur

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>Dans un serveur <strong>monosite</strong>, le sélecteur de site n’apparaît pas, et tous les autres menus sont identiques.</p></td><td><p><img src="https://help.tableau.com/current/server-linux/fr-fr/Img/gs_ms_serveradmin_default.png" alt=""></p></td></tr><tr><td><p>Dans un environnement <strong>multisite</strong>, les menus en haut vous permettent de modifier un site spécifique ou tous les sites, et de configurer les utilisateurs, les groupes, les programmations, les tâches et les paramètres serveur.</p><p>Pour accéder aux paramètres de l’administrateur de serveur affectant tous les sites, ouvrez le menu du site en cliquant sur la flèche à côté du nom du site actif, puis sélectionnez <span class="uicontrol">Gérer tous les sites</span>&nbsp;.</p><p>Les onglets <span class="uicontrol">Contenu</span> et <span class="uicontrol">Groupe</span> disparaissent, et le texte du menu de site devient <span class="uicontrol">Tous les sites</span> pour vous informer que vous êtes en train de gérer les paramètres à l’échelle du serveur. Les options telles que <span class="uicontrol">État du serveur</span> reflètent la vue à l’échelle du serveur.</p><p>Pour revenir aux menus d’administration de site, cliquez sur <span class="uicontrol">Tous les sites</span>, puis sélectionnez le site que vous souhaitez gérer.</p></td><td><p><img src="https://help.tableau.com/current/server-linux/fr-fr/Img/gs_ms_serveradmin_site.png" alt="Menu de serveur à site unique sans sélecteur de site."> <img src="https://help.tableau.com/current/server-linux/fr-fr/Img/gs_ms_srvadmin_manage.png" alt="Menu de site avec sélection de l’option Gérer tous les sites."> <img alt="" src="https://help.tableau.com/current/server-linux/fr-fr/Img/gs_ms_serveradmin_allsites.png"></p></td></tr></tbody></table>

### Administrateur de site

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>Si vous êtes un administrateur de site pour Tableau Cloud ou Tableau Server, et que vous avez accès à plusieurs sites, vous verrez s’afficher des menus de sélection du site à gérer et de gestion du contenu, des utilisateurs, des groupes, des planifications et des tâches de ce site, et de surveillance de son état.</p><p>Le sélecteur de site affiche le nom du site actuel. Pour accéder à un autre site, sélectionnez le menu de site, puis sélectionnez le nom du site.</p><p>Si vous avez accès à un seul site, le sélecteur de site n’apparaît pas, mais tous les autres menus sont identiques.</p></td><td><img src="https://help.tableau.com/current/server-linux/fr-fr/Img/gs_ms_siteadmin_contentpage.png" alt="Menu multi-sites avec sélecteur de sites pour les sites accessibles."></td></tr></tbody></table>

## Tâches de l’administrateur de serveur

Les administrateurs de serveur (disponibles avec Tableau Server Enterprise uniquement) peuvent effectuer les tâches suivantes :

- Surveiller l’activité et l’état du serveur.
- Générer des fichiers journaux.
- Ajouter des sites et modifier les paramètres du site. Seuls les administrateurs système peuvent ajouter des sites sur le serveur.
- Ajouter des utilisateurs au serveur et affecter des utilisateurs à des sites.
- Ajouter et gérer des groupes de site.
- Ajouter ou supprimer des utilisateurs dans des [pools d’identités](https://help.tableau.com/current/server-linux/fr-fr/identity_pools.htm).

Pour gérer les paramètres pour un site spécifique uniquement, vous devez d’abord accéder à ce site. Dans chaque site, vous pouvez faire ce qui suit :

- Administrer le contenu : créer des projets, déplacer le contenu d’un projet vers un autre, affecter des autorisations, modifier la propriété d’une ressource de contenu, etc.
- Gérer les planifications pour les abonnements et les actualisations d’extrait.
- Surveiller l’activité du site et enregistrer les métriques de performance du classeur.
- Gérer les limites d’espace de stockage pour le contenu publié par les utilisateurs.
- Autoriser la création Web.
- Activer l’historique des révisions.
- Autoriser les administrateurs du site à ajouter et supprimer des utilisateurs.
- Définir le nombre maximum de licences que le site peut utiliser pour chaque type de licence (Creator, Explorer, Viewer).
- Autoriser les utilisateurs à s’abonner à des classeurs et à des vues, et autoriser des propriétaires de contenu à abonner d’autres utilisateurs à des classeurs et à des vues.
- Activer les instantanés hors ligne pour les favoris (iOS uniquement).

## Tâches de l’administrateur de site

Un administrateur de site sur Tableau Cloud ou Tableau Server peut effectuer les tâches suivantes :

- Administrer le contenu : créer des projets, déplacer le contenu d’un projet vers un autre, affecter des autorisations, modifier la propriété d’une ressource de contenu, etc.
- Afficher, gérer et exécuter manuellement des programmations pour les actualisations d’extrait et les abonnements.
- Ajouter et gérer des utilisateurs de site (si l’administrateur de serveur l’autorise ; reportez-vous à [Référence des paramètres de site](https://help.tableau.com/current/server-linux/fr-fr/sites_add.htm)).
- Ajouter et gérer des groupes de site.
- Surveiller l’activité du site.