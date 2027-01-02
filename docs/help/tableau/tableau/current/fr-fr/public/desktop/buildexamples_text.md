---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 96177bc92bb21c7f65cc9b399ce5571c2e2c475a097d47bb47e8c7c1438e8e2d
title: Créer un tableau de texte
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/buildexamples_text.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/buildexamples_text.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b13cf8c882ed58551ac740510955e166a49035a2cdaf088cbc2f3c4590dc19d
description: Build a text table (cross-tab) by placing dimensions on shelves and a measure on Text.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer un tableau de texte

Pour créer un tableau de texte (appelé aussi tableau croisé ou tableau croisé dynamique) dans Tableau, placez une dimension sur l’étagère Lignes et une autre sur l’étagère Colonnes. Pour terminer la vue, faites glisser une ou plusieurs mesures vers Texte sur la fiche Repères.

Un tableau de texte utilise le type de repère de texte. Tableau utilise automatiquement ce type de repère si la vue est créée uniquement à l’aide de dimensions (à condition que le type de repère soit défini sur Automatique). Pour plus d’informations sur le type de repère Texte, consultez [Repère Texte](https://help.tableau.com/current/public/desktop/fr-fr/viewparts_marks_marktypes.htm#TextMark).

## Créer un tableau de texte avec des valeurs brutes

Pour créer un tableau de texte qui affiche les ventes cumulées par année et par catégorie, procédez comme suit :

1. Connectez-vous à la source de données **Exemple - Hypermarché** (si nécessaire, vous pouvez la télécharger à partir de la [page d'échantillons de données Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Faites glisser la dimension Date de commande vers Colonnes.
    
    Tableau agrège les données par année et crée des en-têtes de colonnes.
3. Faites glisser la dimension Sous-catégorie vers Lignes.
    
    Tableau crée des en-têtes de lignes. La présence de colonnes et de lignes avec en-têtes indique qu’il existe maintenant une structure de table valide. Pour plus d’informations sur la modification de la structure des en-têtes de ligne et de colonne, voir [Définir la structure de la table](https://help.tableau.com/current/public/desktop/fr-fr/formatting_tableoptions.htm).
    
    Vous pouvez maintenant ajouter une mesure à la vue pour voir les données réelles.
4. Faites glisser la mesure Ventes vers Texte sur la fiche Repères.
    
    Tableau agrège la mesure sous forme de somme.
    
    ![Une table des ventes pour chaque sous-catégorie de 2011 à 2014.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/text_3.png)
    
    Tableau utilise du texte en tant que type de repère. Chaque cellule de la table affiche la somme des ventes d’une année et d’une sous-catégorie en particulier. Nous observons que les sous-catégories Chaises et Téléphones représentent les ventes les plus élevées tous les ans.
5. Faites glisser la dimension Région vers Lignes et déposez-la à gauche de Sous-catégorie. Un petit triangle apparaît pour indiquer que le nouveau champ sera inséré à gauche du champ existant.
    
    ![La table détaille les ventes par sous-catégorie pour 2011 et 2012.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/text_8.png)
    
    La vue répartit alors les ventes par région, en plus de le faire par année et par sous-catégorie. Les régions sont répertoriées par ordre alphabétique.
    
    ![Une table présentant les données de vente par région et sous-catégorie de 2011 à 2014.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/text_9.png)
    
    Vous pouvez déposer Region à droite de Sub-Category pour organiser la vue d’abord par sous-catégorie, et ensuite par région.
    
    ![Table des ventes de fournitures de bureau par sous-catégorie et par région de 2011 à 2014.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/text_12.png)

## Transformer les valeurs en pourcentages

1. Pour créer un calcul de table afin d’afficher les pourcentages, cliquez avec le bouton droit (Contrôle-clic sur Mac) sur le champ SUM(Sales) de la fiche Repères, puis sélectionnez Ajouter un calcul de table.
    
    ![Un menu déroulant avec des options pour mettre en forme, filtrer ou modifier un calcul de table.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/text_11.png)
2. Dans la boîte de dialogue Calcul de table, définissez Type de calcul sur Pourcentage du total.
    
    Les options disponibles dans la boîte de dialogue dépendent du type de calcul que vous choisissez. Pour plus d’informations sur les calculs de table, voir [Transformer des valeurs avec des calculs de table](https://help.tableau.com/current/public/desktop/fr-fr/calculations_tablecalculations.htm).
    
    ![Un menu de calcul de table permettant de calculer le pourcentage des ventes totales.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/text_13.png)
3. Pour la définition du calcul, sélectionnez Volet (Bas), puis cliquez sur OK pour fermer la boîte de dialogue Calcul de table.
    
    Observez maintenant les pourcentages calculés dans chaque région, pour chaque année, au sein de chaque sous-catégorie. Les nombres figurant dans chaque volet (la zone en surbrillance) totalisent 100 %.
    
    ![Une table qui affiche la somme des ventes par sous-catégorie pour chaque année de 2020 à 2022.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/text_14.png)
    
    L'option Volet (vertical) est le choix pertinent, car il précise que le calcul doit être réalisé verticalement au sein de chaque volet de la table, ou par année.
    
    La table comprenant deux dimensions verticales, la fonction Table (verticale) aurait calculé le pourcentage du total de haut en bas pour la table toute entière, ignorant la dimension Sous-catégorie :
    
    ![](/tableau/current/fr-fr/public/desktop/fr-fr/Img/text_14_tabledown.png "Un calcul de table affichant l'option Table (verticale)")
    
    L'option Volet calculerait à l’horizontale dans le volet, en calculant sur les années :
    
    ![](/tableau/current/fr-fr/public/desktop/fr-fr/Img/text_14_pane.png "Un calcul de table affichant l'option Volet")