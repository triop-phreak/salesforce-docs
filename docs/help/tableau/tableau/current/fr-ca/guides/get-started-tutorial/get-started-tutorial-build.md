---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ad4650c3124a2d388081286f3c92860d95ecd273b077927f897c112b01ae55ad
title: "Étape 6 : Créer un tableau de bord présentant vos connaissances"
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/guides/get-started-tutorial/get-started-tutorial-build.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/fr-ca/get-started-tutorial-build.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 31ebf386ea8e897015fc3e9775d49a81e5bea4a5cfee2a8a5f48293b1ab377ab
description: "Tutorial step 6: build a dashboard to show your insights and add interactivity."
---
[Passer au contenu principal](#main-content)

# Étape 6 : Créer un tableau de bord présentant vos connaissances

Vous avez créé quatre feuilles de calcul qui transmettent des informations importantes à porter à la connaissance de votre responsable. Vous avez maintenant besoin d’un moyen de montrer les pertes dans le Tennessee, en Caroline du Nord et en Floride et d’expliquer certaines des raisons pour lesquelles les bénéfices sont faibles.

Pour cela, vous pouvez utiliser des tableaux de bord et afficher plusieurs feuilles de calcul à la fois, et, si vous le souhaitez, interagir avec elles.

Pour des ressources et vidéos connexes, consultez [Création de tableaux de bord dans Tableau Desktop](https://www.tableau.com/fr-ca/node/106947?playlist=509089).

## Configurer votre tableau de bord

Vous souhaitez mettre l’accent sur le fait que certains articles vendus dans certains lieux affichent des résultats médiocres. La vue en graphique à barres du profit et votre vue cartographique démontrent ce point de manière éloquente.

1. Cliquez sur le bouton **Nouveau tableau de bord**.
    
    ![Icône Nouveau tableau de bord](/tableau/current/fr-ca/guides/get-started-tutorial/fr-ca/Img/gs_Build1.png)
2. Dans le volet **Tableau de bord** sur la gauche, vous verrez les feuilles que vous avez créées. Faites glisser **Ventes dans le Sud** vers votre tableau de bord vide.
3. Faites glisser la **carte des profits** vers votre tableau de bord et déposez-le au-dessus des ventes de la vue « Sud ».

Votre tableau de bord se met à jour et se présente comme suit :

![Tableau de bord avec les feuilles « Carte des profits » et « Ventes dans le Sud »](/tableau/current/fr-ca/guides/get-started-tutorial/fr-ca/Img/gs_Build2.png)

Vous pouvez maintenant voir les deux vues à la fois!

Malheureusement, le graphique à barres est un peu entassé, ce qui n’aide pas votre responsable à comprendre vos données.

## Organiser votre tableau de bord

Les détails de chaque article dans la section **Sous-catégorie** ne sont pas très lisibles dans votre graphique à barres « Ventes dans le Sud ».

En résolvant ce problème, vous aurez davantage de latitude pour communiquer les informations dont vous avez besoin.

1. Dans le graphique « Ventes dans le Sud », faites un clic droit sur une valeur de l’en-tête de colonne **Catégorie** et désélectionnez **Afficher l’en-tête**.
    
    ![Menu dans lequel Afficher l’en-tête est sélectionné](/tableau/current/fr-ca/guides/get-started-tutorial/fr-ca/Img/gs_Build3.png)
2. Dans le graphique « Ventes dans le Sud », faites un clic droit sur l’en-tête « Date de commande/ Sous-catégorie » et sélectionnez « Masquer les étiquettes de champ pour les colonnes ».
    
    ![Le menu des étiquettes de champ de colonne](/tableau/current/fr-ca/guides/get-started-tutorial/fr-ca/Img/gs_build4.png)
    
    Vous avez maintenant masqué les informations superflues de votre tableau de bord tout en préservant la répartition de vos données. L’espace supplémentaire facilite la visualisation des données sur votre tableau de bord, mais éclaircissons encore plus les choses.
3. Faites un clic droit sur le titre **Carte des profits** et sélectionnez **Masquer le titre**.
    
    Le titre « Carte des profits » n’apparaît plus dans le tableau de bord, ce qui libère encore plus d’espace.
4. Répétez cette étape pour le titre de la vue **« Ventes dans le Sud »**.
5. Chaque fois que vous avez sorti une feuille, ses filtres sont apparus aussi. Cela signifie que certains filtres s’affichent en double. Sélectionnez la fiche filtre **Sous-catégorie** sur le côté droit de votre vue, et en haut de la fiche, cliquez sur l’icône **Supprimer** ![Icône Supprimer du tableau de bord](/tableau/current/fr-ca/guides/get-started-tutorial/fr-ca/Img/gs_build5.png).
6. Répétez cette étape pour la seconde fiche filtre **Sous-catégorie** et l’une des fiches filtre **Année de la date de commande**.
7. Cliquez sur la **légende des couleurs Profit** et faites-la glisser de la droite jusque sous le graphique « Ventes dans le Sud ».
8. Enfin, sélectionnez le filtre restant **Année de la date de commande**, cliquez sur sa flèche déroulante, et sélectionnez **Flottant**. Déplacez-le vers l’espace blanc dans la vue cartographique. Dans cet exemple, il est placé juste à proximité d’East Coast, dans l’Océan Atlantique.

Essayez de sélectionner différentes années en appliquant le filtre « Année de la date de commande ». Vos données sont filtrées rapidement pour afficher les performances d’un État, année après année. C’est déjà bien, mais vous pourriez encore faciliter davantage la comparaison.

10. Cliquez sur la flèche déroulante en haut du filtre **Année de la date de commande**, et sélectionnez **Valeur unique (curseur)**.

Votre vue se met à jour comme suit :

![Tableau de bord avec les feuilles « Carte des profits » et « Ventes dans le Sud » avec moins d’en-têtes de colonnes et de filtres](/tableau/current/fr-ca/guides/get-started-tutorial/fr-ca/Img/gs_build6.png)

En savoir plus : Différencier les objets flottants et les objets composés de tuiles dans un tableau de bord

Vous pouvez définir les objets d’un tableau de bord sur **Composé de tuiles** ou **Flottant**.

Les éléments composés de tuiles sont automatiquement dimensionnés en fonction de la zone dans laquelle vous les déposez. Vous pouvez déplacer et dimensionner librement les objets flottants en les détachant des autres objets du tableau de bord. Si vous le souhaitez, vous pouvez inclure à la fois des objets flottants et des objets composés de tuiles dans le même tableau de bord.

**En savoir plus sur l’organisation de votre tableau de bord** dans la bibliothèque d’apprentissage (menu supérieur).

Maintenant, votre tableau de bord a vraiment belle allure! Vous pouvez maintenant comparer facilement le profit et les ventes par année. Mais cela n’est pas très différent de quelques images dans une présentation, et vous avez à votre disposition l’outil Tableau! Rendons donc votre tableau de bord plus séduisant.

Vérifiez votre travail! Découvrez « Organiser votre tableau de bord » en action

_Cliquez sur l’image pour le rejouer_  

**Remarque** : Les détails de ce GIF peuvent ne pas correspondre exactement à ce qui s’affiche à l’écran.

## Ajout d’interactivité

N’aimeriez-vous pas pouvoir afficher les sous-catégories profitables dans des États spécifiques?

1. Sélectionnez la **Carte des profits** dans le tableau de bord et cliquez sur l’icône **Utiliser comme filtre** ![Icône Utiliser comme filtre](/tableau/current/fr-ca/guides/get-started-tutorial/fr-ca/Img/gs_build7.png) en haut à droite.
2. Sélectionnez un État dans la région Sud de la carte.
    
    Les ventes du graphique à barres Sud sont automatiquement mises à jour de manière à n’afficher que les ventes de sous-catégorie dans la région sélectionnée. Vous pouvez rapidement voir les sous-catégories profitables.
3. Cliquez sur une zone de la carte autre que les États du Sud colorés pour effacer votre sélection.

Vous souhaitez également que vos observateurs puissent voir le changement dans les profits en fonction de la date de commande.

5. Sélectionnez le filtre **Année de la date de commande**, cliquez sur la flèche du menu déroulant et sélectionnez **Appliquer aux feuilles de calcul** > **Toutes celles qui utilisent cette source de données**.

Explorez les performances d’un État par année à l’aide de votre nouveau tableau de bord interactif!

Vérifiez votre travail! Découvrez « Ajouter de l’interactivité » en action

Dans ce cas, nous filtrons les ventes réalisées dans la région Sud sur les articles vendus uniquement en Caroline du Nord, puis nous explorons le profit année par année.

_Cliquez sur l’image pour le rejouer_  

**Remarque** : Les détails de ce GIF peuvent ne pas correspondre exactement à ce qui s’affiche à l’écran.

## Renommer et accéder

Vous présentez votre tableau de bord à votre responsable qui l’apprécie beaucoup. Elle l’a appelé « Ventes et profits régionaux », et vous faites de même en double-cliquant sur **Tableau de bord 1** et en saisissant **Ventes et profits régionaux**.

Dans ses recherches, votre responsable estime que la décision d’introduire des machines dans le marché de la Caroline du Nord en 2025 était une _mauvaise idée_.

Votre responsable se réjouit d’avoir ce tableau de bord à explorer, mais elle souhaite également que vous présentiez un plan d’action clair au reste de l’équipe. Elle vous demande de créer une présentation avec vos découvertes.

Heureusement pour vous, vous savez tout sur les histoires dans Tableau.

Passez à l’étape [Étape 7 : Créer une histoire à présenter](https://help.tableau.com/current/guides/get-started-tutorial/fr-ca/get-started-tutorial-story.htm).