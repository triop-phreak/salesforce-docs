---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c7ac76831246c433fae21b1abea0dba5eb42d0dc8730ab761002c3b6e54d0b1f
title: Créer un graphique en bulles groupées
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/buildexamples_bubbles.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/buildexamples_bubbles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5ee5542ea8edae9712e7e0145e14a63c3a5567c4e4e47cbc21683a42555e05b7
description: Build a packed bubble chart to show dimensions as circles sized and colored by measures.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer un graphique en bulles groupées

Utilisez les graphiques en bulles groupées pour afficher des données dans un cluster de cercles. Les dimensions définissent les bulles individuelles, et les mesures définissent la taille et la couleur des cercles individuels.

Les blocs de création de base pour un graphique en bulles groupées sont les suivants :

- **Type de repère** : Cercle
- **Détails** : Dimension
- **Taille** : Mesure
- **Couleur** : Dimension ou Mesure
- **Étiquette (facultatif)** : Dimension ou Mesure

Pour créer un graphique en bulles groupées de base qui détaille les informations relatives aux ventes et aux profits de différentes catégories de produits, procédez comme suit :

1. Connectez-vous à la source de données Exemple - Hypermarché (si nécessaire, vous pouvez la télécharger à partir de la [page d’échantillons de données Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Faites glisser la dimension Catégorie vers les Colonnes. Un axe horizontal affiche les catégories de produits.
3. Faites glisser la mesure Ventes vers Lignes. La mesure est agrégée en tant que somme et un axe vertical apparaît. Tableau crée un graphique à barres (le type de graphique par défaut avec une dimension sur l’étagère Colonnes et une mesure sur l’étagère Lignes).
4. Cliquez sur Montre-moi dans la barre d’outils, puis sélectionnez le type de graphique Bulles groupées.
    
    ![Volet Montre-moi avec plusieurs options de type de visualisation. Les bulles groupées sont sélectionnées et le texte indique « For packed bubbles try 1 or more dimensions, 1 or 2 measures ».](/tableau/current/fr-fr/public/desktop/fr-fr/Img/bubbles_1.png)
    
    Tableau crée ce graphique en bulles groupées :
    
    ![Graphique à bulles avec trois cercles séparés étiquetés avec les catégories suivantes : Mobilier, Fournitures de bureau et Technologie.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/bubbles_2_10.0.png)
5. Faites glisser Région vers Étiquette sur la fiche Repères pour inclure plus de bulles dans la vue.
    
    ![Graphique à bulles avec quatre cercles séparés pour chacune des catégories suivantes : Mobilier, Fournitures de bureau et Technologie.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/bubbles_3_10.0.png)

Nous ajouterons ensuite une autre couche d’informations à la vue.

1. Faites glisser Profit vers Couleur sur la fiche Repères :
    
    ![Graphique à bulles avec des cercles séparés triés en régions Est, Centre, Sud et Ouest pour chacune des catégories suivantes : Mobilier, Fournitures de bureau et Technologie. Les couleurs des bulles varient de manière à refléter la mesure Somme(Profit).](/tableau/current/fr-fr/public/desktop/fr-fr/Img/bubbles_4_10.0.png)
2. Faites glisser Région vers **Étiquette** sur la fiche Repères pour clarifier ce que chaque bulle représente.
    
    ![Graphique à bulles avec quatre cercles séparés pour chacune des catégories suivantes : Mobilier, Fournitures de bureau et Technologie. Les couleurs des bulles varient de manière à refléter la mesure Somme(Profit).](/tableau/current/fr-fr/public/desktop/fr-fr/Img/bubbles_5_10.0.png)
    
    La taille des bulles indique les ventes pour différentes combinaisons de région et de catégorie. La couleur des bulles représente le profit (plus le bleu est foncé, plus le profit est important).
    
    Pour plus d’informations concernant la mise en forme des étiquettes de repère, consultez [Afficher, masquer et formater les étiquettes de repère](https://help.tableau.com/current/public/desktop/fr-fr/annotations_marklabels_showhideworksheet.htm).

Pour continuer à développer cette vue, vous pouvez modifier les couleurs pour Profit afin d’afficher le profit négatif dans une couleur différente. Vous pouvez également créer un champ calculé pour afficher le profit divisé par les ventes (c’est-à-dire la marge bénéficiaire), puis le déplacer vers Couleur au lieu du profit absolu. Pour plus d’informations, consultez [Palettes de couleurs et effets](https://help.tableau.com/current/public/desktop/fr-fr/viewparts_marks_markproperties_color.htm).