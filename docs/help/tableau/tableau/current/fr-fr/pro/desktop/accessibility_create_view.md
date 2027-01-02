---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 90c27fdb49a42fafa4e496f4878b99f3be6a362bce6f2d63948ce6f4be9bae7c
title: Créer des vues accessibles
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/accessibility_create_view.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/accessibility_create_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b065066caf2f5d1b1d2b82662646f27bbbe17228691e755deefa99fb0225c48
description: Author and publish WCAG-compliant accessible views in Tableau, including descriptive alt text and titles.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer des vues accessibles

Cet article complète les recommandations de conception décrites dans [Meilleures pratiques pour la création de vues accessibles](https://help.tableau.com/current/pro/desktop/fr-fr/accessibility_best_practice.htm) et décrit les étapes nécessaires à la création de ces vues dans Tableau Desktop.

## Étapes générales

En tant qu’auteur de contenu, vous pouvez créer des vues conformes aux directives relatives à l’accessibilité des contenus Web (WCAG) en suivant ces étapes générales :

**Étape 1 :** Créer des vues en suivant les meilleures pratiques en matière d’accessibilité.

**Étape 2** : Publier les vues sur Tableau Server ou Tableau Cloud (version 10.2 et versions ultérieures).

**Étape 3 :** Partager le lien afin que les utilisateurs puissent accéder au contenu de Tableau Cloud ou Tableau Server, ou intégrer les vues dans une page Web.

La création de vues basées sur les recommandations des meilleures pratiques améliore leur accessibilité. Elles sont traitées par les lecteurs d’écran comme des images comportant un titre et une description.Les utilisateurs pourront utiliser la navigation au clavier pour ouvrir le volet Afficher les données et accéder aux données sous-jacentes de la vue.

## Création des vues

Une grande partie des principes qui s’appliquent à la création de vues efficaces dans Tableau s’applique également à la création de vues accessibles.La principale différence dans la création de vues accessibles est que vous devez toujours fournir d’autres types de codage de repères lorsque vous utilisez des couleurs dans la vue.Vous pouvez aussi utiliser du texte plus librement dans la vue pour fournir un contexte à la vue et à ses repères.

### Garder les choses simples

Lorsque vous créez des vues accessibles, gardez les choses simples.Votre public pourra ainsi voir plus facilement les relations et les intersections dans vos données si vous optez pour la simplicité.

Comment simplifier une vue ?Ne mettez l’accent que sur les données les plus pertinentes et les plus importantes.Réduisez le nombre de repères dans la vue pour vous concentrer sur les informations véritablement utiles.Limiter le niveau de détail et la granularité dans la vue aide également à éviter la surcharge d’informations.

Lorsque vous créez vos vues, gardez à l’esprit que vos utilisateurs accéderont aux données sous-jacentes de la vue.Les données que vous incluez dans la vue correspondent à ce que les lecteurs d’écran liront dans l’onglet Résumé du volet Afficher les données.

Recommandations dans un objectif de simplicité :

- [Limiter le nombre de repères dans la vue](#LimitMarks)
- [Orienter vos vues pour améliorer leur lisibilité](#OrientForLegibility)
- [Limiter le nombre de couleurs et de formes dans une seule vue](#LimitColorsShapes)
- [Utiliser des filtres pour réduire le nombre de repères dans la vue à un moment donné](#UseFiltersInViews)

#### Limiter le nombre de repères dans la vue

Veillez à ce que le nombre de repères soit inférieur à 1 000 afin que le rendu de la vue s’effectue dans le navigateur et non sur le serveur.

**Remarque** : les vues avec rendu côté client peuvent être plus accessibles que les vues avec rendu côté serveur.Pour faire en sorte que le rendu d’une vue intégrée s’effectue dans le navigateur, veillez à ce que la vue comporte moins de 1000 repères, y compris les éléments des légendes et des filtres.

Vous pouvez voir le nombre de repères d’une vue lorsque vous créez la vue dans Tableau Desktop (coin inférieur gauche de la fenêtre).

Exemple d’une vue comportant trop de repères

Cet exemple montre une vue comportant plus de 20 000 repères.La vue affiche un niveau de détail plus granulaire dans les données (par rapport aux données agrégées).Plusieurs dimensions (Region, Category, Sub-Category) et mesures (Sales, Profit, Profit per Order et Profit Ratio) ont été ajoutées à la vue.Le nom de produit apparaît sur Détails, ce qui ajoute un repère pour chaque produit inclus dans l’ensemble de données.

![Visualisation comportant plus de 2000 repères](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_toomanymarks.png)

**Exemple d’une vue comportant moins de repères**

L’exemple suivant montre une vue plus accessible (moins de 100 repères).Les données sont agrégées et montrent un niveau de détail moins granulaire.La vue comporte deux dimensions (Region et Product Category) et une mesure (Sales).

Pour plus d’informations sur ces concepts, consultez [Agrégation de données dans Tableau](https://help.tableau.com/current/pro/desktop/fr-fr/calculations_aggregation.htm) et [Comment les dimensions affectent le niveau de détail dans la vue](https://help.tableau.com/current/pro/desktop/fr-fr/datafields_typesandroles.htm#DimLOD).

![Visualisation comportant plus de 100 repères](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_fewermarks.png)

Vous pouvez limiter le nombre de repères de plusieurs façons :

- Créez des vues de données agrégées plutôt que d’afficher des niveaux de détail plus granulaires dans la vue.Ne placez pas des dimensions contenant des milliers de valeurs sur l’étagère **Détails** dans la fiche Repères.
- Si vous souhaitez utiliser une dimension qui se trouve dans une hiérarchie sans mettre cette dernière à disposition dans la vue, utilisez une copie de cette dimension particulière.Copiez le champ à utiliser depuis la hiérarchie et créez la vue avec la version copiée de la dimension.
    
    Vous éviterez ainsi que les utilisateurs développent la hiérarchie dans la vue intégrée, un processus susceptible d’augmenter le nombre de repères dans la vue et d’entraîner l’exécution du rendu de la vue sur le serveur plutôt que sur le navigateur.
    
    ![Processus de menu pour dupliquer une dimension](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_nonhierarch_dimension.png)
    
    1. Faites un clic droit sur une dimension dans la hiérarchie puis sélectionnez Dupliquer.Une copie de la dimension apparaît.
    2. Faites un clic droit sur la dimension copiée, puis sélectionnez Renommer.Donnez à la dimension copiée un nom unique et descriptif.Utilisez maintenant cette dimension pour créer la vue.
- Limitez le nombre de mesures et de dimensions utilisées pour créer la vue.
    
    **Moins accessible** : quatre mesures sur Lignes et quatre dimensions sur Colonnes.Un plus grand nombre de champs crée une vue plus complexe.
    
    ![Vue complexe avec quatre mesures dans les lignes et trois dimensions dans les colonnes](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_toomanyfields.png)
    
    **Plus accessible** : deux dimensions sur Colonnes et une mesure sur Lignes.Un nombre plus limité de champs dans la vue réduit la surcharge d’information.
    
    ![Vue simplifiée comportant deux dimensions dans les colonnes et une mesure dans les lignes](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_fewerfields_cbpalette.png)

#### Orienter vos vues pour améliorer leur lisibilité

Les étiquettes et les en-têtes orientés à l’horizontale sont plus faciles à lire que les étiquettes orientées à la verticale.

**Moins accessible** : dans cet exemple, le texte s’affiche à la verticale.

![Histogramme avec des étiquettes verticales](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_verticalmarklabels.png)

**Plus accessible** : dans cet exemple, de l’espace a été ajouté à la vue pour que le texte puisse s’afficher à l’horizontale.

![Histogramme avec des étiquettes horizontales](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_horizontalmarklabels.png)

Pour modifier l’orientation de la vue, de ses en-têtes et étiquettes, vous pouvez cliquer sur le bouton **Échanger** dans la barre d’outils, ou vous pouvez redimensionner la vue pour que les étiquettes horizontales aient plus de place.Dans cet exemple, la table a été redimensionnée.Pour plus détails, consultez [Redimensionner les tables et les cellules](https://help.tableau.com/current/pro/desktop/fr-fr/formatting_resizetable.htm).

![Histogramme avec l’icône de redimensionnement affichée et agrandie.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_resizeview.png)

#### Limiter le nombre de couleurs et de formes dans une vue

Si vous affichez une dimension sur Couleur ou Forme, n’utilisez pas plus de 10 couleurs et formes dans une vue afin que les utilisateurs puissent distinguer chaque couleur et forme, et identifient les tendances importantes.

**À ne pas faire** : dans l’exemple suivant, les couleurs des lignes ont commencé à se répéter après le 10ème repère appliqué au type de produit.

![Graphique en courbes complexe comportant plus de 10 repères où les couleurs commencent à se répéter après 10 repères](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_toomanyshapesandcolors.png)

**À faire** : dans l’exemple suivant, les filtres ont été utilisés pour limiter le nombre de repères pouvant s’afficher simultanément.De ce fait, le nombre de couleurs et de formes dans la vue ne dépasse jamais dix.

![Vue avec des repères filtrés afin qu’un maximum de 10 repères s’affichent à la fois](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_lessthan10marks.png)

#### Utiliser des filtres pour réduire le nombre de repères dans une vue

Les filtres contribuent à limiter le nombre de repères dans la vue de manière à afficher uniquement ce que vous souhaitez que les utilisateurs voient.Pour plus de détails sur la création de filtres, consultez [Filtrer des données dans vos vues](https://help.tableau.com/current/pro/desktop/fr-fr/filtering.htm).

Vous pouvez également afficher les modes de filtre suivants pour permettre aux utilisateurs de contrôler les données qui sont dans la vue.Voici les modes de filtre actuellement pris en charge pour les vues accessibles dans Tableau :

- **Valeur unique (Liste)** : filtre avec des cases d’option.Un seul élément peut être sélectionné à la fois.Proposer à vos utilisateurs des filtres à valeur unique permet de réduire efficacement le nombre de repères dans la vue.
- **Valeurs multiples (liste)** : filtre avec une liste d’éléments (avec cases à cocher) pouvant être sélectionnés en même temps.Les filtres à valeurs multiples permettent d’afficher davantage de repères en même temps.
    
    ![Liste de valeurs unique avec des cases d’option suivie d’une liste de valeurs multiples avec des cases à cocher](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_filters_list.png)
- **Valeur unique (Liste déroulante)** : filtre avec une liste déroulante contenant des éléments.Un seul élément peut être sélectionné à la fois.Proposer à vos utilisateurs des filtres à valeur unique permet de réduire efficacement le nombre de repères dans la vue.
- **Valeurs multiples (Liste déroulante)** : filtre avec une liste déroulante d’éléments qui peuvent être sélectionnés en même temps.Les filtres à valeurs multiples permettent d’afficher davantage de repères en même temps.
    
    ![Liste déroulante de valeurs uniques suivie d’une liste déroulante à plusieurs valeurs avec des cases à cocher](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_filters_dropdown.png)

Pour afficher un filtre, faites un clic droit sur le champ à utiliser comme filtre, puis sélectionnez Afficher le filtre.

![Sous-menu de Date de commande avec la possibilité d’afficher le filtre](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_showfilter_date.png)

Pour sélectionner le mode de filtre, dans le menu déroulant d’un filtre, sélectionnez le filtre Valeur unique (liste), Valeur unique (Liste déroulante), Valeurs multiples (liste) ou Valeurs multiples (Liste déroulante).

![Menu déroulant avec une liste de valeurs uniques, une liste déroulante de valeurs uniques, une liste de valeurs multiples et des options de liste déroulante de valeurs multiples en surbrillance.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_selectfiltertype.png)

Pour un filtre Valeur unique (filtre) ou Valeur unique (Liste déroulante), vous pouvez supprimer l’option Tout du filtre.Dans le menu déroulant du filtre, sélectionnez Personnaliser puis effacez l’option Afficher la valeur « Tout ».

L’image suivante montre l’option **Personnaliser** dans un filtre.

![Menu déroulant de filtre avec un sous-menu à personnaliser avec l’option d’afficher toutes les valeurs.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_hideshowall.png)

Lorsque vous utilisez plusieurs filtres dans une feuille de calcul, gardez à l’esprit la recommandation suivante :

- Lorsque vous créez une vue, testez le zoom du navigateur jusqu’à 200 % pour vérifier que tous les composants de la vue s’affichent comme prévu.
- Évitez de positionner les filtres à l’horizontale dans une feuille de calcul.Dans les cas où la fenêtre du navigateur n’est pas suffisamment large, les composants de la vue (tels que les filtres) se recoupent avec la visualisation.
- Ne repositionnez pas les filtres après les avoir ajoutés à la vue.Si vous repositionnez les filtres ou changez leur ordre, l’ordre des onglets peut changer.

Cet exemple montre une vue avec un filtre Valeur unique (liste) pour la catégorie du produit et un filtre Valeurs multiples (liste) pour la date de commande du produit.Le filtre Valeur unique (liste) ne permet d’afficher qu’un seul type de produit à la fois (Tout est masqué).

![Vue avec un filtre Valeur unique (liste) pour la catégorie du produit et un filtre Valeurs multiples (liste) pour la date de commande du produit.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_filtertolimitmarks.png)

### Afficher plus de texte et le rendre utile

Dans vos vues, veillez à afficher les titres, les légendes et les étiquettes de repères.Vous pouvez modifier les titres et les légendes de manière à fournir davantage de contexte et de détails qui aident vos utilisateurs à comprendre la vue.

- Soyez précis et cohérent dans votre appellation de chaque objet dans la vue.
- Entrez un texte expliquant la relation entre les composants d’une visualisation.
- Simplifiez le texte de manière à éliminer les redondances.

Vous pouvez également renommer les mesures et les dimensions dans le volet Données pour que les noms des champs de la vue soient descriptifs.

Voici les différents éléments d’une vue que vous pouvez afficher et modifier :

- **Titres (feuille de calcul, filtres et légendes)**.Affichez les titres de la feuille de calcul, des filtres et des légendes.Le texte du titre par défaut est le nom de la feuille ou le nom du champ référencé par le filtre ou la légende.Vous pouvez modifier le titre pour fournir davantage de contexte.
- **Légendes (dans les feuilles de calcul)**.Affichez la légende de la feuille de calcul.Le texte de la légende par défaut affiche un résumé de qui est montré dans la vue.Vous pouvez compléter ce texte pour fournir davantage de contexte.
- **Étiquettes (fiche Repères, bouton d’étiquette)**.Par défaut, les étiquettes ne sont pas affichées dans une vue, donc vous devez sélectionner l’option de les afficher.

**Moins accessible** : cet exemple affiche une vue avec texte limité.De nombreux éléments de texte ne sont pas affichés : la légende de la feuille de calcul, les étiquettes de repère, un titre descriptif et un texte supplémentaire concernant la vue dans la zone de titre.De même, les titres de filtres et de légendes n’ont pas été modifiés pour fournir davantage de contexte.

![Graphique à bulles avec un texte limité.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_lackoftext.png)

**Plus accessible** : cet exemple montre la même vue avec plusieurs éléments de texte affichés pour fournir davantage de détails et de contexte.Les titres et les légendes s’affichent dans la feuille de calcul.Le titre de la feuille de calcul a été modifié de manière à inclure un texte décrivant comment les données sont présentées dans la vue.La légende de la feuille de calcul inclut le texte du résumé par défaut qui est automatiquement généré par Tableau.Les titres des légendes ont été modifiés de manière à être plus pertinents dans cette vue.Les étiquettes de repères affichent les valeurs Profit afin que les utilisateurs n’aient pas seulement à se baser sur la couleur.

![Graphique à bulles avec des titres et des légendes ajoutés pour fournir des détails.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_helptextbulbblechart.png)

Vous pouvez créer des vues qui affichent uniquement du texte, par exemple cette vue de tableau texte qui affiche des données similaires.

![Tableau de texte avec 6 colonnes et un filtre.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_table.png)

Pour afficher et modifier les titres et les légendes de la feuille de calcul

1. Sélectionnez Feuille de calcul > Afficher le titre, puis sélectionnez Feuille de calcul > Afficher la légende.
    
    ![Menu déroulant de la feuille de calcul avec des coches à côté pour afficher le titre et la légende](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_showtitlescaptions.png)
2. Dans la zone Titre en haut de la vue, cliquez sur le menu déroulant, puis cliquez sur **Modifier le titre**.
    
    ![Liste déroulante du titre avec Modifier le titre en surbrillance](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_editworksheettitle.png)
    
    Entrez le texte dans la zone de texte et mettez-le en forme, puis cliquez sur **OK**.Vous pouvez ajouter du texte en plus du texte de balisage, ou remplacer le texte de balisage.
3. Dans la zone Légende, cliquez sur le menu déroulant, puis sur **Modifier le sous-titre**.
    
    ![Liste déroulante des sous-titres avec Modifier le sous-titre en surbrillance](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_editcaption.png)
    
    Entrez le texte dans la zone de texte et mettez-le en forme, cliquez sur le menu déroulant, puis cliquez sur **OK**.Vous pouvez ajouter du texte en plus du texte par défaut, ou remplacer le texte par défaut.

Pour afficher les étiquettes de repères dans la vue

- Cliquez sur **Étiquette** dans la fiche Repères, puis cliquez sur **Afficher les étiquettes de repère**.
    
    ![Fiche Repères avec le menu Étiquettes développé et la case Afficher les étiquettes de repère cochée](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_showmarklabels.png)

Pour modifier les noms de champ dans la volet Données

1. Faites un clic droit sur la dimension ou la mesure, puis cliquez sur **Renommer**.
    
    ![Menu d’options de champ affichant l’option permettant de renommer le champ.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_renamefield.png)
2. Modifiez le nom, puis appuyez sur Entrée.
    
    Pour plus d’informations, consultez [Renommer les champs](https://help.tableau.com/current/pro/desktop/fr-fr/datafields_dwfeatures.htm#Rename).

Pour modifier les titres des filtres ou des légendes

Le texte associé aux légendes et aux filtres devrait décrire clairement leur objectif.Modifiez les titres des filtres et des légendes pour indiquer leur fonction.Reportez-vous aux filtres par nom dans les instructions que vous fournissez dans le titre ou la légende de la feuille de calcul.

1. Cliquez sur le menu déroulant du filtre, puis cliquez sur Modifier le titre.
    
    ![Menu déroulant d’un filtre affichant l’option permettant de modifier le titre du filtre.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_editfiltertitle.png)
2. Modifiez le texte, puis sélectionnez **OK**.
    
    ![Zone de modification de la mise en forme du titre avec des options pour modifier le titre, la police de caractères, la taille et le style de police.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_editfiltertitle2.png)

#### Taille des caractères  

Vous pouvez augmenter la taille des caractères de votre texte pour le rendre plus accessible.Sélectionnez Format > Classeur pour modifier les tailles de texte par défaut pour l’ensemble du classeur.Pour plus d’informations, consultez [Mettre en forme votre travail](https://help.tableau.com/current/pro/desktop/fr-fr/formatting.htm).  
  
![Menu de formatage du classeur disponible dans Tableau](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_wkbkformat1.png)![Menu de mise en forme des polices de caractères disponible au niveau du classeur dans Tableau Desktop](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_wkbkformat2_defaults.png)  

Vous pouvez également modifier la taille des caractères au niveau de la feuille de calcul.

### Modifier le texte alternatif pour le rendre plus descriptif (Tableau Cloud et Tableau Desktop)

Depuis Tableau Cloud 23.2 et Tableau Desktop 23.3, vous pouvez personnaliser le texte alternatif généré automatiquement par Tableau pour le rendre plus descriptif et significatif pour votre public.Le texte alternatif décrit l’apparence ou la fonction des images sur les pages Web et est lu à haute voix par les lecteurs d’écran.Cette fonction est implémentée dans le code d’une page Web et n’apparaît pas dans la visualisation.

Dans un tableau de bord, vous pouvez accéder à l’éditeur de texte alternatif via le menu contextuel.

1. Appuyez sur la visualisation pour la sélectionner, développez le menu Options supplémentaires et sélectionnez Accessibilité.
2. Mettez à jour le texte alternatif dans la zone de description correspondante, puis sélectionnez OK.  
      
    ![Processus d’ajout de texte alternatif à la visualisation dans le tableau de bord](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/accessibility_dashboard_alttext.gif)

Dans une feuille de calcul, vous pouvez accéder à l’éditeur de texte alternatif via la barre d’outils ou le volet Guide des données.

Depuis la barre d’outils :  

1. Sélectionnez Feuille de calcul, puis Accessibilité.
2. Mettez à jour le texte alternatif dans la zone de description correspondante, puis sélectionnez OK.

Depuis le volet Guide des données :

1. En mode création, ouvrez le volet Guide des données en cliquant sur l’icône correspondante ![Icône du Guide de données, représentée par un signe sur un panneau de signalisation.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/dataguideicon.png).
2. Sous Accessibilité, sélectionnez Modifier le texte alternatif.  
      
    ![Zone d’accessibilité dans le volet Guide des données pour modifier le texte alternatif](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/accessibility_alttext.png)
3. Mettez à jour le texte alternatif dans la zone de description correspondante, puis sélectionnez OK.

**Remarque :** Vous devez être en mode création pour modifier le texte alternatif.Si vous n’avez pas accès au Guide des données, consultez votre administrateur.Il est possible qu’il ait masqué le Guide des données de votre organisation.

## Contrôler les annonces des repères

Vous pouvez choisir les informations qui seront lues par les lecteurs d’écran lorsqu’un utilisateur parcourt les repères dans une vue.Vous pouvez ainsi personnaliser le niveau de détail et offrir une expérience sur mesure à votre public.

### Annoncer les métadonnées d’un repère (par défaut)

Par défaut, les lecteurs d’écran annoncent les métadonnées d’un repère, lesquelles incluent les noms des champs et leurs valeurs correspondantes pour le repère sélectionné.Grâce à ce paramètre, les données seront accessibles même si vous n’avez pas configuré d’infobulles pour la vue.

### Annoncer le contenu de l’infobulle

Vous pouvez modifier ce paramètre de manière à ce que le lecteur d’écran annonce le contenu de l’infobulle au lieu des métadonnées brutes.C’est souvent le meilleur choix si vous avez personnalisé vos infobulles de manière à fournir une narration ou un contexte spécifique qui soit plus facile à comprendre qu’une liste de champs.

Par exemple, les annonces d’infobulles sont plus faciles à comprendre dans le cas des cartes.Les métadonnées des cartes incluent souvent des coordonnées de latitude et de longitude, lesquelles peuvent être difficiles à suivre lorsqu’elles sont lues à haute voix par une technologie d’assistance.Même si vous n’avez pas personnalisé l’infobulle, sélectionner cette option offre généralement une expérience plus lisible et utile pour les utilisateurs de la carte.

Dans une feuille de calcul, vous pouvez modifier ce qui est lu à voix haute par le lecteur d’écran via la barre d’outils ou le volet Guide des données.

Depuis la barre d’outils :  

1. Sélectionnez Feuille de calcul, puis Accessibilité.
2. Cochez la case en regard de Utiliser l’infobulle du repère comme texte alternatif pour les repères, puis sélectionnez OK.  
      
    ![Une boîte de dialogue d’accessibilité affichant des options pour personnaliser le texte alternatif de la visualisation et une case à cocher pour utiliser les infobulles de repère comme texte alternatif pour les repères.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_mark_tooltips.png)

Depuis le volet Guide des données :

1. En mode création, ouvrez le volet Guide des données en cliquant sur l’icône correspondante ![Icône du Guide de données, représentée par un signe sur un panneau de signalisation.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/dataguideicon.png).
2. Sous Accessibilité, sélectionnez Modifier le texte alternatif.
3. Cochez la case en regard de Utiliser l’infobulle du repère comme texte alternatif pour les repères, puis sélectionnez OK.

**Remarque** : si l’option d’utilisation des infobulles n’est pas disponible (si elle s’affiche en grisé) dans les paramètres d’accessibilité, cela signifie que les infobulles sont désactivées pour cette feuille de calcul.Pour permettre à la technologie d’assistance d’annoncer le contenu de l’infobulle, vous devez d’abord activer les infobulles pour la visualisation.

## Utiliser les couleurs de manière réfléchie et accentuer le contraste

Différentes palettes de couleurs sont disponibles selon le type de champ placé sur Couleur dans la fiche Repères.Pour chaque palette de couleurs que vous utilisez, veillez à accentuer suffisamment le contraste et à attribuer des couleurs distinctes les unes des autres sur le spectre clair-foncé.

- Pour les dimensions (discrètes), il est conseillé d’utiliser la palette daltonienne.Vous devrez peut-être ajuster les couleurs attribuées aux différentes valeurs de dimension.Efforcez-vous d’accentuer suffisamment le contraste et d’attribuer des couleurs distinctes les unes des autres sur le spectre clair-foncé.Pour la palette monochrome, envisagez d’utiliser la palette **Gris Seattle** en définissant **Couleur échelonnée** sur 5.
- Pour les mesures (continues), essayez la palette Bleu ou Orange-bleu divergent en définissant l’option Couleur échelonnée sur 5.Vous pouvez avoir besoin d’ajuster le nombre d’échelons utilisés.Pour la palette monochrome, envisagez la palette **Gris** en définissant **Couleur échelonnée** sur 5.

Pour la couleur du texte, les règles générales recommandent un rapport de contraste d’au moins 4.5:1 (3:1 pour un texte de grande taille) dans la présentation visuelle du texte et des images de texte.La mise en forme des couleurs par défaut de Tableau suivent ces rapports de contraste recommandés.Vous pouvez utiliser un outil [d’analyseur de contraste](https://www.paciellogroup.com/resources/contrastanalyser/) pour tester les rapports de contraste des couleurs de texte et des arrière-plans.

**Important** : lorsque vous utilisez la couleur dans la vue, vous devez également produire d’autres types d’encodage pour les repères, tels que les étiquettes, la taille, la forme et la position.Ne vous appuyez pas seulement sur la couleur pour communiquer des différences entre les repères.

#### Dimension sur Couleur

**Moins accessible** : cette vue présente un exemple de dimension discrète placée sur Couleur, qui est définie sur la palette Tableau 20.Le tracé des courbes fournit des informations de position utiles, mais les couleurs ne permettent pas de distinguer clairement les repères de ligne.

![Vue avec une dimension discrète placée sur Couleur sur la fiche Repères, qui est définie sur la palette Tableau 20](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_confusingcolor.png)

**Plus accessible** : dans l’exemple suivant, la palette daltonienne est utilisée.La forme est également utilisée pour renforcer ce que montre la couleur.

![Vue avec une dimension discrète placée sur Couleur sur la fiche Repères, qui est définie sur la palette Daltonien.La dimension est également placée sur Forme pour renforcer ce que montre la couleur.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_lessthan10marks.png)

#### Mesure sur Couleur

**Moins accessible** : cette vue montre un exemple de mesure continue placée sur Couleur, qui est défini sur la palette Bleu-Bleu canard avec des dégradés de couleurs.La vue ne fournit pas suffisamment de contraste entre les couleurs et le contraste sur le spectre clair-foncé est insuffisant.L’utilisation de la taille est utile pour cette vue, mais avec cette palette de couleurs, les personnes souffrant de déficiences visuelles auront du mal à voir les différences de contraste entre les repères.

![Graphique à bulles utilisant la palette Bleu canard.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_bubble_notgoodcolor.png)

**Plus accessible** : cette vue utilise la palette orange-bleu divergent avec des couleurs échelonnées.Cette palette améliore le contraste entre les repères.

![Graphique à bulles utilisant la palette divergente orange-bleu avec des couleurs échelonnées.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_bubble_goodcolor.png)

Pour sélectionner une palette

Vous devez déjà avoir une mesure ou une dimension sur Couleur dans la vue pour que cette option soit disponible.

1. Cliquez sur **Couleur** dans la fiche Repères, puis cliquez sur Modifier les couleurs.
2. Pour Sélectionner une palette de couleurs, cliquez sur la flèche déroulante et sélectionnez la palette.
    
    Cet exemple montre la sélection de la palette daltonienne.
    
    ![Palette Daltonien affichée dans le menu d’édition des couleurs sur la fiche Repères.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_colorblindpalette.png)
    
    Pour la palette daltonienne, cliquez sur **Attribuer la palette**, puis cliquez sur OK.Sinon, cliquez sur **OK**.
    
    Pour modifier la couleur d’une valeur :
    
    1. Cliquez sur une valeur sur la gauche, sous Sélectionner un élément de données.
    2. Cliquez sur une nouvelle couleur dans la palette sur la droite.Pointez sur un nuancier pour identifier la couleur.Répétez l’opération pour autant de valeurs que vous souhaitez modifier.
    3. Cliquez sur OK pour quitter la boîte de dialogue Modifier les couleurs.
    
    L’exemple suivant montre la palette orange-bleu divergent avec des couleurs échelonnées définies sur 5 échelons.
    
    ![Palette Orange-bleu divergent avec Couleur échelonnée définie sur 5 échelons.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_orangebluepalette.png)
3. Pour la palette daltonienne, cliquez sur **Attribuer la palette**, puis cliquez sur OK.Sinon, cliquez sur **OK**.
    
    Pour plus de détails sur les couleurs et les palettes, consultez [Propriétés des couleurs](https://help.tableau.com/current/pro/desktop/fr-fr/viewparts_marks_markproperties.htm#ColorProp).

### Fournir des repères visuels qui ne se limitent pas à la couleur : position, taille et forme

Lorsque vous utilisez la couleur pour les valeurs de champ, vous devez également produire d’autres types d’encodage pour les repères, [tels que les étiquettes](#UseText), la position, la taille et la forme.Utilisez la position, la taille ou la forme pour les mêmes valeurs de champ afin de renforcer les différences entre les repères.Ces mécanismes transmettent tous des informations relatives aux données à vos utilisateurs.

Si vous utilisez la couleur pour afficher des valeurs de mesure ou de dimension, veillez à fournir suffisamment de contraste sur le spectre clair-foncé pour les couleurs que vous attribuez aux différents repères.

**Moins accessible** : cet exemple présente le même nuage de points sans utilisation de la couleur, de la forme ou de la taille pour créer un contraste.La position des repères fournit des informations intéressantes, mais la vue pourrait exploiter davantage de repères visuels.

![Nuage de points sans utilisation de la couleur, de la forme ou de la taille pour créer un contraste.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_suboptimal_scatterplot.png)

**Plus accessible** : cet exemple présente un champ calculé appelé Quadrant et utilisé sur la couleur et la forme.La position, la couleur et la forme sont utilisées pour distinguer chaque repère.Les axes permettent également de clarifier la position et la signification des repères.

![Nuage de points avec une couleur f, une forme et une taille utilisées pour créer un contraste et des axes utilisés pour clarifier la position.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_scatterplotstructure.png)

### Organisation de la vue

Cet exemple suivant montre comment le texte, la forme, la couleur et la taille peuvent fonctionner ensemble pour créer une vue accessible.Les ventes sont représentées par la taille de chaque cercle (repère).Les bénéfices sont représentés par la couleur et le texte.Le titre et la légende de la vue s’affichent et ont été modifiés de manière à fournir davantage de contexte.Les titres de filtres et de légendes ont également été modifiés afin de fournir davantage de contexte.

![Graphique à bulles dont le texte, la forme, la couleur et la taille fonctionnent ensemble pour créer une vue accessible.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_allinone.png)

## Présentation détaillée : de moins accessible à plus accessible

Nous allons maintenant convertir une visualisation peu accessible en une visualisation accessible.Les données dans cette vue de base affichent un niveau de détail plus granulaire et une structure qui pourraient entraîner une surcharge d’information pour les utilisateurs de lecteur d’écran.

![Graphique à barres horizontales avec de nombreux repères, un minimum de texte et très peu de contraste de couleur.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_walkthru_originalview.png)

Cette vue est conçue pour afficher les ventes totales pour chaque région de ventes, ainsi que le taux de profit, afin de déterminer les types de produits qui se vendent bien, sans toutefois générer de profit.Les champs Profit et Profit per Order s’affichent également.

Nous allons y apporter des modifications [sur la base des concepts et des meilleurs pratiques](#BuildAccViews) mentionnées précédemment dans cet article.

### Étape 1 : Réduisez le niveau de détail dans la vue.

Étant donné que la dimension Product Name est sur Détails, chaque produit de l’ensemble de données est représenté par un repère dans la vue.

- Supprimez Product Name de Détails.Le nombre de repères dans la vue passe alors de plus de 20 000 à 272.

En réduisant le nombre de repères dans la vue, vous faites en sorte que le rendu de la vue intégrée s’effectue sur le navigateur plutôt que sur le serveur.

![Graphique à barres horizontales avec 272 repères.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_walkthru_limitdetail.png)

### Étape 2 : Créez une vue plus agrégée des données.

1. Réduisez le nombre de mesures dans Colonnes, et le nombre de dimensions dans Lignes.
2. Supprimez Region (nous pouvons utiliser un filtre pour la région).Le nombre de repères passe à 68.
3. Remplacez Category et Sub-Category (les deux dimensions faisant partie de la hiérarchie Product) par des copies (qui ne font pas partie d’une hiérarchie) qui ont été renommées Product category et Product type.Supprimez le filtre Sub-Category.
    
    Vous empêchez alors les utilisateurs de développer la hiérarchie dans la vue intégrée, ce qui peut augmenter le nombre de repères dans la vue, et entraîner l’exécution du rendu de la vue sur le navigateur plutôt que sur le serveur.

![Graphique à barres horizontales avec 68 repères.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_walkthru_limitdimensions.png)

La vue est déjà plus agrégée et simplifiée, mais nous allons poursuivre dans cette voie.

- Déplacez Profit, Profit per Order et Profit Ratio depuis l’étagère Colonnes vers **Infobulle**.

Le nombre de repères est maintenant de 17.Les détails sous-jacents des données seront encore disponibles dans la vue Afficher les données, mais le nombre réduit de repères rend la vue plus accessible car le rendu s’effectuera dans le navigateur.

![Graphique à barres horizontales avec 17 repères.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_walkthru_limitmeasures.png)

### Étape 3 : Vérifiez les paramètres de la palette de couleurs.

La palette est définie sur orange-bleu divergent.

- Définissez **Couleur échelonnée** sur 5.

![Graphique à barres horizontales avec 17 repères utilisant une palette Orange-bleu divergent avec une couleur échelonnée définie sur 5.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_walkthru_steppedcolor.png)

### Étape 4 : Mettez à jour et affichez le texte dans la vue.

1. Changez le titre pour l’adapter à la nouvelle vue.
2. Affichez la légende de la feuille de calcul.
3. Affichez les étiquettes de repère.
4. Déposez Profit Ratio sur Étiquette dans la fiche Repères.
5. Modifiez les titres de filtre et de légende.

![Graphique à barres horizontales avec 17 repères utilisant une palette Orange-bleu divergent avec une couleur échelonnée définie sur 5, et un titre, une étiquette de repères et des légendes de feuille de calcul.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_walkthru_text.png)

### Étape 5 : Ouvrez la fenêtre Afficher les données sur l’onglet Résumé.

Il s’agit du texte que les lecteurs d’écran liront pour cette vue.Les autres mesures sont incluses dans les données sous-jacentes pour chaque type de produit.

![Onglet Résumé de la fenêtre Afficher les données affichant une table des données sous-jacentes pour une visualisation](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/access_walkthru_viewdata_summary.png)

## Publier et partager la vue

Après avoir créé vos vues, pour les rendre plus accessibles, vous pouvez :

- Publier les vues sur Tableau Server ou Tableau Cloud, puis partager le lien ou intégrer la vue dans une page Web accessible.Pour plus d’informations sur la publication d’une vue, consultez [Procédure complète de publication d’un classeur](https://help.tableau.com/current/pro/desktop/fr-fr/publish_workbooks_howto.htm).
- Assurez-vous que les utilisateurs sont autorisés à accéder aux vues et sont capables d’afficher les données sous-jacentes dans la fenêtre Afficher les données.

### Publication sur Tableau Public

Après avoir créé votre classeur et l’avoir enregistré sur Tableau Public, vous devez activer l’option « Autoriser le téléchargement du classeur et de ses données par d’autres personnes » pour que l’utilisateur final puisse ouvrir la fenêtre Afficher les données.

![Case à cocher pour le paramètre de la barre d’outils « Autoriser le téléchargement du classeur et de ses données par d’autres personnes ».](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/accessibility_public.png)

### Désactiver les autorisations de modification sur le Web

Pour empêcher vos utilisateurs de voir l’option de modification dans la barre d’outils de la vue, définissez l’autorisation Modification sur le Web sur Refuser lorsque vous publiez votre classeur.Vous devriez également informer votre administrateur Tableau Cloud lorsque vous publiez des classeurs qui ne devraient pas autoriser les utilisateurs à accéder au mode de modification sur le Web.

1. Dans Tableau Desktop, sélectionnez Serveur > Publier le classeur.
2. Sous Autorisations, sélectionnez Modifier, sélectionnez Tous les utilisateurs, puis sélectionnez à nouveau Modifier.
    
    ![Case des autorisations de modification sur le Web avec tous les utilisateurs cochés.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/accessibility_web_edit_allusers.png)
3. Pour les autorisations de modification sur le Web, sélectionnez Refuser.Cliquez sur Appliquer, puis sur OK.
    
    ![Case d’option de modification sur le Web défini sur Refuser pour tous les utilisateurs.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/accessible_web_edit_permissions.png)

### Partager ou intégrer la vue

Lorsque vous êtes prêt à partager une vue, accédez à la vue dans Tableau Server ou Tableau Cloud et cliquez sur le bouton Partager dans la barre d’outils de la vue pour copier le lien ou partager avec un utilisateur du site.La barre d’outils et le panneau de navigation de la vue prennent en charge la conformité et comprennent une option « Passer au contenu » pour la navigation au clavier ainsi qu’un indicateur de focus.

Les vues peuvent également être intégrées dans le code HTML d’une page Web conforme aux exigences WCAG.Pour plus d’informations sur l’intégration de vues, consultez [Intégrer des vues dans des pages Web](https://help.tableau.com/current/pro/desktop/fr-fr/embed.htm).

#### Exemple de code intégré

<script type='text/javascript' src='http://_Your\_Server_/javascripts/api/viz\_v1.js'></script>
<div class='tableauPlaceholder' style='width: 1256px; height: 818px;'>
  <object class='tableauViz' width='1256' height='818' style='display:none;'>
    <param name='host\_url' value='http%3A%2F%2F_Your\_Server_%2F' /> 
    <param name='site\_root' value='' />
    <param name='name' value='_name of the visualization_' />
    <param name='tabs' value='yes' />
    <param name='showShareOptions' value='true' />
  </object>
</div>

Dans une URL de vue :

`https://myserver/t/Sales/views/MyCoSales/SalesScoreCard?embed=y`

Le rendu des vues intégrées doit s’effectuer sur le navigateur (et non sur le serveur)

Les vues avec rendu côté serveur sont moins accessibles que les vues avec rendu côté client.Pour faire en sorte que le rendu d’une vue intégrée s’effectue dans le navigateur, veillez à ce que la vue comporte moins de 1000 repères, ou définissez _render_ sur _true_ dans l’URL de la vue intégrée.

Par exemple :

`http://localhost/views/Supplies/MyView?:render=true`

Le rendu côté client est activé (_true_) par défaut.

### À propos des autorisations

Les utilisateurs ayant besoin d’accéder aux données sous-jacentes auront besoin du rôle sur le site approprié et des autorisations d’affichage de vos vues intégrées et d’interaction avec elles,ce qui inclut l’accès aux projets et aux classeurs contenant les vues.Au minimum, vos utilisateurs auront besoin des autorisations Afficher et Télécharger les données résumées.La possibilité d’afficher les données sous-jacentes est nécessaire pour les utilisateurs utilisant des lecteurs d’écran.

Les utilisateurs visualisant la vue intégrée devraient posséder les autorisations suivantes :

- Rôle sur le site Explorer, Viewer ou Invité.
    
    **Remarque** : le rôle sur le site Viewer est plus limité et ne permet pas d’utiliser les filtres ou d’afficher l’onglet Données complètes.
- Autorisation **Afficher** pour le projet contenant le classeur.
- Autorisations **Afficher** pour le classeur et ses vues.
- Autorisation **Télécharger les données résumées** pour lire les données sous-jacentes dans l’onglet Résumé de la fenêtre Afficher les données.
- Autorisation **Télécharger les données complètes** si l’utilisateur a besoin de pouvoir lire toutes les données disponibles dans la source de données sur l’onglet Données complètes de la fenêtre Afficher les données.

Pour des informations sur la définition des autorisations pour les classeurs et les vues, consultez [Définir les autorisations du contenu](https://help.tableau.com/current/online/fr-fr/permissions.htm#set-permissions) dans l’aide de Tableau Cloud.

### Tester la vue

Testez votre vue intégrée à l’aide des [raccourcis clavier pour vues intégrées](https://help.tableau.com/current/pro/desktop/fr-fr/access_keyboard_navigation.htm).Fournissez ces informations à vos utilisateurs dans votre documentation utilisateur.