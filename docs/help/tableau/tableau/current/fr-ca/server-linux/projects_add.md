---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c5dccb390ea7a1da57092e81e79f5a0cd06c54493d90931440b1a3b2b4d9bf0b
title: Ajouter des projets et déplacer un contenu vers des projets
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/projects_add.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/projects_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 860b1359b31605c5a9fc6795e32f3876cf2a72ad00ddcdf707a297b098cd337f
description: Add top-level and nested projects and move content between them.
---
[Passer au contenu principal](#main-content)

# Ajouter des projets et déplacer un contenu vers des projets

Le contenu Tableau (tel que les classeurs ou les sources de données) doit se trouver dans un projet. À partir de Tableau Server 2022.3 et Tableau Cloud octobre 2022, si la gestion des données est sous licence et que le catalogue est activé, les ressources externes (telles que les bases de données et les tables) peuvent également se trouver dans des projets. Les administrateurs de serveur et de site peuvent ajouter ou supprimer des projets de niveau supérieur sur un site, et déplacer un contenu publié d’un projet vers un autre. Les responsables de projet dotés des rôles sur le site appropriés peuvent ajouter ou supprimer des projets enfants et déplacer le contenu entre des projets pour lesquels ils disposent d’un accès de responsable de projet.

Cet article décrit les étapes de création et de déplacement des projets. Nous vous recommandons de vous familiariser avec le contenu associé suivant :

- Pour en savoir plus sur les projets, et quand ou pourquoi les utiliser, consultez [Utiliser des projets pour gérer l’accès au contenu](https://help.tableau.com/current/server-linux/fr-ca/projects.htm).
- Avant de créer des hiérarchies de projets, familiarisez-vous avec les [Autorisations](https://help.tableau.com/current/server-linux/fr-ca/permissions.htm#projectpermissions).
- Pour connaître les rôles sur le site spécifiques autorisant un accès complet de responsable de projet, consultez [Administration au niveau des projets](https://help.tableau.com/current/server-linux/fr-ca/projects.htm#project-admin).

## Ajouter un projet de niveau supérieur ou un projet enfant (imbriqué)

1. Pendant que vous êtes connecté à Tableau Server en tant qu’administrateur ou responsable de projet, sélectionnez Explorer puis effectuez l’une des opérations suivantes :
    
    - Sélectionnez Nouveau > Projet pour créer un nouveau projet de niveau supérieur (seuls les administrateurs sont autorisés à le faire).
    - Accédez au projet dans lequel vous souhaitez créer un sous-projet et ouvrez-le, puis sélectionnez Nouveau > Projet. Si vous ne savez pas où trouver le projet enfant, sélectionnez Tous les projets dans le menu déroulant à côté de Explorer ou utilisez les filtres en haut à droite.
2. Entrez un nom et une description pour le projet, puis cliquez sur Créer.
    
    ![Boîte de dialogue Nouveau projet avec des champs pour un nom et une description de projet.](/tableau/current/fr-ca/server-linux/fr-ca/Img/projects_new1.png)
    
    Vous pouvez inclure des mises en forme et des hyperliens dans la description du projet. Sélectionnez **Afficher les conseils de mise en forme** pour la syntaxe. Vous pouvez également [Ajouter une image de projet](https://help.tableau.com/current/server-linux/fr-ca/custom_projectimage.htm).
    
    Lorsque vous saisissez une description de projet, incluez un espace entre les lettres majuscules et les parenthèses pour afficher le contenu qui s’y trouve, par exemple, « PROJET (a) ». Si cet espace est omis, des problèmes d’affichage surviennent dans la description du projet.
    
    **Remarque :** pour modifier une description de projet ultérieurement, sélectionnez-la pour l’ouvrir, accédez à l’icône d’information à côté de son nom, puis cliquez sur **Modifier**.

## Utiliser l’arborescence du projet pour parcourir les projets

Par défaut, le volet Explorer affiche une arborescence du projet pour vous aider à parcourir facilement vos projets. Vous pouvez utiliser l’arborescence du projet pour rechercher des sous-projets dans un dossier de projet. Vous pouvez également utiliser l’arborescence du projet pour rechercher des projets.  

![L’arborescence du projet dans le volet Explorer de Tableau Cloud.](/tableau/current/fr-ca/server-linux/fr-ca/Img/Cloud_ProjectTree.png)  

Vous pouvez masquer et afficher l’arborescence du projet en cliquant sur l’icône de l’arborescence du projet située dans le volet Explorer.  
  
![L’icône de l’arborescence du projet dans le volet Explorer de Tableau Cloud.](/tableau/current/fr-ca/server-linux/fr-ca/Img/Cloud_ProjectTreeIcon.png)  

> [!TIP]
> 
> **Remarque :** Pour vous assurer que l’arborescence du projet soit visible, conservez une largeur de fenêtre de navigateur d’au moins 1 441 px sur la page Explorer. Une fenêtre plus étroite (1 440 px ou moins) ou un affichage de résolution inférieure masquera l’arborescence du projet.

## Déplacer une ressource vers un autre projet

1. Dans la section Explorer, sélectionnez la ressource que vous voulez déplacer. Vous pouvez utiliser les filtres en haut à droite pour effectuer une recherche ou naviguer dans la hiérarchie du projet.
2. Dans le menu Actions(…) du classeur, sélectionnez Déplacer.
3. Sélectionnez le nouveau projet pour le classeur, puis cliquez sur Déplacer le contenu.
    
    ![](/tableau/current/fr-ca/server-linux/fr-ca/Img/projects_move_project.png)
    
    Le déplacement d’un projet entraîne le déplacement de tout son contenu, y compris les projets enfants et leurs ressources.

### Incidence du déplacement de projets sur les autorisations

Lorsque vous déplacez un projet, les autorisations du responsable de projet s’adaptent au nouvel environnement du projet.

- Lorsque la hiérarchie du projet cible est **verrouillé**, les précédentes autorisations du responsable de projet sont supprimées, et les nouvelles autorisations de responsable de projet sont accordées en fonction de celles définies au niveau supérieur de la hiérarchie cible.
- Lorsque la hiérarchie du projet cible est **déverrouillée**, les autorisations de responsable de projet implicitement accordées auparavant sont supprimées, les autorisations de responsable de projet. explicitement définies sont conservées, et les nouvelles autorisations de responsable de projet sont accordées en fonction de celles définies au niveau supérieur de la hiérarchie cible.

Le déplacement d’un projet et de ressources peut avoir une incidence sur les autorisations. Pour plus d’information, consultez [Autorisations](https://help.tableau.com/current/server-linux/fr-ca/permissions.htm#moveproject).

## Supprimer un projet

Lorsque vous supprimez un projet, tout le contenu Tableau du projet est également supprimé. Pour supprimer un projet mais pas son contenu, déplacez le contenu vers un autre projet, puis supprimez le projet.

Les ressources externes, telles que les bases de données et les tables, ne sont pas supprimées, mais sont déplacées vers le projet par défaut des ressources externes. (Dans Tableau Server 2022.3 et versions antérieures, les ressources se trouvent dans Ressource externes.)

**Important**

- Vous ne pouvez pas annuler la suppression d’un projet.
- La suppression d’un projet supprime tout son contenu Tableau, y compris les projets enfants et leur contenu, mais pas les ressources externes.
- Vous ne pouvez pas supprimer le projet par défaut ou le projet par défaut des ressources externes.

Pour supprimer un projet :

1. Dans la section Explorer, trouvez le projet que vous voulez supprimer. Si vous ne savez pas où trouver le projet, sélectionnez Tous les projets dans le menu déroulant à côté de Explorer ou utilisez les filtres en haut à droite.
2. Dans le menu Actions (…) du projet, sélectionnez Supprimer.
3. Confirmez que vous souhaitez supprimer le projet.

## Conditions requises pour déplacer des ressources

Le déplacement d’une ressource revient en fait à le supprimer d’un projet et à le publier dans un autre. Pour les non-administrateurs, les autorisations nécessaires pour le projet source sont différentes de celles nécessaires sur le projet cible.

### Rôle sur le site requis

Pour déplacer des ressources, les utilisateurs doivent posséder l’un des rôles sur le site suivants :

- Administrateur de serveur (Tableau Server uniquement)
- Administrateur de site - Creator ou Administrateur de site - Explorer
- Creator ou Explorer (peut publier)

Les utilisateurs dotés du rôle sur le site Administrateur de serveur ou Administrateur de site n’ont pas besoin d’autres fonctionnalités.

### Autorisations requises pour le projet _vers_ lequel les utilisateurs déplacent un contenu

Les non-administrateurs doivent disposer de la capacité d’autorisation Publier pour le projet de destination.

### Autorisations requises pour le projet _depuis_ lequel les utilisateurs déplacent un contenu

Les utilisateurs non-administrateurs doivent :

- Être le propriétaire du projet, le responsable du projet ou le propriétaire du contenu du projet original
    
    OU
- Disposer de l’autorisation Déplacer pour le contenu (ou, pour les sources de données, être le propriétaire de la source de données). Lors du déplacement d’une base de données avec ses tables, l’utilisateur doit disposer de l’autorisation Déplacer pour la base de données _et_ ses tables.

Pour plus d’information sur le déplacement de ressources, consultez [Déplacer le contenu](https://help.tableau.com/current/server-linux/fr-ca/permissions.htm#MoveContent).