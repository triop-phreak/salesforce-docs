---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a6f0ff25fdeb73861f0b43c4a68665d92b2826441c1ed80198a945b209935c51
title: Dimensions d’utilité
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/pro/desktop/buildmanual_multidimensional_utilitydimension.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/fr-fr/buildmanual_multidimensional_utilitydimension.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7a92347c754bfbd383c0709ff20a707a55302c2775946a54a7d625afbfe5981c
description: Set a utility dimension to model comparative cube values like Actual vs. Budgeted in Essbase.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Dimensions d’utilité

**Remarque** : ce qui suit ne s’applique qu’à certaines sources de données de type cube.

Les bases de données Oracle Essbase disposent parfois de dimensions spéciales utilisées pour modéliser des valeurs comparatives telles que Réelles par rapport àPrévisionnelles ou Année en cours par rapport àAnnées précédentes. Ces dimensions sont des dimensions d’utilité et sont souvent définies comme des dimensions Scénario ou Années. Par exemple, les membres d’une dimension Scénario sont illustrés ci-dessous.

![Un graphique à barres horizontales illustrant les ventes du scénario Gen2 pour les données réelles, le budget, la variance et le pourcentage de variance.](/tableau/next/fr-fr/pro/desktop/fr-fr/Img/utility_dimension1.png)

Dans la vue ci-dessus, vous pouvez voir les ventes réelles, les ventes prévisionnelles, etc. Toutefois, que se passe-t-il si vous souhaitez comparer les ventes réelles par rapport aux ventes prévisionnelles dans un graphique à puces ? Dans ce cas, vous devez définir la dimension Scénario de façon à ce qu’elle soit utilisée en tant que dimension d’utilité. Lorsque vous définissez une dimension en tant que dimension d’utilité, vous devez ensuite indiquer les membres de la dimension d’utilité qui seront utilisés pour chaque mesure de la vue. Par exemple, vous pouvez voir ci-dessous un graphique à puces représentant les ventes réelles par rapport aux ventes prévisionnelles par région.

![Un graphique à barres horizontales comparant les ventes par région.](/tableau/next/fr-fr/pro/desktop/fr-fr/Img/utility_dimension2.png)

Vous pouvez constater que la mesure Sales est utilisée à deux reprises dans la vue : une première fois pour afficher la valeur réelle et une autre fois pour afficher la valeur prévisionnelle.

**Pour utiliser une dimension en tant que dimension d’utilité :**

1. Cliquez avec le bouton droit de la souris sur la dimension dans le volet Données et sélectionnez **Définir en tant que dimension d’utilité**.
    
    ![Un menu déroulant avec l’option « Définir comme dimension utilitaire » choisie.](/tableau/next/fr-fr/pro/desktop/fr-fr/Img/utility_dimension3.png)
    
    La dimension dans le volet Données (dans cet exemple, Scénario) ne peut plus être utilisée comme champ de dimension dans la vue. La zone Mesures du volet Données indique la présence d’une dimension d’utilité (dans cet exemple, (par Scénario) indique la dimension d’utilité).
    
    ![Un volet Données avec un tableau de scénarios et des mesures par scénario.](/tableau/next/fr-fr/pro/desktop/fr-fr/Img/utility_dimension4.png)
2. Faites glisser une mesure dans la vue.
3. Ouvrez le menu du champ associé à la mesure et sélectionnez le membre de la dimension d’utilité auquel vous souhaitez ancrer la mesure.
    
    ![Un menu d’options pour le champ « Ventes », avec le curseur survolant l’option « Budget ».](/tableau/next/fr-fr/pro/desktop/fr-fr/Img/utility_dimension5.png)

**Pour supprimer une dimension d’utilité :**

Ouvrez le menu déroulant situé en haut du volet Données et sélectionnez **Supprimer la dimension d’utilité**.

![Un menu contextuel de dimensions avec l’option de suppression de la dimension utilitaire (scénario).](/tableau/next/fr-fr/pro/desktop/fr-fr/Img/utility_dimension6.png)

Lorsque vous supprimez la dimension d’utilité, les mesures qui la référencent dans la vue ne sont plus valides.