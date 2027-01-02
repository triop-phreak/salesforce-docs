---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 95a629b218fd388148c85c54f6aed7a26a8fdddad73867bca42993c8d50a0cf8
title: Exemple - Mise en lumière à l’aide de calculs
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/calculations_calculatedfields_ex2spotlighting.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/calculations_calculatedfields_ex2spotlighting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2853861ff0d8b0ba83cb4dfa18960050de7babaeb7bbfba5c1633b1f6e71af07
description: Example of using a calculation to spotlight discrete thresholds, such as color-coding sales.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Exemple - Mise en lumière à l’aide de calculs

La mise en lumière est une technique qui affiche des seuils discrets selon les valeurs d’une mesure. Par exemple, vous pouvez attribuer un code couleur aux ventes pour que les éléments situés au-dessus de la valeur 10 000 apparaissent en vert et que ceux en dessous de cette valeur apparaissent en rouge. Un calcul par mise en évidence est simplement un calcul spécial qui génère une mesure discrète. Une mesure discrète est un calcul correspondant à une variable dépendante (et donc une mesure), mais qui résulte en un résultat discret (opposé à résultat continu). D’où le nom mesure discrète. En voici un exemple :

![Boîte de dialogue de calcul affichant une formule qui utilise la fonction IIF pour vérifier si une condition est remplie, et renvoie une valeur si true, une autre valeur si false, et une troisième valeur optionnelle ou NULL si inconnu.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/calc_spotlight1.png)

La formule de cet exemple définit une mesure discrète nommée Sales Spotlight. Les mesures discrètes apparaissent toujours avec une icône abc bleue dans le volet Données. Sales Spotlight est classée comme mesure dans Tableau, car il s’agit d’une fonction d’une autre mesure ; elle est discrète, car elle produit des valeurs discrètes ("Bon" et "Mauvais"). Voici un exemple d’utilisation de cette mesure de catégorie :

![Une table dans une visualisation montrant les ventes pour différentes catégories et sous-catégories dans trois segments : grand public, entreprises et bureau à domicile.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/calc_spotlight2.png)

Ici, Sales Spotlight se trouve sur Couleur dans la fiche Repères. Elle apparaît avec le préfixe AGG, car il s’agit d’un calcul d’agrégation. Les valeurs supérieures à 10 000 et les valeurs inférieures à 10 000 sont de couleur différente.