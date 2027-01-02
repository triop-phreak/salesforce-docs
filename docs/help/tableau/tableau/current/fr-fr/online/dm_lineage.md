---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 798367893de21cf68cd5b3f680bd07e2f80c863a0dc49ce7ae7927a82ab26c9f
title: Utiliser le lignage pour l’analyse d’impact
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/dm_lineage.md
canonical_url: https://help.tableau.com/current/online/fr-fr/dm_lineage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 353822760e3cd45fcf1bd2019e4a71944109da78ff12c50fd66ba0cca6f6f1ee
description: Use Tableau Catalog lineage to perform impact analysis and contact affected owners.
products:
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# Utiliser le lignage pour l’analyse d’impact

Il est essentiel de connaître la provenance de vos données pour leur faire confiance et en sachant qui d’autre les utilise, vous pouvez analyser l’impact des modifications apportées aux données dans votre environnement. La fonctionnalité Lignage dans Tableau Catalog vous aide dans ces deux processus.

Lorsque vous disposez d’une licence Data Management et que Tableau Catalog est activé, vous avez accès aux informations de lignage de votre contenu. Pour plus d’informations sur Tableau Catalog, consultez « À propos de Tableau Catalog » dans l’aide de [Tableau Server](https://help.tableau.com/current/server/fr-fr/dm_catalog_overview.htm) ou [Tableau Cloud](https://help.tableau.com/current/online/fr-fr/dm_catalog_overview.htm).

## Naviguer dans le lignage

Pour voir la lignée d’une ressource, accédez d’abord à la page de la ressource. Vos options pour cette étape incluent :

- Recherchez la ressource et sélectionnez-la.
- Accédez-y depuis Explorer.
- S’il s’agit d’une ressource externe (par exemple une base de données ou une table) qui ne se trouve pas dans un projet, accédez-y via Ressources externes.(Cette option fonctionne également pour les ressources externes qui _sont_ dans les projets.)

Sélectionnez ensuite l’onglet Lignage.

Si vous voyez un onglet Lignage mais que vous n’avez pas de licence incluant Data Management, cliquer sur l’onglet Lignge affiche une promotion pour Data Management. La promotion peut être désactivée dans les paramètres de votre compte.

**Remarque** : les données de lignage des flux ne s’afficheront pas si le flux inclut des valeurs de paramètre. Pour plus d’informations sur l’utilisation de paramètres dans les flux, consultez [Créer et utiliser des paramètres dans les flux](https://help.tableau.com/current/prep/fr-fr/prep_parameters.htm) dans l’aide de Tableau Prep.

![Le lignage apparaît dans l’onglet Lignage de la page de contenu](/tableau/current/fr-fr/online/fr-fr/Img/dm_lineage_content.png)

Le lignage montre les dépendances en relation avec le point d’ancrage du lignage, qui est la ressource sélectionnée. Une ancre de lignage peut être une base de données, une table, un classeur, une source de données publiée, une connexion virtuelle, une table de connexion virtuelle, une définition de métrique Pulse ou un flux. Dans l’image ci-dessus, l’ancre est la source de données « Commandes (hypermarché) », et dans la deuxième image, il s’agit de la table Batters. Toutes les ressources sous l’ancrage sont des ressources qui dépendent, directement ou indirectement, de l’ancrage (les sorties ou les ressources en aval). Les ressources au-dessus de l’ancrage sont les ressources dont l’ancrage dépend directement ou indirectement (les entrées ou les ressources en amont).

![Le volet Lignage apparaît sur le côté droit d’une page de table ou de base de données](/tableau/current/fr-fr/online/fr-fr/Img/dm_lineage_example.png)

Depuis Tableau Cloud de juin 2024, les définitions de métriques Pulse apparaissent dans le lignage. (Tableau Pulse est uniquement disponible sur Tableau Server.)

Depuis Tableau Cloud de juin 2023 et Tableau Server 2023.3, les pages de lignage des sources de données incluent la recherche et le filtrage (en haut à droite de la liste des champs) qui vous permettent de trouver rapidement les champs d’intérêt ou pertinents.

Lorsque vous sélectionnez un champ dans une source de données ou une colonne dans une table, le lignage est filtré de manière à afficher uniquement les ressources en aval qui dépendent du champ (ou de la colonne) ou les entrées en amont sur le champ (ou la colonne), comme dans cet exemple de table « Batters » qui affiche le lignage filtré pour la colonne « Games » :

![Le lignage est filtré pour afficher le nombre de ressources qui incluent le champ ou la colonne sélectionné(e)](/tableau/current/fr-fr/online/fr-fr/Img/dm_lineage_filter.png)

Vous pouvez sélectionner une ressource en amont ou en aval dans le volet Lignage pour voir ses détails. Par exemple, lorsque vous sélectionnez Sources de données, la liste des classeurs dépendant de ce tableau apparaît à gauche du volet Lignage.

Depuis le volet Lignage, vous pouvez naviguer vers n’importe quelle ressource associée à votre choix initial, dans ce cas la table, en suivant les liens qui vous intéressent.

### La ressource intégrée apparaît dans les ressources externes

Tableau Catalog traite une ressource externe comme « intégrée » si la case à cocher Inclure des fichiers externes est sélectionnée lors de la publication d’une source de données ou d’un classeur. Lorsqu’une ressource externe (base de données, table ou fichier) est intégrée au contenu publié dans Tableau (classeurs, sources de données et flux), la ressource externe est utilisée par le contenu, mais ne peut être partagée avec d’autres utilisateurs. Cette ressource externe intégrée apparaît dans le lignage en amont de la ressource de contenu Tableau et figure dans la liste des ressources externes.

Pour voir si une ressource externe est intégrée, accédez à la page de détails de la ressource et vérifiez si la « Ressource intégrée » est répertoriée dans Catégorie.

![« Ressource intégrée » apparaît sous l’étiquette Catégorie](/tableau/current/fr-fr/online/fr-fr/Img/dm_embedded_asset.png)

Pour plus d’informations sur les données intégrées, consultez la rubrique [Publication de données séparées ou intégrées dans des classeurs](https://help.tableau.com/current/pro/desktop/fr-fr/publish_datasources_about.htm#publishing-data-separately-or-embedded-in-workbooks) dans l’aide de Tableau Desktop et de la création Web.

### Lignage et connexions SQL personnalisées

Lorsque vous visualisez le lignage d’une connexion qui utilise SQL personnalisé, gardez à l’esprit ce qui suit :

- Il se peut que le lignage ne soit pas complet.
- Catalog ne prend pas en charge l’affichage des informations de colonne pour les tables qu’il ne connaît que via SQL personnalisé.
- Les fiches de détails de champ peuvent ne pas contenir de liens vers des colonnes connectées, ou peuvent n’afficher aucune colonne connectée du tout.
- Les fiches de détails de colonne peuvent ne pas contenir de liens vers des champs qui utilisent la colonne, ou peuvent n’afficher aucun champ du tout.

Pour plus d’informations, voir la [Prise en charge de Tableau Catalog pour SQL personnalisé](https://help.tableau.com/current/pro/desktop/fr-fr/customsql.htm#tableau-catalog-support-for-custom-sql) dans l’aide Tableau Desktop et de la création Web.

### Catalog ne prend pas en charge les cubes

Les sources de données de type cube (également appelées sources de données multidimensionnelles ou OLAP) ne sont pas prises en charge par Tableau Catalog. Le contenu Tableau (tel qu’une source de données, une vue ou un classeur) qui repose sur des données cube n’affiche aucune métadonnée de cube ni aucune lignage de cube dans le Catalog.

## Non-correspondance des nombres entre le lignage et les onglets

Vous remarquerez peut-être une asymétrie de décompte des ressources entre l’outil Lignage de Tableau Catalog et les onglets de Tableau Server ou de Tableau Cloud.

L’asymétrie de décompte s’explique par le fait que les ressources sont comptabilisées différemment dans le lignages et les onglets. Par exemple, à un moment donné, Catalog ne peut comptabiliser que les ressources qui sont indexées, tandis que Tableau Server ou Tableau Cloud comptabilise toutes les ressources qui sont publiées. D’autres raisons expliquent les différences de décompte, notamment si :

- Vous disposez des autorisations « Afficher » pour la ressource.
- Une ressource est masquée.
- Tous les champs sont utilisés dans un classeur.
- Une ressource est directement ou indirectement connectée.
- Une ressource se trouve dans un espace personnel.

### Exemple de non-correspondance du nombre de classeurs

À titre d’exemple, voici comment le nombre d’onglets par rapport au nombre de lignages est déterminé pour les classeurs.

![Le nombre d’onglets de classeurs connectés est de 239, le nombre de classeurs dans Lignage est de 230](/tableau/current/fr-fr/online/fr-fr/Img/dm_count_mismatch.png)

L’onglet Classeurs connectés comptabilise les classeurs qui répondent à ces deux critères :

- Se connecte à la source de données (que des champs soient ou non utilisés dans le classeur).
- L’utilisateur dispose d’autorisations d’affichage (qu’il s’agisse d’une feuille de calcul, d’un tableau de bord ou d’une histoire).

Le lignage Tableau Catalog comptabilise les classeurs qui répondent à tous ces critères :

- A été indexé par Tableau Catalog.
- Se connecte à la source de données et utilise au moins un champ dans la source de données.
- Contient des feuilles de calcul, y compris des tableaux de bord ou des histoires qui contiennent une feuille de calcul, utilisant au moins un champ dans la source de données.

Lorsque les métadonnées sont bloquées en raison d’autorisations limitées ou que la ressource se trouve dans l’espace personnel, Catalog comptabilise tout de même le classeur. Mais au lieu de voir certaines des métadonnées sensibles, vous voyez les autorisations requises. Pour plus d’informations, consultez [Accès aux informations de lignage](https://help.tableau.com/current/online/fr-fr/dm_perms_assets.htm#lineage).

## Utiliser l’e-mail pour contacter les propriétaires

À la fin du lignage se trouvent les propriétaires. La liste des propriétaires comprend toute personne désignée comme propriétaire ou contact pour tout contenu en aval du point d’ancrage du lignage.

Vous pouvez envoyer des e-mails aux propriétaires pour les informer des modifications apportées aux données. (Pour les propriétaires de messagerie, vous devez posséder la capacité « Remplacer » pour le contenu d’ancrage du lignage.)

1. Sélectionnez Propriétaires pour voir la liste des personnes qui sont concernées par les données de ce lignage.
2. Sélectionnez les propriétaires auxquels envoyer un message.
3. Cliquez sur Envoyer un e-mail pour ouvrir la boîte de messagerie électronique.
4. Entrez l’objet et votre message dans la zone de texte, puis cliquez sur Envoyer.