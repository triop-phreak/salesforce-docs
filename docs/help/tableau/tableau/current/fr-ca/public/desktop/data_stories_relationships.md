---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b7d2cffd1c76b804fe9868f6f58df156e0fd9548cc16ca5703da9abd8e007dd
title: "Configurer les paramètres des histoires basées sur des données : Relations"
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/data_stories_relationships.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/data_stories_relationships.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6f7bee3e9b9d12578a3afae1ed40b30c5bc5c72699190bea22a0ae099b9ef611
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Configurer les paramètres des histoires basées sur des données : Relations

**Changements importants pour Tableau Histoires de données**

Les histoires de données Tableau ont été retirées dans Tableau Desktop, Tableau Cloud et Tableau Server en janvier 2025 (2025.1). Grâce aux progrès des technologies du langage naturel, nous développons une interface améliorée qui permettra de poser plus facilement des questions sur vos données et de rester au courant des changements. Pour plus d’informations, consultez l’article [Comment Tableau Pulse alimenté en énergie Tableau AI les expériences liées aux données.](https://www.tableau.com/fr-ca/blog/tableau-pulse-and-tableau-ai)

Le paramètre Relations vous permet d’attribuer des relations entre les mesures dans une histoire basée sur des données Tableau comportant plusieurs mesures. Pour configurer les relations, votre histoire doit avoir une dimension et plusieurs mesures. Pour plus d’informations, consultez [Créer des relations de mesure personnalisées dans vos Histoires de données Tableau](https://help.tableau.com/current/public/desktop/fr-ca/data_stories_relationship_story.htm).

On distingue deux types de relations :

- Valeur réelle contre valeur de référence
- Période actuelle / la plus récente contre période précédente

Utilisez la relation Valeur réelle contre valeur de référence lorsque vous souhaitez savoir si vos performances sont supérieures ou inférieures à vos performances de référence, par exemple, lors de la création de rapports sur les quotas. Ce type de relation est également utile pour identifier les points de données qui nécessitent une analyse supplémentaire, car ils sont nettement supérieurs ou inférieurs à votre référence. Pour utiliser la relation Valeur réelle contre valeur de référence, les mesures que vous comparez doivent avoir le même type de valeur.

Utilisez la relation Période actuelle / la plus récente contre période précédente lorsque vous voulez voir si vos indicateurs clés de performance (ICP) augmentent, diminuent ou restent constants dans le temps. Pour utiliser la relation Période actuelle / la plus récente contre période précédente, vous devez utiliser un type d’histoire discrète. Pour plus d’informations, consultez [Choisir le bon type d’histoire pour votre histoire basée sur des données Tableau Desktop](https://help.tableau.com/current/public/desktop/fr-ca/data_stories_story_types.htm).

En outre, vous pouvez utiliser simultanément les relations Valeur réelle contre valeur de référence et Période actuelle / la plus récente contre période précédente. Les mesures de votre visualisation qui ne font pas partie des relations configurées sont décrites dans des paragraphes séparés.

## Créer une relation Valeur réelle contre valeur de référence pour les histoires continues ou discrètes

Utilisez la relation Valeur réelle contre valeur de référence lorsqu’une mesure est une référence pour d’autres mesures. Par exemple, vous pouvez comparer les ventes réelles à un objectif de vente, de sorte que les enseignements de votre histoire indiquent si vous avez dépassé ou non votre objectif. Lorsque vous utilisez ce type de relation, l’histoire supprime le contenu inutile et se concentre sur ce qui est le plus important : la comparaison d’une mesure à son point de référence associé.

1. [Ajouter une histoire basée sur des données Tableau à un tableau de bord](https://help.tableau.com/current/public/desktop/fr-ca/data_stories_create.htm).
2. À partir de votre tableau de bord, cliquez sur l’icône Paramètres dans le coin supérieur gauche de votre objet Histoire basée sur des données.
3. Dans la boîte de dialogue Histoire basée sur des données, cliquez sur l’onglet Relations.
4. Cochez la case Valeur réelle contre valeur de référence.
5. Commencez par sélectionner la mesure qui sert de référence.
6. Sélectionnez ensuite la mesure que vous souhaitez comparer à la référence.
7. Cliquez sur Enregistrer.

## Créer une relation Période actuelle / la plus récente contre période précédente

Utilisez la relation Période actuelle / la plus récente contre période précédente pour comparer les performances de deux mesures sur une période donnée. Par exemple, vous pouvez comparer deux produits pour voir lequel a généré le plus de recettes au cours de l’année écoulée.

1. [Ajouter une histoire basée sur des données Tableau à un tableau de bord](https://help.tableau.com/current/public/desktop/fr-ca/data_stories_create.htm).
2. À partir de votre tableau de bord, cliquez sur l’icône Paramètres dans le coin supérieur gauche de votre objet Histoire basée sur des données.
3. Dans la boîte de dialogue Histoire basée sur des données, cliquez sur l’onglet Relations.
4. Cochez la case de la relation Période actuelle / la plus récente contre période précédente.
5. Commencez par sélectionner la mesure pour la période précédente.
6. Sélectionnez ensuite la mesure pour la période actuelle.
7. Entrez l’étiquette de la période que vous mesurez, par exemple, l’année.
8. Choisissez le nombre de périodes à mesurer.
9. Cliquez sur Enregistrer.