---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bbd3dc322c67e6992821c4b5848c55a6f011a3cc759c0141b10cf22912afed9a
title: "Configurer les paramètres des histoires basées sur des données Tableau : Caractéristiques"
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/data_stories_characteristics.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/data_stories_characteristics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1271a3c63fdaf3a4799d616a8dad9637f6c3e74d19942926b815e5d3506d4702
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Configurer les paramètres des histoires basées sur des données Tableau : Caractéristiques

**Changements importants pour Tableau Histoires de données**

Les histoires de données Tableau ont été retirées dans Tableau Desktop, Tableau Cloud et Tableau Server en janvier 2025 (2025.1). Grâce aux progrès des technologies du langage naturel, nous développons une interface améliorée qui permettra de poser plus facilement des questions sur vos données et de rester au courant des changements. Pour plus d’informations, consultez l’article [Comment Tableau Pulse alimenté en énergie Tableau AI les expériences liées aux données.](https://www.tableau.com/fr-ca/blog/tableau-pulse-and-tableau-ai)

Dans votre histoire basée sur des données Tableau, vous pouvez configurer les paramètres de caractéristiques pour donner un contexte à vos données, afin d’obtenir des histoires plus perspicaces. Par exemple, dans votre histoire, vous pouvez spécifier que dans le cadre des ventes, un nombre plus élevé est bon. Mais dans le contexte des revendications des clients, il est déconseillé d’avoir un nombre plus élevé.

## Utiliser les caractéristiques de dimension et de mesure

Votre histoire et la mise en forme des nombres s’ajustent en fonction de la mesure. Par défaut, les créateurs d’histoires mesurent toutes les valeurs sous forme de nombres, et votre histoire n’effectuera aucun calcul supplémentaire ni n’appliquera de règles de rendu spéciales.

1. [Ajouter une histoire basée sur des données Tableau à un tableau de bord](https://help.tableau.com/current/public/desktop/fr-ca/data_stories_create.htm).
2. À partir de votre tableau de bord, cliquez sur l’icône Paramètres dans le coin supérieur gauche de votre objet Histoire basée sur des données.
3. Dans la boîte de dialogue Histoire basée sur des données, cliquez sur l’onglet Caractéristiques.
4. Configurez votre mise en forme, comme le type de nombre, les décimales et les valeurs négatives.
5. Cliquez sur Enregistrer.

## En savoir plus sur les caractéristiques de mesure

### Mise en forme

Si les valeurs sont mises en forme en tant que Pourcentages, l’histoire portera sur les écarts en points de pourcentage, plutôt que sur les variations en pourcentage comme le ferait une histoire portant sur des valeurs numériques. Lorsque vous formatez un nombre en pourcentage dans l’onglet Caractéristiques, l’histoire basée sur des données multiplie la valeur du nombre par 100 pour créer le pourcentage qui s’affiche dans votre histoire.

Si les valeurs sont mises en forme en tant que Devise, vous pouvez préciser votre devise préférée. Vous pouvez également préciser la mise en forme des grandes valeurs (nombres supérieurs à un million), par exemple 1,3 million de dollars au lieu de 1 300 000,00 $.

Pour les champs Nombres et Devise, vous pouvez préciser de quelle façon vous souhaitez voir les grandes valeurs et les valeurs négatives écrites. Si vous choisissez d’écrire des valeurs négatives entre parenthèses, des parenthèses imbriquées peuvent s’afficher dans votre histoire lorsque la valeur négative est écrite dans une phrase entre parenthèses.

Lorsque vous choisissez la mise en forme des nombres, vous pouvez également préciser si vous souhaitez que les nombres inférieurs ou égaux à 10 soient orthographiés (plutôt que d’utiliser un chiffre) dans votre histoire.

Pour les décimales, Dynamique est l’option par défaut. Cela signifie que l’histoire arrondit les résultats à un nombre de décimales différent selon que le nombre est grand ou petit Si la valeur en pourcentage est inférieure à 10, le nombre est arrondi à deux décimales. Si la valeur en pourcentage est supérieure à 10, le nombre est arrondi au nombre entier le plus proche. Vous pouvez également préciser le nombre de décimales que vous souhaitez utiliser, qui sera utilisé systématiquement dans toute l’histoire.

### Contenu

Vous pouvez attribuer une signification à des valeurs plus grandes. Par exemple, des valeurs plus élevées sont conseillées pour les ventes, mais des valeurs plus élevées sont déconseillées pour les pertes.

De plus, vous pouvez choisir comment agréger les valeurs par somme ou par moyenne. Il est recommandé de choisir la même méthode d’agrégation que celle que vous utilisez dans la visualisation. Pour les mesures de taux, choisissez Moyenne, puis définissez le taux en sélectionnant les mesures des éléments de cette mesure de taux. Les mesures qui sont des éléments d’un taux doivent pouvoir être additionnées.

![Le menu Paramètres s’ouvre sur l’onglet Caractéristiques avec l’agrégat défini sur la moyenne, le rapport activé et un rapport créé pour les bénéfices et les ventes.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_stories_ratio.png)

Pour les mesures cumulatives (disponibles uniquement pour les histoires continues), choisissez **Somme**, puis précisez que la mesure est déjà cumulative. Les histoires continues traitent de la mesure totale dans toute la série.

### Tri

Pour trier les valeurs de la dimension, cliquez sur l’icône de flèche vers le haut/vers le bas pour effectuer le tri en fonction des valeurs temporelles les plus anciennes ou les plus récentes de votre dimension.

**Remarque :** Le tri des valeurs des dimensions n’est disponible que pour les histoires continues.