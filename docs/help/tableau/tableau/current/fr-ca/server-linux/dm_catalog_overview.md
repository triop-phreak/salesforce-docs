---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7b88c98a6ae4deea35b563e95eeb40e09d5fda13040e0faccaa26cbc07671d3d
title: À propos de Tableau Catalog
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/dm_catalog_overview.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/dm_catalog_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bd9596e61cf775a83f11b4d2b7b4f259bf0619344d1866f7d6162267ff4b69e9
description: Overview of Tableau Catalog for data discovery, lineage, and curation across your site.
products:
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# À propos de Tableau Catalog

> [!WARNING]
> 
> Le 14 octobre 2025, Data Cloud a été rebaptisé Data 360. Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

Le volume, les formats et l’importance des données ne cessent de se développer, ce qui génère des environnements plus complexes. Face à l’évolution rapide des données, il peut être difficile de garder la trace de ces données et de savoir comment elles sont utilisées dans des environnements aussi complexes. Dans le même temps, un plus grand nombre d’utilisateurs doivent accéder à une plus grande quantité de ces données dans un plus grand nombre d’emplacements, et les utilisateurs ont du mal à trouver les données pertinentes. Il en résulte un manque de confiance dans les données parce que les utilisateurs se demandent si la source de données est pertinente ou encore si elle est à jour.

Tableau Catalog intègre des fonctionnalités telles que le lignage, l’analyse d’impact, le dictionnaire de données, les avertissements de qualité des données et la recherche dans vos applications Tableau, vous aidant à résoudre ces problèmes différemment d’un catalogue autonome. Il se concentre à la fois sur l’informatique et sur l’utilisateur final afin que tous les utilisateurs de Tableau Server ou Tableau Cloud aient plus de visibilité et de confiance dans les données, tout en enrichissant la découverte. Tableau Catalog construit un catalogue à partir du contenu de Tableau utilisé par votre entreprise et offre ainsi les fonctionnalités complètes suivantes :

- **Analyse d’impact et lignage**.
    - Vous pouvez voir les classeurs et autres contenus du Tableau qui dépendent de colonnes ou de champs particuliers dans les tables ou les sources de données que vous gérez. Lorsque vous devez apporter des modifications à vos données, vous pouvez en aviser les auteurs Tableau concernés par courriel.
    - En tant qu’auteur de classeur, vous pouvez utiliser le lignage pour tracer les champs dont dépend votre classeur.
    - En tant qu’utilisateur, lorsque vous utilisez une visualisation Tableau, vous pouvez voir d’où proviennent les données qui ont été utilisées pour créer la vue.
- **Curation et confiance**. En tant que gestionnaire de données, vous pouvez ajouter des métadonnées utiles, comme des descriptions et des certifications, afin que les utilisateurs trouvent les données pertinentes. Vous pouvez définir des avertissements de qualité des données, afficher les détails des données dans le volet Détails des données, certifier les ressources et supprimer des ressources du catalogue.
- **Découverte des données**. Dans la création Web de Tableau Desktop ou de Tableau, vous pouvez utiliser Tableau Catalog pour rechercher des bases de données, des tables, des sources de données et des connexions virtuelles à analyser dans Tableau et vous y connecter à partir des résultats de la recherche.

Depuis la version 2019.3, Tableau Catalog est disponible comme partie intégrante de Gestion des données pour Tableau Server et Tableau Cloud. Lorsque la clé produit est active et activée, les fonctionnalités de catalogue décrites ci-dessus sont intégrées dans le produit que vous utilisez, ce qui vous permet de travailler avec les données là où vous les trouvez.

## Fonctionnement de Tableau Catalog

Tableau Catalog découvre et indexe tout le contenu Tableau sur votre site (classeurs, sources de données, feuilles, connexions virtuelles et flux) afin de recueillir des métadonnées sur le contenu. À partir des métadonnées, les actifs externes (bases de données, tables et autres objets) sont identifiés. Du fait qu’il connaît les relations entre le contenu et les ressources externes, Tableau peut afficher le lignage du contenu et des ressources externes. Tableau Catalog permet également aux utilisateurs de se connecter à des ressources externes en utilisant Tableau Server ou Tableau Cloud.

Les utilisateurs de votre site peuvent publier ou supprimer du contenu, joindre des avertissements sur la qualité des données ou des certifications, ou faire autre chose qui modifie le contenu ou ses métadonnées sur le site, et Tableau Catalog mettra à jour ses renseignements en conséquence.

