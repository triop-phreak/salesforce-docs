---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 557ff9f8fc55580f47b2c69002032a4315a9d2cfc7b8492a4410265448e588bf
title: Création de graphiques en courbes
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/buildexamples_line.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/buildexamples_line.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3e19fe25739ca94d90bd350e96984bace962329f2ff67998e9b2b2b4e24c4340
description: Build a line chart to visualize a sequence of values and trends over time.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Création de graphiques en courbes

Les graphiques en courbes permettent de relier des points de données individuels dans une vue. Ils fournissent un moyen simple de visualiser une séquence de valeurs et sont utiles pour afficher des tendances sur une période définie ou pour prévoir des valeurs à venir. Pour plus d’informations sur le type de repère de ligne, consultez [Repère Ligne](https://help.tableau.com/current/public/desktop/fr-fr/viewparts_marks_marktypes.htm#LineMark).

**Remarque** : dans les vues utilisant ce type de repère de ligne, vous pouvez utiliser la propriété Chemin dans la fiche Repères pour modifier le type de repère de ligne (linéaire, ligne d’escalier continue ou ligne d’escalier discontinue), ou pour encoder les données en reliant les repères dans un ordre de tracé particulier. Pour plus de détails, consultez [Propriétés Chemin](https://help.tableau.com/current/public/desktop/fr-fr/viewparts_marks_markproperties.htm#PathProp) dans la [Contrôler l’apparence des repères dans la vue](https://help.tableau.com/current/public/desktop/fr-fr/viewparts_marks_markproperties.htm).

Pour créer une vue qui affiche la somme des ventes et la somme du profit sur toutes les années, puis qui utilise la prévision pour déterminer une tendance, procédez comme suit :

1. Connectez-vous à la source de données Exemple - Hypermarché (si nécessaire, vous pouvez la télécharger à partir de la [page d’échantillons de données Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Faites glisser la dimension Date de commande vers Colonnes. Tableau agrège les données par année et crée des en-têtes de colonnes.
3. Faites glisser la mesure Ventes vers Lignes. Tableau agrège Sales en tant que SUM et affiche un graphique en courbes simple.
4. Faites glisser la mesure Profit vers Lignes et déposez-la à droite de la mesure Ventes. Tableau crée des axes distincts le long de la marge gauche pour Ventes et Profit.
    
    ![Graphique en courbes avec des axes distincts le long de la marge gauche pour Ventes et Profit.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/line_1.png)

Notez que l’échelle des deux axes est différente : l’axe Ventes s’étend de 0 à 700 000 $, tandis que l’axe Profit s’étend de 0 $ à 100 000 $. Cela ne permet pas de voir facilement que les valeurs des ventes sont bien supérieures à celles du profit.

Vous pouvez créer un graphique en courbes avec des dimensions discrètes ou continues.

- _Les dimensions continues_ permettent de visualiser les données avec un axe linéaire continu. Ces graphiques sont utiles pour afficher les tendances et les changements proportionnels, en particulier lorsque les points de données ne sont pas espacés uniformément.
- _Les dimensions discrètes_ permettent de visualiser les données avec des en-têtes discrets de catégorie. Ces graphiques sont utiles pour afficher des données incrémentielles, par exemple des exercices financiers.

Pour en savoir plus sur les types de données discrètes et continues, consultez [Dimensions et mesures, Bleu et vert.](https://help.tableau.com/current/pro/desktop/fr-fr/datafields_typesandroles.htm)

Lors de l’affichage de plusieurs mesures dans un graphique en courbes, il est possible d’aligner ou de fusionner des axes pour faciliter la comparaison de valeurs.

- Pour plus d’informations sur l’alignement des axes, consultez [Comparer deux mesures en utilisant des axes doubles](https://help.tableau.com/current/public/desktop/fr-fr/multiple_measures.htm#Dual).
- Pour plus d’informations sur l’application d’un axe unique sur plusieurs mesures, consultez [Fusionner des axes de plusieurs mesures dans un seul axe](https://help.tableau.com/current/public/desktop/fr-fr/multiple_measures.htm#Blended).

Quelle que soit l’option choisie, vous pouvez créer un graphique de combinaison pour modifier le type de repère pour l’une de vos mesures. Pour plus d’informations, consultez [Créer un graphique combo (affecter différents types de repères à des mesures)](https://help.tableau.com/current/public/desktop/fr-fr/multiple_measures.htm#Combo).

1. Faites glisser le champ SUM(Profit) depuis l’étagère Lignes vers l’axe Ventes pour créer un axe combiné. Les deux barres parallèles vert clair indiquent que Profit et Ventes utiliseront un axe combiné lorsque vous relâcherez le bouton de la souris.
    
    ![Les deux barres parallèles vert clair indiquent que Profit et Ventes utiliseront un axe combiné dans la visualisation.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/line_8.png)
    
    La vue se met à jour comme suit :
    
    ![Graphique en courbes avec profit et ventes utilisant un axe combiné.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/line_9.png)
    
    La vue est plutôt clairsemée, car nous observons une somme de valeurs sur une base annuelle. De plus, la tendance semble baisser à la fin car les données pour 2025 sont limitées.
2. Cliquez sur la flèche déroulante dans le champ YEAR(\[Date d’expédition\]) dans l’étagère Colonnes et sélectionnez Mois dans la partie inférieure du menu contextuel pour voir une plage continue de valeurs sur une période de quatre ans.
    
    ![Menu contextuel pour la mesure YEAR(\[Date d’expédition) avec surlignage de l’option Mois.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/line_10.png)
    
    La vue obtenue est beaucoup plus détaillée que celle d’origine :
    
    ![Graphique en courbes montrant une plage continue de valeurs sur une période de quatre ans pour le profit des commandes et les ventes.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/line_11.png)
    
    Remarquez que les valeurs semblent beaucoup plus élevées juste avant la fin de chaque année. Un tel modèle est appelé _saisonnalité_. Si nous activons la fonctionnalité de prévision dans la vue, nous pourrons voir s’il faut s’attendre à ce que cette tendance saisonnière apparente se poursuive à l’avenir.
3. Pour ajouter une prévision, dans le volet Analyse, faites glisser le modèle Prévision vers la vue, puis déposez-le sur Prévision.
    
    ![Modèle de prévision déplacé du volet Analytique vers une vue.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/line_13.png)
    
    Il apparaît ensuite qu’en fonction de la prévision de Tableau, la tendance saisonnière se poursuit effectivement dans l’avenir :
    
    ![Graphique en courbes montrant une plage continue de valeurs sur une période de quatre ans pour le profit des commandes et les ventes. Des prévisions sont appliquées pour afficher une tendance saisonnière future.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/line_12.png)