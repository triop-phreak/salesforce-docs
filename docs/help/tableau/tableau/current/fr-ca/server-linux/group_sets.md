---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 81611166757fdfc60199558fb1a406ce6dd263850d7ce6e19906e96ec012e98d
title: Utiliser des ensembles de groupes
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/group_sets.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/group_sets.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d39dac2c1a8893ef5d6868e80850cf3d0857683d8519c1c593517b97743d1675
description: Create and use group sets to apply granular, group-dependent content permissions.
---
[Passer au contenu principal](#main-content)

# Utiliser des ensembles de groupes

À compter de Tableau Serveur 2024.2, vous pouvez créer un conteneur pour vos groupes à l’aide d’ensembles de groupes. Un ensemble de groupes peut contenir un ou plusieurs groupes et être utilisé pour appliquer des règles plus granulaires pour les autorisations de contenu qui dépendent de l’ensemble de groupes. Lors de l’activation de fonctionnalités basées sur un ensemble de groupes, les utilisateurs des groupes appartenant à l’ensemble de groupes doivent être membres de tous les groupes pour que la fonctionnalité soit évaluée. De cette façon, les ensembles de groupes appliquent la logique ET.

**Avantages des ensembles de groupes :**

- Vous pouvez combiner des groupes synchronisés avec des groupes locaux dans les règles d’autorisation pour activer des scénarios de contrôle d’accès plus dynamiques.
- Utiliser la logique ET pour les groupes dans les règles d’autorisation, ce qui peut simplifier le contrôle d’accès dans certains scénarios

**Remarques :**

- Les règles d’autorisation des ensembles de groupes sont évaluées après les règles d’utilisateur et les règles de groupe. Pour plus d’informations sur ces règles, consultez la section [Évaluer les règles d’autorisation](https://help.tableau.com/current/server-linux/fr-ca/permission_effective.htm#EvaluatePermRules).
- Les ensembles de groupes ne peuvent être créés que par les administrateurs de serveur.
- Les ensembles de groupes ne doivent pas être utilisés comme un groupe de groupes.

## Activer les ensembles de groupes

Avant de pouvoir utiliser les ensembles de groupes pour les autorisations, les paramètres des ensembles de groupes doivent être activés.

1. Connectez-vous à Tableau Server en tant qu’administrateur de serveur.
2. Accédez à la page Paramètres.
3. Dans la section Ensembles de groupes, cochez la case Autoriser les ensembles de groupes.
    
    ![](/tableau/current/fr-ca/server-linux/fr-ca/Img/abac_groupset_setting.png)

Après avoir activé les ensembles de groupes, une page dédiée aux ensembles de groupes s’affiche dans le volet de navigation.

## Créer des ensembles de groupes

Pour créer un ensemble de groupes, accédez à la page Ensembles de groupes et créez un ensemble de groupes comme vous le feriez pour un groupe.

1. Connectez-vous à Tableau Server en tant qu’administrateur de serveur.
2. Accédez à la page Ensembles de groupes et cliquez sur le bouton Nouveaux ensembles de groupes.
3. Entrez un nom pour l’ensemble de groupes, puis cliquez sur Créer.
    
    ![](/tableau/current/fr-ca/server-linux/fr-ca/Img/abac_groupset_create.png)
4. Dans la table Ensembles de groupes, cliquez sur le nom de l’ensemble de groupes que vous venez de créer, puis cliquez sur le bouton Ajouter des groupes.
5. Dans la liste des groupes disponibles, sélectionnez les groupes que vous souhaitez ajouter à l’ensemble de groupes et cliquez sur le bouton Ajouter.
    
    ![](/tableau/current/fr-ca/server-linux/fr-ca/Img/abac_groupset_add_groups.png)

## Définir des autorisations sur les ensembles de groupes

Pour utiliser des ensembles de groupes, ajoutez ou modifiez, en tant qu’administrateur de site, responsable de projet ou propriétaire de contenu, les autorisations du contenu pour utiliser l’ensemble de groupes.

Par exemple, supposons que vous soyez le propriétaire du classeur « Batteurs ». Pour appliquer des autorisations en fonction de l’ensemble de groupes, procédez comme suit :

1. Accédez au classeur et sélectionnez Autorisations dans le menu Actions.
2. Dans la boîte de dialogue Autorisations, cliquez sur le bouton Ajouter une règle de groupe/d’utilisateur et procédez comme suit :
    1. Dans la zone de texte, entrez le nom de l’ensemble de groupes, par exemple « Tous les entrepreneurs. »
    2. Sélectionnez les fonctionnalités souhaitées dans le modèle.
    3. Cliquez sur Enregistrer.
        
        ![](/tableau/current/fr-ca/server-linux/fr-ca/Img/abac_groupset_permissions.png)

Lorsque les autorisations sont appliquées à l’aide du modèle d’ensemble de groupes, vous créez des autorisations qui affectent les utilisateurs membres de _tous_ les groupes de l’ensemble de groupes.

Par exemple, vous pouvez restreindre l’accès à différentes vues du classeur en fonction de l’appartenance d’un utilisateur à un groupe régional. Supposons que vous ayez des utilisateurs qui sont des sous-traitants, des gestionnaires contractuels, des employés à temps plein et des gestionnaires à temps plein qui accèdent à ces vues du classeur.

Groupes disposant d’autorisations par défaut pour consulter le classeur : Tous, Nord, Sud, Est, Ouest, Temps plein et Gestionnaires.

- Pour la vue détaillée Zone géographique Nord :
    
    - les autorisations sont basées sur l’ensemble de groupes : Zone géographique Nord
    - Groupes de l’ensemble de groupes : Temps plein, Nord
    
    Résultat : Seuls les employés à temps plein et les gestionnaires à temps plein du nord peuvent visualiser les données dans la vue détaillée Zone géographique Nord.
- Pour la vue détaillée Toutes les zones géographiques :
    
    - l’ensemble de groupes est appelé Gestionnaires
    - Groupes de l’ensemble de groupes : Tous, Gestionnaires
    
    Résultat : Seuls les gestionnaires contractuels et les gestionnaires à temps plein peuvent visualiser les données dans la vue détaillée Toutes les zones géographiques.

Pour plus d’informations sur les autorisations, consultez [Configurer des projets, des groupes, des ensembles de groupes et des autorisations pour le libre-service géré](https://help.tableau.com/current/server-linux/fr-ca/projects_data_gov.htm).