Pour en savoir plus sur la façon dont vous pouvez utiliser Tableau Catalog pour soutenir la gouvernance des données dans votre entreprise, consultez [Gouvernance dans Tableau](https://help.tableau.com/current/blueprint/fr-ca/bp_governance_in_tableau.htm) dans l’Aide de Tableau Blueprint.

## Principaux termes de Tableau Catalog

- Métadonnées : informations sur les données.
- Contenu Tableau : contenu créé dans Tableau, comme les classeurs, les sources de données, les connexions virtuelles et les flux.
- Ressources externes : bases de données (incluant les fichiers de données) et tables (incluant les objets de type table) utilisés par le contenu Tableau, publiés sur Tableau Server ou Tableau Cloud.

## Licence Tableau Catalog

Tableau Catalog est concédé sous licence par le biais de Gestion des données. Pour plus d’informations sur le fonctionnement des licences Gestion des données, consultez [Obtenir une licence Gestion des données](https://help.tableau.com/current/server-linux/fr-ca/dm_license.htm).

## Activer Tableau Catalog

Une fois que Tableau Server ou Tableau Cloud est sous licence avec les fonctionnalités de Gestion des données, vous pouvez activer Tableau Catalog en effectuant l’une des tâches suivantes :

- **Pour Tableau Cloud**, aucune action n’est requise, à moins que votre site n’ait été mis à niveau depuis la version Standard. Tableau Catalog est activé par défaut, configuré pour utiliser les autorisations dérivées et prêt à l’emploi. Si votre site a été mis à niveau à partir de la version Standard, un administrateur de site doit d’abord activer Catalog. Pour plus d’informations, consultez [Activer Tableau Catalog](https://help.tableau.com/current/server-linux/fr-ca/dm_catalog_enable.htm). Pour plus d’informations sur les autorisations dérivées, consultez la rubrique [Autorisations pour les métadonnées](https://help.tableau.com/current/server-linux/fr-ca/dm_perms_assets.htm#perms).
- **Pour Tableau Server**, l’administrateur de serveur doit d’abord activer l’API de métadonnées Tableau en utilisant la commande `tsm maintenance metadata-services`. Pour plus d’informations, consultez [Activer Tableau Catalog](https://help.tableau.com/current/server-linux/fr-ca/dm_catalog_enable.htm).
    
    Une fois l’API de métadonnées activée, Tableau Catalog est activé par défaut, configuré pour utiliser les autorisations dérivées et prêt à l’emploi. Pour plus d’informations sur les autorisations dérivées, consultez la rubrique [Autorisations pour les métadonnées](https://help.tableau.com/current/server-linux/fr-ca/dm_perms_assets.htm#perms).

## Caractéristiques et fonctionnalités

Pour en savoir plus sur les fonctionnalités que vous pouvez utiliser avec Tableau Catalog, consultez les articles d’aide suivants :

### Découverte des données

- Dans le volet Connexion de Tableau Desktop, sous Recherche de données, sélectionnez Tableau Server pour vous [connecter aux données en utilisant Tableau Server ou Tableau Cloud](https://help.tableau.com/current/pro/desktop/fr-ca/examples_tableauserver.htm). Lorsque Tableau Catalog est activé, en plus de rechercher des sources de données publiées auxquelles vous connecter, vous pouvez maintenant rechercher des bases de données, des tables et des objets spécifiques utilisées par les sources de données et les classeurs publiés sur votre Tableau Server ou sur votre site Tableau Cloud, et vous y connecter.
- La [Recherche](https://help.tableau.com/current/pro/desktop/fr-ca/search.htm) est étendue de manière à inclure les résultats basés sur les colonnes, les bases de données, les tables et les objets lorsque Tableau Catalog est activé.
- Si vous créez sur le Web, en plus des sources de données publiées, vous pouvez également [vous connecter à des bases de données et des tables](https://help.tableau.com/current/pro/desktop/fr-ca/getstarted_web_authoring.htm#tableau-catalog-users-create-workbooks-from-external-assets).
- Si vous utilisez Tableau Prep sur le Web, vous pouvez [créer de nouveaux flux basés sur des actifs externes](https://help.tableau.com/current/prep/fr-ca/prep_startflow.htm#start-a-new-flow), tels que des bases de données et des tables.
- Si vous [vous connectez à Salesforce Data Cloud](https://help.tableau.com/current/pro/desktop/fr-ca/examples_data_cloud.htm), vous constaterez la prise en charge des objets Data Cloud natifs intégrés à Tableau Catalog. Les objets Data Lake (DLO), les objets de modèle de données (DMO) et les informations calculées apparaissent de manière distincte dans les pages de recherche, de connexion et de traçage, ce qui simplifie leur découverte, leur connexion et leur réutilisation.

### Curation et confiance

- [Certifiez vos ressources de données](https://help.tableau.com/current/server/fr-ca/datasource_certified.htm) pour aider les utilisateurs à trouver des données fiables et recommandées.
- Définissez des [avertissements de qualité des données](https://help.tableau.com/current/server/fr-ca/dm_dqw.htm) pour alerter les utilisateurs en cas de problèmes de qualité des données, par exemple des données périmées ou obsolètes.
- Ajouter des [étiquettes de sensibilité](https://help.tableau.com/current/server/fr-ca/dm_labels_sensitivity.htm) pour avertir les utilisateurs quant aux données qui doivent être traitées avec précaution.
- Ajouter des[étiquettes personnalisées](https://help.tableau.com/current/server/fr-ca/dm_labels_custom_categories.htm) pour classer les données de manière à répondre aux besoins de votre organisation
- [Gérer les étiquettes de données](https://help.tableau.com/current/server/fr-ca/dm_labels_manage.htm) pour étendre les noms d’étiquettes et les catégories disponibles pour les utilisateurs.
- Catégorisez les éléments sur Tableau Server et Tableau Cloud à l’aide de [balises](https://help.tableau.com/current/pro/desktop/fr-ca/tags.htm) pour aider les utilisateurs à filtrer les ressources externes.
- Apprenez à mieux comprendre les visualisations publiées en utilisant l’onglet [Détails des données](https://help.tableau.com/current/pro/desktop/fr-ca/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information) pour voir les informations sur les données utilisées.
- [Ajoutez des descriptions](https://help.tableau.com/current/pro/desktop/fr-ca/qs_content_page.htm#add-or-edit-descriptions) aux bases de données, aux tables et aux colonnes pour aider les utilisateurs à trouver les données qu’ils recherchent.

### Analyse de lignage et d’impact

- Utilisez le [lignage](https://help.tableau.com/current/server/fr-ca/dm_lineage.htm) pour suivre la trace de la source de vos données, analyser l’impact des modifications apportées à vos données et identifier les utilisateurs susceptibles d’être affectés.
- [Envoyez un courriel aux propriétaires](https://help.tableau.com/current/server/fr-ca/dm_lineage.htm#email) d’un classeur, d’une source de données, d’un flux au sujet des mises à jour relatives aux données. Faites de même avec les contacts de base de données, de table ou d’objet.

### Ressources développeurs

Vous pouvez utiliser les méthodes de métadonnées dans l’API REST de Tableau pour mettre à jour certaines métadonnées de manière programmatique. Pour plus d’informations sur les méthodes de métadonnées, consultez [Méthodes de métadonnées](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref_metadata.htm) dans l’API REST de Tableau Server.

Outre l’API REST, vous pouvez utiliser l’[API de métadonnées Tableau](https://help.tableau.com/current/api/metadata_api/fr-ca/index.html) pour interroger de manière programmatique les métadonnées et l’information associée au contenu publié sur Tableau Server ou Tableau Cloud. L’API de métadonnées est rapide et flexible et est idéale lorsque vous cherchez à obtenir des informations spécifiques sur la relation entre les métadonnées et leurs structures. Explorez et testez les requêtes par rapport à l’API de métadonnées à l’aide d’un outil interactif intégré dans le navigateur ([GraphiQL](https://help.tableau.com/current/api/metadata_api/fr-ca/docs/meta_api_start.html#explore-the-metadata-api-schema-using-graphiql)).

(Remarque : Tableau Cloud nécessite Gestion des données pour accéder à l’API de métadonnées et à GraphiQL, contrairement à Tableau Server. Cette exigence existe depuis la version d’octobre 2026 de Tableau Cloud. Si vous utilisiez l’API de métadonnées sans Gestion des données à ce moment-là, vous pourrez continuer à le faire jusqu’en juin 2027.)