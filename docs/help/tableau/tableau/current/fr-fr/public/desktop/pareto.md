---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0a59b1aa7d77f4055450db9a317b4652c194d8896f36596614bb126fba528263
title: Créer un graphique de Pareto
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/pareto.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/pareto.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a11ba805d694243c4213123ac4759269e519beacc87b44f34c87d8597eeb488c
description: Create a Pareto chart combining bars and a cumulative line using a table calculation.
products:
  - Tableau Desktop
  - Tableau Public
---
[Passer au contenu principal](#main-content)

# Créer un graphique de Pareto

Un graphique de Pareto est un type de graphique contenant à la fois des barres et un graphique en courbes où les valeurs individuelles sont représentées en ordre décroissant par des barres, et où le total cumulé croissant est représenté par la courbe.Il tire son nom de Vilfredo Pareto, un ingénieur, sociologue, économiste, expert en sciences politiques et philosophe qui a formulé ce qui est maintenant connu comme principe de Pareto.Pareto a constaté que 80 % des terres appartenaient généralement à 20 % de la population.Pareto a étendu ce principe en observant que 20 % des cosses dans son jardin contenaient 80 % des pois.Enfin, le principe a fait l’objet de nouvelles extrapolations par d’autres personnes qui ont énoncé que, pour de nombreux événements, 80 % des effets étaient provoqués par 20 % des causes.Dans le monde des affaires, par exemple, il arrive assez fréquemment que 20 % des produits disponibles soient à l’origine de 80 % des bénéfices.

Dans Tableau, vous pouvez appliquer un calcul de table aux données sur les ventes afin de créer un graphique affichant le pourcentage des ventes totales provenant des produits vedettes, et ainsi identifier les segments clés de votre base de clients qui sont cruciaux pour le succès de votre entreprise.

La procédure utilise la source de données Exemple - Hypermarché fournie avec Tableau Desktop.

## Préparer l’analyse

Avant de démarrer votre analyse, déterminez les questions auxquelles vous souhaitez avoir une réponse.Ces questions déterminent la catégorie (dimension) et le nombre (mesure) qui serviront de base à l’analyse.Dans l’exemple qui suit, la question est de savoir quels produits (capturés par la dimension Sub-Category)) représentent le plus de ventes totales.

À un niveau élevé, le processus nécessite les opérations suivantes :

1. Créez un graphique à barres qui affiche les ventes par sous-catégorie dans l’ordre décroissant.
2. Ajoutez un graphique en courbes qui affiche également les ventes par sous-catégorie.
3. Ajoutez un calcul de table au graphique en courbes pour afficher les ventes par sous-catégorie sous forme de Total cumulé et sous forme de Pourcentage du total.

Le scénario utilise la source de données Exemple - Hypermarché fournie avec Tableau Desktop.

## Créer un graphique à barres qui affiche les ventes par sous-catégorie dans l’ordre décroissant.

1. Connectez-vous à la source de données Exemple - Hypermarché.
2. Depuis le volet Données, faites glisser Sub-Category vers Colonnes, puis faites glisser Sales vers Lignes.
3. Cliquez sur Sub-Category dans Colonnes et choisissez Trier.
    
    Dans la boîte de dialogue Trier, procédez comme suit :
    
    1. Dans Ordre de tri, choisissez Ordre décroissant.
    2. Dans Trier par, choisissez Champ.
    3. Laissez toutes les autres valeurs telles quelles, y compris Sales comme champ sélectionné et Sum comme agrégation sélectionnée.
    4. Cliquez sur OK pour quitter la boîte de dialogue Trier.

Les produits sont désormais triés dans l’ordre décroissant des ventes.

## Ajouter un graphique en courbes qui affiche également les ventes par sous-catégorie

1. Depuis le volet Données, faites glisser Sales tout à droite de la vue, jusqu’à ce qu’une ligne pointillée apparaisse.
    
    ![Faites glisser un champ Mesure sur un graphique à barres pour créer un graphique de Pareto.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/pareto3.png)
    
    Remarque : dans Tableau 2020.2 et ultérieur, le volet Données n’affiche plus les dimensions et les mesures sous forme d’étiquettes.Les champs sont répertoriés par table ou dossier.
2. Déposez Sales de manière à créer une vue à axe double.Il est un peu difficile de voir qu’il y a deux instances des barres Sales à ce stade, parce qu’elles sont configurées de manière identique.
3. Sélectionnez SUM(Sales) (2) sur la fiche Repères et modifiez le type de repère sur Ligne.
    
    Voici comment devrait se présenter la vue à ce stade :
    
    ![Un graphique de Pareto.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/pareto4.png)

## Ajoutez un calcul de table au graphique en courbes pour afficher les ventes par sous-catégorie sous forme de Total cumulé et sous forme de Pourcentage du total.

1. Cliquez sur la seconde copie de SUM(Sales) sur Lignes et choisissez Ajouter un calcul de table.
2. Ajoutez un calcul de table principal à SUM(Sales) pour présenter les ventes sous forme de total cumulé.
    
    Choisissez Total cumulé comme Type de calcul.
    
    Ne fermez pas la boîte de dialogue Calcul de table.
3. Ajoutez un calcul de table secondaire pour présenter les données sous forme de pourcentage du total.
    
    Cliquez sur Ajouter un calcul secondaire et choisissez Pourcentage du total comme Type de calcul secondaire.
    
    Voici comment devrait se présenter la boîte de dialogue Calcul de table à ce stade :
    
    ![Un formulaire permettant de calculer les valeurs d’une table, avec des options pour les calculs principaux et secondaires, y compris le type de calcul, la méthode et les dimensions spécifiques.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/pareto1.png)
4. Cliquez sur le signe X dans le coin supérieur droit de la boîte de dialogue Calculs de table pour la fermer.
5. Cliquez sur Couleur dans la fiche Repères pour modifier la couleur de la courbe.
    
    ![Un graphique de Pareto.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/pareto5.png)

Le résultat est maintenant un graphique de Pareto :

![Un graphique de Pareto.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/pareto6.png)