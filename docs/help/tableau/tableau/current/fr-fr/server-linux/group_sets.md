---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d989122403f17e59b4b81033ae2b74fe847b66bf1a5c3befb59acb02ed2df9ba
title: Utilisation des ensembles de groupes
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/group_sets.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/group_sets.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1b2d66eddbbb321a62b338d1b84db8d1c239961771e360499bb0a825bd2fef1d
description: Create and use group sets to apply granular, group-dependent content permissions.
---
[Passer au contenu principal](#main-content)

# Utilisation des ensembles de groupes

Depuis Tableau Server 2024.2, vous pouvez créer un conteneur pour vos groupes à l’aide d’ensembles de groupes. Un ensemble de groupes peut contenir un ou plusieurs groupes et servir à appliquer des règles plus granulaires pour les autorisations de contenu qui dépendent de l’ensemble de groupes. Lors de l’activation de fonctionnalités basées sur un ensemble de groupes, les utilisateurs des groupes appartenant à l’ensemble de groupes doivent être membres de tous les groupes pour pouvoir utiliser la fonctionnalité. De cette manière, les ensembles de groupes appliquent la logique AND.

**Avantages des ensembles de groupe :**

- Vous pouvez combiner et associer des groupes synchronisés avec des groupes locaux dans les règles d’autorisation afin d’activer des scénarios de contrôle d’accès plus dynamiques.
- Utilisez la logique AND pour les groupes dans les règles d’autorisation, ce qui peut simplifier le contrôle d’accès dans certains cas.

**Remarques :**

- Les règles d’autorisation des ensembles de groupes sont évaluées après les règles d’utilisateur et de groupe. Pour plus d’informations sur ces règles, consultez [Évaluer les règles d’autorisation](https://help.tableau.com/current/server-linux/fr-fr/permission_effective.htm#EvaluatePermRules).
- Les ensembles de groupes ne peuvent être créés que par des administrateurs de serveur .
- Les ensembles de groupes ne doivent pas être utilisés comme un groupe de groupes.

## Activer les ensembles de groupes

Avant que les ensembles de groupes puissent être utilisés pour les autorisations, les paramètres des ensembles de groupes doivent être activés.

1. Connectez-vous à Tableau Server en tant qu’administrateur de serveur.
2. Accédez à la page Paramètres.
3. Dans la section Ensembles de groupes, cochez la case Autoriser les ensembles de groupes.
    
    ![](/tableau/current/fr-fr/server-linux/fr-fr/Img/abac_groupset_setting.png)

Une fois que vous avez activé les ensembles de groupes, une page Ensembles de groupes dédiée s’affiche dans le volet de navigation.

## Créer des ensembles de groupes

Pour créer un ensemble de groupes, accédez à la page Ensembles de groupes et créez un ensemble de groupes comme vous le feriez pour un groupe.

1. Connectez-vous à Tableau Server en tant qu’administrateur de serveur.
2. Accédez à la page Ensembles de groupes et cliquez sur le bouton Nouvel ensemble de groupes.
3. Entrez un nom pour le groupe et cliquez sur Créer.
    
    ![](/tableau/current/fr-fr/server-linux/fr-fr/Img/abac_groupset_create.png)
4. Dans le tableau Ensembles de groupes, cliquez sur le nom de l’ensemble de groupes que vous venez de créer, puis cliquez sur le bouton Ajouter des groupes.
5. Dans la liste des groupes disponibles, sélectionnez les groupes que vous souhaitez ajouter à l’ensemble de groupes et cliquez sur le bouton Ajouter.
    
    ![](/tableau/current/fr-fr/server-linux/fr-fr/Img/abac_groupset_add_groups.png)

## Définir des autorisations sur des ensembles de groupes

Pour utiliser des ensembles de groupes, en tant qu’administrateur de site, responsable de projet ou propriétaire de contenu, ajoutez ou modifiez les autorisations du contenu pour utiliser l’ensemble de groupes.

Par exemple, supposons que vous soyez propriétaire du classeur « Batters ». Pour appliquer des autorisations basées sur l’ensemble de groupes, procédez comme suit :

1. Accédez au classeur et sélectionnez Autorisations dans le menu Actions.
2. Dans la boîte de dialogue Autorisations, cliquez sur le bouton Ajouter une règle groupe/utilisateur et procédez comme suit :
    1. Dans la zone de texte, saisissez le nom du groupe, par exemple « All Contractors ».
    2. Sélectionnez les fonctionnalités souhaitées dans le modèle.
    3. Cliquez sur Enregistrer.
        
        ![](/tableau/current/fr-fr/server-linux/fr-fr/Img/abac_groupset_permissions.png)

Lorsque les autorisations sont appliquées à l’aide du modèle d’ensemble de groupes, vous créez des autorisations qui affectent les utilisateurs membres de _tous_ les groupes dans l’ensemble de groupes.

Par exemple, vous pouvez restreindre l’accès à différentes vues du classeur selon le groupe régional auquel un utilisateur est affilié. Supposons que vous ayez des utilisateurs qui sont des sous-traitants, des managers de sous-traitants, des employés à temps plein et des managers à temps plein accédant à ces vues de classeur.

Groupes disposant d’autorisations par défaut pour afficher le classeur : Tous, Nord, Sud, Est, Ouest, Temps plein et Managers.

- Pour la vue détaillée Région Nord :
    
    - Les autorisations sont basées sur le groupe défini : Région Nord
    - Groupes dans l’ensemble de groupes : Temps plein, Nord
    
    Résultat : seuls les employés à temps plein et les managers à temps plein du groupe Nord peuvent voir les données de la vue détaillée Région Nord.
- Pour la vue détaillée Toutes les régions :
    
    - L’ensemble de groupes s’appelle Managers
    - Groupes dans l’ensemble de groupes : Tous, Managers
    
    Résultat : seuls les managers de sous-traitants et les managers à temps plein peuvent voir les données de la vue détaillée Toutes les régions.

Pour plus d’informations sur les autorisations, consultez [Configurer les projets, les groupes, les ensembles de groupes et les autorisations pour le libre-service géré](https://help.tableau.com/current/server-linux/fr-fr/projects_data_gov.htm).