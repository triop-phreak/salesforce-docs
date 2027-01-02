---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c4775e41ab2f2d97520311fd4bbde2d11095d58f05cbf03f5f8bff8d8d5bedb
title: Relier vos données
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/relate_tables.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/relate_tables.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b1b3853ef5909b3cce59df474541175dfe84f3112f5d437e3d6af6f174d35ed2
description: Relate tables to combine data from multiple tables for analysis.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Relier vos données

Les relations sont une manière dynamique et flexible de combiner les données issues de plusieurs tables pour l’analyse. Une relation décrit comment deux tables sont reliées l’une à l’autre, sur la base de champs communs, mais ne fusionne pas les tables ensemble. Lorsqu’une relation est créée entre des tables, celles-ci restent séparées, en conservant leur niveau de détail et leurs domaines individuels.

Considérez une relation comme un contrat entre deux tables. Lorsque vous créez une visualisation avec des champs issus de ces tables, Tableau intègre les données depuis ces tables en utilisant ce contrat pour créer une requête avec les jointures appropriées.

**En savoir plus :** la possibilité de combiner des données à l’aide de relations est une fonctionnalité importante des nouvelles fonctionnalités de modélisation des données de Tableau. Pour plus d’informations, consultez [Ce qui a changé pour les sources de données et l’analyse](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_datamodel_whatschanged.htm). En savoir plus sur le fonctionnement des relations dans ces billets du blogue Tableau :

