---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 44d534b764fd09692fc300ebe9173ac57ca74425c8997cb7755723d166db416c
title: Comprendre les infobulles pour les modèles de données avec relations multi-faits
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/datasource_mfr_relatedness_messages.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/datasource_mfr_relatedness_messages.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 844494100d23fe061a4fcd6bff2569b1c248528ac8b3112b863123c2b1dcc157
description: Interpret field relatedness tooltips in multi-fact relationship data models.
products:
  - Tableau Desktop
  - Tableau Public
---
[Passer au contenu principal](#main-content)

# Comprendre les infobulles pour les modèles de données avec relations multi-faits

**Remarque** : Pour les sources de données à table unique ou les sources de données à table de base unique, toutes les tables sont connexes. Toutes les informations de cette page font référence à des sources de données à plusieurs tables de base.

## Relation au niveau du champ

Les modèles de données avec des tables de base multiples offrent une grande flexibilité quant à la manière dont les tables peuvent être associées (ou non) les unes aux autres. La relation entre les _tables_ est une constante basée sur le modèle de données. Cependant, la relation entre les _champs_ dans une visualisation dépend des champs qui sont actifs (c’est-à-dire des champs utilisés sur les étagères des feuilles de calcul en tant que champs capsules). Au niveau d’une visualisation unique, Tableau évalue les champs actifs par paires pour déterminer [leur relation les uns aux autres](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_mfr_multiple_base_tables.htm#fieldlevel).

Une icône « Non associé » ![icône Non associé](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_icon_unrelated.png) sur un champ signifie que celui-ci n’est pas associé à au moins un autre champ de la visualisation. Cette icône peut apparaître dans un champ capsule sur une étagère ou dans le volet Données. (Dans certains cas, il peut y avoir une icône Associé ![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/MFR_icon_related.png "icône Associé").) Le survol de l’icône ouvre une infobulle contenant plus d’informations. Il existe différents messages pour les différents types de relations de champs, notamment :

- Paires dimension-dimension non connexes
- Paires dimension-mesure non connexes
- Dimensions d’assemblage
- Paires de filtres non connexes

> [!TIP]
> 
> **Conseil** : Dans Tableau, les dimensions agrégées, telles que ATTR(dimension) ou MIN(dimension), fonctionnent comme des mesures.

Les messages varient également quelque peu selon que le champ est utilisé sur une étagère ou dans le volet Données.

- **Sur une étagère** : L’infobulle des champs capsules sur les étagères donne des informations sur la façon dont les champs dans la visualisation sont associés les uns aux autres et sur l’impact possible en matière de calcul des résultats par Tableau.
- **Dans le volet Données** : L’infobulle des champs du volet Données donne des informations sur ce qui _pourrait_ arriver si ce champ était ajouté à la visualisation. Les champs du volet Données peuvent également être atténués avec du texte gris clair s’ils ne sont associés à aucun champ de la visualisation.

Diverses fonctionnalités peuvent compléter le commentaire du champ, telles que les calculs de table et les commentaires fournis par l’utilisateur. Toutes ces informations apparaissent dans une infobulle unifiée.

![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/unified_tooltip.png "Infobulle pour un champ contenant des informations sur la relation, les calculs de table et un commentaire utilisateur")

### Maîtriser votre modèle de données

Chaque fois que vous travaillez avec un modèle de données contenant des relations multi-faits, il est utile de se référer régulièrement au modèle. Utilisez l’option [Afficher le modèle de données](https://help.tableau.com/current/pro/desktop/fr-ca/viewdatamodel.htm) (menu Feuille de calcul > Afficher le modèle de données) pour ouvrir une boîte de dialogue avec le modèle de données auquel vous pouvez vous référer lorsque vous êtes sur un onglet Feuille.

Les exemples de cette rubrique sont basés sur un modèle de données avec deux tables de base, Classes et Clubs, et deux tables partagées, Students et Rooms.

![un modèle de données avec deux tables de base, Classes et Clubs, et une table partagée, Students](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_basic_4table_model.png)

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 25%;"><col style="width: 25%;"></colgroup><tbody><tr><td><p><b>Classes</b></p></td><td><p><b>Clubs</b></p></td><td><p><b>Students</b></p></td><td><b>Rooms</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/mfr_ex_viewdata_classes_r.png" alt="Afficher les données de la table Classes, avec les trois champs et leurs valeurs"></td><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/mfr_ex_viewdata_clubs_r.png" alt="Afficher les données de la table Clubs, avec les trois champs et leurs valeurs"></td><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/mfr_ex_viewdata_students_r.png" alt="Afficher les données de la table Students, avec les trois champs et leurs valeurs"></td><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/mfr_ex_viewdata_rooms_r.png" alt="Afficher les données de la table Rooms, avec les trois champs et leurs valeurs"></td></tr><tr><td><p>Champs&nbsp;:</p><ul><li><b>Class</b>, une dimension avec les valeurs Nesting Basics, Advanced Songs, Flying for Fledglings et Alarm Calls 101</li><li><b>Room</b>, une dimension utilisée pour établir une relation avec la table Rooms</li><li><b>Student</b>, une dimension utilisée pour établir une relation avec la table Students</li><li><b>Length</b>, une mesure</li></ul></td><td><p>Champs&nbsp;:</p><ul><li><b>Club</b>, une dimension avec les valeurs Photography, Travel, Juggling, Art, and First Aid</li><li><b>Room</b>, une dimension utilisée pour établir une relation avec la table Rooms</li><li><b>Student</b>, une dimension utilisée pour établir une relation avec la table Students</li><li><b>Dues</b>, une mesure</li></ul></td><td><p>Champs&nbsp;:</p><ul><li><b>Bus Rider</b>, une dimension avec les valeurs Oui ou Non</li><li><b>Student</b>, une dimension avec les valeurs Finch, Cardinal, Sparrow, Robin et Jay. Utilisé pour établir une relation avec les tables de base</li><li><b>Age</b>, une mesure</li></ul></td><td><p>Champs&nbsp;:</p><ul><li><b>Room</b>, une dimension avec les valeurs Cedar, Alder,&nbsp;Maple, Fir et Madrone</li><li><b>Branches</b>, une mesure</li></ul></td></tr></tbody></table>

## Paire dimension-dimension non associées

Les dimensions non associées peuvent faire l’objet d’une jointure croisée, dans quels cas, dans les en-têtes, les combinaisons de valeurs de dimensions peuvent ne pas refléter les combinaisons réelles de données dans les tables sous-jacentes.

Le message pour une paire dimension-dimension non associées est :

- **Sur une étagère** : Les dimensions non associées affichent toutes les combinaisons possibles de valeurs. Non associé à : _<liste de dimensions>_
- **Dans le volet Données** : Si elle est utilisée, cette dimension affiche toutes les combinaisons possibles de valeurs avec des dimensions non associées : _<liste de dimensions>_
- **Grisé dans le volet Données** : Cette dimension n’est associée à aucune dimension de la visualisation. Si elle est utilisée, elle affichera toutes les combinaisons possibles de valeurs avec d’autres dimensions non associées.

Et pour un filtre non associé, le message est :

- **Dans la visualisation** : Ce champ n’est pas filtré par des filtres non associés : _<filtres>_
- **Dans le volet Données** : S’il est utilisé, ce champ sera ignoré par les filtres non associés : _<filtres>_

Les jointures croisées peuvent être des opérations coûteuses qui ont un impact négatif sur les performances. Pour cette raison, Tableau affiche également un [Boîte de dialogue d’avertissement de relation](https://help.tableau.com/current/public/desktop/fr-ca/datasource_mfr_multiple_base_tables.htm#Relatedn) si vous ajoutez une dimension non associée à la visualisation.

## Dimensions d’assemblage

S’il existe des raisons analytiquement pertinentes de visualiser uniquement des dimensions non associées, une « bonne méthode » courante d’analyse avec plusieurs tables de base consiste à utiliser une dimension d’assemblage supplémentaire. En présence d’une dimension d’assemblage, les dimensions non associées ne font plus l’objet d’une jointure croisée, mais plutôt d’une jointure externe. Les jointures externes peuvent toujours introduire des valeurs Null, mais les en-têtes des membres de dimension sont réduits de chaque combinaison possible aux combinaisons pertinentes pour au moins un côté de la jointure externe. De plus, elles n’ont pas le même potentiel d’impact sur les performances que les jointures croisées. S’il n’existe pas d’autres problèmes de relation qui nécessite une icône Non associé, une dimension d’assemblage affiche plutôt une icône Associé ![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/MFR_icon_related.png "icône Associé").

Le message pour une dimension d’assemblage est :

- **Sur une étagère** : Cette dimension assemble les champs suivants : _<liste de champs>_
- **Dans le volet Données** : Si elle est utilisée, cette dimension assemblera les champs suivants : _<liste de champs>_
- **Grisé dans le volet Données** : _ne s’applique pas, l’assemblage se produit uniquement dans une visualisation_

Comparer des dimensions non associées avec des dimensions assemblées

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>Non associé&nbsp;: jointure croisée</p></td><td><p>Assemblé&nbsp;: jointure externe de jointures internes intermédiaires</p></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/mfr_tt_unrelateddims.png" alt="Une jointure croisée avec une ligne pour chaque combinaison de Class et de Club"><p><span class="caption">Une visualisation montrant une jointure croisée de Class et de Club et des lignes pour chaque combinaison de Advanced Songs/Alarm Calls 101/Flying for Fledglings/Nesting Basics with Art/First Aid/Juggling/Photography. </span></p></td><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/mfr_tt_unrelateddimsstitched_252.png" alt="Une jointure externe des résultats de Student-Class et Student-Club"><p><span class="caption">Une visualisation montrant les résultats d’une jointure externe de la jointure interne Student-Class et de la jointure interne Student-Club. Toutes les combinaisons de cours et de clubs ne sont pas représentées et il existe des lignes pour les étudiants et les clubs sans cours.</span></p></td></tr></tbody></table>

## Paire dimension-mesure non associées

Pour plus d’informations sur le mode de calcul des valeurs de mesures et sur l’importance de la relation entre les dimensions, consultez [Petit aparté sur le mode de calcul des valeurs de mesures](#computemeasures).

Le message de la mesure est :

- **Sur une étagère** : Cette mesure ne peut pas être décomposée par des dimensions non associées : _<liste de dimensions>_.
- **Dans le volet Données** : Si elle est utilisée, cette mesure ne sera pas décomposée par des dimensions non associées : _<liste de dimensions>_
- **Grisé dans le volet Données** : Cette mesure n’est associée à aucune dimension de la visualisation. Si elle est utilisée, elle ne sera pas décomposée.

Le message de la dimension est :

- **Sur une étagère** : Cette dimension ne peut pas décomposer les mesures non associées : _<liste de mesures>_
- **Dans le volet Données** : Si elle est utilisée, cette dimension ne décomposera pas les mesures non associées : _<liste de mesures>_
- **Grisé dans le volet Données** : Cette dimension n’est associée à aucune mesure de la visualisation. Si elle est utilisée, elle ne décomposera pas les valeurs de mesures.

Et pour un filtre non associé, le message est :

- **Dans la visualisation** : Ce champ n’est pas filtré par des filtres non associés : _<filtres>_
- **Dans le volet Données** : S’il est utilisé, ce champ sera ignoré par les filtres non associés : _<filtres>_

Le résultat d’une visualisation est une valeur répétée de la mesure à l’échelle des valeurs des dimensions non associées. Ce comportement est comparable à l’utilisation d’une expression LOD pour définir le niveau d’agrégation d’une mesure à un niveau de détail différent de la granularité native de la visualisation. Une dimension non associée est essentiellement EXCLUE du calcul de la valeur agrégée de la mesure.

![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_measures_repeated.png "Visualisation montrant la valeur Dues associée à Club, et Clubs se répète à travers les Classes")

## Pas encore associé

Les champs avec des relations possibles sont des champs [pas encore associés](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_mfr_multiple_base_tables.htm#notyet) et qui sont considérés comme étant non associés dans la visualisation. La [résolution](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_mfr_multiple_base_tables.htm#resolve) des champs qui ne sont pas encore associés se fait différemment en comparaison de la résolution des champs non véritablement associés (qui ne peuvent qu’être assemblés), l’infobulle indique alors pourquoi ils sont considérés comme étant non associés.

Le message de la dimension varie selon qu’elle n’est pas encore associée à une autre dimension, mesure ou filtre.

- Pour une paire dimension-dimension, le message de la dimension est : 
    - **Sur une étagère** : Les dimensions non associées affichent toutes les combinaisons possibles de valeurs. Cette dimension n’est pas encore associée et est donc considérée comme étant non associée aux éléments suivants : _<liste de dimensions>_
    - **Dans le volet Données** : Si elle est utilisée, cette dimension ne sera pas encore associée et sera donc traitée comme étant non associée aux éléments suivants : _<liste de dimensions>_
- Pour une paire dimension-mesure, le message de la dimension est : 
    - **Sur une étagère** : Cette dimension n’est pas encore associée et ne peut donc pas décomposer les éléments suivants : _<liste de mesures>_
    - **Dans le volet Données** : Si elle est utilisée, cette dimension ne sera pas encore associée et ne décomposera donc pas les éléments suivants : _<liste de mesures>_
- Pour une paire dimension- filtre, le message de la dimension est : 
    - **Sur une étagère** : Ce champ n’est pas encore associé et est donc ignoré par ces filtres : _<liste de filtres>_
    - **Dans le volet Données** : S’il est utilisé, ce champ ne sera pas encore associé et sera donc ignoré par les filtres non associés : _<liste de filtres>_

Le message de la mesure varie selon qu’elle n’est pas encore associée à une dimension ou un filtre.

- Pour une paire mesure-dimension, le message de la mesure est : 
    - **Sur une étagère** : Cette mesure n’est pas encore associée et ne peut donc pas être décomposée par les éléments suivants : _<liste de dimensions>_
    - **Dans le volet Données** : Si elle est utilisée, cette mesure ne sera pas encore associée et ne sera donc pas décomposée par les éléments suivants : _<liste de dimensions>_
- Pour une paire mesure-filtre, le message de la mesure est : 
    - **Sur une étagère** : Ce champ n’est pas encore associé et est donc ignoré par ces filtres : _<liste de filtres>_
    - **Dans le volet Données** : S’il est utilisé, ce champ ne sera pas encore associé et sera donc ignoré par les filtres non associés : _<liste de filtres>_

Pour plus d’informations sur le mode de calcul des valeurs de mesures et sur l’importance de la relation entre les dimensions, consultez [Petit aparté sur le mode de calcul des valeurs de mesures](#computemeasures).

## Relation ambiguë

Les champs avec plusieurs relations possibles actives sont des champs ayant une [relation ambiguë](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_mfr_multiple_base_tables.htm#ambiguously) et qui sont considérés comme étant non associés dans la visualisation. La [résolution](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_mfr_multiple_base_tables.htm#resolve) des champs ayant une relation ambiguë se fait différemment en comparaison de la résolution des champs non véritablement associés (qui ne peuvent qu’être assemblés), l’infobulle indique alors pourquoi ils sont considérés comme étant non associés.

Le message de la dimension est :

- **Sur une étagère** : Cette dimension est une relation ambiguë et ne peut donc pas décomposer les éléments suivants : _<liste de mesures>_
- **Dans le volet Données** : Si elle est utilisée, cette dimension sera une relation ambiguë et ne décomposera donc pas les éléments suivants : _<liste de mesures>_

Le message de la mesure varie selon qu’elle a une relation ambiguë avec une dimension ou avec un filtre.

- Pour une paire mesure-dimension, le message de la mesure est : 
    - **Sur une étagère** : Cette mesure est une relation ambiguë et ne peut donc pas être décomposée par les éléments suivants : _<liste de dimensions>_
    - **Dans le volet Données** : Si elle est utilisée, cette mesure sera une relation ambiguë et ne sera donc pas décomposée par les éléments suivants : _<liste de dimensions>_
- Pour une paire mesure-filtre, le message de la mesure est : 
    - **Sur une étagère** : Cette mesure est une relation ambiguë et est donc ignorée par ces filtres : _<liste de filtres>_
    - **Dans le volet Données** : Si elle est utilisée, cette mesure sera une relation ambiguë et sera donc ignorée par les filtres suivants : _<liste de filtres>_

Pour plus d’informations sur le mode de calcul des valeurs de mesures et sur l’importance de la relation entre les dimensions, consultez [Petit aparté sur le mode de calcul des valeurs de mesures](#computemeasures).

## Mesure provenant d’une table partagée

Lorsqu’une dimension d’une table partagée (comme Students) est utilisée, elle rassemble les dimensions de tables qui ne sont pas associées (comme Classes et Clubs). Mais que faire si, au lieu d’une dimension, vous utilisez plutôt une mesure à partir de la table Students? Les mesures ne peuvent pas être assemblées.

![un modèle de données avec deux tables de base, Classes et Clubs, et une table partagée, Students](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_basic_3table_model.png)

Lorsque des dimensions non associées sont visualisées ensemble, la mesure ne peut pas être décomposée par ces dimensions simultanément. (Pour plus d’informations sur le mode de calcul des valeurs de mesures et sur l’importance de la relation entre les dimensions, consultez [Petit aparté sur le mode de calcul des valeurs de mesures](#computemeasures).) Dans ce cas, nous traitons la mesure comme n’étant pas associée à la combinaison de dimensions, même si elle serait associée à toute dimension individuellement.

Pour résoudre ce type d’ambiguïté et éviter de placer la mesure au niveau de la table, les dimensions non associées peuvent être assemblées ou vous pouvez supprimer une ou plusieurs dimensions, en attendant qu’un chemin de relation clair soit défini pour l’agrégation de la mesure.

### Toutes les dimensions ne sont pas associées les unes aux autres

Le message d’une mesure partagée entre des dimensions non associées est :

- **Sur une étagère** : Cette mesure ne peut être décomposée que par une seule de ces dimensions à la fois : _<liste à puces de dimensions>_
- **Dans le volet Données** : Si elle est utilisée, cette mesure ne peut être décomposée que par une seule de ces dimensions à la fois : _<liste à puces de dimensions>_

Le message de chacune des dimensions est :

- **Sur une étagère** : Cette dimension ne peut pas décomposer la mesure _<measure>_ en combinaison avec les dimensions suivantes : _<liste à puces de dimensions>_
- **Dans le volet Données** : Si elle est utilisée, cette dimension ne peut pas décomposer la mesure _<measure>_ en combinaison avec les dimensions suivantes : _<liste à puces de dimensions>_

### Certaines dimensions sont associées les unes aux autres

Si certaines dimensions sont associées les unes aux autres, les dimensions associées peuvent décomposer la mesure en l’absence de la dimension non associée. Il est important de savoir si certaines dimensions sont associées entre elles. (Par exemple : Si une visualisation est créée avec les dimensions associées Dim1 et Dim2 et une dimension DimA qui n’est associée à aucune d’entre elles, une mesure de la table partagée ne sera pas non plus associée aux trois dimensions. Dim1 et Dim2 ne rentrent pas en conflit mutuellement, mais tous deux sont en conflit avec DimA. Pour résoudre le problème en supprimant des champs, vous pouvez soit supprimer uniquement DimA, soit supprimer Dim1 et Dim2.)

Dans cette situation, les dimensions sont répertoriées par groupes dans le message d’infobulle.

Le message de la mesure partagée entre des groupes de dimensions non associées est :

- **Sur une étagère** : Cette mesure ne peut être décomposée que par l’un des groupes de dimensions suivants à la fois : _<liste à puces de dimensions>_
- **Dans le volet Données** : Si elle est utilisée, cette mesure ne peut être décomposée que par l’un des groupes de dimensions suivants à la fois : _<liste à puces de dimensions>_

Le message de chacune des dimensions est :

- **Sur une étagère** : Cette dimension ne peut pas décomposer la mesure _<measure>_ en combinaison avec les groupes de dimensions suivants : _<liste à puces de dimensions>_
- **Dans le volet Données** : Si elle est utilisée, cette dimension ne peut pas décomposer la mesure _<measure>_ en combinaison avec les groupes de dimensions suivants : _<liste à puces de dimensions>_

## Mesure associée

Lorsqu’une mesure est associée à certaines dimensions de la visualisation mais pas à d’autres, la mesure peut afficher un message supplémentaire dans l’infobulle qui explique les dimensions auxquelles elle est associée. Cela aide à expliquer comment la mesure est agrégée. Ce message apparaît uniquement lorsque la mesure n’est pas également associée à une dimension dans la visualisation, sinon la mesure est agrégée au niveau de détail des mesures qui lui sont associées.

Le message de la mesure est :

- **Sur une étagère** : Cette mesure est agrégée au niveau de détail des dimensions associées :_<dimensions de la visualisation à laquelle cette mesure est associée>_
- **Dans le volet Données** : Si elle est utilisée, cette mesure sera agrégée au niveau de détail des dimensions associées : _<dimensions de la visualisation à laquelle cette mesure est associée>_

Ce message aidera à identifier la ou les dimensions prises en compte lors du calcul de la valeur de mesure. Pour plus d’informations sur le mode de calcul des valeurs de mesures et sur l’importance de la relation entre les dimensions, consultez [Petit aparté sur le mode de calcul des valeurs de mesures](#computemeasures).

## Filtres

La relation entre les champs sur l’étagère Filtres est également évaluée par rapport aux champs autrement actifs dans la visualisation.

Une icône et une infobulle s’affichent lorsqu’un filtre ne dispose pas de relation avec au moins un champ de la visualisation. Le champ du filtre et le champ de la visualisation ont tous deux une infobulle.

Le message d’un filtre est : 

- **Filtre non associé** : Ce filtre ne s’applique pas aux champs non associés : _<champs>_
- **Filtre ambigu** : Ce filtre ignore les mesures suivantes, car il a une relation ambiguë avec elles : _<liste de mesures>_
- **Filtre pas encore associé** : Ce filtre ignore les champs suivants, car il n’a encore aucune relation avec eux : _<liste de champs>_

Le comportement des filtres dépend également de leur relation avec d’autres champs de la visualisation. Un filtre n’a pas d’impact sur les valeurs des champs auxquels il n’est pas associé. À moins que le filtre ne soit défini sur aucune valeur (excluant tout ou n’incluant rien), la visualisation restera inchangée pour tous les champs qui ne sont pas associés au filtre. Par contre, si vous décochez chaque option du filtre, vous obtiendrez une visualisation vide.

![Une visualisation avec un filtre Non associé, montrant que la désélection des options dans le contrôle de filtre interactif n’a pas d’impact sur la visualisation](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_tt_unrelatedfilter.png)

Deux captures d’écran d’une visualisation avec un filtre Non associé, montrant que la désélection des options dans le contrôle de filtre interactif n’a pas d’impact sur la visualisation

Les champs associés sont filtrés comme prévu. Dans une visualisation plus complexe avec une combinaison de champs associés et non associés (comme dans un contexte d’assemblage), le filtre n’impactera que les valeurs associées au champ du filtre.

## Petit aparté sur le mode de calcul des valeurs de mesures

Lorsqu’une mesure n’est pas associée à une dimension, elle ne peut pas être décomposée par les membres de cette dimension (autrement dit, vous ne pouvez pas décomposer la durée moyenne d’un cours par club lorsque les clubs n’ont aucune durée de cours). Au lieu de cela, la mesure sera agrégée à un niveau différent de celui des en-têtes du membre de la dimension dans la vue.

Terminologie des dimensions et des mesures

Dans Tableau, les _mesures_ sont des _agrégations_ : elles sont agrégées jusqu’à la _granularité_ définie par les _dimensions_ de la vue. La valeur d’une mesure dépend donc du contexte des dimensions. Par exemple, le « nombre de boîtes de céréales » varie selon qu’il s’agit du stock total ou du nombre de boîtes par marque.

Les _dimensions_ sont généralement des champs de catégorie, tels que le pays ou la marque. Dans Tableau, les dimensions définissent la granularité ou le _niveau de détail_ de la vue. Nous souhaitons généralement regrouper nos données en repères selon une combinaison de catégories. Les dimensions que nous utilisons pour créer la vue déterminent le nombre de repères que nous avons.

L’_agrégation_ fait référence à la manière dont les données sont combinées. Dans Tableau, l’agrégation par défaut est SOMME. Vous pouvez remplacer l’agrégation par d’autres options, notamment : moyenne, médiane, total distinct, minimum, etc. La _granularité_ fait référence au degré de détail ou de décomposition de la mesure, qui est contrôlé par les dimensions associées. Dès lors que la granularité de la mesure n’est pas définie au niveau des lignes (c’est-à-dire désagrégée), sa valeur doit être agrégée.

#### Exemple

![une table de valeurs pour le nombre de boîtes de céréales, pour cinq marques et trois tailles de boîtes](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_ex_cereal_rawdata.png)

**Quelle est la valeur du « nombre de boîtes de céréales »?**

Eh bien, cela dépend du type d’agrégation et de la granularité définie par les dimensions.

- Agrégations :
    - Somme (ou total)
    - Moyenne
- Granularité :
    - au niveau de la table / entièrement agrégée (les barres bleues dans l’exemple)
    - Ventilée selon la dimension de la **marque** (les barres colorées dans l’exemple)

![Un tableau de bord avec quatre visualisations : une visualisation pour le nombre total de boîtes au niveau de la table (54), une visualisation pour le nombre moyen de boîtes au niveau de la table (6), puis des versions de ces deux visualisations ventilées par les cinq marques.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_ex_cereal.png)

### La valeur d’une mesure suit les membres de la dimension

La valeur d’une mesure est déterminée par les dimensions auxquelles elle est associée. Une mesure sans dimension associée est au niveau de la table. Une mesure avec une dimension associée est décomposée par les membres de la dimension associée (c’est-à-dire que la valeur de la mesure est calculée pour chaque membre de dimension). Si les membres d’une dimension associée se répètent à cause de la présence d’une dimension non associée, les valeurs de la mesure sont répétées en fonction de ses membres de dimension.

1. Une mesure sans dimension est au niveau de la table par sa valeur globale.
    
    ![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_measures_tablescoped.png)
2. En présence d’une seule dimension non associée, une mesure est au niveau de la table et se répète pour les valeurs de la dimension non associée.
    
    ![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_measures_tablescoped_unrelated.png)
3. En présence d’une dimension associée, une mesure est décomposée de manière plus granulaire et sa valeur est calculée par rapport au membre de la dimension associée.
    
    ![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_measures_broken_down.png)
4. En présence d’une dimension non associée et d’une dimension associée, une mesure est décomposée par la dimension à laquelle elle est associée. Chaque fois que ces membres de dimension associés sont répétés pour des dimensions non associées, la valeur de mesure est accompagnée de son membre de dimension associé.
    
    ![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_measures_broken_down_and_repeated.png)
    
    Les cotisations étant calculées par club, la valeur des cotisations pour chaque club se répète à chaque fois que ce club est répété.