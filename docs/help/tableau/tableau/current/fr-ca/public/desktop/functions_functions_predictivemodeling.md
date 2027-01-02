---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c0b2435f94a8f903c8729d20102317913c8447c099771b177ecb22214269180f
title: Fonctions de modélisation prédictive
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/functions_functions_predictivemodeling.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/functions_functions_predictivemodeling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 58303fe180eefb38fa3d917ca8329be968881f19d33cd11af4f43272d7934501
description: Reference for predictive modeling functions MODEL_PERCENTILE and MODEL_QUANTILE.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Fonctions de modélisation prédictive

Cet article présente les fonctions de modélisation prédictive et leurs utilisations dans Tableau. En s’appuyant sur un exemple, il montre également comment créer des calculs de table à l’aide des fonctions de modélisation prédictive.

## Pourquoi utiliser des fonctions de modélisation prédictive

Les fonctions de modélisation prédictive peuvent vous aider à générer rapidement des prédictions qui peuvent être manipulées, visualisées et exportées comme des données à l’aide de [calculs de table](https://help.tableau.com/current/pro/desktop/fr-ca/calculations_tablecalculations.htm).

Auparavant, vous deviez éventuellement intégrer Tableau avec R et Python pour effectuer des calculs statistiques avancés et les visualiser dans Tableau. Désormais, vous pouvez sélectionner des cibles et des prédicteurs en mettant à jour les variables et en visualisant plusieurs modèles avec différentes combinaisons de prédicteurs. Les données peuvent être filtrées, agrégées et transformées à tous les niveaux de détail, les entrées et les prédictions ayant été automatiquement recalculées pour correspondre aux données de la vue.

Pour plus d’informations sur les fonctions de modélisation prédictive dans Tableau, consultez [Description des fonctions de modélisation prédictive dans Tableau](https://help.tableau.com/current/public/desktop/fr-ca/predictions_overview.htm)

## Fonctions de modélisation prédictive disponibles dans Tableau

### MODEL\_PERCENTILE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxe</td><td><code>MODEL_PERCENTILE(
							<br>model_specification (optional),
							<br>target_expression,
						<br>predictor_expression(s))</code></td></tr><tr><td>Définition</td><td>Renvoie la probabilité (comprise entre 0 et 1) que la valeur attendue soit inférieure ou égale au repère observé, définie par l’expression cible et d’autres expressions de prédiction. Il s’agit de la fonction de distribution prédictive postérieure, également appelée fonction de distribution cumulative (CDF).</td></tr><tr><td>Exemple</td><td><pre>MODEL_PERCENTILE( SUM([Sales]),COUNT([Orders]))</pre></td></tr></tbody></table>

### MODEL\_QUANTILE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxe</td><td><code>MODEL_QUANTILE(
						<br>model_specification (optional), 
						<br>quantile, 
					    <br>target_expression,
						<br>predictor_expression(s))</code></td></tr><tr><td>Définition</td><td>Renvoie une valeur numérique cible dans la plage probable définie par l’expression cible et d’autres expressions de prédiction, au quantile spécifié. Il s’agit du quantile prédictif postérieur.</td></tr><tr><td>Exemple</td><td><pre>MODEL_QUANTILE(0.5, SUM([Sales]), COUNT([Orders]))</pre></td></tr></tbody></table>

## Créer un calcul de prédiction

Suivez la procédure ci-dessous pour apprendre à créer un calcul de prédiction simple à l’aide de la fonction MODEL\_QUANTILE. Pour un exemple plus détaillé, consultez [Exemple - Explorer l’espérance de vie des femmes avec des fonctions de modélisation prédictive](https://help.tableau.com/current/public/desktop/fr-ca/predictions_example.htm).

### Étape 1 : Créer une visualisation

1. Dans Tableau Desktop, connectez-vous à la source de données enregistrée **Exemple - Hypermarché** qui est fournie avec Tableau.
2. Accédez à une feuille de calcul.
3. Depuis le volet **Données**, faites glisser la dimension Date de commande vers l’étagère Colonnes.
4. Ouvrez le menu contextuel de la mesure pour modifier son niveau de liste en Mois et Année :
    
    ![Un menu déroulant affichant différentes options de format de date.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/predict-pill-list-level.png)
5. Faites glisser Sales sur l’étagère Lignes.

### Étape 2 : Créer le champ calculé

1. Cliquez pour ouvrir le menu Analyse en haut, puis sélectionnez Créer un champ calculé.
2. Dans l’éditeur de calcul, procédez comme suit :

- Nommez le calcul : **Prédire les ventes médianes.**
- Entrez la formule suivante :
    
    MODEL\_QUANTILE(0.5, SUM(\[Sales\]),ATTR(DATETRUNC('month', \[Order Date\])))
    
    Gardez à l’esprit que la fonction MODEL\_QUANTILE prend un quantile donné et prédit des valeurs basées sur les prédicteurs que vous avez entrés.
    
    Nous allons décomposer ce calcul,
    
    - dans ce cas le quantile = 0,5, qui prédit la médiane.
    - Nous voulons prédire les ventes, donc l’expression cible est SUM(\[Sales\]).
    - Nous voulons baser la prédiction sur les performances passées, donc nous incluons la date comme prédicteur, qui est le dernier argument dans le calcul.

4. Lorsque vous avez terminé, cliquez sur OK.

Le calcul de prédiction est maintenant ajouté sous forme de champ calculé dans le volet Données.

### Étape 3 : Ajouter le calcul de prédiction à la vue

1. Faites glisser le calcul de prédiction sur l’étagère Lignes, à droite de SUM(Sales).
2. Faites un clic droit (Ctrl+clic sur Mac) sur la mesure et sélectionnez Axe double.
3. Pour aligner les deux axes sur un graphique à axes doubles de manière à avoir la même échelle, faites un clic droit (Ctrl+clic sur Mac) sur l’axe secondaire, dans ce cas Prédire les ventes médianes, et sélectionnez Synchroniser l’axe. L’échelle des deux axes est alors alignée.

![Un graphique linéaire comparant les ventes médianes projetées aux ventes réelles, de 2017 à 2021.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/viz-with-prediction.png)

Rien de plus simple. Pour savoir comment étendre un axe de date et prédire l’avenir, consultez [Fonctions de modélisation prédictive dans les visualisations de séries chronologiques](https://help.tableau.com/current/public/desktop/fr-ca/predictions_future.htm).

## Règles pour les calculs de prédiction

- Vous ne pouvez pas mélanger les arguments agrégés et non agrégés. Si l’expression cible doit être une agrégation, le prédicteur doit également l’être.
- Les fonctions sont optimales pour prédire les valeurs pour les enregistrements individuels, dans des visualisations où chaque repère représente une entité distincte, telle qu’une personne, un produit, une vente, etc.
- Les fonctions sont optimales pour prédire les valeurs des expressions cibles agrégées à l’aide de SUM et COUNT.
- Les fonctions ne sont pas recommandées pour prédire les valeurs des expressions cibles agrégées à l’aide des fonctions AVG, MEDIAN, MIN ou MAX.
- Les fonctions doivent utiliser des prédicteurs qui sont au même niveau de détail que la visualisation ou supérieur.