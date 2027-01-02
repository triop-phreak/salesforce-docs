---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 47681a831c7fca699c803d998ecde025416cc35dd1827d8092d88a3332f2d732
title: Utiliser des sources de données publiées sur Tableau Public
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/public_pds.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/public_pds.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c3b6496bb5203ff1ebbc32c278adfc31afb58f6ac7d9cac7f1f66ab1dcf550e6
description: Pour créer une visualisation sur Tableau Public, la première étape consiste à vous connecter aux données que vous souhaitez visualiser
products:
  - Tableau Public
---
[Passer au contenu principal](#main-content)

# Utiliser des sources de données publiées sur Tableau Public

Pour créer une visualisation sur Tableau Public, la première étape consiste à vous connecter aux données que vous souhaitez visualiser. Vous avez la possibilité de vous connecter à un fichier, d’utiliser un connecteur de données dans le nuage ou de vous connecter à une source de données publiée. Pour plus d’informations sur la connexion aux données sur Tableau Public, consultez [Creators : se connecter à des données sur le Web](https://help.tableau.com/current/public/desktop/fr-ca/creator_connect.htm).

Si vous vous connectez à un fichier ou si vous utilisez un connecteur, l’extrait de données et les informations de connexion sont intégrés à votre visualisation. Pour utiliser le même fichier comme source de données pour plusieurs visualisations, vous devez téléverser le fichier séparément pour chaque visualisation. Une source de données publiée sépare les données de la visualisation, ce qui permet à plusieurs visualisations de se connecter à la même source de données, laquelle est gérée comme une entité distincte. Autrement dit, si la source de données publiée est actualisée, ces modifications sont disponibles pour toutes les visualisations connectées.

## Créer une visualisation avec une source de données publiée

La connexion à une source de données publiée facilite l’expérimentation sur Tableau Public. Avec une source de données publiée, vous n’avez pas à vous préoccuper de la recherche de données adéquates ni de leur mise en forme pour Tableau. Les sources de données publiées sont répertoriées sur le site Web de Tableau Public et prêtes à être utilisées.

**Remarque :** Vous ne pouvez pas vous connecter aux sources de données publiées depuis Tableau Public Desktop Edition.

1. Sur le site Web de Tableau Public, accédez à [Sources de données publiées](https://public.tableau.com/app/published-data-sources). Assurez-vous d’utiliser un ordinateur de bureau pour accéder à cette page. Vous ne pouvez pas créer de visualisations sur un appareil mobile.
2. Lisez les descriptions des sources de données afin de sélectionner celle qui vous paraît pertinente.
3. Sous Actions pour une source de données, sélectionnez Créer une visualisation. Vous accédez directement à l’espace de travail de création Web de Tableau Public, où vous pouvez commencer à visualiser les données.

Vous pouvez également vous connecter à une source de données publiée lorsque vous créez une nouvelle visualisation avec la création Web de Tableau Public. Dans la boîte de dialogue « Se connecter aux données » qui apparaît lorsque vous créez une visualisation, sélectionnez « Sur Tableau Public » pour parcourir les sources de données publiées.

## Créer une source de données publiée

Pour réutiliser la même source de données dans plusieurs visualisations, créez une source de données publiée. Lorsque vous publiez une source de données sur Tableau Public, d’autres utilisateurs peuvent également créer des visualisations basées sur cette source de données. Si l’option permettant de créer une source de données publiée n’apparaît pas dans votre profil, vous n’avez pas l’autorisation d’en créer une.

1. Sur votre profil Tableau Public, sélectionnez Créer > Source de données.
2. Dans la boîte de dialogue Se connecter aux données, sélectionnez le fichier ou le connecteur à utiliser pour votre source de données.
3. Dans l’onglet Source de données, faites glisser les données vers l’espace de travail, puis configurez les relations ou les jointures. Pour plus d’informations sur la configuration d’une source de données, consultez [Configurer des sources de données](https://help.tableau.com/current/public/desktop/fr-ca/datasource_prepare.htm).
4. Lorsque vous avez terminé de configurer vos données, sélectionnez Publier en tant que…
5. Entrez un nom pour votre source de données, puis sélectionnez Publier.
6. Ajoutez la description et la balise correspondant à la source de données. Dans le champ Description, entrez des informations sur le contenu de la source de données, la provenance des données ou d’autres détails pertinents. La description aide les autres utilisateurs à déterminer s’ils souhaitent utiliser la source de données. Dans le champ Balise, entrez une seule balise pour catégoriser la source de données.

Vous êtes redirigé vers l’onglet Sources de données de votre profil. Dans la colonne Actions, vous pouvez modifier la source de données.

## Modifier ou supprimer une source de données publiée

Les sources de données que vous avez publiées sont répertoriées dans votre profil Tableau Public. Après avoir publié une source de données, vous pouvez modifier ses métadonnées ou la source de données elle-même à l’aide des options de la colonne Actions. Toute modification apportée à une source de données publiée sera répercutée dans toutes les visualisations qui y sont connectées. Si vous supprimez une source de données publiée et que d’autres utilisateurs ont créé des visualisations basées sur cette source de données, ces visualisations cesseront de fonctionner.

1. Sur votre profil Tableau Public, sélectionnez l’onglet **Sources de données**.
2. Dans la colonne Actions, sélectionnez le menu Plus d’actions (⋮).
3. Sélectionnez l’action à effectuer. Vous pouvez modifier la source de données, la renommer, modifier sa balise ou sa description et la supprimer.