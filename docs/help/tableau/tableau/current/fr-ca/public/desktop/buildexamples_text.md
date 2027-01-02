---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 382caeedfa2f17e7e1b0525df62b5d72dcd73f1d115cb38a95b1c2cb0d05f1a7
title: Créer un tableau de texte
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/buildexamples_text.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/buildexamples_text.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 77be9428f323ff50c64d38e2f396a44f4d7daabb684d9d154de37998de288930
description: Build a text table (cross-tab) by placing dimensions on shelves and a measure on Text.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer un tableau de texte

Pour créer un tableau de texte (appelé aussi tableau croisé ou tableau croisé dynamique) dans Tableau, placez une dimension sur l’étagère Lignes et une autre sur l’étagère colonnes. Pour terminer la vue, faites glisser une ou plusieurs mesures vers Texte sur la fiche Repères.

Un tableau de texte utilise le type de repère Texte. Tableau utilise automatiquement ce type de repère si la vue est créée uniquement à l’aide de dimensions (à condition que le type de repère soit défini sur Automatique). Pour plus d’informations sur le type de repère Texte, consultez [Repère Texte](https://help.tableau.com/current/public/desktop/fr-ca/viewparts_marks_marktypes.htm#TextMark).

## Créer un tableau de texte avec des valeurs brutes

Pour créer un tableau de texte qui affiche les ventes cumulées par année et par catégorie, procédez comme suit :

1. Connectez-vous à la source de données **Exemple - Hypermarché** (si nécessaire, vous pouvez la télécharger depuis la [Page d’exemple de données Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Faites glisser la dimension Date de commande vers Colonnes.
    
    Tableau agrège les données par année et crée des en-têtes de colonnes.
3. Faites glisser la dimension Sous-catégorie vers Lignes.
    
    Tableau crée des en-têtes de lignes. La présence de colonnes et de lignes avec en-têtes indique qu’il existe maintenant une structure de table valide. Pour plus d’informations sur la modification de la structure des en-têtes de ligne et de colonne, consultez [Définir la structure de la table](https://help.tableau.com/current/public/desktop/fr-ca/formatting_tableoptions.htm).
    
    Vous pouvez maintenant ajouter une mesure à la vue pour voir les données réelles.
4. Faites glisser la mesure Ventes vers Texte sur la fiche Repères.
    
    Tableau agrège la mesure sous forme de somme.
    
    ![Une table des ventes pour chaque sous-catégorie de 2011 à 2014.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/text_3.png)
    
    Tableau utilise du texte en tant que type de repère. Chaque cellule de la table affiche la somme des ventes d’une année et d’une sous-catégorie en particulier. Nous observons que les sous-catégories Chaises et Téléphones représentent les ventes les plus élevées tous les ans.
5. Faites glisser la dimension Région vers Lignes et déposez-la à gauche de Sous-catégorie. Un petit triangle apparaît pour indiquer que le nouveau champ sera inséré à gauche du champ existant.
    
    ![La table présente en détail les ventes par sous-catégorie pour 2011 et 2012.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/text_8.png)
    
    La vue répartit alors les ventes par région, en plus de le faire par année et par sous-catégorie. Les zones géographiques sont répertoriées par ordre alphabétique.
    
    ![Une table présentant les données de vente par zone géographique et par sous-catégorie de 2011 à 2014.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/text_9.png)
    
    Vous pouvez déposer Région à droite de Sous-catégorie pour organiser la vue d’abord par sous-catégorie, et ensuite par région.
    
    ![Table des ventes de fournitures de bureau par sous-catégorie et par zone géographique de 2011 à 2014.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/text_12.png)

## Changer les valeurs en pourcentages

1. Pour créer un calcul de table afin d’afficher les pourcentages, cliquez avec le bouton droit (Contrôle-clic sur Mac) sur le champ Somme(Ventes) de la fiche Repères, puis sélectionnez Ajouter un calcul de table.
    
    ![Un menu déroulant avec des options pour mettre en forme, filtrer ou modifier un calcul de table.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/text_11.png)
2. Dans la boîte de dialogue Calcul de table, définissez Type de calcul sur Pourcentage du total.
    
    Les options disponibles dans la boîte de dialogue dépendent du type de calcul que vous choisissez. Pour plus d’informations sur les calculs de table, consultez [Transformer des valeurs avec des calculs de table](https://help.tableau.com/current/public/desktop/fr-ca/calculations_tablecalculations.htm).
    
    ![Un menu de calcul de table pour calculer le pourcentage des ventes totales.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/text_13.png)
3. Pour la définition du calcul, sélectionnez Volet (Bas), puis cliquez sur OK pour fermer la boîte de dialogue Calcul de table.
    
    Observez maintenant les pourcentages calculés dans chaque zone géographique, pour chaque année dans chaque sous-catégorie. Le total des nombres figurant dans chaque volet (zone mise en surbrillance) atteint 100 %.
    
    ![Une table qui affiche la somme des ventes par sous-catégorie pour chaque année de 2020 à 2022.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/text_14.png)
    
    Volet (Bas) est le bon choix, car il précise que le calcul devrait être réalisé verticalement dans chaque volet de la table ou pour chaque année.
    
    La table comprenant précisément deux dimensions verticales, la fonction Table (Bas) aurait calculé le pourcentage du total de haut en bas sur la table dans son ensemble et aurait ignoré la dimension Sous-catégorie :
    
    ![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/text_14_tabledown.png "Une table de calcul montrant la fonction Table (Bas)")
    
    Volet aurait calculé à l’horizontale sur le volet et calculé à l’horizontale sur les années :
    
    ![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/text_14_pane.png "Une table de calcul montrant la fonction Volet")