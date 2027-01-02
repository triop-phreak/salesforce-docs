---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 63f2c1618fcca8d05cb1f8bf60dfa09c1edd64a7af47f1ba19e199bfea4d490b
title: Créer des actions de mise en surbrillance avancées
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/pro/desktop/actions_highlight_advanced.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/fr-ca/actions_highlight_advanced.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 22cfec9c846f5ac132490407768c1ee2a9c859891f4dbad7358292efd1abab0d
description: Create advanced highlight actions specifying source sheets, target sheets, and matching fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Créer des actions de mise en surbrillance avancées

Vous pouvez définir des actions de mise en surbrillance plus avancées à l’aide de la boîte de dialogue Actions. Vous pouvez spécifier ici les feuilles source et cible, ainsi que les champs que vous souhaitez utiliser pour la mise en surbrillance. Pour créer une action de mise en surbrillance, procédez comme suit.

1. Sur une feuille de calcul, sélectionnez Feuille de calcul > Actions. À partir d’un tableau de bord, sélectionnez Tableau de bord > Actions.
2. Dans la boîte de dialogue Actions, cliquez sur le bouton Ajouter une action, puis sélectionnez Mettre en surbrillance.
    
    ![Option permettant l’ajout d’une action du surligneur.](/tableau/next/fr-ca/pro/desktop/fr-ca/Img/highlightaction4.png)
3. Donnez un nom à l’action afin de l’identifier dans la boîte de dialogue Actions. Essayez de choisir un nom descriptif, par exemple _Sélection des produits expédiés par camion de livraison_. Vous pouvez sélectionner des variables dans une liste déroulante et les utiliser dans le nom. Elles seront ensuite remplacées par les valeurs du champ sélectionné.
4. Utilisez la liste déroulante pour sélectionner la feuille source ou la source de données. Si vous sélectionnez une source de données ou une feuille de tableau de bord, vous pouvez également sélectionner des feuilles individuelles.
    
    ![Une boîte de dialogue affiche des options pour ajouter une action de mise en surbrillance.](/tableau/next/fr-ca/pro/desktop/fr-ca/Img/highlightaction6.png)
5. Choisissez comment déclencher l’action. Vous pouvez choisir l’une des options suivantes :
    
    - Survoler - Positionnez le curseur sur un repère de la vue pour exécuter l’action. Cette option fonctionne bien pour les actions de mise en surbrillance et de filtre dans un tableau de bord.
    - Sélectionner - Cliquez sur un repère de la vue pour exécuter l’action. Cette option fonctionne bien pour tous les types d’actions.
    - Menu - Cliquez avec le bouton droit de la souris (Contrôle+clic sur Mac) sur un repère sélectionné de la vue, puis choisissez une option dans le menu contextuel. Cette option fonctionne bien pour les actions de filtre et d’URL.
6. Sélectionnez une feuille cible. Si vous sélectionnez un tableau de bord, vous pouvez également sélectionner des feuilles individuelles du tableau de bord.
    
    ![Les feuilles cibles peuvent être mises en surbrillance.](/tableau/next/fr-ca/pro/desktop/fr-ca/Img/highlightaction8.png)
7. Sélectionnez les champs que vous souhaitez utiliser pour la mise en surbrillance. Choisissez l’une des options suivantes :
    
    - Tous les champs - Les repères de la feuille cible sont mis en surbrillance lorsqu’ils correspondent aux repères sélectionnés dans la feuille source. Tous les champs sont pris en compte lors de la détermination d’une correspondance.
    - Dates et heures \- Les repères de la feuille cible sont mis en surbrillance lorsque leurs dates et heures correspondent à celles des repères sélectionnés dans la feuille source. Les feuilles de calcul source et cible peuvent uniquement avoir un seul champ de date chacune, cependant les champs de date peuvent avoir des noms différents.
    - Champs sélectionnés - Les repères de la feuille cible sont mis en surbrillance en fonction des champs sélectionnés. Par exemple, une mise en surbrillance à l’aide du champ Ship Mode entraîne une action de mise en surbrillance de tous les repères de la feuille cible ayant le même mode d’expédition que le repère sélectionné dans la feuille source.
8. Lorsque vous avez terminé, cliquez sur OK à deux reprises pour fermer toutes les boîtes de dialogue et revenir à la vue.

## Voir également

[Actions de mise en surbrillance](https://help.tableau.com/v0.0/pro/desktop/fr-ca/actions_highlight.htm)

[Mettre en surbrillance des points de données en contexte](https://help.tableau.com/v0.0/pro/desktop/fr-ca/actions_highlight_highlighter.htm)