---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 823e90e61e380ff4009863474fa69d9b06da926fc08584c2fd0222f7ada7a7c5
title: Créer des actions de surlignage avancées
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/actions_highlight_advanced.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/actions_highlight_advanced.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d1be33a3cb1f8a7159fa46db85b2d42b627592de4364a9f972d0ed3602290d28
description: Create advanced highlight actions specifying source sheets, target sheets, and matching fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Créer des actions de surlignage avancées

Vous pouvez définir des actions de surlignage plus avancées à l’aide de la boîte de dialogue Actions. Vous pouvez spécifier ici les feuilles source et cible, ainsi que les champs que vous souhaitez utiliser pour le surlignage. Pour créer une action de surlignage, procédez comme suit.

1. Sur une feuille de calcul, sélectionnez Feuille de calcul > Actions. À partir d’un tableau de bord, sélectionnez Tableau de bord > Actions.
2. Dans la boîte de dialogue Actions, cliquez sur le bouton Ajouter une action, puis sélectionnez Surligner.
    
    ![Possibilité d'ajouter une action de surligneur.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/highlightaction4.png)
3. Donnez un nom à l’action afin de l’identifier dans la boîte de dialogue Actions. Essayez de choisir un nom descriptif, par exemple _Sélection des produits expédiés par camion de livraison_. Vous pouvez sélectionner des variables dans une liste déroulante et les utiliser dans le nom. Elles seront ensuite remplacées par les valeurs du champ sélectionné.
4. Utilisez la liste déroulante pour sélectionner la feuille source ou la source de données. Si vous sélectionnez une source de données ou une feuille de tableau de bord, vous pouvez également sélectionner des feuilles individuelles.
    
    ![Une boîte de dialogue affiche des options pour ajouter une action de surlignage.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/highlightaction6.png)
5. Choisissez comment déclencher l’action. Vous pouvez choisir l’une des options suivantes :
    
    - Pointer - Positionnez le curseur sur un repère de la vue pour exécuter l’action. Cette option fonctionne bien pour les actions de filtre et de sélection dans un tableau de bord.
    - Sélectionner - Cliquez sur un repère de la vue pour exécuter l’action. Cette option fonctionne bien pour tous les types d’actions.
    - Menu - Cliquez avec le bouton droit de la souris (Contrôle+clic sur Mac) sur un repère sélectionné de la vue, puis choisissez une option dans le menu contextuel. Cette option fonctionne bien pour les actions de filtre et d’URL.
6. Sélectionnez une feuille cible. Si vous sélectionnez un tableau de bord, vous pouvez également sélectionner des feuilles individuelles du tableau de bord.
    
    ![Des fiches cibles sont disponibles pour le surlignage.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/highlightaction8.png)
7. Sélectionnez les champs que vous souhaitez utiliser pour la sélection. Choisissez l’une des options suivantes :
    
    - Tous les champs - Les repères de la feuille cible sont surlignés lorsqu’ils correspondent aux repères sélectionnés dans la feuille source. Tous les champs sont pris en compte lors de la détermination d’une correspondance.
    - Dates et heures \- Les repères de la feuille cible sont surlignés lorsque leurs dates et heures correspondent à celles des repères sélectionnés dans la feuille source. Les feuilles de calcul source et cible peuvent uniquement avoir un seul champ de date chacune, cependant les champs de date peuvent avoir des noms différents.
    - Champs sélectionnés - Les repères de la feuille cible sont surlignés en fonction des champs sélectionnés. Par exemple, une sélection à l’aide du champ Ship Mode entraîne une action de sélection de tous les repères de la feuille cible ayant le même mode d’expédition que le repère sélectionné dans la feuille source.
8. Lorsque vous avez terminé, cliquez sur OK à deux reprises pour fermer toutes les boîtes de dialogue et revenir à la vue.

## Consultez également

[Actions de surlignage](https://help.tableau.com/current/public/desktop/fr-fr/actions_highlight.htm)

[Surligner des points de données en contexte](https://help.tableau.com/current/public/desktop/fr-fr/actions_highlight_highlighter.htm)