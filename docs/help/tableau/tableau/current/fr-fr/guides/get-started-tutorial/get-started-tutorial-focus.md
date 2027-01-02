---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b53f1efc8035bc9f7f31b3a8fd49b7ca3636c2f97ca7ecd9a93fd704c6d1597d
title: "Étape 3 : Glisser-déplacer des données pour un premier aperçu"
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/guides/get-started-tutorial/get-started-tutorial-focus.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/fr-fr/get-started-tutorial-focus.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 14b0dcc76c2dc42cac42c883ff9657ead5517594f9ed025619b3a1b3d8b1adc4
description: "Tutorial step 3: focus your results using filters and color."
---
[Passer au contenu principal](#main-content)

# Étape 3 : Centrer vos résultats

Vous avez créé une vue de ventes de produits représentée par catégorie et sous-catégorie. Vous progressez, mais il reste beaucoup de données à trier. Vous avez besoin d’identifier facilement les points de données intéressants et de vous concentrer sur des résultats spécifiques. Cela tombe bien, Tableau propose des options fort utiles.

Vous pouvez utiliser les filtres et les couleurs pour vous centrer sur les détails qui vous intéressent. Après avoir effectué cette mise au point, vous pouvez commencer à utiliser d’autres fonctions Tableau Desktop pour interagir avec les données.

## Ajouter des filtres à votre vue

Vous pouvez utiliser des filtres pour inclure ou exclure des valeurs dans votre vue. Dans cet exemple, vous décidez d’ajouter deux filtres simples à votre feuille de calcul afin de faciliter l’analyse des ventes de produits par sous-catégorie pour une année spécifique.

1. Dans le volet Données, faites un clic droit sur **Order Date** et sélectionnez **Afficher le filtre**.
2. Répétez l’étape ci-dessus pour le champ **Sub-Category**.
    
    Les filtres sont ajoutés sur le côté droit de votre vue dans l’ordre dans lequel vous les avez sélectionnés. Les filtres sont des types de fiches et peuvent être déplacés sur le canevas en cliquant sur le filtre et en le déposant sur un autre emplacement de la vue. Lorsque vous déplacez le filtre, une ligne apparaît et vous indique où vous pouvez déposer le filtre pour le déplacer.
    
    **Remarque** : le tutoriel de prise en main utilise la position par défaut des fiches de filtres.
    
    **En savoir plus sur le filtrage** dans la bibliothèque d’apprentissage (menu supérieur).

![Graphique à barres avec des filtres pour la sous-catégorie et la date de commande](/tableau/current/fr-fr/guides/get-started-tutorial/fr-fr/Img/gs_Drag10.png)

Vérifiez votre travail ! Découvrez « Appliquer des filtres à votre vue » en action

_Cliquez sur l’image pour le rejouer_  

**Remarque** : les détails de ce GIF peuvent ne pas correspondre exactement à ce qui s’affiche à l’écran.

## Ajouter de la couleur à votre vue

L’ajout de filtres vous aide à trier toute cette masse de données. Mais que de bleu ! Il est temps de remédier à cette situation.

Pour le moment, vous êtes en train de contempler les totaux de vente pour vos différents produits. Vous pouvez voir que certains produits ont toujours des ventes faibles et que certains produits peuvent être de bons candidats à la réduction des efforts de vente pour ces gammes de produits. Mais à quoi ressemble la rentabilité globale de vos différents produits ? Faites glisser **Profit** sur Couleur pour voir ce qui se passe.

Depuis le volet **Données**, faites glisser **Profit** vers **Couleur** dans la fiche Repères.

En faisant glisser Profit sur Couleur, vous voyez maintenant apparaître des pertes pour les tables, les bibliothèques et même les machines. Vous venez de révéler une autre information !

![Graphique à barres avec la date de commande, la catégorie et la sous-catégorie sur l’étagère Colonnes ; Sum(Ventes) sur l’étagère Lignes et Sum(Profit) sur Couleur sur la fiche Repères](/tableau/current/fr-fr/guides/get-started-tutorial/fr-fr/Img/gs_Dragcolor1.png)

**Remarque :** Tableau a ajouté une légende de couleurs et attribué automatiquement une palette de couleurs divergentes parce que vos données incluent à la fois des valeurs positives et négatives.

En savoir plus : Utiliser la couleur

L’ajout de couleur améliore l’aspect visuel de votre vue, mais fait également ressortir les données intéressantes. Tableau utilise une palette de couleurs par défaut pour attribuer une couleur aux produits dans votre vue, mais vous n’avez pas à vous limiter à cette palette de couleurs. Vous avez le choix !

Si vous souhaitez utiliser des couleurs différentes de celles affichées, vous pouvez modifier les couleurs ou la palette de couleurs à tout moment. Il vous suffit de cliquer sur **Couleur** dans la fiche Repères, puis de cliquer sur **Modifier les couleurs**. Vous pouvez sélectionner une palette de couleurs différente dans la boîte de dialogue Modifier les couleurs qui s’ouvre.

**Remarque :** le tutoriel de prise en main utilise la palette de couleurs par défaut.

Selon les données de votre vue, la boîte de dialogue Modifier les couleurs peut vous présenter une palette de couleurs divergentes plutôt qu’une palette de couleurs catégorielle.

Les palettes de couleurs divergentes se présentent comme dans l’image ci-dessous. Elles sont généralement attribuées à des champs continus.

![Palettes de couleurs divergentes répertoriées dans le menu Modifier les couleurs](/tableau/current/fr-fr/guides/get-started-tutorial/fr-fr/Img/gs_Dragcolor2.png)

Si vous utilisez une légende, elle peut se présenter comme l’image ci-dessous. Les palettes de couleurs catégorielles telles que celle-ci sont généralement attribuées à des champs discrets.

![Palettes de couleurs catégorielles répertoriées dans le menu Modifier les couleurs](/tableau/current/fr-fr/guides/get-started-tutorial/fr-fr/Img/gs_Drag12.png)

Vérifiez votre travail ! Découvrez « Ajouter de la couleur à votre vue » en action

_Cliquez sur l’image pour le rejouer_  

**Remarque** : les détails de ce GIF peuvent ne pas correspondre exactement à ce qui s’affiche à l’écran.

## Trouver les informations clés

Comme vous l’avez appris, vous pouvez explorer vos données à mesure que vous créez des vues avec Tableau Desktop. L’ajout de filtres et de couleurs vous aide à mieux visualiser vos données et à identifier d’emblée les problèmes.

L’étape suivante consiste à interagir avec votre vue pour que vous puissiez commencer à dessiner vos conclusions.

À l’analyse de votre vue, vous avez pu constater qu’il y avait des produits non profitables, mais maintenant, vous voulez voir si ces produits l’ont été année après année.

Il est temps de sortir vos filtres pour examiner la question de plus près.

1. Dans la vue, dans la fiche de filtre **Sub-Category**, désélectionnez toutes les cases à cocher, sauf **Bookcases**, **Machines**, et **Tables**.
    
    ![Graphique à barres avec une palette de couleurs divergentes pour montrer les profits et les pertes des sous-catégories](/tableau/current/fr-fr/guides/get-started-tutorial/fr-fr/Img/gs_FocusFilter1.png)
    
    Vous pouvez maintenant voir que, certaines années, les produits Bookcases et Machines étaient en fait profitables. Par contre, les Machines ont récemment cessé d’être rentables. Maintenant que vous avez fait une découverte importante, vous souhaitez collecter davantage d’informations avant de proposer un plan d’action à votre responsable.
    
    Vous décidez, sur une intuition, de représenter votre vue par région :
2. Depuis le volet Données, faites glisser **Region** vers l’étagère **Lignes** et placez-le à droite de Sum(Sales).
    
    Tableau crée une vue comportant plusieurs axes répartis par région.

Vous voyez maintenant les ventes et la rentabilité par produit dans chaque région. En ajoutant une région à la vue et en filtrant la sous-catégorie sur Machines uniquement, vous remarquez que les machines dans la région South affichent des pertes générales plus élevées que dans vos autres régions. Vous avez mis à jour une information cachée !

![Graphiques à barres qui montrent la rentabilité de la sous-catégorie Machines dans chaque région](/tableau/current/fr-fr/guides/get-started-tutorial/fr-fr/Img/gs_Focus_MachineSpike.png)

Cette vue est celle qui intègre le mieux le travail que vous avez réalisé jusqu’à ce stade. Sélectionnez **Tout** dans la fiche de filtre **Sub-Category** (si vous avez modifié votre filtre) pour afficher à nouveau toutes les sous-catégories, nommer la feuille de calcul et ajouter un titre.

6. Dans la partie inférieure gauche de l’espace de travail, double-cliquez sur **Feuille 1** et saisissez **Sales by Product/Region**.
    
    Vous choisissez de centrer votre analyse sur la région South, mais vous ne souhaitez pas perdre la vue que vous avez créée. Dans Tableau Desktop, vous pouvez dupliquer votre feuille de calcul de manière à reprendre là vous vous étiez arrêté.
7. Dans votre classeur, faites un clic droit sur la feuille **Sales by Product/Region** et sélectionnez **Dupliquer**.
8. Renommez la feuille dupliquée en **Sales in the South**.
9. Dans votre nouvelle feuille de calcul, depuis le volet Données, faites glisser **Region** vers l’étagère **Filtres** pour l’ajouter en tant que filtre dans la vue.
10. Dans la boîte de dialogue de filtrage de la région, décochez toutes les cases sauf **South**, puis cliquez sur **OK**.
11. Faites un clic droit sur le champ **Region** sur l’étagère **Lignes** et désélectionnez **Afficher l’en-tête**.

Votre vue se met à jour comme suit.

![Graphique à barres qui montre la rentabilité de la sous-catégorie dans le Sud](/tableau/current/fr-fr/guides/get-started-tutorial/fr-fr/Img/gs_FocusSouth1.png)

Vous pouvez maintenant vous centrer sur les ventes et le profit dans la région South. Vous voyez immédiatement que les ventes de machines affichent des pertes en 2022 et à nouveau en 2025. Ce sont des résultats qu’il faut passer au crible !

4. Enregistrez votre travail en sélectionnant **Fichier** > **Enregistrer sous**. Donnez un nom à votre classeur, par exemple Regional Sales and Profits.

En savoir plus : Comment Tableau organise vos classeurs enregistrés

Lorsque vous installez Tableau, il crée automatiquement un répertoire de dossiers pour vous sous **Documents** > **Mes Documents** > **Mon dossier Tableau**. Mon dossier Tableau contient de nombreux dossiers pour les sources de données, les classeurs enregistrés, les données de géocodage et autres.

**En savoir plus sur l’enregistrement de votre classeur sous différents types de fichiers Tableau** dans la bibliothèque d’apprentissage (menu supérieur).

Vérifiez votre travail ! Découvrez « Trouver les informations clés » en action ci-dessous

_Cliquez sur l’image pour le rejouer_  

**Remarque** : les détails de ce GIF peuvent ne pas correspondre exactement à ce qui s’affiche à l’écran.

## Résumé de l’étape

Dans cette étape, vous avez utilisé les filtres et les couleurs pour travailler plus facilement avec vos données. Vous avez également découvert quelques fonctions amusantes Tableau qui vous aident à répondre à des questions clés sur vos données. Vous avez appris comment :

- Appliquer des filtres et des couleurs pour vous centrer facilement sur les domaines de vos données qui vous intéressent le plus.
- Interagit avec votre graphique en utilisant les outils fournis par Tableau.
- Dupliquer des feuilles de travail et enregistrer vos modifications pour continuer à explorer vos données de différentes manières sans perdre votre travail.

Une fois que vous avez exploré vos données dans Tableau Desktop, vous avez identifié les domaines qui vous intéressent. Vous savez que les ventes et le profit de la région South sont un problème, mais vous n’avez pas encore la solution. Vous souhaitez rechercher d’autres facteurs susceptibles d’expliquer ces résultats ? Vous allez ensuite utiliser une autre fonction clé de Tableau pour exploiter les données géographiques.

Passez à l’étape [Étape 4 : Explorer vos données géographiquement](https://help.tableau.com/current/guides/get-started-tutorial/fr-fr/get-started-tutorial-explore.htm).