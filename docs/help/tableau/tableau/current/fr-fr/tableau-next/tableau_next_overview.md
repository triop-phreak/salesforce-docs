---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8be1877c0b95b9a294abd7677deffe0479228878e9d6447d9f0a9c7f21486c63
title: Présentation de Tableau Next
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/tableau-next/tableau_next_overview.md
canonical_url: https://help.tableau.com/current/tableau-next/fr-fr/tableau_next_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5685ab82ee08ca30d60fcefe0f04ee89ce9a7af26cded7d1b66ba35a02e3074f
description: Overview of Tableau Next, workspaces, and analytic assets.
products:
  - Tableau Next
---
[Passer au contenu principal](#main-content)

# Présentation de Tableau Next

> [!WARNING]
> 
> Depuis le 14 octobre 2025, Data Cloud a été rebaptisé « Data 360 ». Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

Tableau Next est une plate-forme d’analytique flexible, axée sur les API, conçue avec une couche de données unifiée et une sémantique de confiance, et intégrant Salesforce avec Agentforce. Vous êtes curieux de savoir comment Tableau Next s’intègre avec Tableau ? Découvrez les [Produits et fonctionnalités Tableau](https://help.tableau.com/current/tableau-next/fr-fr/tableau_next_tableau_product_overview.htm).

**Conseil :** pour plus de détails sur Tableau Next, consultez la [Documentation de Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua.htm&type=5) dans le Centre d’aide de Salesforce.

Tableau Next est structuré autour du concept des [espaces de travail](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace.htm&type=5) en tant qu’unités organisationnelles pour les [ressources](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_asset.htm&type=5). Les ressources sont les « éléments » utilisés dans l’analytique, en commençant par les données, qui sont enrichies à l’aide de la sémantique, puis analysées avec des visualisations et des métriques, et enfin présentées dans des tableaux de bord.

Types de ressources, ainsi que leur emplacement de création et d’enregistrement :

- Les **[données](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm&type=5)** sont toujours un objet Data 360 : un objet modèle de données (DMO), un objet lac de données (DLO), un objet de connaissance calculée (CIO) ou un fichier CSV stocké en tant que DLO. Pour plus d’informations, consultez [Termes et concepts essentiels relatifs aux données](https://help.tableau.com/current/tableau-next/fr-fr/tableau_next_sf_datacloud_terms.htm#data-terms-essentials).
- Les **[modèles sémantiques](https://help.salesforce.com/s/articleView?id=analytics.semantics.htm&type=5)** peuvent être créés dans Data 360 ou Tableau Next. Ils sont créés à l’aide du Générateur de modèle sémantique.
- Les **[métriques](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)** sont créées à partir d’un modèle sémantique, soit dans Data 360, soit dans Tableau Next.
- Les **[visualisations](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm&type=5)** sont créées dans Tableau Next. Les visualisations sont créées à l’aide du Générateur de visualisation.
- Les **[tableaux de bord](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm&type=5)** sont créés dans Tableau Next. Les tableaux de bord sont créés à l’aide du Générateur de tableau de bord.

![](/tableau/current/fr-fr/tableau-next/fr-fr/Img/tab_next_data.png)

Une analyse n’est utile que si elle est consultée et mise en œuvre. [Le partage et l’intégration](https://help.salesforce.com/s/articleView?id=analytics.tua_embed.htm&type=5) des ressources Tableau Next ont lieu dans le flux de travail, y compris dans [Slack](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_slack_share.htm&type=5). Et grâce à l’intégration d’[Agentforce](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_questions.htm&type=5), vous avez à portée de main un agent qui vous aide à créer ou à utiliser des analyses.

## Des espaces de travail pour organiser, créer et partager vos ressources analytiques

Les espaces de travail peuvent contenir ces ressources directement ou des références à une ressource. Les ressources peuvent se trouver dans l’espace de travail lui-même, dans un autre espace de travail ou dans Data 360. Une référence à une ressource est un lien vers une ressource située en dehors de l’espace de travail. La liste des ressources dans un espace de travail est une liste d’éléments pouvant être utilisés ensemble pour une analyse.

![un espace de travail affichant les différents types de ressources](/tableau/current/fr-fr/tableau-next/fr-fr/Img/tableau_next_workspace.png)

En règle générale, créez un nouvel espace de travail chaque fois que vous travaillez sur un projet discret qui a besoin de sa propre collection de ressources. Si les mêmes ressources sont nécessaires pour une analyse associée, vous pouvez utiliser le même espace de travail. Lorsque la question d’analyse est différente, même si certaines des mêmes ressources peuvent être pertinentes, il peut être utile de créer un espace de travail différent.

Les ressources doivent résider dans un seul espace de travail. Vous pouvez les utiliser dans plusieurs espaces de travail en ajoutant une référence à une ressource existante. La ressource n’est pas copiée dans l’autre espace de travail lorsqu’elle est ajoutée en tant que référence. Elle y est simplement mise en favori pour en faciliter l’accès.

## Types de ressources dans les espaces de travail

Les **données** peuvent se trouver dans Data 360 ou être externes et référencées par un objet Data 360. Un espace de travail Tableau Next contient simplement les informations de connexion aux données.

- Tableau Next peut se connecter aux DMO (objets modèle de données), aux DLO (objets lac de données) et aux CIO (objets connaissance calculée) depuis Data 360.
- Un fichier CSV peut être connecté à un espace de travail Tableau Next et les données peuvent être téléchargées et stockées dans Data 360 sous forme de DLO.

Pour une analyse plus approfondie des données dans le contexte de Tableau et Tableau Next, consultez [Termes et concepts essentiels relatifs aux données](https://help.tableau.com/current/tableau-next/fr-fr/tableau_next_sf_datacloud_terms.htm#data-terms-essentials).

Les **modèles sémantiques** forment la couche sémantique et se composent d’un modèle de données (DMO à utiliser et comment ils sont reliés les uns aux autres) et de définitions métier sur les données (noms de champs, agrégations, calculs, etc.). À la base, la sémantique ajoute du sens en fournissant un contexte aux données brutes. Les modèles sémantiques sont créés à l’aide du Générateur de modèle sémantique, qui est disponible dans Tableau Next et Data 360. La technologie qui alimente les modèles sémantiques est la Sémantique Tableau, qui contrôle également les requêtes nécessaires à l’analytique.

Pour un examen approfondi des modèles sémantiques dans le contexte de Tableau et Tableau Next, consultez [Fondamentaux de la sémantique des données](https://help.tableau.com/current/tableau-next/fr-fr/tableau_next_sf_datacloud_terms.htm#semantics-essentials).

Les **métriques** sont basées sur des modèles sémantiques dans Tableau Next ou [Data Cloud](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm&type=5) et constituent un moyen rationalisé de suivre les modifications apportées à une mesure au fil du temps. Les métriques peuvent être regroupées et filtrées selon différentes dimensions. À la différence des visualisations, les métriques ont un format cohérent afin de fournir des insights immédiats sur les principales tendances des données.

Les **visualisations** sont les unités d’analyse. Une visualisation est un graphique ou un diagramme unique créé à l’aide du Générateur de visualisation par glisser-déposer. Par exemple, il peut s’agir de graphiques à barres, de graphiques en courbes ou de nuages de points.

Les **tableaux de bord** peuvent contenir des métriques de Tableau Next ou de Data 360, des visualisations de Tableau Next et des widgets spécifiques aux tableaux de bord, tels que du texte, des filtres et des boutons. Les tableaux de bord peuvent également intégrer des actions pilotées par Salesforce Flows. Étant donné qu’il est possible de mettre en forme un tableau de bord et d’ajouter davantage de contexte qu’avec une visualisation, la plupart des analyses consommées par les utilisateurs métier devraient être des tableaux de bord plutôt que des visualisations.

## Utilisation de Tableau Next

### Vos données et votre sémantique là où vous êtes

À mesure que [Tableau Next et Tableau](https://help.tableau.com/current/online/fr-fr/tableau_next_tableau_product_overview.htm) développent des intégrations plus complexes, nous ajoutons la possibilité d’effectuer des analyses où vous le souhaitez, quel que soit l’emplacement où résident vos données.

Pourquoi avoir des données à un endroit et souhaiter effectuer une analyse à un autre ? Vous souhaiter peut-être effectuer une analyse dans un environnement différent de celui où résident vos données, et ce pour plusieurs raisons :

- Vous souhaitez travailler dans un environnement plus familier.
- Vous devez utiliser des fonctionnalités disponibles uniquement sur une plate-forme spécifique.
- Vous voulez effectuer l’analyse là où se trouvent vos consommateurs.

### Interopérabilité

Tableau Cloud, Tableau Server et Tableau Desktop disposent d’un [connecteur Sémantique Tableau](https://help.tableau.com/current/pro/desktop/fr-fr/examples_tableau_semantics.htm) pour accéder aux modèles sémantiques issus de Sémantique Tableau et les utiliser.

Tableau Next a la capacité de créer un [modèle sémantique à partir d’une source de données publiée (PDS)](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_from_pds.htm&type=5) dans un site Tableau Cloud.

- **Remarque** : pour créer un modèle sémantique à partir d’une source de données publiée, il doit y avoir un lien entre l’utilisateur Salesforce et un utilisateur de Tableau Cloud. Voir [Configurer Trust entre Salesforce et Tableau](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_pds_trust.htm&type=5) dans l’aide de Salesforce pour plus d’informations.

### Agentforce for Analytics

Agentforce fait partie intégrante de Tableau Next. Avec [Agentforce Tableau](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa.htm&type=5), vous pouvez transformer les données en insights plus rapidement avec Data Pro, Concierge et Inspector.

### Configuration de Tableau Next pour l’administrateur de site

Tableau Next est profondément intégré à Data 360. L’intégration des analystes et des consommateurs d’analytique dans Tableau Next implique plusieurs étapes :

1. Configurer Data 360 pour Tableau Next
2. Configurer Sémantique Tableau
3. Créer l’administrateur Tableau Next
4. Activer Tableau Next
5. Attribuer l’ensemble d’autorisations Tableau Next à l’utilisateur

Pour plus d’informations, consultez [Administrateur : Configuration de Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin.htm&type=5) dans l’aide de Tableau Next ou le [Guide de configuration de Tableau Next](https://help.tableau.com/current/tableau-next/fr-fr/tableau_next_setup_guide.htm) dans l’aide de Tableau.