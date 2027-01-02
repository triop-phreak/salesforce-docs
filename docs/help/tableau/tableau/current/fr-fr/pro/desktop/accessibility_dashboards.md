---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b30e4989088e230d87ea88aa918d40695a1782b3b59db80d027786623e8b195
title: Créer des tableaux de bord accessibles
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/accessibility_dashboards.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/accessibility_dashboards.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b83705f150173df16627286d0ed1fcd4164c6b007c0c28184dc012a157084e35
description: Build WCAG 2.2 AA-compliant dashboards with keyboard navigation, focus order, and accessible formatting.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Créer des tableaux de bord accessibles

Vous pouvez utiliser Tableau pour créer des tableaux de bord conformes aux Règles pour l’accessibilité des contenus Web (WCAG 2.2 AA). Cette fonction est utile si vous souhaitez rendre vos tableaux de bord accessibles au plus grand nombre de personnes possible, ou si votre travail est soumis aux exigences de la [Section 508 de la législation américaine](https://www.section508.gov/) ou à d’autres réglementations en matière d’accessibilité.

Pour créer un tableau de bord accessible :

1. Créez un tableau de bord dans Tableau Desktop ou dans la création Web sur Tableau Server ou Tableau Cloud
2. Publiez et intégrez ce tableau de bord dans une page Web conforme aux Règles pour l’accessibilité des contenus Web (WCAG 2.2 AA)

Cette rubrique décrit la manière dont les lecteurs d’écran aident les utilisateurs à parcourir les tableaux de bord, l’ordre de lecture des objets ou des vues d’un tableau de bord, les éléments accessibles et les moyens de rendre un tableau de bord existant plus accessible.

## Navigation au clavier dans un tableau de bord et ordre de focus

Tableau contient des raccourcis clavier qui aident les utilisateurs à naviguer exclusivement à l’aide d’un clavier. Pour plus d’informations, consultez [Accessibilité au clavier pour Tableau sur le Web](https://help.tableau.com/current/pro/desktop/fr-fr/access_keyboard_navigation.htm).

Lors de la création d’un clavier, notez que les lecteurs d’écran lisent des vues ou des objets dans un tableau de bord dans l’ordre dans lequel ils ont été ajoutés. Par exemple, si votre tableau de bord contient un objet texte avec des informations qui contribuent à expliquer le tableau de bord, commencez par ajouter cet objet à votre tableau de bord.

Vous pouvez également modifier la hiérarchie de tableau de bord en modifiant directement le fichier XML. Pour plus d’informations, consultez le billet de la communauté Tableau [Comment puis-je définir l’ordre de focus des vues et des objets dans un tableau de bord ?](https://community.tableau.com/s/question/0D54T00000C6USYSA3/how-can-i-set-the-focus-order-of-the-views-and-objects-in-a-dashboard)

## Création de tableaux de bord accessibles

De nombreux élément et objets de l’espace de travail Tableau prennent en charge la navigation au clavier et sont compatibles avec les technologies d’assistance telles que les logiciels de lecture d’écran. Vous pouvez utiliser les éléments suivants sur un tableau de bord que vous souhaitez rendre accessible :

- [Ajouter des objets de tableau de bord et définir leurs options](https://help.tableau.com/current/pro/desktop/fr-fr/dashboards_create.htm#Add_objects)
    
    - Objets Texte
    - Objets Page Web
    - Objets Bouton
    - Objets Image
- Barre d’outils
- Titres de tableau de bord
- Vues, plus spécifiquement :
    - Titre
    - Onglets Classeur
    - Fenêtre Afficher les données
    - Légendes (si visibles)
    - Légendes de catégorie
    - Filtres de valeurs uniques ou multiples
        
        ![Différents éléments de Tableau où appliquer les principes d’accessibilité, avec les numéros d’appel 1 à 8.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/accessibility_callout1.png)

Pour plus d’informations sur les vues, consultez [Créer des vues de données accessibles](https://help.tableau.com/current/pro/desktop/fr-fr/accessibility_overview.htm)

**Remarque :** l’interactivité au sein d’une vue (sélection de repères, infobulles, etc.) n’est pas accessible.

## Procédure pas à pas : rendre des tableaux de bord existants plus accessibles

Prenons pour point de départ un classeur terminé et remontons en arrière pour le rendre plus accessible.

![Un graphique à barres de série chronologique affiche les ventes d'hypermarchés par catégorie de produit et par zone géographique, avec des cases à cocher interactives pour filtrer par catégorie et par année.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_dashboard1.png)

Pour rendre ce classeur plus accessible, nous allons procéder ainsi :

1. [Formater au niveau du tableau de bord et du classeur pour les rendre accessibles](#Format)
2. [Agréger et réduire les repères](#Aggregat)
3. [Éliminer les informations redondantes](#Eliminat)
4. [Utiliser les couleurs et les formes pour différencier les repères](#Use)
5. [Utiliser des filtres pour réduire le nombre de repères dans une vue](#Use2)
6. [Ajouter des légendes](#Add)

Ce tableau de bord est conçu pour afficher les ventes totales pour chaque région de ventes et type de produit. Le graphique en courbes en bas montre les ventes mensuelles par type de produit. L’auteur de ce tableau de bord souhaitait utiliser la couleur pour marquer le tableau de bord avec les couleurs vert et gris de l’entreprise Superstore.

Malheureusement, ce tableau de bord comportait plusieurs fonctionnalités générant des problèmes d’accessibilité pour les utilisateurs, notamment le modèle de couleur de l’entreprise. Les étapes suivantes présentent plusieurs manières de rendre ce tableau de bord plus accessible.

### Formater au niveau du tableau de bord et du classeur pour les rendre accessibles

Le texte vert sur un arrière-plan gris n’offre pas un taux de contraste suffisamment élevé pour les utilisateurs souffrant d’une perte de sensibilité au contraste visuel. Pour renforcer autant que possible le taux de contraste, nous allons rendre l’arrière-plan blanc et utiliser le noir pour les couleurs du texte de notre graphique.

Pour mettre à jour la couleur de la trame de fond du tableau de bord, modifiez l’option Trame de fond du classeur dans le menu **Formater>Tableau de bord** sur **Aucune**.

![La boîte de dialogue Format du tableau de bord offrant une gamme d’options pour personnaliser son apparence, notamment la trame de fond, la police, l’alignement, etc.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_dashboard2.png)

Pour les modifications de mise en forme du texte, nous pourrions modifier manuellement la mise en forme sur chaque feuille de calcul. Cette opération demandera par contre beaucoup de temps. Ce tableau de bord ne comporte que deux vues, mais en général, les tableaux de bord en contiennent davantage.

Pour mettre le texte de notre tableau de bord en noir, sélectionnez **Formater>Classeur** et modifiez **Polices>Tout** en **Noir**.

![Une boîte de dialogue affichant une gamme de couleurs de police dans la palette claire Tableau.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_dashboard3.png)

La couleur de la police est ainsi modifiée en noir sur chaque feuille de notre classeur, ce qui est ensuite appliqué aux vues incluses dans le tableau de bord. Pour des informations externes sur le contraste de couleurs, consultez [Contraste de couleur et pourquoi vous devriez adopter un nouveau point de vue](https://www.smashingmagazine.com/2014/10/color-contrast-tips-and-tools-for-accessibility/).

<table style="width: 100%;"><colgroup><col style="width: 491px;"><col></colgroup><tbody><tr><td>Moins accessible - Contraste faible</td><td>Plus accessible - Contraste élevé</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/fr-fr/Img/access_dashboard_color2.png" alt="Un graphique à barres de série chronologique affiche les ventes d’hypermarchés par catégorie de produits et zone géographique, avec un code couleur pour chaque produit."></td><td><img src="https://help.tableau.com/current/pro/desktop/fr-fr/Img/access_dashboard_color.png" alt="Un graphique en courbes de série chronologique affiche les ventes mensuelles de dix produits sur une période de quatre ans, tandis qu’un graphique à barres fournit une vue complète des ventes par catégorie de produit et par zone géographique."></td></tr></tbody></table>

Pour plus d’informations sur l’ajout de couleurs d’arrière-plan autour des éléments, consultez [Ajouter un remplissage, des bordures et des couleurs d’arrière-plan autour des éléments](https://help.tableau.com/current/pro/desktop/fr-fr/dashboards_organize_floatingandtiled.htm#Add).

### Agréger et réduire les repères

Il se peut que vous souhaitiez communiquer une grande quantité d’informations avec votre tableau de bord ou votre vue. Par contre, une vue dense comportant de nombreux repères, par exemple le graphique à barres en haut de notre vue, peut être difficile à comprendre à l’aide d’un lecteur d’écran ou d’un clavier.

La partie supérieure de la vue dans notre tableau de bord affiche plus de 5 000 repères parce que chaque barre dans le graphique contient le nom de chaque produit dans cette catégorie. Si une vue utilise plus de 1 000 repères, le rendu de la vue s’effectue sur le serveur plutôt que sur le navigateur. Les vues avec rendu sur le serveur ne sont pas prises en charge pour la conformité WCAG. Limitez le nombre de repères à ceux qui soulignent les points de données les plus importants.

Pour rendre cette vue plus accessible, transformez le graphique à barres empilées en graphique à barres en supprimant le champ **Nom du produit** de **Détails**. Le nombre de repères dans la vue passe alors de plus de 5000 à 68.

<table><tbody><tr><th style="text-align: left;">Moins accessible - Trop de repères</th><th style="text-align: left;">Plus accessible - Vue agrégée</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/fr-fr/Img/access_dashboard4.png" alt="Un graphique à barres horizontales empilées affichant les données de vente par zone géographique et catégorie de produit, avec un code couleur pour les ventes de chaque produit."><p>&nbsp;</p></td><td><img src="https://help.tableau.com/current/pro/desktop/fr-fr/Img/access_dashboard5.png" alt="Un graphique à barres horizontales empilées affichant les données de vente par zone géographique et catégorie de produit, avec un code couleur pour les ventes de chaque produit."></td></tr></tbody></table>

Les utilisateurs peuvent également accéder à la fenêtre Afficher les données (activée par défaut) pour vérifier les données sous-jacentes des repères. Les utilisateurs peuvent également télécharger les données depuis cette page vers une application accessible afin de l’afficher de cette manière.

Pour réduire la surcharge cognitive et réduire encore davantage le nombre de repères dans notre champ, nous pouvons créer des groupes de membres associés dans un champ. Pour créer un groupe de produits similaires :

1. Faites un clic droit sur le champ et sélectionnez **Créer** \> **Groupe**.  
    ![Un champ dans le volet Données avec un menu contextuel indiquant où regrouper les champs ou créer un champ calculé.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/ad-hoc4.png)
2. Dans la boîte de dialogue Créer un groupe, sélectionnez plusieurs membres à réunir, puis cliquez sur **Groupe**.

Pour plus d’informations sur le regroupement, consultez [Réunir vos données](https://help.tableau.com/current/pro/desktop/fr-fr/sortgroup_groups_creating.htm). Voici ce à quoi la vue ressemblait avant le regroupement et l’agrégation, par rapport à après :

<table><tbody><tr><th style="text-align: left;">Moins accessible - Trop de repères</th><th style="text-align: left;">Plus accessible - Vue agrégée et vue regroupée</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/fr-fr/Img/access_dashboard4.png" alt="Un graphique à barres horizontales empilées affichant les données de vente par zone géographique et catégorie de produit, avec un code couleur pour les ventes de chaque produit."></td><td><img src="https://help.tableau.com/current/pro/desktop/fr-fr/Img/access_dashboard6.png" alt="Un graphique à barres horizontales empilées affiche les données de vente par zone géographique et par catégorie de produit, avec des segments à code couleur pour chaque produit."></td></tr></tbody></table>

Pour des informations et des exemples sur la construction de ce type de vue, consultez [Garder les choses simples](https://help.tableau.com/current/pro/desktop/fr-fr/accessibility_create_view.htm#SimpleAggregated) dans [Créer des vues accessibles](https://help.tableau.com/current/pro/desktop/fr-fr/accessibility_create_view.htm).

### Éliminer les informations redondantes

Les graphiques à barres agrégées ou regroupées réduisent la surcharge cognitive pour les utilisateurs,mais continuent d’utiliser la couleur pour véhiculer le message lorsque la couleur n’est pas nécessaire. Étant donné que la taille de chaque barre représente les ventes, le champ Ventes n’a pas besoin d’être sur Couleur dans la fiche Repères. La suppression de la couleur supprime également la légende des couleurs lue par le lecteur d’écran.

<table><tbody><tr><th style="text-align: left;">Moins accessible - Repères superflus</th><th style="text-align: left;">Plus accessible - Suppression des repères superflus</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/fr-fr/Img/access_dashboard6.png" alt="Un graphique à barres horizontales empilées affiche les données de vente par zone géographique et par catégorie de produit, avec des segments à code couleur pour chaque produit."></td><td><img src="https://help.tableau.com/current/pro/desktop/fr-fr/Img/accessible_dashboard7.png" alt="Un graphique à barres horizontales illustre les ventes par catégorie de produits dans quatre zones géographiques."></td></tr></tbody></table>

### Utiliser les couleurs et les formes pour différencier les repères

Le graphique en courbes de ce tableau de bord contient des repères différenciés uniquement par la couleur, ce qui les rend difficiles à distinguer pour les personnes atteintes de daltonisme. Le tracé des courbes fournit des informations de position utiles, mais les couleurs ne permettent pas de distinguer clairement les repères de ligne.

![Un graphique en courbes est utilisé pour afficher les ventes mensuelles de divers types de produits.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_dashboard7.png)

Rendez ce graphique en courbes plus accessible en appliquant la palette **Daltonien** et en ajoutant des formes pour renforcer ce qui apparaît en couleur.

Pour appliquer la palette Daltonien :

1. Sélectionnez **Couleur** dans la fiche **Repères**.
2. Sélectionnez **Daltonien** dans le menu **Palette de couleurs**.
    
    ![Une boîte de dialogue de modification des couleurs avec sélection de la palette daltonienne, vous permettant de choisir un élément de données et une couleur à appliquer à l’élément sélectionné.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_dashboard8.png)
3. Sélectionnez **Affecter une palette** et **Appliquer** pour l’appliquer à la vue.

Pour ajouter des formes en plus de couleurs à votre graphique en courbes, créez un graphique de combinaison ou un graphique à axe double :

1. Appuyez sur Ctrl et faites glisser (Commande+faites glisser sur Mac) le champ dans l’étagère **Lignes** pour le copier et placez-le à droite du premier champ. Deux onglets sont créés dans votre fiche Repères, un pour chaque champ de l’étagère Lignes.
2. Sur la fiche Repères, sélectionnez l’onglet inférieur appelé **\[Nom du champ (2)\]**. Sélectionnez **Forme** dans le menu déroulant de la fiche Repères.  
    ![Liste déroulante de fiche Repères avec les options de type de repère, notamment forme, barre, ligne, zone, carré, cercle, texte, carte, secteur, barre de Gantt, polygone et densité.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_dashboard10.png)
3. Sélectionnez le repère Couleur à droite du nom du champ et sélectionnez Forme.
4. ![Options de codage des fiches Repères, y compris la forme, la couleur, la taille, l’étiquette, les détails et l’infobulle.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_dashboard11.png)

Des formes séparées sont créées pour chacun des repères du champ. À ce stade, on distingue deux graphiques différents, un graphique en courbes avec des couleurs, et un nuage de points avec des formes.

Pour fusionner ces deux graphiques en un graphique à axe double, dans l’étagère Lignes, sélectionnez le champ à droit et sélectionnez **Axe double**. Pour plus d’informations sur les graphiques de combinaison, consultez [Créer un graphique de combinaison](https://help.tableau.com/current/pro/desktop/fr-fr/qs_combo_charts.htm).

<table><tbody><tr><th style="text-align: left;">Peu accessible</th><th style="text-align: left;">Plus accessible - Palette Daltonien et formes</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/fr-fr/Img/access_dashboard13.png" alt="Graphique en courbes affichant les ventes mensuelles par catégorie de produits."></td><td><img src="https://help.tableau.com/current/pro/desktop/fr-fr/Img/access_dashboard14.png" alt="Graphique en courbes affichant les ventes mensuelles par type de produit, avec des lignes distinctes pour chaque catégorie de produit."></td></tr></tbody></table>

Le graphique est amélioré mais les couleurs des courbes et des formes commencent à se répéter après l’application du 10ème repère. La vue semble encombrée et difficilement lisible, ce qui génère une surcharge cognitive. Corrigeons cela en ajoutant des filtres et des légendes.

### Utiliser des filtres pour réduire le nombre de repères dans une vue

L’utilisation de filtres aide à réduire le nombre de repères dans la vue de manière à afficher uniquement ce que vous souhaitez que les utilisateurs voient.

Vous pouvez afficher les modes de filtre suivants pour permettre aux utilisateurs de contrôler les données qui sont dans la vue. Voici les modes de filtre actuellement pris en charge par Tableau pour la conformité WCAG :

- **Valeur unique (liste)** : filtre avec des cases d’option. Un seul élément peut être sélectionné à la fois. Proposer à vos utilisateurs des filtres à valeur unique permet de réduire efficacement le nombre de repères dans la vue.
- **Valeurs multiples (liste)** : filtre avec une liste d’éléments (avec cases à cocher) pouvant être sélectionnés en même temps. Les filtres à valeurs multiples permettent d’afficher davantage de repères en même temps.
    
    ![Deux menus déroulants ; le premier est une liste de valeurs uniques pour la catégorie de produit, et le second une liste de valeurs multiples pour la date de commande du produit.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_filters_list.png)
- **Valeur unique (liste déroulante)** : filtre avec une liste déroulante contenant des éléments. Un seul élément peut être sélectionné à la fois. Proposer à vos utilisateurs des filtres à valeur unique permet de réduire efficacement le nombre de repères dans la vue.
- **Valeurs multiples (liste déroulante)** : filtre avec une liste déroulante d’éléments pouvant être sélectionnés en même temps. Les filtres à valeurs multiples permettent d’afficher davantage de repères en même temps.
    
    ![Deux listes déroulantes, l’une avec une valeur unique pour la catégorie de produit et l’autre avec plusieurs valeurs pour la date et l’année de la commande.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_filters_dropdown.png)

Pour afficher un filtre, faites un clic droit sur le champ à utiliser comme filtre, puis sélectionnez Afficher le filtre.

![Menu contextuel pour un champ dans le volet Données avec option « Ajouter à la feuille » sélectionnée.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_showfilter_date.png)

Pour sélectionner le mode de filtre, dans le menu déroulant d’un filtre, sélectionnez le filtre Valeur unique (liste), Valeur unique (liste déroulante), Valeurs multiples (liste) ou Valeurs multiples (liste déroulante).

![Menu contextuel de filtre avec une liste d’options de filtre, y compris : Valeur unique, Valeurs multiples, Les valeurs pertinentes uniquement, Toutes les valeurs de la base de données, Inclure des valeurs et Exclure des valeurs.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_selectfiltertype.png)

Étant donné que le graphique en courbes est une liste à Valeur unique, nous pouvons supprimer l’option Tout du filtre. Dans le menu déroulant du filtre, sélectionnez Personnaliser puis effacez l’option Afficher la valeur “Tout”.

![Un menu contextuel de filtre avec l’option « Afficher la valeur “Tout” » sélectionnée.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_hideshowall.png)

Cette opération réduit le niveau de repères dans la vue afin d’éviter une surcharge cognitive pour ceux qui consultent le tableau de bord.

<table><tbody><tr><th style="text-align: left;">Moins accessible - Trop de repères</th><th style="text-align: left;">Plus accessible - Moins de repères dans la vue</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/fr-fr/Img/access_dashboard14.png" alt="Graphique en courbes affichant les ventes mensuelles par type de produit, avec des lignes distinctes pour chaque catégorie de produit."></td><td><img src="https://help.tableau.com/current/pro/desktop/fr-fr/Img/access_dashboard15.png" alt="Graphique en courbes affichant les tendances des ventes mensuelles par catégorie de produit, avec des lignes distinctes pour les accessoires, les copieurs, les machines, les téléphones et la technologie."></td></tr></tbody></table>

Pour en savoir plus, consultez [Utiliser des filtres pour réduire le nombre de repères dans une vues](https://help.tableau.com/current/pro/desktop/fr-fr/accessibility_create_view.htm#UseFiltersInViews).

Pour rendre la visualisation plus lisible, vous pouvez également :

### Ajouter des légendes

Pour améliorer la lisibilité à l’attention de nos utilisateurs, nous pouvons ajouter un **Objet texte** comportant une description du tableau de bord et des instructions sur la manière d’interagir avec lui, notamment l’utilisation des filtres et des légendes. Pour ajouter un objet Texte :

1. Saisissez Texte dans le menu Objets et faites-le glisser sur le tableau de bord.  
    ![Divers objets de tableau de bord, notamment du texte, des images, des pages Web, des boutons et des extensions.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_dashboard16.png)
2. Utilisez la fenêtre **Modifier le texte** pour ajouter un texte décrivant l’objectif du tableau de bord et la manière de l’utiliser.

Vous pouvez également ajouter des légendes de graphique au tableau de bord. Le texte de la légende par défaut fournit un résumé de la vue. Vous pouvez toutefois le modifier afin d’apporter davantage de contexte. Pour cela, cliquez sur un graphique dans le tableau de bord et sélectionnez **Légende** dans le menu déroulant **Options supplémentaires**.

![Une liste complète des actions pouvant être exécutées sur une feuille de tableau de bord, telles que naviguer vers la feuille, la dupliquer, ajuster son affichage, ajouter des titres, des légendes, des filtres ou des surligneurs, afficher la commande de page ou la barre d’outils de la vue, utiliser la feuille comme filtre, ignorer les actions, la configurer une feuille flottante, sélectionner le conteneur de mise en page ou supprimer la feuille du tableau de bord.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_dashboard18.png)

Enfin, nous pouvons mettre à jour les titres de nos légendes de manière à référencer leurs graphiques associés et réduire la quantité de texte redondant consommée par les lecteurs d’écran. Pour cela, double-cliquez sur le titre de la légende, ou faites un clic droit et sélectionnez **Modifier le titre** pour ajouter ou modifier le texte dans la fenêtre **Modifier le titre du filtre**.

Le résultat est un tableau de bord qui inclut une explication du tableau de bord et des légendes du graphique, et élimine le texte redondant pour les utilisateurs.

![Un graphique à barres et un graphique en courbes affichent les ventes d'hypermarchés par catégorie de produit et par zone géographique, ainsi que les ventes mensuelles par type de produit, respectivement.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_dashboardafter.png)

## Publier et intégrer le tableau de bord

Après avoir créé vos vues, pour les rendre conformes aux exigences WCAG, prenez en compte les points suivants :

- Publiez des vues sur Tableau Server ou Tableau Cloud, puis intégrez la vue dans une page Web conforme aux exigences WCAG. Pour plus d’informations sur la publication d’une vue, consultez [Procédure complète de publication d’un classeur](https://help.tableau.com/current/pro/desktop/fr-fr/publish_workbooks_howto.htm).
- La modification sur le Web n’est pas prise en charge dans les vues conformes WCAG. Les autorisations de modification sur le Web doivent donc être désactivées sur le classeur publié.
- Dans les vues intégrées, masquez les boutons Vues personnalisées, Abonnements et Alertes dans la barre d’outils.
- Assurez-vous que les utilisateurs sont autorisés à accéder aux vues intégrées et sont capables d’afficher les données sous-jacentes dans la fenêtre Afficher les données.

Pour plus d’informations sur chacune de ces étapes, consultez [Publier et intégrer la vue](https://help.tableau.com/current/pro/desktop/fr-fr/accessibility_create_view.htm#Publish) dans Créer des vues accessibles.