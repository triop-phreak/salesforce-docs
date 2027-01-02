---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fe81a9b03de7fbd05a621dc47c30275612be081ad8d2bf734fd71bd260116d92
title: Autoriser les utilisateurs à demander l’accès au contenu et aux projets
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/Request_access.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/Request_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 148f50cbd6843505f213cc460c8fe16a64092ec33658d03741fdcae79b10b5d4
description: Let site users request access to content and projects they don't have permission for.
---
[Passer au contenu principal](#main-content)

# Autoriser les utilisateurs de site à demander l’accès au contenu

Les autorisations déterminent si un utilisateur a accès à un classeur, à une source de données ou à un autre contenu à l’intérieur d’un projet. Si un utilisateur clique sur un contenu ou un projet auquel il n’a pas accès, il peut envoyer une demande d’accès au propriétaire qui contrôle les autorisations pour ce contenu.

![Boîte de dialogue Demander un accès](/tableau/current/fr-fr/server-linux/fr-fr/Img/request_access.png)

Lorsqu’une personne demande un accès, le propriétaire qui contrôle les autorisations pour ce contenu (au niveau du projet ou du classeur) reçoit un e-mail avec le nom et l’adresse e-mail du demandeur, le contenu ou le projet demandé, et un lien pour accorder l’accès au contenu. Dans Tableau Server 2022.3 et versions antérieures, le propriétaire reçoit un lien vers le contenu pour gérer les autorisations au lieu d’un lien pour accorder directement l’accès.

1. Dans la notification par e-mail, sélectionnez Accorder l’accès.
2. Dans la boîte de dialogue qui s’affiche, pour accorder le modèle d’autorisations d’affichage, sélectionnez Accorder l’accès. Pour accorder des autorisations autres que le modèle d’affichage, sélectionnez Gérer les autorisations.
    
    ![Boîte de dialogue Accorder l’accès](/tableau/current/fr-fr/server-linux/fr-fr/Img/grant_access.png)

Si un utilisateur demande l’accès à un classeur et que les autorisations de contenu sont verrouillées sur le projet, le propriétaire du projet reçoit la demande. De même, si un utilisateur demande l’accès à un classeur et que les autorisations de projet sont gérées par le propriétaire du classeur, le propriétaire du classeur reçoit la demande.

Une fois l’autorisation accordée, le propriétaire peut envoyer un e-mail au demandeur pour lui faire savoir qu’il a la possibilité de visualiser le projet ou le classeur.

## Paramètres par défaut

Le paramètre de demande d’accès est activé par défaut sur un nouveau site. Pour activer le paramètre s’il a été désactivé :

1. Allez à l’onglet Général de la page des paramètres de votre site.
    - Si vous avez un seul site, dans la navigation latérale, cliquez sur Paramètres et Général.
    - Si vous avez plusieurs sites, sélectionnez le site que vous voulez configurer et cliquez sur Paramètres et Général.
2. Dans l’onglet Général, faites défiler vers le bas jusqu’à Demander l’accès et sélectionnez Autorisez les utilisateurs à demander l’accès à des projets, des classeurs et des vues.
3. Cliquez sur Enregistrer.

## Configurer les autorisations de projet

Vous pouvez contrôler qui reçoit la demande d’accès en ajustant les autorisations de contenu du projet. Si les autorisations de contenu sont :

- Verrouillées dans le projet : le propriétaire du projet reçoit la demande.
- Personnalisable : le propriétaire du classeur reçoit la demande.

Pour gérer l’accès au contenu à l’aide de projets, consultez [Utiliser des projets pour gérer l’accès au contenu](https://help.tableau.com/current/server-linux/fr-fr/projects.htm) et [Autorisations](https://help.tableau.com/current/server-linux/fr-fr/permissions.htm#lock-project-permissions).

Pour plus d’informations sur l’évaluation des règles d’autorisation, consultez [Autorisations](https://help.tableau.com/current/server-linux/fr-fr/permissions.htm#evaluate-permission-rules) : Évaluer les règles d’autorisation.

## Modifier les autorisations de projet

_Pour les administrateurs et les responsables de projet_

Les autorisations peuvent être définies au niveau du projet, tant pour le projet lui-même que pour tout contenu du projet. Par exemple, si les autorisations des classeurs sont configurées au niveau du projet, tous les classeurs publiés dans ce projet héritent de ces autorisations par défaut. Toutefois, les Creator peuvent choisir de modifier les autorisations pendant la publication, ou certains utilisateurs peuvent modifier les autorisations sur le contenu publié. Pour appliquer les autorisations établies au niveau du projet, les **autorisations de contenu** peuvent être verrouillées sur le projet. Pour plus d’informations, consultez [Verrouiller les autorisations de ressources](https://help.tableau.com/current/server-linux/fr-fr/permissions_projects.htm#LockProject).

Pour définir les autorisations au niveau du projet :

1. Accédez au projet
2. Ouvrez le menu Actions (...) et cliquez sur **Autorisations**. La boîte de dialogue des autorisations s’ouvre.

Cette boîte de dialogue comporte deux zones principales : les règles d’autorisation en haut et la grille des autorisations effectives en bas. Utilisez les onglets pour naviguer entre les types de contenu.

![Fenêtre des autorisations du projet avec la ligne Groupe en surbrillance.](/tableau/current/fr-fr/server-linux/fr-fr/Img/perms_projectwrkbkperms.png)

La grille des autorisations effectives s’affiche lorsqu’une ligne est sélectionnée en haut. Utilisez cette fonction pour vérifier les autorisations. Le survol d’un indicateur de fonctionnalité permet de savoir pourquoi la fonctionnalité est autorisée ou refusée pour cet utilisateur spécifique.

6. Pour modifier une règle d’autorisation existante, sélectionnez la règle et cliquez sur des fonctionnalités pour basculer entre autorisé/refusé/non spécifié.
7. Pour créer une nouvelle règle,
    1. Sélectionnez \+ Ajouter une règle groupe/utilisateur.
    2. Sélectionnez un groupe ou un utilisateur dans la liste déroulante. Une ligne est créée et vous permet de configurer la règle d’autorisation.
8. Dans la ligne correspondant à la règle d’autorisation
    1. Choisissez un modèle de rôle d’autorisation existant dans la liste déroulante de chaque onglet de type de contenu.
    
    ![Fenêtre des règles d’autorisation avec sélection de l’option Explorer dans le menu Modèle personnalisé.](/tableau/current/fr-fr/server-linux/fr-fr/Img/perms_projwkbk_templates.png)
    
    3. Ou créez une règle personnalisée en accédant à un onglet de type de contenu et en cliquant sur les fonctionnalités. Un clic définit la fonctionnalité sur **Autorisé**, deux clics sur **Refusé**, et un troisième clic efface la sélection **(Non spécifié**).
9. Une fois que vous avez terminé, cliquez sur **Enregistrer**.

## Modifier les autorisations de contenu

_Pour les administrateurs, les chefs de projet et les propriétaires de contenu_

Si les autorisations du projet sont personnalisables, les autorisations pour les différents éléments de contenu peuvent être modifiées.

> [!WARNING]
> 
> **Avertissement** : Tableau recommande de verrouiller les autorisations pour le projet. Ces étapes ne s’appliquent qu’au contenu des projets pour lesquels les autorisations sont personnalisables.

### Définir des autorisations sur le contenu

1. Accéder au contenu (classeur, source de données, flux, type de données)
2. Ouvrez le menu Actions (...) et cliquez sur **Autorisations**. La boîte de dialogue des autorisations s’ouvre.

Cette boîte de dialogue comporte deux zones principales : les règles d’autorisation en haut et la grille des autorisations effectives en bas.

![Table des autorisations des utilisateurs et des rôles sur le site.](/tableau/current/fr-fr/server-linux/fr-fr/Img/perms_workbook_siteroles.png)

La grille des autorisations effectives s’affiche lorsqu’une ligne est sélectionnée en haut. Utilisez cette fonction pour vérifier les autorisations. Le survol d’une case de fonctionnalité permet de savoir pourquoi la fonctionnalité est autorisée ou refusée pour cet utilisateur spécifique.

6. Pour modifier une règle d’autorisation existante, ouvrez le menu Actions (...) pour cette ligne et cliquez sur **Modifier**.
7. Pour créer une nouvelle règle,
    1. Sélectionnez \+ Ajouter une règle d’utilisateur ou de groupe.
    2. Si nécessaire, utilisez la liste déroulante à droite pour passer d’un groupe à l’autre et d’un utilisateur à l’autre.
    3. Sélectionnez un groupe ou un utilisateur dans la liste déroulante. Une ligne est créée et vous permet de configurer la règle d’autorisation.
8. Dans la ligne correspondant à la règle d’autorisation, choisissez un modèle d’autorisation existant dans la liste déroulante ou créez une règle personnalisée en cliquant sur les fonctionnalités.

Un clic définit la fonctionnalité sur **Autorisé**, deux clics sur **Refusé**, et un troisième clic efface la sélection **(Non spécifié**).

10. Une fois que vous avez terminé, cliquez sur **Enregistrer**.

### Définir les autorisations pour une vue

Dans certaines situations, il peut être utile de spécifier des autorisations pour une vue indépendamment du classeur qui la contient. Pour définir des autorisations sur une vue publiée, accédez jusqu’à la vue dans un classeur publié et suivez les étapes ci-dessus.

> [!WARNING]
> 
> **Avertissement** : bien qu’il soit possible de définir des autorisations au niveau de la vue dans un classeur, nous recommandons vivement de gérer les autorisations au niveau du projet (ou du classeur) autant que possible. Pour que les vues puissent hériter des autorisations, le projet doit être verrouillé ou le classeur doit être publié avec l’option **Afficher les feuilles sous forme d’onglets**. Voir [Autoriser les utilisateurs de site à demander l’accès au contenu](#sheettabs) pour plus d’informations,