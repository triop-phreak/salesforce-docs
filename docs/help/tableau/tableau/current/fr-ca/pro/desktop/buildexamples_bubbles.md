---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 45d3d7cf177021488e6706fa747b4a6e3ae1ca5d1b7fb9880663541d2d62eac8
title: Créer un graphique en bulles groupées
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/buildexamples_bubbles.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/buildexamples_bubbles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: be0b6bc3a07add43f6fcadd17d07935930eebb4dee47ff5f3b882c77a10983f0
description: Build a packed bubble chart to show dimensions as circles sized and colored by measures.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer un graphique en bulles groupées

Utilisez les graphiques en bulles groupées pour afficher des données dans un groupement de cercles. Les dimensions définissent les différentes bulles, et les mesures définissent la taille et la couleur des différents cercles.

Les blocs de création de base pour un graphique à bulles groupées sont les suivants :

- **Type de repère** : Cercle
- **Détail** : Dimension
- **Taille** : Mesure
- **Couleur** : Dimension ou mesure
- **Étiquette (facultatif)** : Dimension ou mesure

Pour créer un graphique à bulles groupées de base qui détaille l’information relative aux ventes et aux profits de différentes catégories de produits, procédez comme suit :

1. Connectez-vous à la source de données Exemple - Hypermarché (si nécessaire, vous pouvez la télécharger depuis la [Page d’exemple de données Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Faites glisser la dimension Catégorie vers les Colonnes. Un axe horizontal affiche les catégories de produits.
3. Faites glisser la mesure Ventes vers Lignes. La mesure est agrégée en tant que somme et un axe vertical apparaît. Tableau crée un graphique à barres, à savoir le type de graphique par défaut lorsqu’il existe une dimension sur l’étagère Colonnes et une mesure sur l’étagère Lignes.
4. Cliquez sur Montrez-moi dans la barre d’outils, puis sélectionnez le type de graphique Bulles groupées.
    
    ![Volet « Montrez-moi » avec plusieurs options pour les types de visualisations. Les bulles groupées sont sélectionnées et le texte indique « Pour les bulles groupées, essayez 1 ou plusieurs dimensions, 1 ou 2 mesures. »](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/bubbles_1.png)
    
    Tableau crée ce graphique à bulles groupées :
    
    ![Graphique à bulles avec trois cercles séparés avec des étiquettes pour les catégories suivantes : Mobilier, Fournitures de bureau et Technologie.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/bubbles_2_10.0.png)
5. Faites glisser Région vers Détail sur la fiche Repères pour inclure plus de bulles dans la vue.
    
    ![Graphique à bulles avec quatre cercles séparés pour chacune des catégories suivantes : Mobilier, Fournitures de bureau et Technologie.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/bubbles_3_10.0.png)

Nous ajouterons ensuite une autre couche d’information à la vue.

1. Faites glisser Profit vers Couleur sur la fiche Repères :
    
    ![Graphique à bulles avec des cercles séparés triés dans les zones géographiques Est, Centre, Sud et Ouest pour chacune des catégories suivantes : Mobilier, Fournitures de bureau et Technologie. Les couleurs des bulles varient pour refléter la mesure Somme (Profit).](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/bubbles_4_10.0.png)
2. Faites glisser Région vers **Étiquette** sur la fiche Repères pour clarifier ce que chaque bulle représente.
    
    ![Graphique à bulles avec quatre cercles séparés pour chacune des catégories suivantes : Mobilier, Fournitures de bureau et Technologie. Les couleurs des bulles varient pour refléter la mesure Somme (Profit).](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/bubbles_5_10.0.png)
    
    La taille des bulles indique les ventes pour différentes combinaisons de région et de catégorie. La couleur des bulles représente le profit : plus le bleu est foncé, plus le profit est important.
    
    Pour plus d’informations concernant la mise en forme des étiquettes de repère, consultez [Afficher, masquer et formater les étiquettes de repère](https://help.tableau.com/current/pro/desktop/fr-ca/annotations_marklabels_showhideworksheet.htm).

Pour continuer à développer cette vue, vous pouvez modifier les couleurs pour Profit afin d’afficher le profit négatif d’une couleur différente. Vous pouvez également créer un champ calculé qui affiche le profit divisé par les ventes (c’est-à-dire la marge bénéficiaire) et le déplacer vers Couleur au lieu du profit absolu. Pour plus d’informations, consultez [Palettes de couleurs et effets](https://help.tableau.com/current/pro/desktop/fr-ca/viewparts_marks_markproperties_color.htm).