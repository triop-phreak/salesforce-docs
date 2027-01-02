---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d460c2ccca27a1733d424567906a7d6c039aa1a0e112d0c3cad122d271f74846
title: Créer une pyramide démographique
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/population_pyramid.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/population_pyramid.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b21f4caccb33a7909985484fa39c8d44ce44156d912f04919da305d5ac4c4c24
description: Create a population pyramid to show distribution of age groups in a population.
products:
  - Tableau Desktop
  - Tableau Public
---
[Passer au contenu principal](#main-content)

# Créer une pyramide démographique

Une pyramide démographique, également connue comme diagramme de structure d’âges, affiche la répartition de divers groupes d’âges dans une population.

Une répartition courante souvent utilisée avec ce type de visualisation correspond aux populations de femmes et d’hommes par âge. Pour créer une pyramide démographique à l’aide de Tableau, commencez par séparer la population (mesure) en deux groupes, femmes et hommes, puis créez des « classes » pour les cohortes d’âges que vous souhaitez représenter dans la pyramide démographique.

Par exemple, supposons que vous utilisiez une table provenant du bureau de recensement américain qui contient des données de population, de sexe et d’âge.

Pour créer un compartiment et diviser une mesure en deux groupes

1. Téléchargez et ouvrez le classeur suivant dans Tableau Public.
    1. Accédez à [https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateaPopulationPyramid/Sheet1](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateaPopulationPyramid/Sheet1).
    2. Cliquez sur Télécharger le classeur dans le coin supérieur droit, puis ouvrez le classeur.
2. Sélectionnez Feuille de calcul > Effacer > Nouvelle Feuille.
3. Dans le volet Données, cliquez avec le bouton droit sur le champ **Age** et sélectionnez Créer > Compartiments.
4. Dans la boîte de dialogue Créer des compartiments, entrez une taille de compartiment en fonction des tranches d’âge qui vous intéressent, puis cliquez sur OK.
    
    Dans cet exemple, la taille du compartiment est égale à 10. Cela implique que les tranches d’âge sont définies par incréments de 10 ans.
    
    ![Boîte de dialogue Modifier les classes pour ajouter un nouveau nom de champ et spécifier la taille des classes.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/pop_pyra_bin.png)
5. Faites glisser le compartiment que vous venez de créer sur l’étagère des lignes.
    
    ![Une table avec des classes d’âge de 0 à 80.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/pop_pyra_initial.png)
6. Sélectionnez Analyse > Créer un champ calculé, puis procédez comme suit :
    
    - Entrez un nouveau nom pour le calcul. Pour cet exemple, entrez **Population masculine**.
    - Saisissez une formule similaire à la suivante pour isoler la composante masculine de la population :
        
        `IF [Gender] = 1 THEN [ESTBASE2010] END`
        
        Dans ce cas, les données de recensement définissent la valeur masculine de Gender comme étant "1". Le champ "ESTBASE2010" contient les valeurs de population estimées.
7. Comme à l’étape 5, sélectionnez Analyse > Créer un champ calculé, puis procédez comme suit :
    
    - Entrez un nouveau nom pour le calcul. Pour cet exemple, entrez **Population féminine**.
    - Saisissez une formule similaire à la suivante pour isoler la composante féminine de la population :
        
        `IF [Gender] = 2 THEN [ESTBASE2010] END`
        
        Dans ce cas, les données de recensement définissent la valeur féminine de Gender comme étant "2". Le champ "ESTBASE2010" contient les valeurs de population estimées.
8. Faites glisser les champs calculés que vous venez de créer sur l’étagère des colonnes et le champ **Gender** sur l’étagère Couleur.
    
    **Remarque :** Pour modifier l’attribution des couleurs, cliquez sur l’étagère Couleur, puis sur Modifier les couleurs.
9. Cliquez avec le bouton droit sur l’axe correspondant à Population masculine, sélectionnez Modifier l’axe, cochez la case Inversé pour inverser l’ordre des valeurs affichées sur l’axe, puis cliquez sur OK.
    
    ![Une boîte de dialogue permettant de modifier un axe, avec des options de plage, d’échelle et de titres.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/pop_pyra_axis.png)

Une fois que vous avez changé l’ordre de tri du compartiment, la pyramide de population est similaire à la suivante :

![Diagramme à barres illustrant la comparaison des populations d’hommes et de femmes par groupe d’âge.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/pop_pyra_final.png)