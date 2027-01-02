---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0bf51223d955dc5a034ded1ccd8db8e5066278254b1f9f9b7e3887ab5c32d76f
title: Créer un modèle de données avec des relations multi-faits
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/datasource_mfr_build.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/datasource_mfr_build.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5010df189222855a6320fdd2806b137ac7332586a2dd3726fb4526f727b0757c
description: Build a multi-fact relationship data model using multiple base tables connected by shared tables.
products:
  - Tableau Desktop
  - Tableau Public
---
[Passer au contenu principal](#main-content)

# Créer un modèle de données avec des relations multi-faits

L’analyse consiste souvent à rassembler des tables de données sans relation directe les unes avec les autres, mais se rapportant toutes deux à des informations identiques, communes, telles que la date ou le lieu. Ce type d’analyse est parfois appelé analyse multi-faits avec dimensions partagées.

Pour effectuer ce type d’analyse dans Tableau, créez une source de données qui utilise plusieurs tables de base connectées par des tables partagées.

- Les _tables de base_ sont les tables les plus à gauche du modèle de données dans l’onglet Source de données. Pour des conseils qui vous aideront à déterminer les tables à utiliser comme tables de base, consultez [Quand utiliser un modèle de relations multi-faits](https://help.tableau.com/current/public/desktop/fr-ca/datasource_mfr_when_to_use.htm).
- Les _tables partagées_ sont des tables en aval avec plusieurs relations entrantes. Ces tables contiennent des champs qui peuvent assembler des champs non associés lors de l’analyse dans une visualisation. Date et Lieu sont des exemples de tables couramment partagées.

## Créer le modèle

Construire un modèle de données avec des relations multi-faits revient essentiellement à créer une autre source de données utilisant des relations, mais avec deux éléments supplémentaires : des tables de base supplémentaires et plusieurs relations entrantes vers des tables partagées.

1. [Se connecter à vos données](https://help.tableau.com/current/pro/desktop/fr-ca/basicconnectoverview.htm). Vous pouvez utiliser [plusieurs connexions de données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_plan.htm#tableau-data-sources) si vos tables ne sont pas toutes dans la même base de données.
2. Faites glisser une table vers l’espace de travail pour créer la première table de base.
3. Faites glisser une autre table du volet de gauche vers la zone de dépôt Nouvelle table de base.
    
    ![l’espace de travail de modélisation des données avec une table de base existante et une zone de dépôt pour la nouvelle table de base](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_new_base_table.png)
    
    Tableau affiche un avertissement indiquant que vous créez un modèle de données avec des tables de base multiples. Nous vous recommandons de configurer un modèle de tables de base multiples uniquement si vos données en ont besoin. Sinon, utilisez un modèle à table de base unique pour éviter les complexités liées à un modèle à tables de base multiples.
    
    ![un modèle de données avec deux tables de base, l’une avec un avertissement pour les tables de base multiples](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_multi_base_table_warning.png)
4. Faites glisser un autre champ vers l’espace de travail et associez-le à l’une des tables de base. [Configurez chaque relation si nécessaire](https://help.tableau.com/current/pro/desktop/fr-ca/relate_tables.htm#create-and-define-relationships).
    
    ![une table en aval ajoutée au modèle de données](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_build_downstream.png)
5. Survolez la table de base qui n’est pas encore associée pour faire apparaître un signe plus (appelé familièrement « boulette de viande »).
    
    ![La table de base Clubs avec un curseur au-dessus et le signe plus « boulette de viande » qui s’affiche](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_build_meatball_base.png)
6. Faites glisser l’icône de signe plus vers la table partagée pour créer une nouvelle relation entrante (également appelée « fil »).
    
    ![une boulette de viande faisant glisser un nouveau fil vers une table en aval existante](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_build_meatball.png)
7. _Facultatif :_ Continuez à ajouter des tables en aval et des tables de base. Cliquez sur l’icône du signe plus et faites-la glisser pour créer des tables partagées selon vos besoins.

**Remarque** : Plutôt que de commencer par les tables de base, vous pouvez également commencer par créer un modèle à table de base unique et ajouter d’autres tables de base par la suite.

## Découvrir le modèle

Un modèle de données à tables de base multiples est créé avec des relations, mais toutes les tables ne sont pas liées les unes aux autres au même degré. Chaque table de base définit une _arborescence,_ qui contient toutes les tables associées à cette table de base, soit directement associées, soit en aval d’une table connexe. Les tables partagées existent dans plusieurs arborescences. Pour plus d’informations sur les degrés de relation, consultez [À propos des modèles de données avec relations multi-faits](https://help.tableau.com/current/public/desktop/fr-ca/datasource_mfr_multiple_base_tables.htm).

Lorsque vous visualisez un modèle avec des tables de base multiples, vous disposez de différentes options pour explorer et gérer le modèle de données. Ces options sont particulièrement utiles lorsqu’un modèle de données est complexe.

![un modèle de données avec quatre tables de base, plusieurs tables partagées et des tables en aval non partagées](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_build_complex_model.png)

Exemple de modèle de données complexe avec quatre tables de base, plusieurs tables partagées et des tables en aval. Les tables en aval sont à la fois partagées et non partagées entre les tables de base.

La version 2024.2 a introduit de nouveaux détails de disposition pour le modèle de données. Dans un modèle de données avec des relations multi-faits, les relations sont regroupées pour permettre de suivre le nombre de relations entrantes d’une table. Le contour des tables partagées (et les tables partagées en aval) est plus épais que celui des tables qui ne sont pas partagées.

### Terminologie

Les tables d’un modèle de données à tables de base multiples ont des rôles spécifiques. Les tables de base et les tables partagées sont les seules tables qui doivent exister dans un modèle de données avec des relations multi-faits. (S’il n’y a qu’une table de base, il ne s’agit pas d’un modèle de données avec des relations multi-faits. Sans une table partagée connectant les tables de base, il ne s’agit pas d’un modèle de données valide.)

En raison de la complexité fréquente de ces modèles, il est utile de disposer d’une terminologie commune :

- Les _tables de base_ se trouvent à l’extrême gauche et n’ont aucune relation entrante.
    - Dans l’exemple, Inventaire, Marketing, Ventes et Assistance sont des tables de base.
- Les _tables de base secondaire_ se trouvent entre une table de base et une table partagée.
    - Dans l’exemple, Pièces est une table de base secondaire.
- Les _tables partagées_ ont plus d’une relation entrante.
    - Dans l’exemple, Produits, Dates, Client et Fournisseur sont des tables partagées.
- Les _tables partagées en aval_ ont exactement une relation entrante et une table partagée en amont.
    - Dans l’exemple, Sous-catégorie et Catégorie sont des tables partagées en aval.
- Les _tables non partagées en aval_ ont exactement une relation entrante et n’ont aucune table partagée en amont.
    - Dans l’exemple, il n’y a pas aucune table non partagée en aval.

![Un modèle de données définissant les termes table de base, table de base secondaire, table non partagée en aval, table partagée et table partagée en aval.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_terminology.png)

Testez votre compréhension : identifiez les types de tables dans l’exemple de source de données

![un modèle de données avec quatre tables de base, plusieurs tables partagées et des tables en aval non partagées](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_build_complex_model.png)

- **Tables de base** : inventaire, marketing, ventes et assistance
- **Table de base secondaire :** Pièces
- **Tables partagées :** Produits, Dates, Client et Fournisseur
- **Tables partagées en aval :** Sous-catégorie et Catégorie
- **Tables non partagées en aval :** aucune

### Identifier une arborescence relationnelle

Survolez une table pour mettre en surbrillance les tables auxquelles elle est associée. Tableau met l’accent sur l’arborescence de cette table et réduit l’accent sur les tables non associées.

![modèle complexe, avec l’arborescence d’une table de base en surbrillance et les autres tables obscurcies](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_build_highlightedtree.png)

L’arborescence des tables de base Marketing se compose de deux tables partagées, Dates et Produits, ainsi que des tables partagées en aval Sous-catégorie et Catégorie.

### Afficher les détails de la relation

Survolez une relation ou un ensemble de relations pour voir les détails dans une infobulle.

![un ensemble de trois fils, avec une infobulle comportant une ligne pour les détails de chaque relation](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_build_noodle_bundle.png)

Les relations entrantes vers la table Produits incluent trois relations individuelles avec les tables de base Inventaire, Marketing et Ventes.

### Sélectionner une relation

Lorsqu’une relation est sélectionnée, elle est mise en surbrillance en bleu dans l’espace de travail et ses détails apparaissent dans le volet Détails de la table. C’est dans le volet Détails de la table que vous pouvez [inspecter ou modifier la clause de relation](https://help.tableau.com/current/pro/desktop/fr-ca/relate_tables.htm#create-a-relationship).

Il existe de nombreuses façons de sélectionner un relation :

- Cliquez sur une ligne de relation (fil) dans l’espace de travail. Chaque relation possède une zone cliquable qui sélectionne uniquement ce fil.
- Faites un clic droit ou Contrôle+clic sur une table dans l’espace de travail pour ouvrir son menu. Sélectionnez l’option Sélectionner la relation et choisissez la relation de table souhaitée.
- Cliquez sur un ensemble de relations dans l’espace de travail pour faire apparaître une infobulle persistante (le survol d’un ensemble fait apparaître l’infobulle, cliquer pour qu’elle reste affichée). Sélectionnez ensuite une ligne dans les détails de l’infobulle pour mettre en surbrillance cette relation dans le modèle.
- Ouvrez le menu dans la barre d’outils du volet Détails de la table et sélectionnez la relation souhaitée. Vous pouvez également utiliser ce menu pour sélectionner une table spécifique et voir son aperçu dans le volet.
    
    ![le menu dans le volet Détails de la table](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_build_table_details_menu.png)

### Échanger avec une table de base

Les tables intermédiaires dans une relation entre une table de base et des tables partagées vous donnent la possibilité de permuter la table en aval avec la table de base. Il s’agit simplement d’un changement visuel destiné à faciliter la compréhension conceptuelle. Il ne modifie pas la structure du modèle de données.

Faites un clic droit ou Contrôle+clic sur une table en aval et sélectionnez Permuter avec la table de base (nom de la table). En outre, l’option de permutation n’est présente que sur la table en aval et non sur la table de base.

L’option de permutation n’est pas disponible pour les tables qui modifieraient le modèle de données si elles étaient permutées, telles que les tables partagées ou les tables partagées en aval. Seules les tables non partagées en aval ou les tables de base secondaire peuvent être permutées avec les tables de base.

#### _Exemple_

Dans cet exemple, les tables **Parlor Info** et **Ice Cream Sales** peuvent être échangées sans modifier la structure fondamentale du modèle de données. Aucune autre table ne peut être échangée.

- Ice Cream Sales est associé à la fois à Parlor Info et à la table partagée Date.
- La table Parlor Info est associée à la fois à table Ice Cream Sales et à la table partagée Location.
- Weather est associé à la fois aux tables partagées Date et Location.

Ces deux modèles sont conceptuellement équivalents :

![deux versions de modèles de données équivalents dans lesquels une table de base et sa table en aval non partagée sont échangées](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_swapbase_icecream.png)

### Réduire une table de base

Vous pouvez également réduire un chemin de relation, ou arborescence, à sa seule table de base pour simplifier temporairement l’affichage du modèle de données.

Cliquez sur les boutons Réduire ![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_icon_collapse.png) ou Agrandir ![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_icon_expand.png) dans une table de base pour réduire ou développer toute son arborescence. Vous pouvez également faire un clic droit ou Ctrl-clic sur une table en aval et sélectionner Réduire ce chemin ou Réduire d’autres chemins. Cette option n’est pas disponible sur les tables partagées ou les tables en aval des tables partagées.

La réduction d’une arborescence en sa table de base est purement visuelle et ne déclenchera pas l’alerte Tables non associées. Un chemin réduit est indiqué par une table de base avec une table empilée et un bouton Développer. La réduction affecte toutes les tables et relations qui concernent uniquement cette arborescence, de sorte que les tables partagées avec un chemin non réduit ne sont pas masquées.

Utilisez le bouton Développer ![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_icon_expand.png) pour rouvrir la table de base et tout ce qui se trouve dans l’arborescence.

![l’arborescence de la table de base prise en charge est réduite ou développée](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_build_collapsetree_gif.gif)

## Résolution des problèmes

### Créer une source de données unique

Toutes les tables doivent être associées à l’ensemble de la source de données d’une manière ou d’une autre. S’il existe des tables qui ne sont pas associées au modèle de données global, une alerte s’affiche. L’alerte persiste jusqu’à ce qu’aucune table ou arborescence ne soit complètement séparée du reste du modèle de données. Lorsque l’alerte est active, la source de données ne peut pas être publiée et vous ne pouvez pas l’utiliser dans une analyse.

Vous pouvez ouvrir l’alerte et activer l’option Séparer visuellement les tables non connexes pour identifier les tables qui ont déclenché l’alerte. Cette option est utile lorsque vous disposez d’un modèle complexe et que vous devez identifier la ou les tables qui ne sont pas encore associées au reste du modèle de données.

#### _Exemple_

Dans les étapes sous [Créer un modèle](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_mfr_build.htm#Build), une alerte s’affiche à l’étape 4 avant qu’une relation soit ajoutée pour connecter la deuxième table de base.

![Un message d’alerte de table non associée](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_build_unrelated_alert.png)

Si vous activez l’option Séparer visuellement les tables non associées, la table **Clubs** sera déplacée sous la ligne Tables non associées. Vous pouvez résoudre l’alerte en liant **Clubs** à **Students**.

![Un modèle de données avec une table non associée sous une ligne en pointillés rouge étiquetée Tables non associées](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_build_visuallyseparate.png)

#### Résoudre un cycle

Même si certaines tables ne sont pas directement associées les unes aux autres, l’ensemble du modèle de données doit former un tout cohérent. Dans cet exemple, chaque table de base définit une arborescence, mais aucune table partagée ne les connecte. Ce n’est pas un modèle valide pour l’analyse.

![Un modèle de données avec deux tables de base dont les arborescences distinctes ne se chevauchent pas](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_build_unrelated1.png)

Les deux groupes de tables connexes doivent être combinés via une table partagée...

![Le même modèle de données, désormais connecté à une table partagée](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_build_unrelated2.png)

... ou le modèle de données doit être créé en tant que deux sources de données distinctes.

![Le même modèle de données, décomposé en deux sources de données](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_build_unrelated3.png)

### Restrictions du modèle de données

Certains chemins de relation entre les tables ne sont pas pris en charge dans un modèle à plusieurs tables de base. En cas d’échec lorsque vous tentez de créer une deuxième relation entrante sur une table, vérifiez que la structure que vous essayez de créer est prise en charge dans Tableau. Exemples de modèles non pris en charge :

#### Cycles

Les cycles (dans lesquels il existe plusieurs chemins de relation entre une table en amont et la même table en aval) ne sont pas pris en charge. Cette structure non prise en charge est parfois appelée un « nœud papillon ». Pour modéliser ce type de relation entre les tables dans Tableau, utilisez plusieurs tables de base au lieu d’un nœud papillon en convertissant la table en aval en une autre table de base.

![Diagramme d’un nœud papillon et un autre diagramme sur lequel la table en aval est remplacée par une table de base supplémentaire](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_build_bowtie_tableauified.png)

Le modèle de données doit être un _graphique acyclique orienté_. Cela signifie que chaque relation entrante vers une table doit être traçable en amont sur une table de base différente.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col></colgroup><tbody><tr><td><b>Non pris en charge</b>. La table&nbsp;X a deux relations entrantes qui proviennent toutes deux de tables en aval de la table de base&nbsp;A</td><td><b>Pris en charge</b>. Les tables&nbsp;S et T ont toutes deux plusieurs relations entrantes, mais chacune provient d’une table de base différente.</td><td><b>Pris en charge</b>. Bien que cela puisse visuellement ressembler à un cycle, les relations entrantes pour la table&nbsp;S et la table&nbsp;T peuvent être retracées vers différentes tables de base.</td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/mfr_build_cycle1.png" alt="un modèle de données non pris en charge en raison d’un cycle"></td><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/mfr_build_cycle2.png" alt="un modèle de données pris en charge avec un nœud papillon converti en une deuxième table de base"></td><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/mfr_build_cycle3.png" alt="un modèle de données pris en charge avec des relations entrantes pour les tables partagées pouvant être retracées vers différentes tables de base"></td></tr></tbody></table>

#### Tables partagées imbriquées

Les tables partagées imbriquées ne sont pas prises en charge. Les tables en aval d’une table partagée (une table avec plusieurs relations entrantes) ne peuvent avoir qu’une seule relation entrante.

![modèle non pris en charge avec une table partagée imbriquée](/tableau/current/fr-ca/public/desktop/fr-ca/Img/mfr_build_nestedshared.png)

Non pris en charge. La table T est en aval d’une table partagée et ne recevra pas une autre relation entrante.