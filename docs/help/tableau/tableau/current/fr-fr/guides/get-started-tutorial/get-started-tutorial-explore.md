---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f3bd41559ded90b27bdd17d90f791804351d764fb9eced300549b4fc6634051c
title: "Étape 4 : Explorer vos données géographiquement"
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/guides/get-started-tutorial/get-started-tutorial-explore.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/fr-fr/get-started-tutorial-explore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b946f3570d7733f78b1f8e83fdadffb1022d44238b41ca56353baecff4b02474
description: "Tutorial step 4: explore your data geographically by building a map view."
---
[Passer au contenu principal](#main-content)

# Étape 4 : Explorer vos données géographiquement

Vous avez créé une vue efficace qui vous permet d’analyser les ventes et les profits par produit sur plusieurs années. Et après avoir examiné les ventes de produits dans la région South, vous décidez d’étudier les tendances et les caractéristiques dans cette région.

Étant donné que vous examinez des données géographiques (champ Région), vous avez la possibilité de créer une carte. Les cartes sont un moyen idéal d’afficher et d’analyser ce type d’informations. Et en plus, elles ont belle allure.

Pour cet exemple, Tableau a déjà affecté le rôle géographique approprié aux champs Pays, État/province, Ville et Code postal. car il a reconnu que chacun de ces champs contenait des données géographiques. Vous pouvez donc vous mettre à créer d’emblée votre vue Carte.

En savoir plus : Se familiariser avec les rôles géographiques

Tableau reconnaît un grand nombre de données géographiques courantes, par exemple les noms de départements et de villes. Lorsque Tableau reconnaît ce type de données, il attribue automatiquement aux champs des rôles géographiques appropriés afin qu’ils deviennent des champs géographiques.

Les champs géographiques affichent des icônes de globe ![Icône de globe qui identifie les champs de données géographiques](/tableau/current/fr-fr/guides/get-started-tutorial/fr-fr/Img/gs_Explore16_24x13.png) dans le volet **Données**. Si un rôle géographique est affecté à un champ, Tableau crée automatiquement une vue Carte lorsque vous ajoutez le champ à **Detail** sur la fiche Repères. Nous y reviendrons plus en détail.

Si Tableau ne reconnaît pas vos données comme étant des données géographiques, vous pouvez affecter un rôle géographique manuellement à chacun des champs pertinents.

Vous avez le choix entre plusieurs rôles géographiques :

- Aéroport
- Indicatif régional (É.-U.)
- CBSA/MSA (É.-U.)
- Ville
- Circonscription (É.-U.)
- Pays/région
- Comté
- NUTS Europe
- État/province
- Code postal

  
![Image d’attribution manuelle de rôles géographiques à des champs](/tableau/current/fr-fr/guides/get-started-tutorial/fr-fr/Img/gs_Explore1.png)

## Créer une carte

Repartez à zéro avec une nouvelle feuille de calcul.

1. Dans la partie inférieure de l’espace de travail, cliquez sur l’icône **Nouvelle feuille de calcul**.

![Mise en surbrillance de l’icône Nouvelle feuille de calcul](/tableau/current/fr-fr/guides/get-started-tutorial/fr-fr/Img/gs_explore17.png)

Tableau conserve votre précédente feuille de calcul et en crée une nouvelle afin que vous puissiez continuer à explorer vos données sans perdre votre travail.

4. Dans le volet **Données**, double-cliquez sur **État/province** pour l’ajouter à **Détails** sur la fiche Repères.

Vous avez maintenant une carte !

![Une carte de symboles du Canada et de la zone continentale des États-Unis](/tableau/current/fr-fr/guides/get-started-tutorial/fr-fr/Img/gs_explore3.png)

En savoir plus : Double-cliquer pour ajouter des champs géographiques

Vous pouvez double-cliquer sur des champs pour les ajouter rapidement à la vue. Lorsque vous double-cliquez sur un champ géographique spécifiquement, il est automatiquement ajouté à Détails dans la fiche Repères, et une carte est créée avec des repères pour chaque lieu répertorié dans le champ.

Étant donné que Tableau sait déjà que les noms d’État sont des données géographiques, et parce que le rôle géographique **État/province** est attribué à la dimension État, Tableau crée automatiquement une carte.

Il existe un repère pour chacun des 48 États contigus dans votre source de données. (L’Alaska et Hawaï ne sont malheureusement pas inclus dans votre source de données, donc ils sont laissés de côté.)

Notez que le champ **Pays** est également ajouté à la vue. Cela s’explique par le fait que les champs géographiques dans Exemple - Hypermarché font partie d’une hiérarchie. Il est possible d’ajouter automatiquement des niveaux supérieurs à la hiérarchie en tant que niveau de détail.

De plus, les champs Latitude et Longitude générés sont ajoutés aux étagères Colonnes et Lignes. Vous pouvez y penser comme à des champs X et Y. Ils sont essentiels à chaque fois que vous souhaitez créer une carte parce que chaque lieu dans vos données est associé à une valeur de latitude et de longitude. Ces champs sont parfois générés par Tableau à partir de champs géographiques dans vos données. Ou vos données peuvent contenir leurs propres valeurs de latitude et de longitude. Vous trouverez des ressources complémentaires à ce sujet dans la bibliothèque d’apprentissage.

Maintenant, c’est une chose d’avoir une jolie carte sur la continuité États-Unis/Canada, mais rappelons-nous que votre but était d’étudier ce qui se passe dans la région South.

13. Faites glisser **Region** sur l’étagère **Filtres**, puis filtrez jusqu’au niveau **South** uniquement. La carte effectue un zoom sur la région South (un repère pour chaque État, soit 11 au total).

Vous souhaitez maintenant voir comment vos données se présentent pour cette région, donc vous commencez à faire glisser d’autres champs vers la fiche Repères :

15. Faites glisser la mesure **Sales** vers **Couleur** sur la fiche Repères.
    
    ![Une carte de 11 États du Sud des États-Unis colorés dans différentes nuances de bleu](/tableau/current/fr-fr/guides/get-started-tutorial/fr-fr/Img/gs_explore2.png)

La vue se met automatiquement à jour pour devenir une carte pleine, et attribue une couleur à chaque État en fonction de ses ventes totales. Étant donné que vous explorez les ventes de produits, vous souhaitez que vos ventes apparaissent en USD. Cliquez sur le champ **Sum(Sales)** sur la fiche **Repères** et sélectionnez **Format**. Pour Nombres, sélectionnez **Devise**.

Chaque fois que vous ajoutez une mesure continue qui contient des nombres positifs (par exemple des ventes) à Couleur sur la fiche Repères, votre carte pleine se colore en bleu. Les valeurs négatives sont associées à la couleur orange.

Il peut arriver que vous ne souhaitiez pas du bleu pour votre carte. Vous préférez peut-être le vert, ou vos données traitent de sujets qui ne devraient pas être représentés par la couleur bleu, par exemple les feux de forêt ou les embouteillages. Cela pourrait porter à confusion.

Aucun souci, vous pouvez modifier la palette de couleurs comme vous le faisiez précédemment.

20. Cliquez sur **Couleur** sur la fiche Repères et sélectionnez **Modifier les couleurs**.

Pour cet exemple, vous voulez voir quels États sont performants et quels États affichent des ventes médiocres.

22. Dans la liste déroulante Palette, sélectionnez **Orange-bleu divergent** et fermez la boîte de dialogue. Vous pourrez ainsi distinguer rapidement les bons élèves et les mauvais élèves.

Votre vue se met à jour comme suit :

![Carte avec une palette Orange-bleu divergent basée sur les ventes totales de l’État](/tableau/current/fr-fr/guides/get-started-tutorial/fr-fr/Img/gs_Explore5.png)

Un instant ! Cela fait beaucoup d’orange ! Que s’est-il passé ?

Les données sont exactes, et _techniquement_, vous pouvez comparer les mauvais élèves et les bons élèves, mais est-ce que cela recouvre toute la réalité ?

Les ventes sont-elles à ce point désastreuses dans certains États, ou y a-t-il simplement plus d’acheteurs en Floride pour vos produits ? Peut-être que vos magasins plus petits ou moins nombreux dans les États qui s’affichent en orange. Ou alors les États qui s’affichent en bleu ont une densité de population plus élevée, donc une plus grande réserve d’acheteurs pour vos produits.

Quoi qu’il en soit, vous n’allez pas montrer cette vue à votre responsable car vous n’êtes pas sûr que les données présentent une histoire utile.

29. Cliquez sur l’icône **Annuler** ![Icône de flèche pointant vers la gauche.](/tableau/current/fr-fr/guides/get-started-tutorial/fr-fr/Img/gs_Explore22.png) dans la barre d’outils pour revenir à la jolie vue bleue.

Il reste toutefois un problème de couleur. Tout a l’air parfait. Voilà le problème.

À première vue, il semble que la Floride affiche les meilleurs résultats. Pointer sur son repère révèle un total de ventes de 89 474 USD, par rapport à la Caroline du Sud, par exemple, qui n’obtient que 8 482 USD de ventes. Par contre, l’un des États de la région Sud a-t-il été _rentable_ ?

32. Faites glisser **Profit** sur **Couleur** sur la fiche Repères pour voir si vous pouvez répondre à cette question.

![Carte aux couleurs divergentes bleu-orange basée sur les bénéfices totaux de l’État](/tableau/current/fr-fr/guides/get-started-tutorial/fr-fr/Img/gs_Explore6.png)

Voilà qui est mieux ! Le profit consistant souvent à la fois en valeurs positives et négatives, Tableau sélectionne automatiquement la palette de couleurs divergente Orange-bleu pour afficher rapidement les États associés à un profit négatif et ceux associés à un profit positif.

Il apparaît maintenant clairement que le Tennessee, la Caroline du Sud et la Floride ont un profit négatif, bien qu’ils aient de bons chiffres, et même d’excellents chiffres de vente. Alors pourquoi ? Vous allez répondre à cette question à l’étape suivante.

Vérifiez votre travail ! Découvrez « Créer une carte » en action

_Cliquez sur l’image pour le rejouer_  

**Remarque** : les détails de ce GIF peuvent ne pas correspondre exactement à ce qui s’affiche à l’écran.

Passez à l’étape [Étape 5 : Explorer en détail](https://help.tableau.com/current/guides/get-started-tutorial/fr-fr/get-started-tutorial-drilldown.htm)