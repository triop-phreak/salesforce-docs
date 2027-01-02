---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: adee47cd0535af95fd6653ed2e0f428c8a5d77f539a18db6311d6f9d1496bceb
title: "Exemple : Ajouter un paramètre à une vue de carte"
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/parameters_ex1parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/parameters_ex1parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 740e98c26b5e070c239676c5b41c3b45ece59ce2c0486e6c470c3629e0c04d23
description: "example: add a parameter to a map view to set a birth rate threshold."
products:
  - Tableau Desktop
  - Tableau Public
---
[Passer au contenu principal](#main-content)

# Exemple : Ajouter un paramètre à une vue de carte

Cet exemple utilise l’exemple de source de données Indicateurs Mondiaux pour démontrer l’opération suivante :

- Comment créer une vue de carte qui montre le taux de natalité pour chaque pays du monde.
- Comment créer un champ calculé qui distingue les pays/régions à faible taux de natalité de ceux à taux de natalité élevé.
- Comment créer et afficher un paramètre de sorte que les utilisateurs puissent voir le seuil pour un taux de natalité faible par rapport à un taux de natalité élevé.

## Créer une vue cartographique

1. Dans le volet Données, double-cliquez sur Latitude puis Longitude.
    
    Tableau ajoute la Longitude dans les Colonnes, et la Latitude dans les Lignes respectivement, et affiche une carte du monde
2. Faites glisser la dimension Année sur Filtres.
3. Dans la boîte de dialogue Filtrer le champ \[Année\], sélectionnez Années, puis cliquez sur Suivant :
    
    ![Une boîte de dialogue de champ de filtre avec une liste d’options permettant de filtrer les données par année.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/parameter_example1.png)
4. Dans la boîte de dialogue Filtre \[Année d’année\], sélectionnez 2012, puis cliquez sur OK :
    
    ![Une boîte de dialogue de filtre avec des cases à cocher pour sélectionner les années 2002 à 2012.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/parameter_example2.png)
5. Faites glisser la dimension Pays sur Détail .
6. Réglez le type de repères sur Carte :
    
    ![menu déroulant dans la fiche Repères développé pour afficher différentes options de type de graphique, avec la carte sélectionnée.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/filled_pie1.png)
7. Faites glisser la mesure Taux de natalité vers Étiquettes.

Vous disposez maintenant d’une carte indiquant les taux de natalité pour les pays/régions à travers le monde :

![Une carte du monde avec des étiquettes de pourcentage.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/parameter_example4.png)

Vous pouvez effectuer un zoom sur la carte ou passer la souris afin de consulter une infobulle pour chaque pays.

## Création d’un champ calculé afin de définir un seuil

Vous allez ensuite distinguer entre les pays à faible taux de natalité et ceux à taux de natalité élevé.

1. Dans le menu supérieur, sélectionnez Analyse > Créer un champ calculé.
2. Nommez le champ `High Birth Rate` et tapez ou collez ce calcul dans le champ de formule :
    
    `IF ([Birth Rate]) >= 0.014 THEN "High" ELSE "Low" END`
    
    La valeur 0.014 équivaut à 1,4 %. La plage de valeurs que l’on voit sur la carte va de moins de 1 % à près de 5 %.
    
    Lorsque vous cliquez sur OK pour appliquer et enregistrer ce calcul, Tableau le catégorise en tant que dimension.
3. Faites glisser Taux de natalité élevé vers Couleur.
    
    La carte montre maintenant les pays/régions à faible taux de natalité dans une couleur, et ceux à taux de natalité élevé dans une autre :
    
    ![Une carte illustrant les variances mondiales des taux de natalité.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/parameter_example6.png)
    
    Par contre, la définition d’un taux de natalité élevé comme étant égal ou supérieur à 1,4 % est arbitraire. Cette valeur a été choisie parce qu’elle divisait les pays/régions du monde de manière quasi-égale.
    
    Au lieu de cela, vous pouvez laisser les utilisateurs définir le seuil, ou leur donner un contrôle permettant de voir comment la modification du seuil modifie la carte. Pour cela, vous devez créer un paramètre.
    
    ## Créer un paramètre

1. Cliquez avec le bouton droit de la souris (Ctrl+clic sur Mac) dans le volet Données et sélectionnez Créer > Paramètre.
    
    **Remarque :** Si vous avez cliqué dans un champ du volet Données, certains champs peuvent être remplis. Il vous suffit alors de modifier ces champs selon les besoins.
2. Dans la boîte de dialogue Créer un paramètre, nommez le nouveau paramètre `Set Birth Rate` et configurez-le comme indiqué :
    
    ![Un volet Modifier les paramètres avec des options permettant de nommer le paramètre et de définir les propriétés et la plage de valeurs.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/parameter_example7.png)
    
    Pour plus d’informations sur les champs dans la boîte de dialogue Créer un paramètre, consultez [Créer des paramètres](https://help.tableau.com/current/public/desktop/fr-ca/parameters_create.htm).
    
    Le Type de données étant Flottant, la commande de paramètre, lorsque vous l’affichez dans la procédure suivante, se présente sous la forme d’un curseur. La raison est que les valeurs en virgule flottante sont continues. ll existe un nombre infini de valeurs possibles.
    
    La Valeur actuelle définit la valeur par défaut pour le paramètre : 0,019 correspond à 1,9 %. La section Plage de valeurs définit les valeurs minimum et maximum, ainsi que la taille du pas, à savoir la quantité minimale de modification de la valeur.
3. Cliquez sur OK.

## Création et affichage de la commande de paramètre

Vous devez maintenant connecter le paramètre au champ Taux de natalité élevé.

1. Faites un clic droit sur Taux de natalité élevé dans le volet Données et choisissez Modifier.
2. Remplacez la valeur codée de manière irréversible 0.014 dans la définition du filtre par le nom du paramètre :
    
    `IF ([Birth Rate]) >= [Set Birth Rate] THEN "High" ELSE "Low" END`
    
    Cliquez ensuite sur OK.
3. Faites un clic droit sur le paramètre Définir taux de natalité dans le volet Données et sélectionnez Afficher la commande de paramètre.

Par défaut, la commande de paramètre s’affiche sur la droite. Vous-même et les utilisateurs de votre vue pouvez désormais augmenter ou diminuer cette valeur de manière incrémentielle pour voir comment la modification de la définition de "taux de natalité élevé" affecte la carte.

![Une carte illustrant les variances mondiales des taux de natalité avec une zone de paramètres permettant à l’utilisateur de visualiser les repères à un certain niveau.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/parameter_example8.png)