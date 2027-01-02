---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8388b82368cfdd8a192a0a22beb5319adffcaeef0bc7c8f1a6f39126d4f2be86
title: Utiliser des sources de données publiées sur Tableau Public
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/public_pds.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/public_pds.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d4c193a11c78d82026bf00b8f9667425b348834179977ca535cd020cc4948a03
description: Pour créer une visualisation sur Tableau Public, la première étape consiste à vous connecter aux données que vous souhaitez visualiser
products:
  - Tableau Public
---
[Passer au contenu principal](#main-content)

# Utiliser des sources de données publiées sur Tableau Public

Pour créer une visualisation sur Tableau Public, la première étape consiste à vous connecter aux données que vous souhaitez visualiser.Vous avez la possibilité de vous connecter à un fichier, d’utiliser un connecteur de données dans le cloud ou de vous connecter à une source de données publiée.Pour plus d’informations sur la connexion aux données dans Tableau Public, consultez [Creators : se connecter à des données sur le Web](https://help.tableau.com/current/public/desktop/fr-fr/creator_connect.htm).

Si vous vous connectez à un fichier ou utilisez un connecteur, l’extrait de données et les informations de connexion sont intégrés dans votre visualisation. Pour utiliser le même fichier que la source de données pour plusieurs visualisations, vous devez charger le fichier séparément pour chaque visualisation. Une source de données publiée sépare les données de la visualisation afin que plusieurs visualisations puissent se connecter à la même source de données, et que cette source de données soit gérée comme une entité à part entière.Cela signifie que si la source de données publiée est mise à jour, ces modifications sont disponibles pour toutes les visualisations connectées.

## Créer une visualisation depuis une source de données publiée

La connexion à une source de données publiée facilite l’expérimentation sur Tableau Public.Avec une source de données publiée, vous n’avez pas à vous soucier de trouver les données appropriées et les organiser correctement pour les utiliser avec Tableau.Les sources de données publiées sont répertoriées sur le site Web de Tableau Public et sont prêtes à être consultées.

**Remarque :** vous ne pouvez pas vous connecter aux sources de données publiées depuis Tableau Public Desktop Edition.

1. Sur le site Web de Tableau Public, accédez à [Sources de données publiées](https://public.tableau.com/app/published-data-sources).Assurez-vous que vous utilisez un ordinateur de bureau pour accéder à cette page.Vous ne pouvez pas créer de visualisations sur un appareil mobile.
2. Lisez les descriptions des sources de données pour trouver celle qui vous intéresse.
3. Sous Actions pour une source de données, sélectionnez Créer une visualisation. Vous accédez directement à l’espace de travail de création Web de Tableau Public, où vous pouvez commencer à visualiser les données.

Vous pouvez également vous connecter à une source de données publiée lorsque vous créez une visualisation de toutes pièces avec la création Web de Tableau Public.Dans la boîte de dialogue Connexion aux données qui s’affiche lorsque vous créez une visualisation, sélectionnez Sur Tableau Public pour parcourir les sources de données publiées.

## Créer une source de données publiée

Pour réutiliser la même source de données dans plusieurs visualisations, créez une source de données publiée.Lorsque vous publiez une source de données sur Tableau Public, d’autres utilisateurs peuvent également créer des visualisations basées sur cette source de données.Si vous ne voyez pas cette option sur votre profil, cela signifie que vous n’êtes pas autorisé à en créer une source de données publiée.

1. Dans votre profil Tableau Public, sélectionnez Créer > Source de données.
2. Dans la boîte de dialogue Se connecter aux données, sélectionnez le fichier ou le connecteur à utiliser pour votre source de données.
3. Dans l’onglet Source de données, faites glisser les données sur l’espace de travail, puis configurez les relations ou les jointures.Pour plus d’informations sur la configuration d’une source de données, consultez [Configurer des sources de données](https://help.tableau.com/current/public/desktop/fr-fr/datasource_prepare.htm).
4. Une fois que vous avez fini de configurer vos données, sélectionnez Publier en tant que…
5. Entrez un nom pour votre source de données, puis cliquez sur Publier.
6. Ajoutez la description et la balise de la source de données.Pour la Description, entrez des informations sur le contenu de la source de données, la provenance des données ou d’autres détails.La description aide les autres utilisateurs à déterminer s’ils souhaitent utiliser la source de données.Pour Balise, entrez une seule balise qui catégorise la source de données.

Vous êtes dirigé vers l’onglet Sources de données sur votre profil.Dans la colonne Actions, vous pouvez modifier la source de données.

## Modifier ou supprimer une source de données publiée

Les sources de données que vous avez publiées sont répertoriées dans votre profil Tableau Public.Après avoir publié une source de données, vous pouvez modifier les métadonnées ou la source de données elle-même avec les options de la colonne Actions.Toutes les modifications que vous apportez à une source de données publiée sont reflétées dans toutes les visualisations connectées à la source de données.Si vous supprimez une source de données publiée et que d’autres utilisateurs ont créé des visualisations basées sur cette source de données, ces visualisations cesseront de fonctionner.

1. Dans votre profil Tableau Public, sélectionnez l’onglet **Sources de données**.
2. Dans la colonne Actions, sélectionnez le menu Plus d’actions (⋮).
3. Sélectionnez l’action à effectuer.Vous pouvez modifier la source de données, la renommer, modifier la balise de la source de données, modifier la description de la source de données et supprimer la source de données.