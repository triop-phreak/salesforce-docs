---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9dcd2180b087ed38b526c555e0be18f467a9b63192a267cd58d480bebc638a9c
title: Visualiser la loi de Benford
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/benford.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/benford.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f98ef5ef89c79f02905fafd5cd1ad84b90ce5ded3b256f40b5e8b844350468a9
description: Visualize Benford's Law in Tableau using calculated fields to detect anomalies in leading digits.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Visualiser la loi de Benford

La loi de Benford est une loi mathématique qui énonce que le premier chiffre significatif, ou le plus à gauche, dans de nombreuses sources de données empiriques a une fréquence de distribution très spécifique. Plus précisément, le nombre 1 apparaît en tant que premier chiffre significatif environ 30 % du temps, et à mesure qu’ils augmentent, les nombres apparaissent moins fréquemment, avec le chiffre 9 qui apparaît moins de 5 % du temps. Lorsque des fraudeurs fabriquent des données, ils ne savent pas nécessairement créer des données factices conformes à la loi de Benford, ce qui, dans certains cas, rend possible la détection des données factices ou du moins créent des doutes quant à leur véracité.

Cet article décrit comment appliquer la loi de Benford aux données de ventes, à l’aide de la source de données Exemple - Hypermarché fournie avec Tableau Desktop.

Le processus nécessite que vous procédiez ainsi :

1. Créez des champs calculés à utiliser dans votre vue.
2. Paramétrez la vue.

Les sections suivantes répartissent ces procédures en des instructions spécifiques.

## Créer des champs calculés à utiliser dans votre vue

1. Dans le champ Analyse, sélectionnez Créer un champ calculé pour ouvrir l’éditeur de calcul. Nommez le calcul Leftmost Integer et entrez ou collez ce qui suit dans la zone de formule :
    
    `LEFT(STR([Sales]),1)`
2. Créez un second champ calculé et appelez-le Loi de Benford. Entrez ou collez ce qui suit dans la zone de formule :
    
    `LOG(INT([Leftmost Integer])+1)-LOG(INT([Leftmost Integer]))`

## Paramétrer la vue

1. Dans le volet Données, faites glisser Leftmost Integer vers Colonnes, puis faites glisser Orders(Count) vers Lignes.
2. Cliquez sur CNT(Orders) sur Lignes et choisissez Calcul de table rapide > Pourcentage du total.
    
    Votre vue affiche maintenant la répartition des premiers chiffres, et la taille des barres (décroissante de la gauche vers la droite) suggère que les données, dans ce cas, sont conformes à la loi de Benford. Nous pouvons toutefois aller plus loin pour cadrer les données en ajoutant des répartitions de référence.
3. Depuis le volet Données, faites glisser Benfords Law vers Détails sur la fiche Repères. Cliquez sur Benfords Law sur la fiche Repères et sélectionnez Mesure > Minimum.
4. Passez du volet Données au volet Analyse et faites glisser Bande de distribution dans la vue. Déposez sur Cellule.
    
    ![Un tableau de bord montrant la pile de bande de distribution personnalisée glissée vers la vue avec une flèche pointant vers l’option qui permet d’ajouter une bande de distribution de cellules.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/benford1.png)
    
    Remarque : les bandes de distribution sont prises en charge sur les plates-formes Web à partir de Tableau 10.2.
5. Dans la boîte de dialogue Modifier une ligne, bande ou zone de référence, effectuez les tâches suivantes :
    
    1. Cliquez dans le champ Valeur pour afficher un ensemble d’options supplémentaire :
        
        ![La boîte de dialogue Modifier la ligne, la bande ou la boîte de référence affiche les paramètres des calculs de ligne et de bande de référence, avec mise en surbrillance des options de valeur de calcul pour les pourcentages.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/benford2.png)
    2. Dans la zone Pourcentages, entrez `80,100,120`.
        
        Ceci indique que vous souhaitez des bandes s’étendant de 80 à 100 , et de 100 à 120 %. Vous devez ensuite indiquer la valeur à laquelle les pourcentages font référence.
    3. Dans le champ Pourcentage de, choisissez MIN(Loi de Benford).
        
        Le champ Valeur doit maintenant afficher `80%,100%,120% of Average Min. Benfords Law`.
    
    Lors des étapes restantes, vous allez configurer l’apparence des bandes de référence :
    
    1. Définissez Étiquette sur Aucune.
    2. Définissez Ligne sur la ligne la plus fine disponible.
    3. Choisissez Remplir en-dessous.
    4. Dans Remplir, sélectionnez Feu rouge.
    5. Cliquez ensuite sur OK pour quitter la boîte de dialogue Modifier une ligne, bande ou zone de référence.
6. Cliquez sur le bouton de la barre d’outils pour afficher les étiquettes de repère : ![Ajouter une icône d’étiquette sur la fiche Repères.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/marklabels.png)

La vue obtenue devrait ressembler à celle-ci :

![Un graphique à barres affiche la fréquence des entiers les plus à gauche.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/benford3.png)

Même si Superstore correspond à des données de démonstration, ces dernières sont réalistes dans la mesure où elles sont conformes à la loi de Benford. Les barres bleues qui indiquent les pourcentages réels des chiffres initiaux sont parfaitement alignées avec la valeur 100% (c’est-à-dire la ligne qui sépare la zone verte de la zone jaune dans les bandes de distribution) affichant les valeurs Benford attendues dans la vue.