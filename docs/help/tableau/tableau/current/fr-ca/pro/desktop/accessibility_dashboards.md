---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eb19e03837045e4efc443fe230888807457c7cd1cd72c56a01463c2de68a9572
title: Créer des tableaux de bord accessibles
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/accessibility_dashboards.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/accessibility_dashboards.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 78dc42a2417c6d9c824f980a9774b89fce55e99d8cbca6aa1c952db9fe759055
description: Build WCAG 2.2 AA-compliant dashboards with keyboard navigation, focus order, and accessible formatting.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Créer des tableaux de bord accessibles

Vous pouvez utiliser Tableau pour créer des tableaux de bord conformes aux Règles pour l’accessibilité des contenus Web (WCAG 2.2 AA). Cette fonction est utile si vous souhaitez rendre vos tableaux de bord accessibles au plus grand nombre de personnes possible, ou si votre travail est soumis aux exigences [de l’article 508 de la législation américaine](https://www.section508.gov/) (« US Section 508 ») ou à d’autres lois et réglementations en matière d’accessibilité.

Pour créer un tableau de bord accessible :

1. Créez un tableau de bord dans Tableau Desktop ou dans la création Web sur Tableau Server ou Tableau Cloud
2. Publiez et intégrez ce tableau de bord dans une page Web conforme aux Règles pour l’accessibilité des contenus Web (WCAG 2.2 AA)

Cette rubrique décrit comment les lecteurs d’écran aident les utilisateurs à parcourir les tableaux de bord, l’ordre dans lequel les objets ou les vues d’un tableau de bord sont lus, quels éléments sont accessibles, et comment améliorer l’accessibilité d’un tableau de bord existant.

## Navigation au clavier dans un tableau de bord et ordre de cible de saisie

Tableau propose des raccourcis clavier qui permettent aux utilisateurs de parcourir un tableau de bord uniquement à l’aide du clavier. Pour plus d’informations, consultez [Accessibilité au clavier pour Tableau sur le Web](https://help.tableau.com/current/pro/desktop/fr-ca/access_keyboard_navigation.htm).

Lors de la création d’un clavier, notez que les lecteurs d’écran lisent des vues ou des objets dans un tableau de bord dans l’ordre dans lequel ils ont été ajoutés. Par exemple, si votre tableau de bord contient un objet texte avec l’information qui contribue à expliquer le tableau de bord, commencez par ajouter cet objet à votre tableau de bord.

Vous pouvez également modifier la hiérarchie de tableau de bord en modifiant directement le fichier XML. Pour plus d’informations, consultez le billet de la communauté Tableau [Comment puis-je définir l’ordre de cible de saisie des vues et des objets dans un tableau de bord?](https://community.tableau.com/s/question/0D54T00000C6USYSA3/how-can-i-set-the-focus-order-of-the-views-and-objects-in-a-dashboard)

## Création de tableaux de bord accessibles

De nombreux élément et objets de l’espace de travail Tableau prennent en charge la navigation au clavier et sont compatibles avec les technologies d’assistance telles que les logiciels de lecture d’écran. Vous pouvez utiliser les éléments suivants sur un tableau de bord que vous souhaitez rendre accessible :

- [Ajouter des objets de tableau de bord et définir leurs options](https://help.tableau.com/current/pro/desktop/fr-ca/dashboards_create.htm#Add_objects)
    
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
        
        ![Différents éléments de Tableau où les principes d’accessibilité peuvent être appliqués, avec les numéros d’appel 1 à 8.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/accessibility_callout1.png)

Pour plus d’informations sur les vues, consultez [Créer des vues de données accessibles](https://help.tableau.com/current/pro/desktop/fr-ca/accessibility_overview.htm)

**Note** : L’interactivité dans une vue (sélection de repères, infobulles, etc.) n’est pas accessible.

## Procédure pas à pas : rendre des tableaux de bord existants plus accessibles

Prenons pour point de départ un classeur terminé et travaillons à rebours pour le rendre plus accessible.

![Un graphique à barres de série chronologique affiche les ventes des hypermarchés par catégorie de produit et par zone géographique, avec des cases à cocher interactives pour filtrer par catégorie et par année.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/access_dashboard1.png)

Pour rendre ce classeur plus accessible, nous allons procéder ainsi :

1. [Formater au niveau du tableau de bord et du classeur pour les rendre accessibles](#Format)
2. [Agréger et réduire les repères](#Aggregat)
3. [Éliminer l’information redondante](#Eliminat)
4. [Utiliser les couleurs et les formes pour différencier les repères](#Use)
5. [Utiliser des filtres pour réduire le nombre de repères dans une vue](#Use2)
6. [Ajouter des légendes](#Add)

Ce tableau de bord est conçu pour afficher les ventes totales pour chaque région de ventes et type de produit. Le graphique en courbes en bas montre les ventes mensuelles par type de produit. L’auteur de ce tableau de bord souhaitait utiliser la couleur pour marquer le tableau de bord avec les couleurs vert et gris de l’entreprise Superstore.

Malheureusement, ce tableau de bord comportait plusieurs fonctionnalités générant des problèmes d’accessibilité pour les utilisateurs, notamment le modèle de couleur de l’entreprise. Les étapes suivantes présentent plusieurs manières de rendre ce tableau de bord plus accessible.

### Formater au niveau du tableau de bord et du classeur pour les rendre accessibles

Le texte vert sur un arrière-plan gris n’offre pas un contraste suffisamment élevé pour les utilisateurs souffrant d’une perte de sensibilité au contraste visuel. Pour augmenter le plus possible le rapport de contraste, nous allons rendre l’arrière-plan blanc et utiliser le noir pour les couleurs du texte de notre graphique.

Pour mettre à jour la couleur de la trame de fond du tableau de bord, modifiez l’option Trame de fond du tableau de bord dans le menu **Formater>Tableau de bord** sur **Aucune**.

![La boîte de dialogue Mettre en forme le tableau de bord offre une gamme d’options pour personnaliser l’apparence du tableau de bord, notamment l’ombrage, la police, l’alignement, etc.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/access_dashboard2.png)

Pour les modifications de mise en forme du texte, nous pourrions modifier manuellement la mise en forme sur chaque feuille de calcul. Cette opération demandera beaucoup de temps. Ce tableau de bord ne comporte que deux vues, mais en général, les tableaux de bord en contiennent davantage.

Pour mettre le texte de notre tableau de bord en noir, sélectionnez **Formater>Classeur** et modifiez **Polices>Tout** en **Noir**.

![Une boîte de dialogue affichant une gamme de couleurs de police dans la palette Tableau Light.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/access_dashboard3.png)

La couleur de la police est ainsi modifiée en noir sur chaque feuille de notre classeur, ce qui est ensuite appliqué aux vues incluses dans le tableau de bord. Pour des renseignements externes sur le contraste de couleurs, consultez [Contraste de couleur et pourquoi vous devriez adopter un nouveau point de vue](https://www.smashingmagazine.com/2014/10/color-contrast-tips-and-tools-for-accessibility/).

<table style="width: 100%;"><colgroup><col style="width: 491px;"><col></colgroup><tbody><tr><td>Moins accessible - Contraste faible</td><td>Plus accessible - Contraste élevé</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/fr-ca/Img/access_dashboard_color2.png" alt="Un graphique à barres de série chronologique affiche les ventes des hypermarchés selon les catégories de produits et les zones géographiques, avec un code couleur pour chaque produit."></td><td><img src="https://help.tableau.com/current/pro/desktop/fr-ca/Img/access_dashboard_color.png" alt="Un graphique en courbes de série chronologique affiche les ventes mensuelles de dix produits sur une période de quatre ans, tandis qu’un graphique à barres fournit une vue complète des ventes par catégorie de produit et par zone géographique."></td></tr></tbody></table>

Pour plus d’informations sur l’ajout de couleurs d’arrière-plan autour des éléments, consultez [Ajouter un remplissage, des bordures et des couleurs d’arrière-plan autour des éléments](https://help.tableau.com/current/pro/desktop/fr-ca/dashboards_organize_floatingandtiled.htm#Add).

### Agréger et réduire les repères

Il se peut que vous souhaitiez communiquer une grande quantité d’information avec votre tableau de bord ou votre vue. Par contre, une vue dense comportant un grand nombre de repères, par exemple le graphique à barres en haut de notre vue, peut être difficile à comprendre pour les utilisateurs qui le consulte à l’aide d’un lecteur d’écran ou d’un clavier.

La vue principale de notre tableau de bord affiche plus de 5 000 repères parce que chaque barre dans le graphique contient le nom de chaque produit dans cette catégorie. Si une vue utilise plus de 1 000 repères, la vue est générée sur le serveur plutôt que dans le navigateur. Les vues générées par le serveur ne prennent pas en charge la conformité WCAG. Limitez le nombre de repères à ceux qui soulignent les points de données les plus importants.

Pour rendre cette vue plus accessible, transformez le graphique à barres empilées en graphique à barres en supprimant le champ **Nom du produit** de **Détails**. Le nombre de repères dans la vue passe alors de plus de 5 000 à 68.

<table><tbody><tr><th style="text-align: left;">Moins accessible - Trop de repères</th><th style="text-align: left;">Plus accessible - Vue agrégée</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/fr-ca/Img/access_dashboard4.png" alt="Un graphique à barres horizontales empilées affichant les données de vente par zone géographique et par catégorie de produit, avec un code couleur pour les ventes de chaque produit."><p>&nbsp;</p></td><td><img src="https://help.tableau.com/current/pro/desktop/fr-ca/Img/access_dashboard5.png" alt="Un graphique à barres horizontales empilées affichant les données de vente par zone géographique et par catégorie de produit, avec un code couleur pour les ventes de chaque produit."></td></tr></tbody></table>

Les utilisateurs peuvent également accéder au volet Afficher les données (activé par défaut) pour vérifier les données sous-jacentes des repères. Ils peuvent également télécharger les données depuis cette page vers une application accessible pour y afficher les données.

Pour réduire la surcharge cognitive et réduire encore davantage le nombre de repères dans notre champ, nous pouvons créer des groupes de membres associés dans un champ. Pour créer un groupe de produits similaires :

1. Faites un clic droit sur le champ et sélectionnez **Créer** \> **Groupe**.  
    ![Un champ du volet Données avec un menu contextuel indiquant à quel emplacement regrouper les champs ou créer un champ calculé.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/ad-hoc4.png)
2. Dans la boîte de dialogue Créer un groupe, sélectionnez plusieurs membres à réunir, puis cliquez sur **Groupe**.

Pour plus d’informations sur le regroupement, consultez [Réunir vos données](https://help.tableau.com/current/pro/desktop/fr-ca/sortgroup_groups_creating.htm). Voici ce à quoi la vue ressemblait avant le regroupement et l’agrégation, par rapport à après :

<table><tbody><tr><th style="text-align: left;">Moins accessible - Trop de repères</th><th style="text-align: left;">Plus accessible - Vue agrégée et vue regroupée</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/fr-ca/Img/access_dashboard4.png" alt="Un graphique à barres horizontales empilées affichant les données de vente par zone géographique et par catégorie de produit, avec un code couleur pour les ventes de chaque produit."></td><td><img src="https://help.tableau.com/current/pro/desktop/fr-ca/Img/access_dashboard6.png" alt="Un graphique à barres horizontales empilées affiche les données de vente par zone géographique et par catégorie de produit, avec des segments codés par couleur pour chaque produit."></td></tr></tbody></table>

Pour obtenir des renseignements et des exemples sur la construction de ce type de vue, consultez [Garder les choses simples](https://help.tableau.com/current/pro/desktop/fr-ca/accessibility_create_view.htm#SimpleAggregated) dans [Créer des vues accessibles](https://help.tableau.com/current/pro/desktop/fr-ca/accessibility_create_view.htm).

### Éliminer l’information redondante

Les graphiques à barres agrégées ou regroupées réduisent la surcharge cognitive pour les utilisateurs, mais continuent d’utiliser la couleur pour véhiculer le message lorsque la couleur n’est pas nécessaire. Étant donné que la taille de chaque barre représente les ventes, le champ Ventes n’a pas besoin d’être sur Couleur dans la fiche Repères. La suppression de la couleur supprime également la légende des couleurs lue par le lecteur d’écran.

<table><tbody><tr><th style="text-align: left;">Moins accessible - Repères superflus</th><th style="text-align: left;">Plus accessible - Suppression des repères superflus</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/fr-ca/Img/access_dashboard6.png" alt="Un graphique à barres horizontales empilées affiche les données de vente par zone géographique et par catégorie de produit, avec des segments codés par couleur pour chaque produit."></td><td><img src="https://help.tableau.com/current/pro/desktop/fr-ca/Img/accessible_dashboard7.png" alt="Un graphique à barres horizontales illustre les ventes par catégorie de produit dans quatre zones géographiques."></td></tr></tbody></table>

### Utiliser les couleurs et les formes pour différencier les repères

Le graphique en courbes de ce tableau de bord contient des repères qui se distinguent uniquement par leur couleur. Il est donc difficile pour les personnes affectées de daltonisme de les différencier. Bien que le tracé des courbes soit utile pour représenter la position dans le graphique, les couleurs ne permettent pas de différencier clairement les repères sur les lignes.

![Un graphique en courbes est utilisé pour afficher les ventes mensuelles de divers types de produits.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/access_dashboard7.png)

Rendez ce graphique en courbes plus accessible en appliquant la palette **Daltonien** et en ajoutant des formes pour renforcer ce qui apparaît en couleur.

Pour appliquer la palette Daltonien :

1. Sélectionnez **Couleur** dans la fiche **Repères**.
2. Sélectionnez **Daltonien** dans le menu **Palette de couleurs**.
    
    ![Une boîte de dialogue Modifier les couleurs avec la palette Daltonien sélectionnée, vous permettant de choisir un élément de données et une couleur à appliquer à l’élément de données sélectionné.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/access_dashboard8.png)
3. Sélectionnez **Affecter une palette** et **Appliquer** pour l’appliquer à la vue.

Pour ajouter des formes en plus de couleurs à votre graphique en courbes, créez un diagramme de combinaison ou un graphique à axe double :

1. Appuyez sur Ctrl et faites glisser (Commande+faites glisser sur Mac) le champ dans l’étagère **Lignes** pour le copier et placez-le à droite du premier champ. Deux onglets sont créés dans votre fiche Repères, un pour chaque champ de l’étagère Lignes.
2. Sur la fiche Repères, sélectionnez l’onglet inférieur appelé **\[Nom du champ (2)\]**. Sélectionnez **Forme** dans le menu déroulant de la fiche Repères.  
    ![Une liste déroulante de fiche Repères avec des options de type de repère, notamment forme, barre, ligne, zone, carré, cercle, texte, carte, secteur, barre de Gantt, polygone et densité.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/access_dashboard10.png)
3. Sélectionnez le repère Couleur à droite du nom du champ et sélectionnez Forme.
4. ![Options de codage de la fiche Repères, notamment la forme, la couleur, la taille, l’étiquette, les détails et l’infobulle.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/access_dashboard11.png)

Des formes séparées sont créées pour chacun des repères du champ. À ce stade, on distingue deux graphiques différents, un graphique en courbes avec des couleurs, et un nuage de points avec des formes.

Pour fusionner ces deux graphiques en un graphique à axe double, dans l’étagère Lignes, sélectionnez le champ à droit et sélectionnez **Axe double**. Pour plus d’informations sur les diagrammes de combinaison, consultez [Créer un graphique de combinaison](https://help.tableau.com/current/pro/desktop/fr-ca/qs_combo_charts.htm).

<table><tbody><tr><th style="text-align: left;">Peu accessible</th><th style="text-align: left;">Plus accessible - Palette Daltonien et formes</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/fr-ca/Img/access_dashboard13.png" alt="Graphique en courbes affichant les ventes mensuelles par catégorie de produit."></td><td><img src="https://help.tableau.com/current/pro/desktop/fr-ca/Img/access_dashboard14.png" alt="Graphique en courbes affichant les ventes mensuelles par type de produit, avec des lignes distinctes pour chaque catégorie de produit."></td></tr></tbody></table>

Le graphique est amélioré mais les couleurs des courbes et des formes commencent à se répéter après l’application du 10ème repère. La vue semble encombrée et difficilement lisible, ce qui génère une surcharge cognitive. Corrigeons cela en ajoutant des filtres et des légendes.

### Utiliser des filtres pour réduire le nombre de repères dans une vue

L’utilisation de filtres aide à réduire le nombre de repères dans la vue de manière à afficher uniquement ce que vous souhaitez que les utilisateurs voient.

Vous pouvez afficher les modes de filtre suivants pour permettre aux utilisateurs de contrôler les données qui sont dans la vue. Voici les modes de filtre actuellement pris en charge par Tableau pour la conformité WCAG :

- **Valeur unique (liste)** : filtre avec cases d’option. Un seul élément peut être sélectionné à la fois. Proposer à vos utilisateurs des filtres à valeur unique permet de réduire efficacement le nombre de repères dans la vue.
- **Valeurs multiples (liste)** : un filtre avec une liste d’éléments (avec cases à cocher) qui peuvent être sélectionnés en même temps. Les filtres à valeurs multiples permettent d’afficher davantage de repères en même temps.
    
    ![Deux menus déroulants : le premier est une liste de valeurs uniques pour la catégorie de produit, et le second est une liste de valeurs multiples pour la date de commande du produit.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/access_filters_list.png)
- **Valeur unique (liste déroulante)** : un filtre avec une liste déroulante contenant des éléments. Un seul élément peut être sélectionné à la fois. Proposer à vos utilisateurs des filtres à valeur unique permet de réduire efficacement le nombre de repères dans la vue.
- **Valeurs multiples (liste déroulante)** : un filtre avec une liste déroulante d’éléments qui peuvent être sélectionnés en même temps. Les filtres à valeurs multiples permettent d’afficher davantage de repères en même temps.
    
    ![Deux listes déroulantes : l’une avec une valeur unique pour la catégorie de produit et l’autre avec des valeurs multiples pour la date et l’année de la commande.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/access_filters_dropdown.png)

Pour afficher un filtre, faites un clic droit sur le champ à utiliser comme filtre, puis sélectionnez Afficher le filtre.

![Menu contextuel pour un champ du volet Données où l’option « Ajouter à la feuille » est sélectionné.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/access_showfilter_date.png)

Pour sélectionner le mode de filtre, sélectionnez Valeur unique (liste), Valeur unique (liste déroulante), Valeurs multiples (liste) ou Valeurs multiples (liste déroulante) dans le menu déroulant du filtre.

![Menu contextuel d’un filtre avec une liste d’options de filtre, notamment une valeur unique, des valeurs multiples, des valeurs pertinentes uniquement, toutes les valeurs de la base de données, des valeurs Inclure et des valeurs Exclure.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/access_selectfiltertype.png)

Étant donné que le graphique en courbes est une liste à Valeur unique, nous pouvons supprimer l’option Tout du filtre. Dans le menu déroulant du filtre, sélectionnez Personnaliser puis effacez l’option Afficher la valeur « Tout ».

![Un menu contextuel de filtre où l’option « Afficher la valeur ‘Toutes’ » est sélectionnée.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/access_hideshowall.png)

Cette opération réduit le niveau de repères dans la vue afin d’éviter une surcharge cognitive pour ceux qui consultent le tableau de bord.

<table><tbody><tr><th style="text-align: left;">Moins accessible - Trop de repères</th><th style="text-align: left;">Plus accessible - Moins de repères dans la vue</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/fr-ca/Img/access_dashboard14.png" alt="Graphique en courbes affichant les ventes mensuelles par type de produit, avec des lignes distinctes pour chaque catégorie de produit."></td><td><img src="https://help.tableau.com/current/pro/desktop/fr-ca/Img/access_dashboard15.png" alt="Graphique en courbes affichant les tendances des ventes mensuelles par catégorie de produit, avec des lignes distinctes pour les accessoires, les photocopieurs, les ordinateurs, les téléphones et la technologie."></td></tr></tbody></table>

Pour en savoir plus, consultez [Utiliser des filtres pour réduire le nombre de repères dans une vues](https://help.tableau.com/current/pro/desktop/fr-ca/accessibility_create_view.htm#UseFiltersInViews).

Pour rendre la visualisation plus lisible, vous pouvez également :

### Ajouter des légendes

Pour améliorer la lisibilité à l’attention de nos utilisateurs, nous pouvons ajouter un **Objet Texte** comportant une description du tableau de bord et des instructions sur les interactions possibles, comme l’utilisation des filtres et des légendes. Pour ajouter un objet Texte :

1. Saisissez Texte dans le menu Objets et faites-le glisser sur le tableau de bord.  
    ![Une variété d’objets de tableau de bord, notamment du texte, des images, des pages Web, des boutons et des extensions.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/access_dashboard16.png)
2. Utilisez la fenêtre **Modifier le texte** pour ajouter un texte décrivant l’objectif du tableau de bord et la manière de l’utiliser.

Vous pouvez également ajouter des légendes de graphique au tableau de bord. Le texte par défaut de la légende résume la vue, mais vous pouvez modifier ce texte afin de fournir davantage de contexte. Pour ce faire, cliquez sur un graphique dans le tableau de bord et sélectionnez **Légende** dans le menu déroulant **Options supplémentaires**.

![Une liste complète des actions pouvant être effectuées sur une feuille dans un tableau de bord, telles que parcourir la feuille, la dupliquer, ajuster son affichage, y ajouter des titres, des légendes, des filtres ou des surligneurs, afficher le contrôle de page ou la barre d’outils d’affichage, utiliser la feuille comme filtre, ignorer les actions, la configurer comme flottante, sélectionner le conteneur de disposition ou le supprimer du tableau de bord.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/access_dashboard18.png)

Enfin, nous pouvons mettre à jour les titres de nos légendes de manière à référencer leurs graphiques associés et réduire la quantité de texte redondant consommée par les lecteurs d’écran. Pour cela, double-cliquez sur le titre de la légende, ou faites un clic droit et sélectionnez **Modifier le titre** pour ajouter ou modifier le texte dans la fenêtre **Modifier le titre du filtre**.

Le résultat est un tableau de bord qui inclut une explication du tableau de bord et des légendes du graphique, et élimine le texte redondant pour les utilisateurs.

![Un graphique à barres et un graphique en courbes affichent les ventes des hypermarchés par catégorie de produit et par zone géographique, ainsi que les ventes mensuelles par type de produit, respectivement.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/access_dashboardafter.png)

## Publier et intégrer le tableau de bord

Après avoir créé vos vues, pour les rendre conformes aux exigences WCAG, prenez en compte les points suivants :

- Publiez les vues sur Tableau Server ou Tableau Cloud, puis intégrez la vue dans une page Web conforme aux exigences WCAG. Pour plus d’informations sur la publication d’une vue, consultez [Procédure complète de publication d’un classeur](https://help.tableau.com/current/pro/desktop/fr-ca/publish_workbooks_howto.htm).
- L’édition Web n’est pas prise en charge dans les vues conformes WCAG. Les autorisations d’édition Web doivent donc être désactivées sur le classeur publié.
- Dans les vues intégrées, masquez les boutons Vues personnalisées, Abonnements et Alertes dans la barre d’outils.
- Assurez-vous que les utilisateurs sont autorisés à accéder aux vues intégrées et sont capables d’afficher les données sous-jacentes dans la fenêtre Afficher les données.

Pour plus d’informations sur chacune de ces étapes, consultez [Publier et intégrer la vue](https://help.tableau.com/current/pro/desktop/fr-ca/accessibility_create_view.htm#Publish) dans Créer des vues accessibles.