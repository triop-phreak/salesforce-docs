---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a9e7158d995d925d7ce00312d5b8cbfe76ef96866a2dc50715f87c78f13c9976
title: Comprendre les infobulles pour les modèles de données avec relations multi-faits
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/datasource_mfr_relatedness_messages.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/datasource_mfr_relatedness_messages.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5fb1902fd272fd0cebfa44f3995c880e58f299d4cb811ca9f06dedc4322425d8
description: Interpret field relatedness tooltips in multi-fact relationship data models.
products:
  - Tableau Desktop
  - Tableau Public
---
[Passer au contenu principal](#main-content)

# Comprendre les infobulles pour les modèles de données avec relations multi-faits

**Remarque** : pour les sources de données à table unique ou les sources de données à table de base unique, toutes les tables sont liées. Toutes les informations de cette page font référence à des sources de données à plusieurs tables de base.

## Relation au niveau du champ

Les modèles de données comportant plusieurs tables de base offrent une grande flexibilité quant à la manière dont les tables peuvent être liées (ou non) les unes aux autres. La relation entre les _tables_ est une constante basée sur le modèle de données. Cependant, la relation entre les _champs_ dans une visualisation dépend des champs qui sont actifs (c’est-à-dire des champs utilisés sur les étagères des feuilles de calcul en tant que piles). Au niveau d’une visualisation unique, Tableau évalue les champs actifs par paires pour déterminer [leur relation les uns aux autres](https://help.tableau.com/current/pro/desktop/fr-fr/datasource_mfr_multiple_base_tables.htm#fieldlevel).

Une icône Non lié ![icône Non lié](/tableau/current/fr-fr/public/desktop/fr-fr/Img/mfr_icon_unrelated.png) sur un champ signifie qu’il n’est pas lié à au moins un autre champ de la visualisation. Cette icône peut apparaître dans une pile sur une étagère ou dans le volet Données. (Dans certains cas, il peut y avoir une icône Lié ![](/tableau/current/fr-fr/public/desktop/fr-fr/Img/MFR_icon_related.png "icône Lié").) Le survol de l’icône ouvre une infobulle contenant plus d’informations. Il existe différents messages pour différents types de relation entre les champs, y compris :

- Paires dimension-dimension non liées
- Paires dimension-mesure non liées
- Dimensions d’assemblage
- Paires de filtres non liés

> [!TIP]
> 
> **Conseil** : dans Tableau, les dimensions agrégées, telles que ATTR(dimension) ou MIN(dimension), fonctionnent comme des mesures.

Les messages varient également légèrement selon que le champ est utilisé sur une étagère ou dans le volet Données.

- **Sur une étagère** : l’infobulle des piles sur les étagères vous indique comment les champs de la visualisation sont liés les uns aux autres et comment cela affecte la manière dont Tableau a calculé les résultats.
- **Dans le volet Données** : l’infobulle des champs du volet Données fournit des informations sur ce qui _se produirait_ si ce champ était ajouté à la visualisation. Les champs du volet Données peuvent également être atténués avec du texte gris clair s’ils ne sont liés à aucun champ de la visualisation.

Diverses fonctionnalités peuvent compléter le commentaire d'un champ, par exemple des calculs de table et des commentaires ajoutés par l’utilisateur. Toutes ces informations s’affichent dans une infobulle unifiée.

![](/tableau/current/fr-fr/public/desktop/fr-fr/Img/unified_tooltip.png "Infobulle pour un champ contenant des informations sur les relations, les calculs de table et un commentaire utilisateur")

### Maîtriser votre modèle de données

Chaque fois que vous travaillez avec un modèle de données contenant des relations multi-faits, il est utile de vous référer régulièrement au modèle. Utilisez l’option [Afficher le modèle de données](https://help.tableau.com/current/pro/desktop/fr-fr/viewdatamodel.htm) (menu Feuille de travail > Afficher le modèle de données) pour ouvrir une boîte de dialogue avec le modèle de données auquel vous référer lorsque vous êtes sur un onglet de feuille.

Les exemples de cette rubrique sont basés sur un modèle de données avec deux tables de base, Classes et Clubs, et deux tables partagées, Students et Rooms.

![Modèle de données avec deux tables de base, Classes et Clubs, et une table partagée, Students](/tableau/current/fr-fr/public/desktop/fr-fr/Img/mfr_basic_4table_model.png)

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 25%;"><col style="width: 25%;"></colgroup><tbody><tr><td><p><b>Classes</b></p></td><td><p><b>Clubs</b></p></td><td><p><b>Students</b></p></td><td><b>Rooms</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/mfr_ex_viewdata_classes_r.png" alt="Afficher les données de la table Classes, avec trois champs et leurs valeurs"></td><td><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/mfr_ex_viewdata_clubs_r.png" alt="Afficher les données de la table Clubs, avec trois champs et leurs valeurs"></td><td><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/mfr_ex_viewdata_students_r.png" alt="Afficher les données de la table Students, avec trois champs et leurs valeurs"></td><td><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/mfr_ex_viewdata_rooms_r.png" alt="Afficher les données de la table Rooms, avec trois champs et leurs valeurs"></td></tr><tr><td><p>Champs&nbsp;:</p><ul><li><b>Class</b>, une dimension avec les valeurs Nesting Basics, Advanced Songs, Flying for Fledglings et Alarm Calls 101</li><li><b>Room</b>, une dimension utilisée pour établir une relation avec la table Rooms</li><li><b>Student</b>, une dimension utilisée pour établir une relation avec la table Students</li><li><b>Length</b>, une mesure</li></ul></td><td><p>Champs&nbsp;:</p><ul><li><b>Club</b>, une dimension avec les valeurs Photography, Travel, Juggling, Art et First Aid</li><li><b>Room</b>, une dimension utilisée pour établir une relation avec la table Rooms</li><li><b>Student</b>, une dimension utilisée pour établir une relation avec la table Students</li><li><b>Dues</b>, une mesure</li></ul></td><td><p>Champs&nbsp;:</p><ul><li><b>Bus Rider</b>, une dimension avec des valeurs Oui ou Non</li><li><b>Student</b>, une dimension avec les valeurs Finch, Cardinal, Sparrow, Robin et Jay. Utilisée pour établir la relation aux tables de base.</li><li><b>Age</b>, une mesure</li></ul></td><td><p>Champs&nbsp;:</p><ul><li><b>Room</b>, une dimension avec les valeurs Cedar, Alder,&nbsp;Maple, Fir et Madrone</li><li><b>Branches</b>, une mesure</li></ul></td></tr></tbody></table>

## Paire dimension-dimension non liées

Les dimensions non liées peuvent faire l’objet d’une jointure croisée. Il arrive alors que les combinaisons de membres de dimensions dans les en-têtes ne reflètent pas les combinaisons réelles de données dans les tables sous-jacentes.

Le message pour une paire dimension-dimension non liées est :

- **Sur une étagère** : les dimensions non liées affichent toutes les combinaisons possibles de valeurs. Non lié à : _<list of dimensions>_
- **Dans le volet Données** : si elle est utilisée, cette dimension affichera toutes les combinaisons possibles de valeurs avec des dimensions non liées : _<list of dimensions>_
- **En grisé dans le volet Données** : cette dimension n’est liée à aucune dimension dans la visualisation. Si elle est utilisée, elle affichera toutes les combinaisons possibles de valeurs et d’autres dimensions non liées.

Et pour un filtre non lié, le message est :

- **Dans la visualisation** : ce champ n’est pas filtré par des filtres non liés : _<filters>_
- **Dans le volet Données** : si utilisé, ce champ sera ignoré par les filtres non liés : _<filters>_

Les jointures croisées peuvent être des opérations coûteuses qui ont un impact négatif sur les performances. De ce fait, Tableau affiche également une [Boîte de dialogue d’avertissement de relation](https://help.tableau.com/current/public/desktop/fr-fr/datasource_mfr_multiple_base_tables.htm#Relatedn) si vous ajoutez une dimension non liée à la visualisation.

## Dimensions d’assemblage

Bien qu’il existe des raisons analytiquement pertinentes pour visualiser uniquement des dimensions non liées, une procédure courante efficace pour l’analyse avec plusieurs tables de base consiste à utiliser une dimension d’assemblage supplémentaire. En présence d’une dimension d’assemblage, les dimensions non liées ne font plus l’objet d’une jointure croisée, mais externe. Les jointures externes peuvent toujours introduire des valeurs null, mais les en-têtes des membres de dimension sont réduits, depuis toutes les combinaisons possibles jusqu’aux seules combinaisons pertinentes pour au moins un côté de la jointure externe. En outre, elles n’ont pas le même potentiel d’impact sur les performances que les jointures croisées. S’il n’y a pas d’autres problèmes de relation qui nécessiteraient une icône Non lié, une dimension d’assemblage affiche à la place une icône Lié ![](/tableau/current/fr-fr/public/desktop/fr-fr/Img/MFR_icon_related.png "icône Lié").

Le message pour une dimension d’assemblage est :

- **Sur une étagère** : cette dimension assemble les champs suivants : _<list of fields>_
- **Dans le volet Données** : si elle est utilisée, cette dimension assemblera les champs suivants : _<list of fields>_
- **En grisé dans le volet Données** : _ne s’applique pas. L’assemblage ne se produit que dans une visualisation_

Comparaison de dimensions non liées avec des dimensions assemblées

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>Non lié&nbsp;: jointure croisée</p></td><td><p>Assemblé&nbsp;: jointure externe de jointures internes intermédiaires</p></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/mfr_tt_unrelateddims.png" alt="Une jointure croisée avec une ligne pour chaque combinaison de Class et Club"><p><span class="caption">Visualisation montrant une jointure croisée de Class et Club avec des lignes pour chaque combinaison de Advanced Songs/Alarm Calls 101/Flying for Fledglings/Nesting Basics et Art/First Aid/Juggling/Photography. </span></p></td><td><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/mfr_tt_unrelateddimsstitched_252.png" alt="Une jointure externe des résultats Classes-Student et Club-Student"><p><span class="caption">Une visualisation montrant les résultats d’une jointure externe de la jointure interne Student-Class et de la jointure interne Student-Club. Toutes les combinaisons de cours et de clubs ne sont pas représentées et il existe des lignes pour les étudiants et les clubs sans cours.</span></p></td></tr></tbody></table>

## Paire dimension-mesure non liées

Pour plus d’informations sur le mode de calcul des valeurs de mesures et sur la raison pour laquelle la relation entre les dimensions est importante, consultez [Note sur le mode de calcul des valeurs de mesures](#computemeasures).

Le message pour la mesure est :

- **Sur une étagère** : cette mesure ne peut pas être décomposée par des dimensions non liées : _<list of dimensions>_.
- **Dans le volet Données** : si elle est utilisée, cette mesure ne sera pas décomposée par des dimensions non liées : _<list of dimensions>_
- **En grisé dans le volet Données** : cette mesure n’est liée à aucune dimension de la visualisation. Si elle est utilisée, elle ne sera pas décomposée.

Le message pour la dimension est :

- **Sur une étagère** : cette dimension ne peut pas décomposer les mesures non liées : _<list of measures>_
- **Dans le volet Données** : si elle est utilisée, cette dimension ne décomposera pas les mesures non liées : _<list of measures>_
- **En grisé dans le volet Données** : cette dimension n’est liée à aucune mesure dans la visualisation. Si elle est utilisée, elle ne décomposera pas les valeurs de mesures.

Et pour un filtre non lié, le message est :

- **Dans la visualisation** : ce champ n’est pas filtré par des filtres non liés : _<filters>_
- **Dans le volet Données** : si utilisé, ce champ sera ignoré par les filtres non liés : _<filters>_

De ce fait, une valeur répétée pour la mesure s’affiche dans une visualisation pour toutes les valeurs de la dimension non liée. Ce comportement est similaire à celui utilisé lorsqu’une expression LOD est utilisée pour définir le niveau d’agrégation d’une mesure à un niveau de détail différent de la granularité native de la visualisation. Une dimension non liée est essentiellement EXCLUE du calcul de la valeur agrégée de la mesure.

![](/tableau/current/fr-fr/public/desktop/fr-fr/Img/mfr_measures_repeated.png "Une visualisation où la valeur des cotisations est liée au club et où les clubs sont répétés dans tous les cours")

## Non encore lié

Les champs avec des relations potentielles sont appelés [non encore liés](https://help.tableau.com/current/pro/desktop/fr-fr/datasource_mfr_multiple_base_tables.htm#notyet) et sont évalués comme non liés dans la visualisation. La [résolution](https://help.tableau.com/current/pro/desktop/fr-fr/datasource_mfr_multiple_base_tables.htm#resolve) de champs qui ne sont pas encore liés s’exécute différemment de la résolution des champs véritablement non liés (qui peuvent uniquement être assemblés). L’infobulle indique donc pourquoi ils sont considérés comme non liés.

Le message pour la dimension varie selon qu’elle est déjà liée ou non à une autre dimension, mesure ou filtre.

- Dans le cas d’une paire dimension-dimension, le message pour la dimension est : 
    - **Sur une étagère** : les dimensions non liées affichent toutes les combinaisons possibles de valeurs. Cette dimension n’est pas encore liée et est donc considérée comme n’étant pas liée aux éléments suivants : _<list of dimensions>_
    - **Dans le volet Données** : si elle est utilisée, cette dimension ne sera pas encore liée et sera donc traitée comme n’étant pas liée aux éléments suivants : _<list of dimensions>_
- Dans le cas d’une paire dimension-mesure, le message pour la dimension est : 
    - **Sur une étagère** : cette dimension n’est pas encore liée et ne peut donc pas décomposer les éléments suivants : _<list of measures>_
    - **Dans le volet Données** : si elle est utilisée, cette dimension ne sera pas encore liée et ne décomposera donc pas les éléments suivants : _<list of measures>_
- Dans le cas d’une paire dimension-filtre, le message pour la dimension est : 
    - **Sur une étagère** : ce champ n’est pas encore lié à ces filtres et est donc ignoré par eux : _<list of filters>_
    - **Dans le volet Données** : si utilisé, ce champ ne sera pas encore lié et sera donc ignoré par les filtres non liés : _<list of filters>_

Le message pour la mesure varie selon qu’elle est déjà liée ou non à une autre dimension, mesure ou filtre.

- Dans le cas d’une paire mesure-dimension, le message pour la mesure est : 
    - **Sur une étagère** : cette mesure n’est pas encore liée et ne peut donc pas être décomposée par les éléments suivants : _<list of dimensions>_
    - **Dans le volet Données** : si elle est utilisée, cette mesure ne sera pas encore liée et ne sera donc pas décomposée par les éléments suivants : _<list of dimensions>_
- Dans le cas d’une paire mesure-filtre, le message pour la mesure est : 
    - **Sur une étagère** : ce champ n’est pas encore lié à ces filtres et est donc ignoré par eux : _<list of filters>_
    - **Dans le volet Données** : si utilisé, ce champ ne sera pas encore lié et sera donc ignoré par les filtres non liés : _<list of filters>_

Pour plus d’informations sur le mode de calcul des valeurs de mesures et sur la raison pour laquelle la relation entre les dimensions est importante, consultez [Note sur le mode de calcul des valeurs de mesures](#computemeasures).

## Lié de manière ambiguë

Les champs avec plus d’une relation active possible sont appelés [liés de manière ambiguë](https://help.tableau.com/current/pro/desktop/fr-fr/datasource_mfr_multiple_base_tables.htm#ambiguously) et sont évalués comme non liés dans la visualisation. La [résolution](https://help.tableau.com/current/pro/desktop/fr-fr/datasource_mfr_multiple_base_tables.htm#resolve) des champs ambigus est différente de la résolution des champs véritablement non liés (qui peuvent uniquement être assemblés). L’infobulle indique pourquoi ils sont considérés comme non liés.

Le message pour la dimension est :

- **Sur une étagère** : cette dimension est liée de manière ambiguë et ne peut donc pas décomposer les éléments suivants : _<list of measures>_
- **Dans le volet Données** : si elle est utilisée, cette dimension sera liée de manière ambiguë et ne décomposera donc pas les éléments suivants : _<list of measures>_

Le message pour la mesure varie selon que l’ambiguïté concerne une dimension ou un filtre.

- Dans le cas d’une paire mesure-dimension, le message pour la mesure est : 
    - **Sur une étagère** : cette mesure est liée de manière ambiguë et ne peut donc pas être décomposée par les éléments suivants : _<list of dimensions>_
    - **Dans le volet Données** : si elle est utilisée, cette mesure sera liée de manière ambiguë et ne sera donc pas décomposée par les éléments suivants : _<list of dimensions>_
- Dans le cas d’une paire mesure-filtre, le message pour la mesure est : 
    - **Sur une étagère** : cette mesure est liée de manière ambiguë à ces filtres et est donc ignoré par eux : _<list of filters>_
    - **Dans le volet Données** : si elle est utilisée, cette mesure sera liée de manière ambiguë à ces filtres et sera donc ignorée par eux : _<list of filters>_

Pour plus d’informations sur le mode de calcul des valeurs de mesures et sur la raison pour laquelle la relation entre les dimensions est importante, consultez [Note sur le mode de calcul des valeurs de mesures](#computemeasures).

## Mesure à partir d’une table partagée

Lorsqu’une dimension d’une table partagée (Students, par exemple) est utilisée, elle rassemble les dimensions de tables qui seraient sinon non liées (telles que Classes et Clubs). Mais que se passe-t-il si, au lieu d’une dimension, vous utilisez une mesure de la table Students ? Les mesures ne peuvent pas être assemblées.

![Modèle de données avec deux tables de base, Classes et Clubs, et une table partagée, Students](/tableau/current/fr-fr/public/desktop/fr-fr/Img/mfr_basic_3table_model.png)

Dans le cas où des dimensions non liées sont visualisées ensemble, la mesure ne peut pas être décomposée par ces dimensions simultanément. (Pour plus d’informations sur le mode de calcul des valeurs de mesures et sur la raison pour laquelle la relation entre les dimensions est importante, consultez [Note sur le mode de calcul des valeurs de mesures](#computemeasures).) Dans ce cas, nous traitons la mesure comme n’étant pas liée à la combinaison de dimensions même si elle peut être liée à l’une ou l’autre dimension individuellement.

Pour résoudre ce type d’ambiguïté et empêcher que la mesure ne soit limitée à une table, les dimensions non liées peuvent être assemblées, ou une ou plusieurs dimensions peuvent être supprimées jusqu’à ce qu’apparaisse un chemin de relation clair pour l’agrégation de la mesure.

### Toutes les dimensions sont sans lien les unes aux autres

Le message pour une mesure partagée entre des dimensions non liées est :

- **Sur une étagère** : cette mesure ne peut être décomposée que par une seule de ces dimensions à la fois : _<bulleted list of dimensions>_
- **Dans le volet Données** : si elle est utilisée, cette mesure ne peut être décomposée que par une seule de ces dimensions à la fois : _<bulleted list of dimensions>_

Le message pour chacune des dimensions est :

- **Sur une étagère** : cette dimension ne peut pas décomposer la mesure _<measure>_ en combinaison avec les dimensions suivantes : _<bulleted list of dimensions>_
- **Dans le volet Données** : si elle est utilisée, cette dimension ne peut pas décomposer la mesure _<measure>_ en combinaison avec les dimensions suivantes : _<bulleted list of dimensions>_

### Certaines dimensions sont liées les unes aux autres

Si certaines dimensions sont liées les unes aux autres, les dimensions liées peuvent décomposer la mesure sans la présence de la dimension non liée. Il est utile de savoir si des dimensions sont liées entre elles. (par exemple : si une visualisation est créée avec des dimensions liées Dim1 et Dim2 et une dimension DimA qui n’est liée à aucune des deux, une mesure issue de la table partagée n’est pas liée aux trois dimensions de manière égale. Dim1 et Dim2 ne sont pas en conflit l’une avec l’autre, mais toutes deux sont en conflit avec DimA. Pour résoudre le problème en supprimant des champs, vous pouvez supprimer soit DimA uniquement, soit à la fois Dim1 et Dim2.)

Dans cette situation, les dimensions sont répertoriées par groupes dans le message d’infobulle.

Le message pour la mesure partagée entre des groupes de dimensions non liées est :

- **Sur une étagère** : cette mesure ne peut être décomposée que par un seul de ces groupes de dimensions à la fois : _<bulleted list of dimensions>_
- **Dans le volet Données** : si elle est utilisée, cette mesure ne peut être décomposée que par un seul de ces groupes de dimensions à la fois : _<bulleted list of dimensions>_

Le message pour chacune des dimensions est :

- **Sur une étagère** : cette dimension ne peut pas décomposer la mesure _<measure>_ en combinaison avec les groupes de dimensions suivants : _<bulleted list of dimensions>_
- **Dans le volet Données** : si elle est utilisée, cette dimension ne peut pas décomposer la mesure _<measure>_ en combinaison avec les groupes de dimensions suivants : _<bulleted list of dimensions>_

## Mesure liée

Lorsqu’une mesure est liée à certaines dimensions de la visualisation, mais pas à d’autres, un message supplémentaire peut s’afficher dans l’infobulle pour expliquer à quelles dimensions elle est liée et vous aider à comprendre comment la mesure est agrégée. et vous aider à comprendre comment la mesure est agrégée. Ce message n’apparaît que lorsque la mesure n’est pas liée à une dimension dans la visualisation. Dans le cas contraire, le comportement standard veut que la mesure soit agrégée au niveau de détail de ses mesures liées.

Le message pour la mesure est :

- **Sur une étagère** : cette mesure est agrégée au niveau de détail des dimensions liées : _<dimensions in the viz this measure is related to>_
- **Dans le volet Données** : si elle est utilisée, cette mesure est agrégée au niveau de détail des dimensions liées : _<dimensions in the viz this measure is related to>_

Ce message est destiné à aider à identifier la ou les dimensions prises en compte lors du calcul de la valeur de mesure. Pour plus d’informations sur le mode de calcul des valeurs de mesures et sur la raison pour laquelle la relation entre les dimensions est importante, consultez [Note sur le mode de calcul des valeurs de mesures](#computemeasures).

## Filtres

La relation est également évaluée pour les champs sur l’étagère Filtres par rapport aux champs qui sont sinon actifs dans la visualisation.

Une icône et une infobulle apparaissent lorsqu’un filtre n’est pas lié à au moins un champ de la visualisation. Le champ de filtre et le champ de la visualisation ont tous deux une infobulle.

Le message pour un filtre est : 

- **Filtre non lié** : ce filtre ne s’applique pas aux champs non liés : _<fields>_
- **Filtre ambigu** : ce filtre ignore les mesures suivantes car il leur est lié de manière ambiguë : _<list of measures>_
- **Filtre non encore lié** : ce filtre ignore les champs suivants car il ne leur est pas encore lié : _<list of fields>_

Le comportement des filtres dépend également de leur relation avec d’autres champs de la visualisation. Un filtre n’a pas d’impact sur les valeurs des champs auxquels il n’est pas lié. À moins que le filtre ne soit défini sur aucune valeur (excluant tout ou n’incluant rien), la visualisation restera inchangée pour tous les champs qui ne sont pas liés au filtre. Par contre, si vous désélectionnez chaque option du filtre, vous obtiendrez une visualisation vide.

![Visualisation avec un filtre Non lié, montrant que la désélection des options dans la commande de filtre interactif n’a pas d’impact sur la visualisation](/tableau/current/fr-fr/public/desktop/fr-fr/Img/mfr_tt_unrelatedfilter.png)

Deux captures d’écran d’une visualisation avec un filtre Non lié, montrant que la désélection des options dans la commande de filtre interactif n’a pas d’impact sur la visualisation

Les champs liés sont filtrés comme prévu. Dans une visualisation plus complexe avec une combinaison de champs liés et non liés (comme dans un contexte d’assemblage), le filtre n’impactera que les valeurs liées au champ de filtre.

## Note sur le mode de calcul des valeurs de mesures

Lorsqu’une mesure n’est pas liée à une dimension, elle ne peut pas être décomposée par les membres de cette dimension (c’est-à-dire que vous ne pouvez pas décomposer la durée moyenne d’un cours par club lorsque les clubs n’ont pas de durée de cours). Au lieu de cela, la mesure sera agrégée à un niveau différent de celui des en-têtes des membres de dimension dans la vue.

Terminologie des dimensions et des mesures

Dans Tableau, les _mesures_ sont des _agrégations_ : elles sont agrégées jusqu’au niveau de _granularité_ fixé par les _dimensions_ dans la vue. La valeur d’une mesure dépend donc du contexte des dimensions. Par exemple, le « nombre de boîtes de céréales » varie selon qu’il s’agit du stock total ou du nombre de boîtes par marque.

Les _dimensions_ sont généralement des champs catégoriels, tels que le pays ou la marque. Dans Tableau, les dimensions définissent la granularité, ou le _niveau de détail_, de la vue. Nous souhaitons généralement regrouper nos données en repères selon une combinaison de catégories. Les dimensions que nous utilisons pour créer la vue déterminent le nombre de repères dont nous disposons.

L’_agrégation_ fait référence à la manière dont les données sont combinées. L’agrégation par défaut de Tableau est SUM. Vous pouvez choisir d’autres options pour l’agrégation, par exemple : moyenne, médiane, total distinct, minimum, etc. La _granularité_ désigne le degré de détail ou de décomposition de la mesure, lequel est contrôlé par les dimensions liées. À moins que la granularité de la mesure ne soit au niveau des lignes (c’est-à-dire désagrégée), sa valeur doit être agrégée.

#### Exemple

![Un tableau de valeurs pour le nombre de boîtes de céréales, pour cinq marques et trois tailles de boîtes](/tableau/current/fr-fr/public/desktop/fr-fr/Img/mfr_ex_cereal_rawdata.png)

**Quelle est la valeur de « nombre de boîtes de céréales » ?**

Cela dépend du type d’agrégation et de la granularité définie par les dimensions.

- Agrégations :
    - Somme (ou Total)
    - Moyenne
- Granularité :
    - Au niveau de la table / Entièrement agrégé (les barres bleues dans l’exemple)
    - Décomposé par la dimension **Marque** (les barres colorées dans l’exemple)

![Un tableau de bord avec quatre visualisations, une pour le nombre total de boîtes au niveau de la table (54), une avec le nombre de boîtes moyen au niveau de la table (6), puis des versions de ces deux visualisations décomposées selon les cinq marques](/tableau/current/fr-fr/public/desktop/fr-fr/Img/mfr_ex_cereal.png)

### La valeur d’une mesure suit les membres de la dimension

La valeur d’une mesure est déterminée par les dimensions auxquelles elle est liée. Une mesure sans dimension liée est limitée à une table. Une mesure avec une dimension liée est décomposée par les membres de la dimension liée (c’est-à-dire que la valeur de la mesure est calculée pour chaque membre de la dimension). Si les membres d’une dimension liée sont répétés en raison de la présence d’une dimension non liée, les valeurs de la mesure sont répétées en fonction de ses membres de dimension.

1. Pour une mesure sans dimension, la table est dimensionnée à sa valeur globale.
    
    ![](/tableau/current/fr-fr/public/desktop/fr-fr/Img/mfr_measures_tablescoped.png)
2. Une mesure, s’il n’y a qu’une dimension non liée, est limitée à une table et répétée pour les membres d’une dimension non liée.
    
    ![](/tableau/current/fr-fr/public/desktop/fr-fr/Img/mfr_measures_tablescoped_unrelated.png)
3. Une mesure en présence d’une dimension liée est décomposée de manière plus granulaire et sa valeur est calculée par membre de la dimension liée.
    
    ![](/tableau/current/fr-fr/public/desktop/fr-fr/Img/mfr_measures_broken_down.png)
4. Une mesure, en présence d’une dimension non liée et d’une dimension liée, est décomposée par la dimension à laquelle elle est liée. Partout où ces membres de dimension liée sont répétés pour des dimensions non liées, la valeur de mesure suit son membre de dimension liée.
    
    ![](/tableau/current/fr-fr/public/desktop/fr-fr/Img/mfr_measures_broken_down_and_repeated.png)
    
    Étant donné que les cotisations sont par club, la valeur des cotisations pour chaque club est répétée à chaque fois que ce club est répété.