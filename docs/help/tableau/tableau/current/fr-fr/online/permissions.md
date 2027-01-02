---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c85151f285543379a7643cb1ef41bec9ef13f78a7b9912b87357bf466a497654
title: Autorisations
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/permissions.md
canonical_url: https://help.tableau.com/current/online/fr-fr/permissions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 06e8b4fc928c0550c31d99bd5e9f963cf504e7692516ee91acc7032960264651
description: Set permissions that determine how users interact with content in Tableau.
---
[Passer au contenu principal](#main-content)

# Autorisations

Les autorisations déterminent la manière dont les utilisateurs peuvent interagir avec des contenus tels que les classeurs et les sources de données.Les autorisations sont définies dans la boîte de dialogue des autorisations ou via l’[API REST](https://help.tableau.com/current/api/rest_api/fr-fr/REST/rest_api_ref_permissions.htm).En haut de la boîte de dialogue, les règles d’autorisation configurent les capacités des groupes ou des utilisateurs.En dessous, la grille des autorisations affiche les autorisations effectives pour les utilisateurs.

![Boîte de dialogue Autorisations du projet affichant l’onglet Classeur](/tableau/current/fr-fr/online/fr-fr/Img/perms_projectwrkbkperms.png "Boîte de dialogue Autorisations du projet affichant l’onglet Classeur")

Il existe plusieurs rubriques interdépendantes traitant de la conception, de la définition et de la gestion des autorisations.Les principaux sujets abordés sont les suivants :

- Cette rubrique, qui couvre les fondamentaux, explique comment définir des règles d’autorisation pour les projets et autres contenus, et inclut des considérations d’autorisation pour des scénarios spécifiques.
- [Fonctionnalités et modèles d’autorisation](https://help.tableau.com/current/online/fr-fr/permissions_capabilities.htm), qui décrit en détail les différentes fonctionnalités utilisées pour créer des règles d’autorisation.
- [Gérer les autorisations avec des projets](https://help.tableau.com/current/online/fr-fr/permissions_projects.htm), qui décrit l’utilisation de projets pour gérer les autorisations et comment les projets imbriqués et verrouillés ont un impact sur les autorisations.
- [Autorisations effectives](https://help.tableau.com/current/online/fr-fr/permission_effective.htm), qui décrit comment les règles d’autorisation sont évaluées et comment les autorisations finales sont déterminées.
- [Autorisations, rôles sur le site et licences](https://help.tableau.com/current/online/fr-fr/permission_license_siterole.htm), qui décrit la façon dont les autorisations interagissent avec les rôles sur le site et les licences pour déterminer ce qu’un utilisateur peut faire sur un site.

En outre, si vous avez une licence Data Management, des considérations supplémentaires s’appliquent aux autorisations pour les ressources externes.Pour plus d’informations, consultez [Gérer les autorisations pour les ressources externes](https://help.tableau.com/current/online/fr-fr/dm_perms_assets.htm).

## Notions de base sur les autorisations

**Projets et groupes**

Les sites Tableau utilisent des _projets_ pour organiser le contenu et des _groupes_ pour organiser les utilisateurs.La gestion des autorisations est plus facile lorsque les règles d’autorisation sont :

- Définies au niveau du projet plutôt que pour des éléments de contenu individuels.
- Établies pour des groupes plutôt que pour des individus.

Les autorisations ne peuvent être établies que pour des utilisateurs, des groupes, des projets ou des ressources qui existent déjà.Pour plus d’informations sur la création d’utilisateurs et de groupes, la création de projets et la publication de contenu, voir [Gérer les utilisateurs et les groupes](https://help.tableau.com/current/online/fr-fr/users.htm), [Utiliser des projets pour gérer l’accès au contenu](https://help.tableau.com/current/online/fr-fr/projects.htm) et [Publier des sources de données et des classeurs](https://help.tableau.com/current/pro/desktop/fr-fr/publish_overview.htm).

**Fonctionnalités et règles d’autorisation** 

Les autorisations sont composées de _fonctionnalités_, à savoir la possibilité d’effectuer des actions telles que visualiser un contenu, modifier sur le Web, télécharger des sources de données ou supprimer un contenu.Les _règles d’autorisation_ établissent les fonctionnalités autorisées ou refusées pour un utilisateur ou un groupe pour une ressource.

Pour plus d’informations sur les fonctionnalités et les modèles de règle d’autorisation, consultez [Fonctionnalités et modèles d’autorisation](https://help.tableau.com/current/online/fr-fr/permissions_capabilities.htm).

**Remarque :** lorsque l’on parle d’autorisations en général, on rencontre souvent une expression du type « un utilisateur doit disposer de l’_autorisation_ de suppression ».Cet énoncé est facile à comprendre dans un contexte large.Cependant, lorsque vous travaillez avec des autorisations au niveau technique comme dans cet article, il est plus exact de dire « la _fonctionnalité_ de suppression ».Dans cette rubrique, nous utiliserons le terme plus précis _fonctionnalité_, mais vous devez être conscient que le terme _autorisation_ peut être utilisé ailleurs.

![Boîte de dialogue d’autorisation affichant plusieurs règles d’autorisation avec certaines fonctionnalités autorisées, refusées ou laissées non spécifiées](/tableau/current/fr-fr/online/fr-fr/Img/perms_permissionrules.png)

Pour des informations sur la répartition des icônes de fonctionnalité et leur signification, consultez [Fonctionnalités et modèles d’autorisation](https://help.tableau.com/current/online/fr-fr/permissions_capabilities.htm).

L’interaction entre le niveau de la licence, le rôle sur le site et des règles d’autorisation potentiellement multiples entrent en ligne de compte dans la détermination finale de ce qu’un utilisateur peut ou ne peut pas faire. Pour chaque utilisateur, il s’agit de ses _autorisations effectives_.Pour plus d’informations, consultez [Autorisations effectives](https://help.tableau.com/current/online/fr-fr/permission_effective.htm). Certaines tâches telles que la création de nouveaux classeurs à partir d’un navigateur (création Web) ou le déplacement de contenu peuvent nécessiter des configurations spécifiques de plusieurs fonctionnalités plutôt que d’être englobées dans une seule fonctionnalité.Pour plus d’informations, voir [Paramètres d’autorisation pour des scénarios spécifiques](#Permissi).

## Définir les autorisations

Les règles d’autorisation sont définies différemment au niveau du projet, au niveau du contenu ou lors de la publication de contenu depuis Tableau Desktop.

**Remarque** : l’expression « Autorisations du projet » peut avoir deux significations.Elle peut désigner les fonctionnalités d’autorisation pour un projet en soi (Afficher et Publier) qui contrôlent la façon dont un utilisateur peut interagir avec un projet.Il existe également le concept de règles d’autorisation au niveau du projet pour d’autres types de contenu.Dans cet article, les « autorisations au niveau du projet » désignent les règles d’autorisation pour les classeurs, les sources de données et les autres ressources qui sont configurés dans la boîte de dialogue d’autorisation d’un projet.Elles se distinguent des règles d’autorisation « au niveau du contenu » qui peuvent être définies sur un classeur, une source de données spécifique, etc.

_Pour les administrateurs, propriétaires de projets et responsables de projets_

Pour définir les autorisations au niveau du projet :

1. Naviguer vers le projet
2. Ouvrez le menu Actions (...), puis cliquez sur **Autorisations**.
    
    ![Menu Actions](/tableau/current/fr-fr/online/fr-fr/Img/perms_actions_menu.png)
    
    La boîte de dialogue Autorisations s’affiche.Cette boîte de dialogue comporte deux zones principales : les règles d’autorisation en haut de l’écran et la grille des autorisations effectives en-dessous.Chaque type de contenu a son propre onglet.L’image ci-dessous montre l’onglet Source de données.
    
    ![Boîte de dialogue Autorisations du projet affichant l’onglet Source de données](/tableau/current/fr-fr/online/fr-fr/Img/perms_project_ds_perms.png "Boîte de dialogue Autorisations du projet affichant l’onglet Source de données")
    
    La grille des autorisations effectives s’affiche lorsqu’une ligne est sélectionnée en haut.Utilisez cette option pour vérifier les autorisations.Le survol de l’option indique les raisons pour lesquelles la fonctionnalité est autorisée ou refusée pour cet utilisateur spécifique.
3. Pour modifier une règle d’autorisation existante, sélectionnez l’onglet approprié pour ce type de contenu et cliquez sur une fonctionnalité.
4. Pour créer une règle, cliquez sur \+ Ajouter une règle de groupe/utilisateur et commencez la saisie pour rechercher un groupe ou un utilisateur.Pour chaque onglet, choisissez un modèle existant dans la liste déroulante ou créez une règle personnalisée en cliquant sur les fonctionnalités.

Un clic définit la fonctionnalité sur **Autorisé**, deux clics la définit sur **Refusé**, et un troisième clic efface la sélection **(Non spécifié**).

6. Une fois que vous avez terminé, cliquez sur **Enregistrer**.
    - Si le modèle « Aucun » est sélectionné, le bouton indiquera « Supprimer la règle ».

### Définir des autorisations de projet pour tous les types de contenu

N’oubliez pas que la boîte de dialogue des autorisations d’un projet contient des onglets pour chaque type de contenu.**Vous devez définir des autorisations pour chaque type de contenu au niveau du projet, sinon les utilisateurs se verront refuser l’accès à ce type de contenu**.Une fonctionnalité n’est accordée à un utilisateur que si elle lui est expressément autorisée.Si une fonctionnalité garde le statut Non spécifiée, elle sera refusée.

> [!TIP]
> 
> **Conseil** : chaque fois que vous créez une règle d’autorisation au niveau du projet, assurez-vous de parcourir tous les onglets de type de contenu.

### Configurer le paramètre Autorisations de ressources

Les règles d’autorisation définies au niveau du projet agissent par défaut pour le contenu sauvegardé dans ce projet et tous les projets imbriqués qu’il contient.Le choix de garder telles quelles ces règles par défaut au niveau du projet ou de pouvoir les modifier dépend du paramètre Autorisations de ressources.Ce paramètre peut être configuré de deux façons, soit Verrouillé, soit Personnalisable.Pour plus d’informations, consultez [Verrouiller les autorisations de ressources](https://help.tableau.com/current/online/fr-fr/permissions_projects.htm#LockProject).

_Pour les administrateurs, les responsables de projets et les propriétaires de contenu_

Si les Autorisations de ressources du projet sont personnalisables, les autorisations pour les différentes ressources peuvent être modifiées.Les informations ci-dessous ne concernent pas les ressources des projets verrouillés.Pour plus d’informations, consultez [Verrouiller les autorisations de ressources](https://help.tableau.com/current/online/fr-fr/permissions_projects.htm#LockProject).

> [!TIP]
> 
> **Conseil** : bien qu’il soit possible de définir des autorisations pour des ressources individuelles dans le cadre de projets personnalisables, nous recommandons de gérer les autorisations au niveau du projet.

### Définir des autorisations sur les ressources

1. Accédez à la ressource (classeur, source de données ou flux, par exemple)
2. Ouvrez le menu Actions (...), puis cliquez sur **Autorisations**.
    
    ![Menu Actions](/tableau/current/fr-fr/online/fr-fr/Img/project_permissions_actionmenu.png)
    
    La boîte de dialogue Autorisations s’affiche.Cette boîte de dialogue comporte deux zones principales : les règles d’autorisation en haut de l’écran et la grille des autorisations effectives en-dessous.Notez l’absence d’onglets dans la partie supérieure. Une boîte de dialogue d’autorisations au niveau des ressources n’a pas d’onglets.
    
    ![Boîte de dialogue des autorisations au niveau du classeur affichant les règles d’autorisation et les autorisations effectives](/tableau/current/fr-fr/online/fr-fr/Img/perms_workbookperms.png)
    
    La grille des autorisations effectives s’affiche lorsqu’une ligne est sélectionnée en haut.Utilisez cette option pour vérifier les autorisations.Le survol d’un carré de fonctionnalité permet de savoir pourquoi la fonctionnalité est autorisée ou refusée pour cet utilisateur spécifique.
3. Pour modifier une règle d’autorisation existante, cliquez sur une fonctionnalité.
4. Pour créer une règle, cliquez sur \+ Ajouter une règle de groupe/utilisateur et commencez la saisie pour rechercher un groupe ou un utilisateur.Choisissez un modèle existant dans la liste déroulante ou créez une règle personnalisée en cliquant sur les fonctionnalités.

Un clic définit la fonctionnalité sur **Autorisé**, deux clics la définit sur **Refusé**, et un troisième clic efface la sélection **(Non spécifié**).

6. Une fois que vous avez terminé, cliquez sur **Enregistrer**.
    - Si le modèle « Aucun » est sélectionné, le bouton indiquera « Supprimer la règle ».

### Définir les autorisations pour une vue

> [!TIP]
> 
> **Conseil** : bien qu’il soit possible de définir des autorisations au niveau de la vue dans un classeur, nous recommandons vivement de gérer les autorisations au niveau du projet (ou, si nécessaire, au niveau du classeur).

Si un classeur est publié avec l’option **Afficher les feuilles sous forme d’onglets** cochée, les vues de ce classeur hériteront de toutes les autorisations définies pour le classeur.La boîte de dialogue Autorisations pour une vue sera en lecture seule.

Dans certains cas, il peut être utile de spécifier des autorisations pour une vue indépendamment du classeur qui la contient.Si le classeur est publié sans que l’option **Afficher les feuilles sous forme d’onglets** soit cochée (onglets Feuilles masqués), les vues commenceront avec les autorisations du classeur mais seront indépendantes par la suite et pourront être définies indépendamment.Cela signifie donc que, si les règles d’autorisation sont modifiées pour le classeur, ces modifications ne seront pas appliquées aux vues. Les autorisations de chaque vue devront être gérées individuellement.

Voir [Afficher ou masquer les onglets de feuille](#sheettabs) pour plus d’informations.

_Pour les publicateurs de contenu_

Si les Autorisations de ressources d’un projet sont personnalisables, les autorisations relatives à des ressources individuelles peuvent être définies lors de la publication depuis Tableau Desktop.Les informations ci-dessous ne s’appliquent qu’au contenu des projets verrouillés.Pour plus d’informations, consultez [Verrouiller les autorisations de ressources](https://help.tableau.com/current/online/fr-fr/permissions_projects.htm#LockProject).

> [!TIP]
> 
> **Conseil** : bien qu’il soit possible de définir des autorisations pour des ressources individuelles dans le cadre de projets personnalisables, nous recommandons de gérer les autorisations au niveau du projet.

1. Dans la boîte de dialogue de publication, cliquez sur le lien Modifier pour les **Autorisations**.  
    Si le lien Modifier n’est pas disponible, les autorisations sont verrouillées sur le projet et ne peuvent être modifiées que par le propriétaire du projet, le responsable de projet ou un administrateur.
2. La boîte de dialogue Ajouter/modifier les autorisations affiche toutes les règles d’autorisation existantes.Cliquez sur Ajouter pour ajouter une règle d’autorisation ou sur Modifier pour modifier une règle d’autorisation existante
    
    1. Sélectionnez le groupe ou l’utilisateur dans le volet de gauche.Vous pouvez développer un groupe pour voir les utilisateurs qu’il contient.
    2. Utilisez le sélecteur en haut du volet de droite pour choisir un modèle existant, ou utilisez les cases d’option pour créer une règle personnalisée.
    
    Notez que les autorisations effectives ne peuvent pas être inspectées à partir de la boîte de dialogue de publication.
3. Lorsque vous avez terminé, cliquez sur **OK** et reprenez la publication.

**Remarque** : les autorisations ne peuvent pas être définies lors de la publication de flux depuis Tableau Prep Builder.Pour définir les autorisations sur un flux, reportez-vous aux étapes relatives aux autorisations au niveau du projet ou autorisations au niveau du contenu.

### Nettoyer le groupe Tous les utilisateurs

Par défaut, tous les utilisateurs sont ajoutés à un groupe « Tous les utilisateurs » qui possède les autorisations de base pour le contenu.Pour repartir de zéro lors de la création de vos propres règles d’autorisation, nous vous recommandons de supprimer complètement la règle ou de la modifier pour Tous les utilisateurs de manière à supprimer toutes les autorisations (définissez le modèle de rôle d’autorisation sur Aucun).Cela permet d’ôter toute ambiguïté en réduisant le nombre de règles qui s’appliquent à un utilisateur donné et en facilitant ainsi la compréhension des autorisations effectives.

## Paramètres d’autorisation pour des scénarios spécifiques

Certaines actions nécessitent des combinaisons de fonctionnalités d’autorisation et éventuellement des rôles sur le site.Voici quelques scénarios courants et leurs configurations d’autorisations nécessaires

### Sauvegarde, publication et remplacement

Dans le contexte des autorisations, l’enregistrement est essentiellement la publication.Ainsi, les fonctionnalités Remplacer et Enregistrer une copie ne peuvent être accordées qu’aux utilisateurs dotés d’un rôle sur le site autorisant la publication : Administrateur, Creator ou Explorer (peut publier).Les rôles sur le site Explorer et Viewer ne peuvent pas publier, remplacer ni enregistrer une copie.

- La fonctionnalité Publier pour un projet permet à un utilisateur de publier du contenu dans ce projet.
- La fonctionnalité de remplacement de contenu permet à un utilisateur d’enregistrer sur un élément de contenu existant.En enregistrant sur le contenu, l’utilisateur devient le propriétaire de ce contenu.La fonctionnalité Remplacer permet également aux utilisateurs de modifier des aspects mineurs de contenus existants, tels que la description d’une métrique ou les synonymes d’un type de données.La modification du contenu existant de cette manière ne change pas le propriétaire du contenu.
- Les fonctionnalités Télécharger / Enregistrer une copie ou Enregistrer une copie pour un contenu permettent à un utilisateur d’utiliser l’option de menu Publier en tant que... pour enregistrer une nouvelle copie du contenu.Cette opération est généralement exécutée en conjonction avec la création Web et permet à l’utilisateur de sauvegarder ses modifications.
    - L’enregistrement d’une copie d’un classeur diffère de l’[enregistrement automatique](https://help.tableau.com/current/online/fr-fr/autosave.htm), qui conserve toutes les modifications sous forme de brouillon.

#### Emplacement de publication

Il est important de noter que les utilisateurs ne peuvent pas utiliser les options Publier ou Publier sous pour un contenu s’ils ne disposent pas de la fonctionnalité Publier pour au moins un projet, étant donné que tout contenu doit être publié dans un projet.Sans la fonctionnalité Publier au niveau du projet, le contenu ne peut pas être publié.

#### Remplacer et revendiquer la propriété

Dans la modification sur le Web, l’option **Publier** du menu Fichier n’est visible que pour le propriétaire du contenu.Si un utilisateur qui n’est pas le propriétaire dispose de la fonctionnalité Remplacer (qui lui permet d’enregistrer le contenu), il doit utiliser **Fichier > Publier sous...** et nommer le classeur en utilisant exactement le même nom.Il est ainsi averti qu’il est sur le point de remplacer le contenu existant, ce qu’il peut faire. Inversement, un utilisateur qui n’a que la fonctionnalité Enregistrer une copie et qui essaie d’utiliser le même nom reçoit une erreur indiquant qu’il n’est pas autorisé à remplacer le contenu existant.

Si un utilisateur qui n’est pas le propriétaire du contenu remplace un contenu, il en devient propriétaire, avec toutes les autorisations que cela implique.L’accès du propriétaire original au contenu est alors déterminé par ses autorisations en tant qu’utilisateur plutôt que par le propriétaire.

**Remarque** : Télécharger/Enregistrer une copie est une fonctionnalité conjointe pour les classeurs.Les utilisateurs de type Explorer peuvent se voir attribuer cette fonctionnalité, mais peuvent uniquement télécharger le classeur, et non pas enregistrer une copie à l’aide de Publier sous.Les utilisateurs de type Explorer (peut publier), Creator ou Administrateur auxquels la fonctionnalité a été accordée peuvent télécharger les classeurs _et_ enregistrer une copie à l’aide des options de publication du menu Fichier.

### Modification sur le Web et création Web

La modification sur le Web et la création Web désignent la possibilité, pour les utilisateurs, de modifier ou de créer des classeurs directement dans le navigateur.

La fonctionnalité d’autorisation s’appelle _Modification sur le Web_ et le paramètre de site s’appelle _Création Web_.Cette section se réfère à toute action de modification ou de publication basée sur le Web sous le terme de _Création Web_.

Pour activer cette fonctionnalité, plusieurs conditions sont requises.

- **Rôle sur le site de l’utilisateur** : L’utilisateur doit avoir le rôle sur le site approprié.
    - Les utilisateurs Viewer ne peuvent jamais utiliser la modification sur le Web.
    - Les utilisateurs Explorer peuvent avoir la fonctionnalité de modification sur le Web mais ne peuvent pas publier.En général, ils peuvent utiliser la modification sur le Web pour répondre à la volée à des questions plus approfondies en fonction du contenu existant, mais ils ne peuvent pas enregistrer leurs modifications.
    - Les utilisateurs Explorer (peut publier) ou les administrateurs de site - Explorer peuvent publier, mais ils ne peuvent utiliser que les données qui sont déjà publiées sur le site.
    - Les utilisateurs Creator, Administrateurs de site - Creator et Administrateurs de serveur peuvent publier et créer des sources de données.
- **Fonctionnalités d’autorisation** : L’utilisateur doit disposer des fonctionnalités d’autorisations nécessaires en fonction de la fonctionnalité souhaitée.

#### Paramètres de fonctionnalité d’autorisation requis

<table class="table--plain" style="width: 100%;"><colgroup><col><col style="width: 15%;"><col style="width: 12%;"><col style="width: 12%;"><col style="width: 12%;"><col style="width: 12%;"><col style="width: 12%;"></colgroup><tbody><tr><td>Fonctionnalité souhaitée</td><td>Rôle sur le site minimum</td><td><img src="https://help.tableau.com/current/online/fr-fr/Img/perms_webedit_icon.png" alt="Icône Modification sur le Web.">Modification sur le Web</td><td><img src="https://help.tableau.com/current/online/fr-fr/Img/perms_downloadwkbksaveas_icon.png" alt="Icône Télécharger le classeur/Enregistrer sous.">Télécharger/Enregistrer une copie</td><td><img src="https://help.tableau.com/current/online/fr-fr/Img/perms_save_icon.png" alt="Icône Enregistrer.">Remplacer <i>(classeur)</i></td><td><img src="https://help.tableau.com/current/online/fr-fr/Img/perms_save_icon.png" alt="Icône Enregistrer.">Publier <i>(projet)</i></td><td><img src="https://help.tableau.com/current/online/fr-fr/Img/perms_connect_icon.png" alt="Icône Connexion.">Connect (<i>source de données</i>)</td></tr><tr><td>Création Web sans pouvoir enregistrer</td><td style="font-style: italic;">Explorer</td><td><img src="https://help.tableau.com/current/online/fr-fr/Img/permissions_allow_icon.png" alt="Icône d’autorisations accordées.">Autoriser</td><td><img src="https://help.tableau.com/current/online/fr-fr/Img/permissions_deny_icon.png" alt="Icône d’autorisations refusées.">Refuser</td><td><img src="https://help.tableau.com/current/online/fr-fr/Img/permissions_deny_icon.png" alt="Icône d’autorisations refusées.">Refuser</td><td>Facultatif</td><td><img src="https://help.tableau.com/current/online/fr-fr/Img/permissions_allow_icon.png" alt="Icône d’autorisations accordées.">Autoriser</td></tr><tr><td>Création Web et enregistrement en tant que nouveau contenu</td><td style="font-style: italic;">Explorer (peut publier)</td><td><img src="https://help.tableau.com/current/online/fr-fr/Img/permissions_allow_icon.png" alt="Icône d’autorisations accordées.">Autoriser</td><td><img src="https://help.tableau.com/current/online/fr-fr/Img/permissions_allow_icon.png" alt="Icône d’autorisations accordées.">Autoriser</td><td><img src="https://help.tableau.com/current/online/fr-fr/Img/permissions_deny_icon.png" alt="Icône d’autorisations refusées.">Refuser</td><td><img src="https://help.tableau.com/current/online/fr-fr/Img/permissions_allow_icon.png" alt="Icône d’autorisations accordées.">Autoriser</td><td><img src="https://help.tableau.com/current/online/fr-fr/Img/permissions_allow_icon.png" alt="Icône d’autorisations accordées.">Autoriser</td></tr><tr><td>Auteur Web et enregistrer (remplacer) le contenu</td><td style="font-style: italic;">Explorer (peut publier)</td><td><img src="https://help.tableau.com/current/online/fr-fr/Img/permissions_allow_icon.png" alt="Icône d’autorisations accordées.">Autoriser</td><td><img src="https://help.tableau.com/current/online/fr-fr/Img/permissions_allow_icon.png" alt="Icône d’autorisations accordées.">Autoriser</td><td><img src="https://help.tableau.com/current/online/fr-fr/Img/permissions_allow_icon.png" alt="Icône d’autorisations accordées.">Autoriser</td><td><img src="https://help.tableau.com/current/online/fr-fr/Img/permissions_allow_icon.png" alt="Icône d’autorisations accordées.">Autoriser</td><td><img src="https://help.tableau.com/current/online/fr-fr/Img/permissions_allow_icon.png" alt="Icône d’autorisations accordées.">Autoriser</td></tr><tr><td>Auteur Web avec de nouvelles données et enregistrer un nouveau contenu</td><td style="font-style: italic;">Creator</td><td><img src="https://help.tableau.com/current/online/fr-fr/Img/permissions_allow_icon.png" alt="Icône d’autorisations accordées.">Autoriser</td><td>Facultatif</td><td>Facultatif</td><td><img src="https://help.tableau.com/current/online/fr-fr/Img/permissions_allow_icon.png" alt="Icône d’autorisations accordées.">Autoriser</td><td>Facultatif</td></tr></tbody></table>

« Facultatif » indique que cette fonctionnalité n’est pas impliquée dans la fonctionnalité désirée

### Tableau Agent dans les tableaux de bord

Tableau Agent dans les tableaux de bord permet aux utilisateurs de tirer parti de l’IA pour comprendre un tableau de bord publié et poser des questions plus approfondies en langage naturel.

Pour activer cette fonctionnalité, plusieurs conditions sont requises.

**Remarque** : Tableau Agent dans les tableaux de bord sur Tableau Server est actuellement en version bêta.Un administrateur de site doit activer la version bêta avant de procéder à la configuration.

- **Exigences d’édition** : pour utiliser Tableau Agent dans les tableaux de bord, vous devez être connecté à un site Tableau Cloud+ avec Tableau Cloud+ ou Tableau+, ou à un site Tableau Server avec Tableau Server+.
- **Paramètre de site** : la création Web doit être activée pour l’ensemble du site Tableau.Consultez [Activer l’IA dans votre site Tableau Cloud](https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm).Si ce paramètre n’est pas activé, aucun utilisateur ne peut utiliser Tableau Agent, _même s’il dispose de la fonctionnalité Accès à l’IA_.
- **Rôle sur le site de l’utilisateur** : tout rôle sur le site sous licence peut recevoir les autorisations nécessaires pour utiliser Tableau Agent dans les tableaux de bord.
- **Fonctionnalités d’autorisation** : chaque utilisateur doit disposer de l’autorisation **Accès à l’IA** et **Requête sur les données complètes** sur chaque classeur qu’il souhaite utiliser avec Tableau Agent.
    - Remarque : la requête sur les données complètes n’accorde pas le même accès que la fonctionnalité Télécharger les données complètes et ne concerne que le contexte d’un agent ou d’une API.
- **Activer la demande d’accès pour les fonctionnalités d’IA** (facultatif) : dans Tableau Cloud, à partir de la version 2026.3.1, les administrateurs de site peuvent autoriser les utilisateurs ne disposant pas des autorisations Accès à l’IA ou Requête sur les données complètes à les demander directement lors de l’ouverture de Tableau Agent dans une vue de tableau de bord.La demande est ensuite envoyée par e-mail au propriétaire du contenu ou du projet.Pour activer ce paramètre pour votre site, consultez [Configurer IA dans Tableau](https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm#configure-ai-in-tableau).

### Accès aux données pour les sources de données publiées Tableau

Les sources de données publiées sur un site Tableau peuvent avoir une authentification native ainsi que des autorisations dans l’environnement Tableau.

Lorsque la source de données est publiée sur le site Tableau, le publicateur peut choisir comment [définir les informations d’identification pour l’accès à vos données publiées](https://help.tableau.com/current/pro/desktop/fr-frpublishing_sharing_authentication.htm#workbook-connections-to-tableau-data-sources) qui gèrent la manière dont les informations d’identification de la source de données sont traitées (par exemple en demandant aux utilisateurs de se connecter à une base de données ou de saisir leurs informations d’identification pour Google Sheets).Cette authentification est contrôlée par la technologie qui contient les données.Elle peut être intégrée lors de la publication de la source de données, ou le publicateur de la source de données peut choisir d’inviter l’utilisateur à fournir ses informations d’identification pour la source de données.Pour plus d’informations, se reporter à [Publier une source de données](https://help.tableau.com/current/pro/desktop/fr-fr/publish_datasources.htm#publishing-steps).

Il existe également des fonctionnalités de source de données qui autorisent les utilisateurs de voir (Afficher) et de se connecter à la source de données publiée (Connexion) dans le contexte de Tableau, ou les en empêchent.Ces fonctionnalités sont définies comme toutes les autres autorisations dans Tableau.

Lorsqu’un classeur est publié avec une source de données publiée, l’auteur peut contrôler le comportement de l’authentification Tableau pour une personne utilisant le classeur.L’auteur définit l’accès du classeur à la source de données publiée, soit sous la forme de mot de passe intégré (en utilisant l’accès Connexion de l’auteur à la source de données), soit sous la forme de l’option Inviter l’utilisateur (en utilisant l’accès Connexion de la personne consultant le classeur), qui peut également exiger une authentification de la source de données.

- Lorsque le classeur est défini sur **Intégrer le mot de passe**, toute personne qui consulte le classeur verra les données en fonction de l’accès de l’auteur à la source de données.
- Si le classeur est défini sur **Inviter l’utilisateur**, l’accès contrôlé par Tableau est vérifié pour la source de données.La personne qui utilise le classeur doit avoir la fonctionnalité de connexion pour que la source de données publiée puisse voir les données.Si la source de données publiée est également définie sur Inviter l’utilisateur, l’utilisateur doit également saisir ses identifiants pour la source de données elle-même.

<table class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><td>Authentification du classeur sur la source de données</td><td>Authentification de la source de données sur les données</td><td>Comment l’accès aux données est-il évalué pour quelqu’un qui utilise le classeur ?</td></tr><tr><td>Intégrer le mot de passe</td><td>Intégrer le mot de passe</td><td>L’utilisateur voit les données comme s’il était l’auteur du classeur</td></tr><tr><td>Intégrer le mot de passe</td><td>Inviter l’utilisateur</td><td>L’utilisateur voit les données comme s’il était l’auteur du classeur.&nbsp;(L’auteur est invité à authentifier la source de données, pas l’utilisateur.)</td></tr><tr><td>Inviter l’utilisateur</td><td>Intégrer le mot de passe</td><td>L’utilisateur doit avoir sa propre fonctionnalité de <b>Connexion</b> à la source de données publiée</td></tr><tr><td>Inviter l’utilisateur</td><td>Inviter l’utilisateur</td><td>L’utilisateur doit avoir sa propre fonctionnalité de <b>Connexion</b> à la source de données publiée et être invité à fournir ses informations d’identification aux données sous-jacentes</td></tr></tbody></table>

Notez que cela s’applique à l’utilisation d’un classeur et non à la modification sur le Web.Pour la modification sur le Web, l’utilisateur doit disposer de sa propre fonctionnalité de Connexion.

Pour plus d’informations sur l’intégration de mots de passe lorsque vous publiez un contenu Tableau tel qu’une source de données ou un classeur utilisant une connexion virtuelle, consultez [Connexions virtuelles](https://help.tableau.com/current/server/fr-fr/publishing_sharing_authentication.htm#virtual-connection-embedded-password) dans l’aide de Tableau Server.

### Autoriser d’autres utilisateurs à actualiser des extraits

La fonctionnalité Actualisation d’extrait pour les classeurs ou les sources de données peut être accordée aux utilisateurs dotés du rôle sur le site Explorer (peut publier) ou supérieur.Cette fonctionnalité fournit aux utilisateurs la même interface qu’au propriétaire de la ressource pour déclencher une actualisation d’extrait.L’extrait doit être une source de données publiée ou, s’il est local pour un classeur, contenir des informations d’identification intégrées.

Étant donné que les actualisations d’extraits peuvent être gourmandes en ressources et éventuellement déjà programmées, tenez compte des meilleures pratiques suivantes lors de l’attribution de la fonctionnalité d’actualisation d’extrait :

- **Extraits peu utilisés** : autorisez les utilisateurs à actualiser des extraits sur demande et envisagez de désactiver les actualisations programmées redondantes ou inutiles.
- **Extraits utilisés régulièrement** : envisagez de programmer des actualisations d’extraits et de limiter la fonctionnalité d’actualisation d’extraits pour les actualisations sur demande.
    - Affectez la fonctionnalité d’actualisation d’extrait en tant que sauvegarde pour éviter les goulots d’étranglement dépendant du propriétaire de la ressource ou des administrateurs, plutôt que d’accorder ces autorisations de manière générale.

### Déplacer le contenu

Pour déplacer un élément, ouvrez son menu Action (...) et cliquez sur Déplacer.Sélectionnez le nouveau projet pour l’élément, puis cliquez sur Déplacer les ressources.Si l’option Déplacer n’est pas disponible ou s’il n’y a pas de projets de destination disponibles, vérifiez que les conditions appropriées sont remplies :

- Les administrateurs peuvent toujours déplacer les ressources et les projets vers n’importe quel emplacement.
- Les responsables de projets et les propriétaires de projets peuvent déplacer des ressources et des projets imbriqués parmi leurs projets.
    - Notez que les non-administrateurs ne peuvent pas déplacer les projets pour en faire des projets de niveau supérieur
- Les autres utilisateurs ne peuvent déplacer les ressources que si les trois conditions suivantes sont remplies :
    - Rôle sur le site Creator ou Explorer (peut publier).
    - Droits de publication (fonctionnalités Afficher et Publier) pour le projet de destination
    - Propriétaire du contenu, ou - pour les classeurs et les flux - ayant la fonctionnalité Déplacer.

Lors du déplacement d’une base de données avec ses tables, l’utilisateur doit disposer de la capacité Déplacer pour la base de données _et_ ses tables.

Pour plus d’informations sur la gestion des autorisations lors du déplacement de contenu et de projets, consultez [Déplacer des projets et un contenu](https://help.tableau.com/current/online/fr-fr/permissions_projects.htm#moveproject).

### Métriques (supprimé à partir de la version 2024.2)

> [!TIP]
> 
> **Conseil :** les informations de cette section concernent l’ancienne fonctionnalité Métriques qui a été supprimée de Tableau Cloud en février 2024 et de Tableau Server version 2024.2.Pour des informations sur les autorisations relatives aux métriques Tableau Pulse, consultez [Configurer votre site pour Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_set_up.htm#permissions).

**Suppression de l’ancienne fonctionnalité Métriques**

L’ancienne fonctionnalité Métriques de Tableau sera supprimée de Tableau Cloud en février 2024 et de Tableau Server version 2024.2. En octobre 2023, Tableau a supprimé la possibilité d’intégrer d’anciennes métriques dans Tableau Cloud et Tableau Server version 2023.3. Avec Tableau Pulse, nous avons développé une expérience améliorée pour suivre les métriques et poser des questions sur vos données. Pour plus d’informations, consultez [Créer des métriques avec Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm) pour en savoir plus sur la nouvelle expérience et [Créer et dépanner des métriques (supprimé)](https://help.tableau.com/current/online/fr-fr/metrics_create.htm) au sujet de la fonctionnalité supprimée.

Les métriques sont créées à partir des vues dans les classeurs publiés.Un utilisateur peut créer des métriques s’il remplit ces conditions :

- Posséder un rôle sur le site Creator ou Explorer (peut publier)
- Posséder la fonctionnalité **Publier** sur un projet
- Posséder la fonctionnalité **Créer/actualiser des métriques** pour le classeur concerné

Pour plus d’informations, consultez [Créer et dépanner des métriques (supprimé)](https://help.tableau.com/current/online/fr-fr/metrics_create.htm) et [Paramétrage des métriques](https://help.tableau.com/current/online/fr-fr/metrics_admin.htm).

Étant donné que les métriques sont un contenu indépendant, il est important de noter que les autorisations pour les métriques sont gérées indépendamment de la vue depuis laquelle elles ont été créées.(À la différence des alertes et des abonnements basés sur les données, où l’utilisateur ne peut voir le contenu de l’alerte ou de l’abonnement que s’il dispose des autorisations correctes pour la vue elle-même.)

Bien que les fonctionnalités des métriques soient simples, la fonctionnalité **Afficher** doit être examinée attentivement.Il est possible qu’un classeur avec des autorisations restreintes soit la base d’une métrique avec des autorisations plus ouvertes.Pour protéger les données sensibles, vous pouvez souhaiter refuser la création de métriques pour des classeurs spécifiques.

#### Les métriques affichent les données du point de vue de leur propriétaire

Lorsque vous créez une métrique, vous capturez votre point de vue sur les données à partir de cette vue.Cela signifie que tous les utilisateurs qui peuvent accéder à votre métrique verront les données telles qu’elles vous apparaissent.Si les données de la vue sont filtrées en fonction de vos informations d’identification, les données que vous voyez peuvent être différentes de celles que voient les autres utilisateurs lorsqu’ils accèdent à la même vue.Limitez la fonctionnalité Voir pour votre métrique si vous souhaitez éviter l’exposition de votre point de vue des données pour des raisons de confidentialité.

### Explique-moi les données

Lorsque la fonction Explique-moi les données est disponible, un utilisateur peut sélectionner un repère dans une vue et cliquer sur Exécuter Explique-moi les données dans le menu Infobulle du repère.Une combinaison de paramètres doit être activée pour que la fonction Explique-moi les données soit disponible en mode de modification et en mode d’affichage.

Conditions requises pour que les auteurs exécutent Explique-moi les données ou modifient les paramètres Explique-moi les données en mode de modification :

- Paramètre du site : la Disponibilité d’Explique-moi les données est définie sur Activer.Activé par défaut.
- Rôle sur le site : Creator ou Explorer (peut publier)
- Autorisations : Capacité Exécuter Explique-moi les données définie sur Autorisé.Non spécifié par défaut.Si vous ouvrez un classeur (Tableau version 2022.1 ou antérieure) qui utilisait cette autorisation dans Tableau version 2022.2 ou ultérieure, vous devrez réinitialiser la fonctionnalité Exécuter Explique-moi les données sur Autorisé.

**Remarque :** la fonctionnalité Télécharger les données complètes pour un utilisateur de type Creator ou Explorer (peut publier) contrôle si l’utilisateur voit l’option Afficher les données complètes dans les explications des valeurs extrêmes.Les Viewers se voient toujours refuser la capacité de téléchargement des données complètes.Cependant, tous les utilisateurs peuvent voir les détails au niveau de l’enregistrement lorsque le type d’explication Valeurs extrêmes est activé dans les paramètres d’Explique-moi les données.

Conditions requises pour que tous les utilisateurs exécutent Explique-moi les données en mode d’affichage :

- Paramètre du site : la Disponibilité d’Explique-moi les données est définie sur Activer.Activé par défaut.
- Rôle sur le site : Creator, Explorer ou Viewer
- Autorisations : Capacité Exécuter Explique-moi les données définie sur Autorisé.Non spécifié par défaut.Si vous ouvrez un classeur (Tableau version 2022.1 ou antérieure) qui utilisait cette autorisation dans Tableau version 2022.2 ou ultérieure, vous devrez réinitialiser la fonctionnalité Exécuter Explique-moi les données sur Autorisé.

### Afficher ou masquer les onglets de feuille

Dans le contexte du contenu publié, les onglets de feuilles (également appelés vues avec onglets) sont un concept distinct des onglets de feuilles dans Tableau Desktop.L’affichage et le masquage des onglets de feuilles dans Tableau Desktop réfèrent au fait de masquer les feuilles dans l’environnement de création.Pour plus d’informations, consultez [Gérer les feuilles dans les tableaux de bord et les histoires](https://help.tableau.com/current/pro/desktop/fr-fr/environ_workbooksandsheets_sheets_hideshow.htm).

L’affichage et le masquage des onglets de feuilles (activation ou désactivation des vue avec onglets) pour le contenu publié réfèrent à la navigation dans un classeur publié.Lorsque les onglets de feuilles sont affichés, le contenu publié comporte des onglets de navigation de feuilles en haut de chaque vue.

![Comparaison de la navigation dans les vues avec les vues à onglets activées et désactivées](/tableau/current/fr-fr/online/fr-fr/Img/tabbedviews.png)

Ce paramètre a également une incidence sur le fonctionnement des autorisations et peut avoir des répercussions en matière de sécurité (voir Remarque).

**Remarque :** il est possible de disposer de la fonctionnalité d’affichage pour une vue sans la fonctionnalité d’affichage pour le classeur ou le projet qui la contient.En règle générale, si un utilisateur ne dispose pas de la fonctionnalité d’affichage pour un projet et un classeur, il ne sait pas que ces ressources existent.S’il dispose par contre de la fonctionnalité d’affichage pour une vue, l’utilisateur peut être en mesure de voir le nom du projet et du classeur lorsqu’il examine la vue, par exemple dans le fil d’Ariane de navigation.C’est un comportement attendu et accepté.

#### Désactiver les vues avec onglets pour autoriser les autorisations de vue indépendantes

Bien que ce ne soit pas recommandé comme pratique générale, il peut parfois être utile de définir des autorisations sur les vues indépendamment du classeur qui les contient.Trois conditions doivent être remplies dans ce cas :

1. Le classeur doit être publié. Il n’est pas possible de définir des autorisations de vue lors de la publication.
2. Le classeur doit être dans un projet personnalisable.
3. Le classeur ne peut pas afficher les feuilles sous forme d’onglets (les vues avec onglets doivent être masquées).

Lorsqu’un classeur affiche les feuilles sous forme d’onglets, toutes les vues héritent des autorisations du classeur et toute modification des autorisations du classeur affecte toutes ses vues.**Lorsqu’un classeur dans un projet personnalisable n’affiche pas les vues avec onglets, toutes les vues présupposent les autorisations du classeur au moment de la publication, mais toute modification ultérieure des règles d’autorisation du classeur** _ne sera pas héritée par les vues_**.**

La modification de la configuration des feuilles sous forme d’onglets sur un classeur publié aura également une incidence sur le modèle d’autorisation.Si vous activez Afficher les onglets, toutes les autorisations existantes au niveau de la vue seront remplacées et les autorisations au niveau du classeur seront rétablies pour toutes les vues.Si vous activez Masquer les onglets, la relation entre le classeur et ses vues sera rompue.

- Pour configurer les feuilles sous forme d’onglets sur un classeur publié, ouvrez le menu Actions (...) du classeur et sélectionnez **Vues à onglets**.Sélectionnez **Afficher les onglets** ou **Masquer les onglets** à votre convenance.
- Pour configurer les feuilles en tant qu’onglets pendant la publication, reportez-vous à la section [Afficher les feuilles en tant qu’onglets](https://help.tableau.com/current/pro/desktop/fr-fr/publish_workbooks_howto.htm#show-sheets-as-tabs).
- Pour définir les autorisations au niveau de la vue, consultez [Définir des autorisations sur les ressources](#contentpermissions).

> [!IMPORTANT]
> 
>  : dans un projet personnalisable, les modifications apportées aux autorisations au niveau du classeur ne seront pas appliquées si les onglets de navigation de feuilles sont masqués (à savoir si les vues avec onglets sont désactivées).Vous devez modifier les autorisations au niveau des vues individuelles.

### Collections

Pour plus d’informations sur la gestion des autorisations dans les collections, reportez-vous à [Collections](https://help.tableau.com/current/online/fr-fr/permissions_projects.htm#collections).

## Autres articles de cette section