- [Relations, 1ère partie : Présentation des nouvelles fonctionnalités de modélisation des données dans Tableau](https://www.tableau.com/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)
- [Relations, 2ème partie : Conseils et astuces](https://www.tableau.com/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [Relations, 3ème partie : Poser des questions sur plusieurs tables reliées](https://www.tableau.com/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

**Visionner une vidéo :** pour une introduction à l’utilisation des relations dans Tableau, visionnez cette vidéo de 5 minutes.

**Remarque :** l’interface d’édition des relations présentée dans cette vidéo diffère légèrement de la version actuelle, mais possède les mêmes fonctionnalités.

[Action Analytics](https://action-analytics.com/library/) fournit également des balados vidéo utiles sur l’utilisation des relations dans Tableau. Pour une introduction, consultez [Pourquoi Tableau a-t-il inventé des relations?](https://action-analytics.com/ep-1-why-did-tableau-invent-relationships/) Sélectionnez « Balado vidéo » dans la [bibliothèque](https://action-analytics.com/library/) du site Web d’Action Analytics pour voir d’autres podcasts.

## Qu’est-ce que les relations?

Les relations sont les lignes de connexion flexibles créées entre les tables logiques de votre source de données. Certaines personnes appellent affectueusement les relations des « noodles », mais en règle générale, nous les appelons « relations » dans notre documentation d’aide.

Nous vous recommandons d’utiliser les relations comme première approche pour combiner vos données, car elles rendent la préparation et l’analyse des données plus faciles et plus intuitives. [Utilisez des jointures seulement lorsque vous en avez absolument besoin](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_datamodel_faq.htm#can-i-use-joins-between-logical-tables).

Les relations offrent plusieurs avantages par rapport aux jointures pour des données sur plusieurs tables :

- Vous n’avez pas besoin de configurer les [types de jointure](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_relationships_learnmorepage.htm#where-did-joins-go) entre les tables. Il vous suffit de sélectionner les champs pour définir la relation.
- Les tables reliées demeurent séparées et distinctes. Elles ne sont pas fusionnées dans une seule table.
- Les relations utilisent des jointures, mais elles sont automatiques. Tableau sélectionne automatiquement les types de jointure en fonction des champs utilisés dans la visualisation. Au cours de l’analyse, Tableau ajuste les types de jointure de manière intelligente et préserve le niveau de détail natif dans vos données.
- Tableau utilise les relations pour générer des agrégations correctes et des jointures appropriées lors de l’analyse, en fonction du contexte actuel des champs utilisés dans une feuille de calcul.
- Plusieurs tables à différents niveaux de détail sont prises en charge dans une seule source de données. Vous pouvez créer des modèles de données contenant plus de tables, et réduire le nombre de sources de données nécessaires pour créer une visualisation.
- Les valeurs de mesures sans correspondance ne sont pas abandonnées (pas de perte accidentelle de données).
- L’utilisation des relations évite les problèmes de duplication et de filtrage des données qui peuvent parfois résulter des jointures.
- Tableau génère des requêtes uniquement pour les données qui sont pertinentes pour la vue actuelle.
- Vous pouvez relier des sources de données publiées.

Pour des informations connexes, consultez :

- [Utiliser les relations pour l’analyse des données multi-tables](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_multitable_normalized.htm)
- [Différences entre relations et jointures](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_relationships_learnmorepage.htm)
- [Fonctionnement de l’analyse pour les sources de données à plusieurs tables utilisant des relations](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_multitable_analysis_overview.htm)
- [Maîtriser les relations](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_dont_be_scared.htm)

## Exigences en matière de relations

- Lorsque vous reliez des tables, les champs qui définissent les relations doivent présenter le même type de données.
- Vous ne pouvez pas définir les relations en fonction de champs géographiques.
- Les relations circulaires ne sont pas prises en charge dans le modèle de données.

Facteurs qui limitent les avantages de l’utilisation de tables reliées :

- Les données « sales » dans les tables (par exemple, les tables qui n’ont pas été créées avec un modèle bien structuré à l’esprit et contiennent un mélange de mesures et de dimensions dans plusieurs tables) peuvent rendre l’analyse multi-tables plus complexe.
- L’utilisation de filtres de sources de données limite la capacité de Tableau à éliminer les jointures dans les données. Le terme « élimination des jointures » désigne la façon dont Tableau simplifie les requêtes en supprimant les jointures inutiles.
- Les tables qui contiennent beaucoup de valeurs sans correspondances entre les relations.
- Dans la version 2024.2 de Tableau et les versions ultérieures, vous pouvez modéliser des dimensions partagées et utiliser plusieurs tables de base à l’aide de relations multi-faits. Pour plus d’informations, consultez [À propos des modèles de données avec des relations multi-faits](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_mfr_multiple_base_tables.htm), [Quand utiliser un modèle de relations multi-faits](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_mfr_when_to_use.htm) et [Créer un modèle de données avec des relations multi-faits](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_mfr_build.htm).

### Données qui ne peuvent pas être reliées

La plupart des types de connexions relationnelles sont entièrement pris en charge. Les cubes, SAP HANA (avec un attribut de traitement analytique en ligne), JSON et Google Analytics sont limités à une seule table logique dans Tableau 2020.2. Les procédures stockées ne peuvent être utilisées qu’à l’intérieur d’une seule table logique.

Non pris en charge

- Les bases de données multidimensionnelles ne prennent pas en charge la nouvelle couche logique. La connexion à un cube se déroule de la même manière que dans la version pré-2020.2.
- Procédures stockées : Ne prennent pas en charge la fédération, les relations ni les jointures. Elles sont représentées dans une seule table logique et ne permettent pas d’ouvrir l’espace de travail Jointure/Union (couche physique).
- Splunk : Ne prend pas en charge les jointures gauches (et donc la relation entre tables logiques).
- JSON : Ne prend pas en charge la fédération, SQL personnalisé, les jointures ni les relations (uniquement les unions).
- Les sources de données qui ne prennent pas en charge les calculs LOD. Pour plus d’informations, consultez [Contraintes de la source de données pour les expressions LOD](https://help.tableau.com/current/pro/desktop/fr-ca/calculations_calculatedfields_lod_constraints.htm).

Prise en charge limitée

- Connexions standard à Salesforce et aux connecteurs de données Web : Elles sont représentées sous la forme de tables liées dans une table logique. Actuellement, l’ajout de ces connexions n’est pris en charge que pour des sources de données de tables logiques et uniques. Les connexions standard ne peuvent pas effectuer des jointures à une table existante.
- SAP HANA : ne prend actuellement pas en charge la relation de tables logiques lorsque la connexion a l’ensemble d’attributs OLAP.

**Limites mineures**

- Les connexions virtuelles prennent en charge les relations, mais ne peuvent pas toujours suggérer automatiquement les champs sur lesquels établir une relation. Vous devrez peut-être configurer manuellement les relations si vous utilisez des connexions virtuelles.

## Créer et définir des relations

Pour les modèles de données avec une table de base, une fois que vous avez fait glisser la première table sur l’espace de travail de niveau supérieur de la source de données, chaque nouvelle table que vous faites glisser sur l’espace de travail doit être reliée à une table existante. Lorsque vous créez des relations entre des tables de la couche logique, vous créez essentiellement le modèle de données pour votre source de données.

Dans la version 2024.2 et versions ultérieures : pour les modèles avec plusieurs tables de base, chaque nouvelle table que vous ajoutez au modèle doit être liée dans au moins une arborescence de tables de base. Pour plus d’informations, consultez [Créer un modèle de données avec des relations multi-faits](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_mfr_build.htm).

### Créer une relation

Vous créez des relations dans la couche logique de la source de données. Il s’agit de la vue par défaut de l’espace de travail que vous voyez dans la page Source de données.

Les étapes dans cette rubrique expliquent spécifiquement comment configurer des relations pour les modèles de données avec une table de base.

Dans la version 2024.2 et versions ultérieures, vous pouvez créer un modèle avec une seule table de base ou un modèle avec plusieurs tables de base. Pour plus d’informations sur la création de relations multi-faits avec plusieurs tables de base, consultez [Créer un modèle de données avec des relations multi-faits](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_mfr_build.htm).

1. Faites glisser une table vers l’espace de travail.
    - Pour un modèle avec une seule table de base : la première table que vous ajoutez à l’espace de travail devient la table de base. Toutes les autres tables que vous ajoutez seront liées à cette table.
    - Pour un modèle avec plusieurs tables de base : vous devrez décider quelles tables sont des tables de base. Pour créer une autre table de base, faites glisser une table du volet de gauche vers la zone de dépôt Nouvelle table de base. Pour plus d’informations, consultez [Créer un modèle de données avec des relations multi-faits](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_mfr_build.htm).
2. Faites glisser une autre table vers l’espace de travail. Lorsque vous voyez des « noodles » entre les deux tables que vous voulez associer, déposez cette table.
    
    Les paramètres de relation s’ouvrent sous l’espace de travail dans le volet Détails de la table. Tableau tente automatiquement de créer la relation en fonction des contraintes de clés existantes et des champs correspondants pour définir la relation. S’il ne parvient pas à déterminer les champs correspondants ou si plusieurs champs correspondent entre les tables, vous devrez définir la relation manuellement.
    
    **Pour modifier les champs :** Sélectionnez une paire de champs, puis sélectionnez dans la liste des champs ci-dessous pour configurer une nouvelle paire de champs correspondants.
    
    **Pour ajouter plusieurs paires de champs** : Après avoir sélectionné la première paire, sélectionnez **Fermer**, puis sélectionnez **Ajouter des champs supplémentaires**.
    
    Si aucune contrainte n’est détectée, une relation de **plusieurs à plusieurs** est créée et l’intégrité référentielle est définie sur **Certains enregistrements correspondent**. Ces paramètres par défaut sont un choix sûr et offrent une flexibilité optimale pour votre source de données. Les paramètres par défaut prennent en charge les jointures externes complètes et optimisent les requêtes en agrégeant les données de table avant de former des jointures lors de l’analyse. Toutes les données des lignes et des colonnes de chaque table restent disponibles pour l’analyse.
    
    Dans de nombreux scénarios d’analyse, l’utilisation des paramètres par défaut d’une relation vous fournit toutes les données dont vous avez besoin pour l’analyse. L’utilisation d’une relation de plusieurs à plusieurs fonctionnera même si vos données sont de type plusieurs à un ou un à un. Si vous connaissez la cardinalité et l’intégrité référentielle spécifiques de vos données, vous pouvez ajuster les [paramètres des options de performance](https://help.tableau.com/current/public/desktop/fr-ca/datasource_relationships_perfoptions.htm) pour décrire vos données avec plus de précision et optimiser la manière dont Tableau interroge la base de données.
3. Ajoutez d’autres tables en suivant les mêmes étapes, au besoin.
    
    ![Processus consistant à déplacer des tables vers l’espace de travail ](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_model_createrelationship.gif)
4. (Facultatif) Utilisez le bouton **Ajouter une source de données publiée** pour intégrer d’autres sources de données publiées à relier. Disponible dans Tableau 2026.2 et les versions ultérieures.

Une fois que vous avez intégré votre source de données multi-tables reliée, vous pouvez vous plonger dans l’exploration de ces données. Pour plus d’informations, consultez [Fonctionnement de l’analyse pour les sources de données utilisant des relations](https://help.tableau.com/current/public/desktop/fr-ca/datasource_multitable_analysis_overview.htm) et [Résoudre les problèmes de l’analyse à plusieurs tables](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_multitable_analysis_overview.htm#troubleshooting-multitable-analysis).

**Remarque** : le connecteur Salesforce ne prend pas en charge les opérateurs d’inégalité.

### Ajouter des tables connexes

Une fois la table sur l’espace de travail, vous pouvez faire un clic droit sur celle-ci pour afficher son menu. Si Tableau peut détecter des tables connexes grâce aux clés étrangères de votre base de données, deux options sont disponibles :

- **Trouver et ajouter des tables connexes directement (#)** : cette option permet d’ajouter uniquement les tables qui ont une relation avec la table actuelle
- **Trouver et ajouter toutes les tables connexes** : cette option permet d’ajouter les tables ayant une relation avec la table actuelle, ainsi que toutes les tables en aval supplémentaires auxquelles elles sont associées.

Si vous ne voyez pas ces options, Tableau ne peut pas détecter automatiquement les relations pour vous, et vous devrez ajouter manuellement vos tables.

Les relations créées automatiquement peuvent être éditées et modifiées comme toute relation manuelle.

### Déplacer une table pour créer une relation différente

Pour déplacer une table, faites-la glisser vers une table différente. Sinon, survolez une table, sélectionnez la flèche, puis sélectionnez **Déplacer**.

![Processus consistant à ajouter une table à l’espace de travail et à la déplacer pour créer une relation avec une autre table](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_model_moverelationship.gif)

**Conseil :** faites glisser une table au-dessus d’une autre table pour la remplacer.

### Modifier la table racine ou la table de base d’un modèle de données

Vous pouvez permuter la table racine ou la table de base avec une autre table en aval. Cliquez avec le bouton droit sur une autre table logique dans le modèle de données, puis sélectionnez Permuter avec la table racine ou Permuter avec la table de base (nom de la table) pour effectuer la modification.

### Supprimer une table d’une relation

Pour déplacer une table, survolez une table, sélectionnez la flèche, puis sélectionnez **Supprimer**.

![Processus consistant à supprimer une table de l’espace de travail](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_model_removerelationship.gif)

La suppression d’une table dans l’espace de travail supprime également automatiquement ses descendants reliés.

### Afficher une relation

Survolez une ligne de relation (noodle) pour voir les champs correspondants qui la définissent. Vous pouvez également survoler n’importe quelle table logique pour voir ce qu’elle contient.  
  
![processus consistant à survoler une table pour montrer comment les tables sont liées les unes aux autres](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_model_tooltips.gif)  

### Modifier une relation

Sélectionnez une ligne de relation pour ouvrir les paramètres de la relation dans le volet Détails de la table. Vous pouvez ajouter, modifier ou supprimer les champs utilisés pour définir la relation. Ajoutez des paires de champs supplémentaires pour créer une relation composée.

- Pour ajouter plusieurs paires de champs : Après avoir sélectionné la première paire, sélectionnez **Fermer**, puis sélectionnez **Ajouter des champs supplémentaires**.  
      
    ![Processus consistant à modifier la relation par défaut en une autre relation](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_model_editfields.gif)

### Conseils sur la création de relations

- La première table que vous faites glisser vers l’espace de travail devient la table racine ou la table de base pour le modèle de données dans votre source de données. Après avoir fait glisser la table de base, vous pouvez faire glisser des tables supplémentaires dans n’importe quel ordre. Vous devrez prendre en compte les tables à relier les unes aux autres, et les paires de champs correspondants que vous définissez pour chaque relation.
- Avant que vous ne commenciez à créer des relations, la visualisation des données à partir de la source de données avant ou pendant l’analyse peut être utile pour vous donner une idée de la portée de chaque table. Pour plus d’informations, consultez [Afficher les données sous-jacentes](https://help.tableau.com/current/public/desktop/fr-ca/inspectdata_viewdata.htm). Vous pouvez également utiliser Afficher les données pour voir les données sous-jacentes d’une table lorsqu’une relation n’est pas valide.
- Si vous travaillez avec des données dans un schéma en étoile, il peut être utile d’utiliser des relations multi-faits. Pour plus d’informations, consultez [À propos des modèles de données avec relations multi-faits](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_mfr_multiple_base_tables.htm)
- Chaque relation doit être constituée d’au moins une paire assortie de champs. Ajoutez plusieurs paires de champs pour créer une relation composée. Les paires assorties doivent avoir le même type de données dans la base de données sous-jacente. La modification du type de données dans la page Source de données ne modifie pas cette exigence. Tableau utilise le type de données de la base de données pour les requêtes.
- Les relations peuvent être basées sur des champs calculés. Vous pouvez également spécifier comment comparer les champs à l’aide d’opérateurs lorsque vous définissez la relation.
- La suppression d’une table dans l’espace de travail supprime également automatiquement ses descendants reliés.
- Vous pouvez échanger la table racine (versions 2020.2 à 2024.1) ou une table de base (versions 2024.2 et ultérieures) avec une autre table en aval. Cliquez avec le bouton droit sur une autre table logique dans le modèle de données, puis sélectionnez Permuter avec la table racine ou Permuter avec la table de base (nom de la table) pour effectuer la modification.

## Valider les relations dans votre source de données

Vous disposez de plusieurs options pour valider votre modèle de données à des fins d’analyse. Au fur et à mesure que vous créez le modèle pour votre source de données, nous vous recommandons d’accéder à la feuille, de sélectionner cette source de données, puis de créer une visualisation qui explore le nombre d’enregistrement, les données sans correspondances, les valeurs nulles ou les valeurs de mesures répétées. Essayez de travailler avec des champs de différentes tables pour vous assurer que tout se présente comme attendu.

Ce qu’il faut rechercher :

- Vos relations dans le modèle de données utilisent-elles les champs correspondants corrects pour leurs tables?
- Que se passe-t-il si vous faites glisser différentes dimensions et mesures dans la vue?
- Voyez-vous le nombre de lignes attendu?
- Des relations composées rendraient-elle la relation plus précise?
- Si vous avez modifié l’un des [paramètres d’options de performance](https://help.tableau.com/current/public/desktop/fr-ca/datasource_relationships_perfoptions.htm) par rapport aux paramètres par défaut, les valeurs dans la visualisation correspondent-elles à vos attentes? Si ce n’est pas le cas, vérifiez les paramètres ou réinitialisez les paramètres par défaut.

Options de validation des relations et du modèle de données :

- Chaque table inclut le nombre total de ses enregistrements, sous la forme d’un champ nommé _TableName(Count)_, au niveau de détail défini pour cette table. Pour voir le total pour une table, faites glisser le champ Total dans la vue. Pour voir le nombre total pour toutes les tables, sélectionnez le champ Total de chaque table dans le volet Données, puis sélectionnez le tableau de texte dans Montrez-moi.
- Sélectionnez **Afficher les données** dans le volet Données pour voir le nombre de lignes et de données par table. En outre, avant que vous ne commenciez à créer des relations, la visualisation des données à partir de la source de données avant ou pendant l’analyse peut être utile pour vous donner une idée de la portée de chaque table. Pour plus d’informations, consultez [Afficher les données sous-jacentes](https://help.tableau.com/current/pro/desktop/fr-ca/inspectdata_viewdata.htm).
- Faites glisser les dimensions sur les lignes pour voir le nombre de lignes dans la barre d’état. Pour voir les valeurs sans correspondance, sélectionner le menu **Analyse**, puis sélectionnez Disposition de table > Afficher les lignes vides ou Afficher les colonnes vides. Vous pouvez également faire glisser différentes mesures sur la vue, par exemple_<YourTable>(Count)_ à partir d’une des tables représentées dans votre visualisation. Vous avez ainsi l’assurance que vous verrez toutes les valeurs de dimensions de cette table.

**Conseil :** pour voir les requêtes générées pour les relations, vous pouvez utiliser l’enregistrement des performances dans Tableau Desktop.

1. Sélectionnez le menu d’aide, puis sélectionnez **Paramètres et Performances** > **Démarrer l’enregistrement des performances**.
2. Faites glisser les champs dans la vue pour créer votre visualisation.
3. Cliquez sur le menu d’aide, puis sélectionnez **Paramètres et Performances** > **Arrêter l’enregistrement des performances**.
4. Dans le tableau de bord Résumé des performances, sous les événements triés par heure, sélectionnez une barre « Exécution de la requête » et consultez la requête présentée en-dessous.

Une autre option plus avancée consiste à utiliser [Tableau Log Viewer](https://github.com/tableau/tableau-log-viewer) sur GitHub. Vous pouvez filtrer sur un mot-clé spécifique à l’aide de la commande `end-protocol.query`. Pour plus d’informations, commencez par la [page wiki Tableau Log Viewer](https://github.com/tableau/tableau-log-viewer/wiki) dans GitHub.

### Visualisations ne contenant que des dimensions

En cas d’utilisation d’une source de données à plusieurs tables avec des tables reliées : si vous créez une visualisation qui ne contient que des dimensions, Tableau utilise des jointures internes et vous ne verrez pas le domaine complet sans correspondances.

Pour voir des combinaisons partielles de valeurs de dimensions, vous pouvez :

- Utiliser Afficher les lignes/colonnes vides pour voir toutes les lignes possibles. Sélectionnez le menu **Analyse**, puis sélectionnez Disposition de la table > Afficher les lignes vides ou Afficher les colonnes vides.
- Ajoutez une mesure à la vue, par exemple _<YourTable>(Count)_ à partir d’une des tables représentées dans votre visualisation. Vous avez ainsi l’assurance que vous verrez toutes les valeurs de dimensions de cette table.

Pour plus d’informations, consultez [Analyse dans des sources de données multi-tables vs à table unique](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_multitable_analysis_overview.htm) et [Résoudre les problèmes de l’analyse multi-tables](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_multitable_analysis_overview.htm#troubleshooting-multitable-analysis).

## Relations (tables logiques) contre jointures (tables physiques)

Bien que similaires, les jointures et les relations se comportent différemment dans Tableau et sont [définies dans différentes couches du modèle de données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_datamodel.htm). Vous créez des relations entre les tables logiques au niveau de la couche supérieure, logique de la source de données. Vous créez des jointures entre les tables physiques dans la couche physique de votre source de données.

Les jointures fusionnent les données de deux tables en une seule table avant de commencer votre analyse. La fusion des tables ensemble peut entraîner la duplication ou le filtrage de données de l’une ou des deux tables; elle peut également entraîner l’ajout de lignes NULL à vos données si vous utilisez une jointure gauche, une jointure droite ou une jointure externe complète. Lorsque vous analysez des données liées, vous devez vous assurer que vous gérez correctement les effets de la jointure sur vos données.

**Remarque :** Dans le cas où les effets de duplication ou de filtrage d’une jointure peuvent être utiles, utilisez des jointures pour fusionner les tables au lieu des relations. Double-cliquez sur une table logique pour ouvrir la couche physique et ajouter des tables liées.

Une relation décrit comment deux tables indépendantes sont reliées l’une à l’autre, mais ne fusionne pas les tables ensemble. Cela permet d’éviter les problèmes de duplication et de filtrage des données susceptibles de survenir dans une jointure et de faciliter le travail avec vos données.

| Relations | Jointures |
| --- | --- |
| Définies entre les tables logiques dans l’espace de travail des relations (couche logique) | Définies entre les tables physiques dans l’espace de travail Jointure/Union (couche physique) |
| Ne nécessitent pas que vous définissiez un type de jointure | Nécessitent la planification de jointure et le type de jointure |
| Agissent comme des conteneurs pour les tables qui sont liées ou réunies | Sont fusionnées dans leur table logique |
| Seules les données pertinentes de la visualisation sont interrogées. Les paramètres de cardinalité et d’intégrité référentielle peuvent être ajustées afin d’optimiser les requêtes. | S’exécutent dans le cadre de chaque requête |
| Le niveau de détail est l’agrégation pour la visualisation | Le niveau de détail est la ligne pour la table unique |
| Les types de jointure sont automatiquement formés par Tableau en fonction du contexte d’analyse. Tableau détermine les jointures nécessaires basées sur les mesures et les dimensions de la visualisation. | Les types de jointures sont statiques et fixes dans la source de données, quel que soit le contexte analytique. Les jointures et les unions sont établies avant l’analyse et ne changent pas. |
| Les lignes ne sont pas dupliquées | Les données des tables fusionnées peuvent entraîner une duplication |
| Les enregistrements sans correspondances sont inclus dans les agrégations, à moins d’en être explicitement exclus | Les enregistrements sans correspondances sont omis des données fusionnées |
| Créent des domaines indépendants à plusieurs niveaux de détail | Prennent en charge des scénarios qui nécessitent une seule table de données, tels que les filtres d’extrait et l’agrégation. |

## Relations vs. fusions

Bien qu’elles prennent en charge l’analyse à différents niveaux de détail, les relations et les fusions affichent des différences distinctes. Vous pouvez être amené à utiliser des fusions plutôt que des relations si vous souhaitez combiner des sources de données publiées pour votre analyse.

| Relations | Fusions |
| --- | --- |
| Définies dans la source de données | Définies dans la feuille de calcul entre une source de données principale et secondaire |
| Peuvent être publiées | Ne peuvent pas être publiées |
| Toutes les tables sont égales au niveau sémantique | Dépendent de la sélection des sources de données principales et secondaires et de la façon dont ces sources de données sont structurées. |
| Prennent en charge les jointures externes complètes | Prennent uniquement en charge les jointures gauches |
| Calculées localement | Calculées dans le cadre de la requête SQL |
| Les champs connexes sont fixes | Les champs reliés varient selon les feuilles (peuvent être personnalisés feuille par feuille) |

## Fonctionnalités des différentes options de combinaison des données : relations, jointures et fusions

Il existe de nombreuses façons de combiner des tables de données, chacune avec ses propres scénarios et nuances préférés.

<table style="margin-left: 0;margin-right: auto;"><colgroup><col style="width: 50px;"><col style="width: 200px;"></colgroup><tbody class="table--stripes"><tr><td><b>Relation</b></td><td><p>À utiliser lors de la combinaison de données de différents niveaux de détail.</p><ul><li>Nécessite des champs correspondants entre deux tables logiques. Plusieurs paires de champ correspondants peuvent définir la relation.</li><li>Utilise automatiquement des agrégations et des jointures contextuelles correctes selon la manière dont les champs sont reliés et utilisés dans la visualisation.</li><li>Prend en charge les relations de plusieurs à plusieurs et les jointures externes.</li><li>Les relations sont cohérentes pour l’ensemble du classeur et peuvent être publiées.</li><li>Peut être utilisé pour combiner des sources de données publiées.</li><li>Ne peut pas définir les relations en fonction de champs géographiques.</li><li>L’utilisation de filtres de source de données limite les avantages de l’élimination des jointures pour les relations.</li></ul></td></tr><tr><td><b>Jointure</b></td><td><p>À utiliser lorsque vous souhaitez ajouter des colonnes de données supplémentaires à travers la même structure de ligne.</p><ul><li>Nécessite des champs communs entre deux tables physiques.</li><li>Nécessite l’établissement d’une clause de jointure et d’un type de jointure.</li><li>Les tables physiques liées sont fusionnées en une seule table logique avec une combinaison fixe de données.</li><li>Peut causer une perte de données si les champs ou les valeurs ne sont pas présents dans toutes les tables (dépendent des types de jointure utilisés).</li><li>Peut causer la duplication des données si les champs sont à différents niveaux de détail.</li><li>Peut utiliser des filtres de source de données.</li></ul></td></tr><tr><td><b>Union</b></td><td><p>À utiliser lorsque vous souhaitez ajouter des lignes de données supplémentaires avec la même structure de colonne.</p><ul><li>Basée sur des colonnes correspondantes entre deux tables.</li><li>Les tables physiques réunies sont fusionnées en une seule table logique avec une combinaison fixe de données.</li></ul></td></tr><tr><td><b>Fusion</b></td><td><p>À utiliser lors de la combinaison de données de différents niveaux de détail.</p><ul><li>Peut être utilisée pour combiner des sources de données publiées, mais ne peut pas être publiée.</li><li>Peut être utilisée entre une base de données relationnelle et une source de données multidimensionnelle.</li><li>Les sources de données peuvent être fusionnées feuille par feuille.</li><li>Est toujours effectivement une jointure gauche (peut perdre des données des sources de données secondaires).</li></ul></td></tr></tbody></table>

## Autres articles de cette section