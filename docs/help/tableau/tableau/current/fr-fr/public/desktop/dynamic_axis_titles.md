---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a78d7c50fa598ce43b2c2799042ab69d65fbacee7d2ee7acd77a3ce9b72f6ca0
title: Utiliser les titres d’axes dynamiques
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/dynamic_axis_titles.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/dynamic_axis_titles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3c19041b7d98291715279740271e8bed97fb70a1ac51ab1885efa158010ddac5
description: Use dynamic axis titles that update based on a parameter or field to communicate units accurately.
products:
  - Tableau Server
  - Tableau Cloud
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Utiliser les titres d’axes dynamiques

La flexibilité de Tableau permet aux auteurs d’analyser rapidement différents ensembles de données et de visualiser les données différemment pour une analyse plus approfondie. Mais cette flexibilité s’accompagne de la responsabilité de communiquer avec précision les données utilisées dans une visualisation. Par exemple, il est essentiel de communiquer les unités de mesure qui changent en fonction d’une valeur de paramètre. Imaginez que vous regardiez une visualisation de la météo qui affiche une prévision de 25 degrés. En Fahrenheit, cette prévision peut signifier un superbe séjour de ski. Mais en Celsius, cette prévision appelle plutôt un voyage à la plage.

En tant qu’auteur, vous pouvez utiliser les titres d’axe dynamique pour mettre à jour le titre de l’axe en fonction de la valeur d’un paramètre ou d’un champ à valeur unique (par exemple, un calcul LOD). Si vous utilisez des [paramètres de permutation](https://help.tableau.com/current/pro/desktop/fr-fr/parameters_swap.htm), les titres des axes sont mis à jour pour correspondre aux données utilisées.

## Types de champ pris en charge

Pour être utilisés comme titre d’axe dynamique, les champs doivent être :

- Une valeur unique et un [calcul LOD fixe](https://help.tableau.com/current/pro/desktop/fr-fr/calculations_calculatedfields_lod_fixed.htm)
- Un paramètre
- Un champ calculé constant
- Un ensemble « Top 1 »

## Configurer un titre d’axe dynamique

1. Depuis une feuille Tableau, faites glisser un champ continu sur une étagère.
2. Double-cliquez sur l’axe pour ouvrir la boîte de dialogue Modifier l’axe.
3. Sous la section Titres de l’axe, choisissez le champ que vous souhaitez utiliser pour le titre de votre axe dans la liste.
4. Fermez la boîte de dialogue Modifier un axe.

Pour un cas d’utilisation plus complexe, suivez d’abord les étapes décrites dans [Exemple : échange de mesures à l’aide de paramètres](https://help.tableau.com/current/pro/desktop/fr-fr/parameters_swap.htm). Sinon, suivez ces étapes :

1. Double-cliquez sur l’axe X afin d’ouvrir la boîte de dialogue Modifier un axe.
2. Sous la section Titres de l’axe, sélectionnez Paramètre, puis choisissez le sélecteur de l’espace réservé 2.
3. Fermez la boîte de dialogue Modifier un axe.
4. Répétez ces étapes pour l’axe Y en utilisant l’espace réservé 1.

Désormais, lorsque les paramètres sont modifiés, les titres des axes sont mis à jour pour refléter les données affichées.

## Comprendre les limitations et les cas extrêmes

Les titres des axes dynamiques sont effacés lorsque le type de visualisation est modifié à l’aide de Montre-moi. De plus, si vous utilisez des sous-titres, le sous-titre apparaît après le titre de l’axe dynamique, tout comme pour les titres personnalisés. Les sous-titres automatiques sont remplis uniquement lorsque vous avez un axe de valeur de date continu qui est filtré sur une seule année avec au moins deux périodes. La fonctionnalité de titre d’axe dynamique ne fonctionne pas lors de l’utilisation de la feuille de calcul dans les [histoires](https://help.tableau.com/current/pro/desktop/fr-fr/stories.htm) (une séquence de visualisations qui fonctionnent ensemble pour transmettre des informations).