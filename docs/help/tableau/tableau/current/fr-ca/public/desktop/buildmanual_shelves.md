---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 706f6df551327319ad02d88294532f511e983cfe1067b204f3bc3e6c5631b908
title: Référence des étagères et des fiches
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/buildmanual_shelves.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/buildmanual_shelves.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8b3ee595709c52dbc25a51e7b4ac7271f32c18b26b189dfc94ceabf957798402
description: Reference of Tableau worksheet shelves and cards-Columns, Rows, Marks, Filters, Pages-and their roles.
---
[Passer au contenu principal](#main-content)

# Référence des étagères et des fiches

Chacune des feuilles de calcul de Tableau contient des étagères et des fiches, par exemple Colonnes, Lignes, Repères, Filtres, Pages, Légendes, etc.

En plaçant des champs sur des étagères ou des fiches, vous pouvez :

- Créer la structure de votre visualisation.
- Augmenter le niveau de détail et contrôler le nombre de repères dans la vue en incluant ou en excluant des données.
- Ajouter un contexte à la visualisation en encodant des repères avec des propriétés de couleur, taille, forme, texte et détail.

Expérimenter divers positionnements de champs sur des étagères et des fiches différentes pour trouver la vue la plus adaptée à vos données.

## Options pour le démarrage d’une vue

Si vous n’êtes pas sûr de savoir où placer un champ, vous pouvez vous appuyer sur l’aide de Tableau pour déterminer le meilleur mode d’affichage des données.

- Vous pouvez faire glisser les champs du volet Données et les déplacer vers les fiches et les étagères des feuilles de calcul Tableau.
- Vous pouvez double-cliquer sur un ou plusieurs champs dans le volet Données.
- Vous pouvez sélectionner un ou plusieurs champs dans le volet Données, puis choisir un type de graphique de Montrez-moi, qui identifie les types de graphique appropriés aux champs sélectionnés. Pour en savoir plus, consultez [Utiliser Montrez-moi pour démarrer une vue](https://help.tableau.com/current/public/desktop/fr-ca/buildauto_showme.htm).
- Vous pouvez faire glisser un champ sur la grille Déplacer le champ ici, pour commencer à créer une vue à partir d’une perspective tabulaire.
    
    ![Une table avec trois emplacements intitulés « Déposer le champ ici ».](/tableau/current/fr-ca/public/desktop/fr-ca/Img/dropFieldHere.png)

## Étagères Colonnes et Lignes

Faites glisser des champs depuis le volet Données pour créer la structure de vos visualisations.

L’étagère Colonnes permet de créer les colonnes d’une table, tandis que l’étagère Lignes permet de créer les lignes d’une table. Vous pouvez placer autant de champs que vous le souhaitez sur ces étagères.

Lorsque vous placez une dimension sur les étagères Lignes ou Colonnes, les en-têtes des membres de cette dimension sont créés. Lorsque vous placez une mesure sur l’étagère Lignes ou Colonnes, des axes quantitatifs sont créés pour cette mesure. Au fur et à mesure que vous ajoutez des champs à la vue, des en-têtes et des axes supplémentaires sont inclus dans la table et vous obtenez alors une image très détaillée de vos données.

Dans la vue ci-dessous, les membres de la dimension Segment sont affichés sous la forme d’en-têtes de colonne, tandis que la mesure Profit est affichée sous la forme d’un axe vertical.

![Graphique représentant un axe quantitatif et des en-têtes de colonne dans une vue.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/wwd_shelf_cr1.png)

Tableau affiche les données à l’aide de repères, où chaque repère correspond à une ligne (ou un groupe de lignes) de votre source de données. Les champs internes des étagères Lignes et Colonnes permettent de déterminer le type de repère par défaut. Par exemple, si les champs internes correspondent à une mesure et à une dimension, le type de repère par défaut est une barre. Vous pouvez sélectionner manuellement un type de repère différent à l’aide du menu déroulant de la fiche Repères. Pour plus d’informations, consultez [Modifier le type de repères dans la vue](https://help.tableau.com/current/public/desktop/fr-ca/viewparts_marks_marktypes.htm).

L’ajout de champs dans les étagères Lignes et Colonnes permet d’ajouter des lignes, des colonnes et des volets à la table.

![Graphique représentant un axe quantitatif et des en-têtes de colonne dans une vue.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/wwd_shelf_cr2.png)

## Masquer les lignes et les colonnes

En règle générale, vous ajoutez des dimensions et des mesures pour créer les lignes et les colonnes de la table et soit vous incluez toutes les données, soit vous ajoutez des filtres pour n’afficher qu’un sous-ensemble. Toutefois, lorsque vous filtrez des données, elles sont exclues des calculs effectués sur les données récapitulatives de la table. Au lieu de filtrer les données, il est possible de masquer la ligne ou la colonne de sorte que celle-ci ne s’affiche pas dans la vue, mais qu’elle reste intégrée aux calculs.

> [!TIP]
> 
> **Conseil :** le masquage des colonnes est particulièrement utile lorsque vous utilisez des calculs de table pour effectuer des comparaisons avec une valeur de date précédente ou suivante. Dans ce cas, une ligne ou une colonne n’affichera pas de données car il n’y a aucune donnée à comparer. Masquez la colonne vide pour conserver intact le calcul de table. Pour plus de détails sur les calculs de table, consultez [Types de calculs de table](https://help.tableau.com/current/public/desktop/fr-ca/calculations_tablecalculations_definebasic_runningtotal.htm).

Par exemple, lors du calcul de la croissance d’une année sur l’autre, la première année ne dispose d’aucune année précédente à laquelle être comparée. C’est pourquoi la colonne est laissée vide. L’action consistant à filtrer la première année entraîne la suppression de cette année de la vue, mais également du calcul (la deuxième année ne dispose pas d’une année précédente à laquelle être comparée. C’est pourquoi la colonne est laissée vide). Au lieu de filtrer, vous pouvez masquer la colonne vide pour conserver le calcul intact.

**Pour masquer une ligne ou une colonne :**

Cliquez avec le bouton droit de la souris (contrôle-clic sur Mac) sur la ligne ou la colonne que vous voulez masquer, puis sélectionnez **Masquer**.

![Masquez les colonnes d’une visualisation à partir de l’en-tête.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/hide_columns1.gif)

**Pour afficher des données masquées :**

Ouvrez le menu du champ d’un champ dont les colonnes et lignes sont masquées et sélectionnez **Afficher les données masquées**.

![Masquez les colonnes d’une visualisation à partir de l’étagère Colonnes.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/hide_columns2.gif)

## Fiche Repères

La fiche Repères est un élément clé pour l’analyse visuelle dans Tableau. À mesure que vous faites glisser des champs vers différentes propriétés de la fiche Repères, vous ajoutez du contexte et des détails aux repères de la vue.

Vous utilisez la fiche Repères pour définir le type de repère (consultez [Modifier le type de repères dans la vue](https://help.tableau.com/current/public/desktop/fr-ca/viewparts_marks_marktypes.htm)) et pour encoder vos données avec couleur, taille, forme, texte et détails. Pour modifier les paramètres de repère, consultez [Contrôler l’apparence des repères dans la vue](https://help.tableau.com/current/public/desktop/fr-ca/viewparts_marks_markproperties.htm).

![Fiche Repères avec des étagères pour segment, zone géographique et somme (quantité).](/tableau/current/fr-ca/public/desktop/fr-ca/Img/build_manual_shelves_marks1.png)

Dans cet exemple, trois champs différents ont été glissés vers différentes propriétés de la fiche Repères. Segment est sur Couleur, Région est sur Forme et Quantité est sur Taille.

Après avoir ajouté un champ à la fiche Repères, vous pouvez cliquer sur l’icône en regard du champ pour modifier la propriété qu’il utilise. Vous pouvez également cliquer sur les boutons de propriété dans la fiche Repères pour modifier ces réglages.

![Fiche Repères avec des étagères pour segment, zone géographique et somme (quantité). Pour la mesure Somme (Quantité), un menu contextuel affiche les options Couleur, Étiquette, Forme, Détail et Infobulle.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/build_manual_shelves_marks2.png)

De nombreuses propriétés peuvent disposer de plusieurs champs. Par exemple, vous pouvez ajouter plusieurs champs aux propriétés Étiquette, Détail, Infobulle et Couleur. Les propriétés Taille et Forme ne peuvent disposer que d’un champ à la fois. Pour plus d’informations, consultez [Contrôler l’apparence des repères dans la vue](https://help.tableau.com/current/public/desktop/fr-ca/viewparts_marks_markproperties.htm).

**Remarque :** Par défaut, l’action consistant à faire glisser un nouveau champ vers la propriété Couleur entraîne le remplacement des champs existants. Pour ajouter un nouveau champ sans remplacer le champ existant, maintenez la touche Maj du clavier enfoncée tout en faisant glisser un nouveau champ vers Couleur sur la fiche Repères.

## Étagère Filtres

L’étagère Filtres vous permet d’indiquer quelles données inclure et exclure. Par exemple, vous souhaiterez peut-être analyser le profit pour chaque segment client, mais uniquement pour certains conteneurs d’expédition et certains délais de livraison. En plaçant les champs sur l’étagère Filtres, vous pouvez créer une telle vue.

**Remarque :** Cette section présente brièvement le filtrage. Pour plus d’informations sur le filtrage, consultez [Filtrer des données dans vos vues](https://help.tableau.com/current/public/desktop/fr-ca/filtering.htm).

Vous pouvez filtrer des données à l’aide de mesures, de dimensions ou des deux en même temps. Vous pouvez également filtrer des données en fonction des champs composant les colonnes et lignes de la table. Il s’agit d’un filtre interne. Vous pouvez également filtrer les données à l’aide de champs qui ne créent pas d’en-têtes ou d’axes dans la table. Il s’agit alors d’un filtre externe. Tous les champs filtrés s’affichent sur l’étagère Filtres.

Pour illustrer les concepts de base du filtrage, prenons la vue suivante.

![La dimension Segment est placée sur l’étagère Colonnes et la mesure Profit est placée sur l’étagère Lignes.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/wwd_shelf_cr1.png)

Supposons que vous ne soyez pas intéressé par les données Home Office. Vous pouvez supprimer cette colonne de la vue en filtrant la dimension Segment. Pour ce faire, sélectionnez Filtre dans le menu des champs ou faites glisser la dimension Segment vers l’étagère Filtres. La boîte de dialogue du filtre s’affiche. Tous les membres sont sélectionnés par défaut. Décochez la case Home Office pour l’exclure de la vue. Tous les membres sélectionnés sont inclus.

![Graphique illustrant la boîte de dialogue du filtre.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/filter_shelf2.png)

Comme indiqué ci-dessous, la vue se met à jour et la colonne Home Office est supprimée. Le filtre est indiqué par le champ Segment sur l’étagère Filtres.

![Graphique représentant un filtre appliqué au champ Segment de marché.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/filter_shelf3.png)

Supposons que vous ne souhaitez voir que le profit d’une catégorie des produits. Bien que le champ Catégorie ne soit pas utilisé sur les étagères Lignes et Colonnes ou sur la fiche Repères, il demeure possible d’ajouter un filtre. Faites glisser la dimension Catégorie sur l’étagère Filtres. Il s’agit ici d’un exemple de filtre externe, car Catégorie ne fait pas partie de la vue.

La boîte de dialogue du filtre s’ouvre automatiquement. Par défaut, aucun des membres n’est sélectionné. Sélectionnez les membres que vous souhaitez conserver dans la vue. Tous les membres désélectionnés sont exclus. Dans ce cas, les fournitures de bureau sont sélectionnées.

La vue des données modifiées est illustrée ci-dessous. L’étiquette de repère indique que la somme des ventes pour le segment Consommateur est descendue à 56 330 dollars. Ce nombre est obtenu en ajoutant toutes les lignes de la source de données associées au marché des entreprises et qui font partie de la catégorie Fournitures de bureau.

![Graphique représentant un graphique à barres utilisant un filtre sur les champs Segment de marché et Conteneur de navire.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/filter_shelf5.png)

L’ordre des champs placés sur l’étagère Filtres n’affecte pas la vue de données car les filtres sont indépendants. Autrement dit, le filtrage par segment client, puis par conteneur aboutit au même résultat que le filtrage par conteneur, puis par segment client. Pour plus d’informations sur l’ordre de filtrage des opérations, consultez [Filtrer des données dans vos vues](https://help.tableau.com/current/public/desktop/fr-ca/filtering.htm).

## Étagère Pages

L’étagère Pages vous permet de diviser une vue en une série de pages de façon que vous puissiez mieux analyser la manière dont un champ spécifique affecte le reste des données de la vue. Lorsque vous placez une dimension sur l’étagère Pages, vous ajoutez une nouvelle ligne pour chaque membre de la dimension. Lorsque vous placez une mesure sur l’étagère Pages, Tableau la convertit automatiquement en mesure discrète.

L’étagère Pages crée un ensemble de pages présentant chacune une vue différente. Chaque vue est basée sur un membre du champ placé sur l’étagère Pages. Il est possible de passer facilement d’une vue à l’autre et de les comparer sur un axe commun à l’aide des commandes ajoutées à la vue lorsque vous déplacez un champ sur l’étagère Pages. Par exemple, la vue ci-dessous présente le Profit par rapport aux Ventes par Région pour chaque jour sur un mois donné. L’image ci-dessous montre les jours 1, 2, 3 et 4. Pour consulter les autres jours du mois, faites défiler l’écran.

![Un nuage de points qui visualise la corrélation entre le profit et les ventes dans différentes zones géographiques.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/pages_shelf1.png)

Pour rendre cette vue plus ergonomique, déplacez JOUR(Date de commande) vers l’étagère Pages et utilisez la commande associée pour passer d’une page à l’autre (une par jour). Il est possible de découvrir rapidement des données masquées. Dans cet exemple, il est intéressant d’observer que le 19 est un jour particulièrement important en termes de ventes et de profit dans la région Ouest.

![Déplacez DAY(Date de commande) vers l’étagère Pages et utilisez la commande associée pour parcourir les pages.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/pages6.gif)

Lorsque vous ajoutez un champ à l’étagère Pages, une commande de page est automatiquement ajoutée à droite de votre vue.

Utilisez cette commande pour naviguer dans les pages. Trois solutions s’offrent à vous pour naviguer dans les pages d’une vue :

- Atteindre une page spécifique
- Parcourir manuellement les pages
- Parcourir automatiquement les pages

### Atteindre une page spécifique

Sélectionnez le membre ou la valeur que vous souhaitez afficher dans la liste déroulante pour afficher une page spécifique.

![Atteignez une page spécifique.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/pages_shelf7.gif)

### Parcourir manuellement les pages

Vous pouvez parcourir manuellement la série de pages en procédant de l’une des manières suivantes :

- Utilisez les boutons Suivant et Précédent situés de chaque côté de la liste déroulante pour parcourir les pages une par une.
- Utilisez le curseur de la page pour faire défiler rapidement la série de pages vers l’avant ou l’arrière.
- Utilisez l’un des raccourcis clavier ci-dessous pour faire défiler rapidement la série de pages vers l’avant ou l’arrière.
    
    <table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">F4</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Démarre et interrompt la lecture</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">MAJ + F4</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Démarre et interrompt le retour arrière</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">CTRL + .</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Avance d’une page</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">CTRL + ,</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Recule d’une page</td></tr></tbody></table>
    
    Sur un Mac, voici les raccourcis clavier équivalents.
    
    <table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">F4</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Démarre et interrompt la lecture</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Maj-F4</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Démarre et interrompt le retour arrière</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Command-point</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Avance d’une page</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Command-virgule</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Recule d’une page</td></tr></tbody></table>

### Parcourir automatiquement les pages

Utilisez les commandes de lecture pour visionner un diaporama des pages de la vue. Vous pouvez effectuer une lecture avant, un retour arrière et interrompre la lecture à tout moment. Vous pouvez contrôler la vitesse de lecture à l’aide des commandes de vitesse situées dans le coin inférieur droit de la commande. La plus petite barre correspond à la plus petite vitesse de lecture.

![Un curseur avec des boutons pour parcourir et visualiser les données de commande sur une visualisation.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/pages_shelf8.png)

### Afficher l’historique des pages

Pour afficher l’historique des pages, utilisez l’option Afficher l’historique. Lorsque vous affichez l’historique des pages, les repères des pages précédentes sont affichés sur la page actuelle.

_Dans Tableau Desktop uniquement :_ Ouvrez la commande du menu déroulant de l’historique pour indiquer quels repères afficher et quand les afficher.

![Un formulaire avec des options pour afficher l’historique des données, y compris la longueur, le type et le format.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/pages7.png)

La commande du menu déroulant de l’historique propose les options suivantes :

- Repères pour lesquels afficher l’historique : indiquez si vous souhaitez afficher l’historique uniquement pour les repères sélectionnés, les repères mis en surbrillance, les repères sélectionnés manuellement ou tous les repères. Pour afficher manuellement l’historique des repères, cliquez avec le bouton droit de la souris (contrôle-clic sur Mac) sur le repère de la vue et sélectionnez une option du menu Historique des pages.
- Longueur : sélectionnez le nombre de pages à afficher dans l’historique.
- Afficher : indiquez si vous souhaitez afficher les repères d’historique, une ligne retraçant les valeurs précédentes (pistes) ou les deux.
- Repères : mettez en forme les repères d’historique en intégrant la couleur et le degré d’estompage. Si la couleur est définie automatiquement, les repères utilisent soit la couleur de repère par défaut, soit le codage par couleur de l’étagère Couleurs.
- Pistes : mettez en forme les lignes tracées dans les repères d’historique. Cette option est uniquement disponible si l’option Pistes est sélectionnée dans les options Afficher.

Il se peut que les pistes de page ne s’affichent pas s’il y a plusieurs repères par couleur sur une page. Assurez-vous que le niveau de détail de la vue est inférieur ou égal à celui de l’étagère Pages et de la cible des couleurs. De plus, les pistes ne sont prises en charge que pour les types de repères discrets tels que les carrés, les cercles ou les formes. Elles ne sont pas prises en charge pour le type de repère Automatique.

### Pages sur les tableaux de bord (Tableau Desktop uniquement)

Lorsqu’un tableau de bord contient plusieurs vues qui utilisent le même champ sur l’étagère Pages, il est possible de contrôler l’ensemble des vues à l’aide d’un simple contrôle Page en sélectionnant l’option Synchronisée. Cette option est disponible uniquement sur la commande de page présente sur un tableau de bord.

![Contrôlez toutes les vues avec une seule commande de page en sélectionnant l’option Synchronisé.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/pages9.gif)

## Étagères, légendes, fiches et commandes supplémentaires

Il se peut que des étagères, légendes, fiches ou commandes ne s’affichent que suite à des actions que vous effectuez avec vos vues. Par exemple, la légende des couleurs ne s’affiche que s’il y a un champ pour Couleur.

![Une légende affiche les modes d’expédition avec les couleurs correspondantes.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/color1.png)

Tableau fournit des commandes permettant de déplacer ou de personnaliser ces éléments de la vue.

La liste suivante décrit chaque étagère, légende, fiche ou commande de ce type.

- Étagère Valeurs de mesures– Le champ Valeurs de mesures est un champ spécial qui s’affiche toujours dans le volet Données et qui contient toutes les mesures de vos données collectées dans un champ. Tableau ajoute automatiquement les valeurs de mesures à la vue quand plusieurs mesures partagent le même axe. Lorsque les valeurs de mesures sont dans la vue, Tableau affiche une étagère Valeurs de mesures qui montre les mesures incluses. Vous pouvez ajouter des mesures à cette carte ou en supprimer. Pour plus d’informations, reportez-vous à [Valeurs de mesures et noms de mesures](https://help.tableau.com/current/public/desktop/fr-ca/datafields_understanddatawindow_meavalues.htm).
- Légende des couleurs – Montre l’allocation des couleurs lorsqu’il y a un champ pour Couleur. Pour plus d’informations, consultez [Attribuer des couleurs aux repères](https://help.tableau.com/current/public/desktop/fr-ca/viewparts_marks_markproperties.htm#ColorProp).
- Légende des formes – Montre l’allocation des formes lorsqu’il y a un champ pour Forme. Pour plus d’informations, consultez [Modifier la forme des repères](https://help.tableau.com/current/public/desktop/fr-ca/viewparts_marks_markproperties.htm#ShapeProp).
- Légende des tailles – Montre l’allocation des tailles lorsqu’il y a un champ pour Taille. Pour plus d’informations, consultez [Modifier la taille des repères](https://help.tableau.com/current/public/desktop/fr-ca/viewparts_marks_markproperties.htm#SizeProp).
- Légende de la carte – Affiche la légendes des symboles et des formes visibles sur une carte. La légende de la carte n’est pas disponible pour tous les fournisseurs de cartes.
- Commandes de paramètres – Une commande de paramètres distincte est disponible pour chaque paramètre du classeur. Pour plus d’informations, consultez [Créer des paramètres](https://help.tableau.com/current/public/desktop/fr-ca/parameters_create.htm).
- Titre – Un titre est affiché par défaut pour chaque vue. Le titre par défaut est le nom de la feuille. Double-cliquez sur un titre (Ctrl-clic sur un Mac) pour le modifier. Pour plus d’informations, consultez [Mettre en forme des parties individuelles de la vue](https://help.tableau.com/current/public/desktop/fr-ca/formatting_specific_titlecaption.htm).
- Légende – Choisissez Afficher la légende dans le menu Feuille de calcul pour afficher une légende dans la vue.
- Fiche Résumé – Choisissez Afficher le résumé dans le menu Feuille de calcul pour afficher une fiche Résumée pour la vue. Pour plus d’informations, consultez [Fiche récapitulative](https://help.tableau.com/current/public/desktop/fr-ca/inspectdata_summary.htm).
- Commande de page – Fournit des options de navigation dans les pages contenant un champ pour l’étagère Pages. Pour plus d’informations, consultez [Étagère Pages](#Pages).