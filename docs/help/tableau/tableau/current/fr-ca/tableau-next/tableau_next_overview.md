---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 42fae56af752256ce2e33dac8bb5ca14eae971e0cb68c8b0dd98609b22720dc6
title: Présentation de Tableau Next
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/tableau-next/tableau_next_overview.md
canonical_url: https://help.tableau.com/current/tableau-next/fr-ca/tableau_next_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 875ad470b01466dbccab70913a17e4642de119cdede39e75b25558c9ae19a2b1
description: Overview of Tableau Next, workspaces, and analytic assets.
products:
  - Tableau Next
---
[Passer au contenu principal](#main-content)

# Présentation de Tableau Next

> [!WARNING]
> 
> Le 14 octobre 2025, Data Cloud a été rebaptisé Data 360. Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

Tableau Next est une plateforme analytique flexible, axée sur les API, avec une couche de données unifiée, une sémantique fiable, et une intégration entre Salesforce et Agentforce. Vous vous demandez comment Tableau Next s’intègre à Tableau? Découvrez [Produits et fonctionnalités de Tableau](https://help.tableau.com/current/tableau-next/fr-ca/tableau_next_tableau_product_overview.htm).

**Conseil :** Pour plus d’informations au sujet de Tableau Next, consultez la [documentation](https://help.salesforce.com/s/articleView?id=analytics.tua.htm&type=5) dans le Centre d’aide de Salesforce.

Dans Tableau Next, les[espaces de travail](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace.htm&type=5) servent d’unités pour organiser les [ressources](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_asset.htm&type=5). Les actifs sont les « éléments » utilisés en analytique, commençant par les données, enrichis par une couche sémantique, analysés via des visualisations et des métriques, puis présentés dans des tableaux de bord.

Types d’actifs, lieux de création et de stockage :

- **[Les données](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm&type=5)** correspondent toujours à un objet Data 360 : un DMO, un DLO, un CIO ou un CSV stocké en tant que DLO. Pour plus d’informations, consultez [Termes et concepts de données essentiels](https://help.tableau.com/current/tableau-next/fr-ca/tableau_next_sf_datacloud_terms.htm#data-terms-essentials).
- Les **[modèles sémantiques](https://help.salesforce.com/s/articleView?id=analytics.semantics.htm&type=5)** peuvent être créés dans Data 360 ou Tableau Next. Ils sont créés à l’aide du Semantic Model Builder.
- Les **[métriques](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)** sont créées à partir d’un modèle sémantique, dans Data 360 ou dans Tableau Next.
- Les **[visualisations](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm&type=5)** sont créées dans Tableau Next. Les visualisations sont créées avec le générateur de visualisations.
- Les **[tableaux de bord](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm&type=5)** sont créés dans Tableau Next. Les tableaux de bord sont créés avec le générateur de tableaux de bord.

![](/tableau/current/fr-ca/tableau-next/fr-ca/Img/tab_next_data.png)

Une analyse n’est utile que lorsqu’elle est vue et mise en action. [Le partage et l’intégration](https://help.salesforce.com/s/articleView?id=analytics.tua_embed.htm&type=5) des ressources Tableau Next s’effectuent dans le flux de travail, y compris dans [Slack](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_slack_share.htm). Avec la version native d’[Agentforce](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_questions.htm&type=5), un agent facilite la création et l’utilisation de vos analyses en un clic.

## Des espaces de travail pour organiser, créer et partager vos actifs analytiques

Les espaces de travail peuvent contenir ces actifs directement ou inclure des références vers un actif. Les ressources peuvent être hébergés dans l’espace de travail lui-même, dans un autre espace de travail, ou dans Data 360. Une référence à un actif est un lien vers un actif situé en dehors de l’espace de travail. La liste d’actifs d’un espace de travail représente l’ensemble des éléments pouvant être combinés pour une analyse.

![un espace de travail affichant les différents types d’actifs](/tableau/current/fr-ca/tableau-next/fr-ca/Img/tableau_next_workspace.png)

En règle générale, créez un nouvel espace de travail pour chaque projet distinct nécessitant sa propre collection d’actifs. Si les mêmes actifs sont nécessaires pour des analyses connexes, le même espace de travail peut être utilisé. Lorsque la question d’analyse est différente, même si certains actifs identiques peuvent être pertinents, il peut être utile de créer un nouvel espace de travail.

Les actifs doivent résider dans un seul espace de travail. Ils peuvent être utilisés dans plusieurs espaces de travail en ajoutant une référence à un actif existant. Lorsqu’un actif est ajouté comme référence, il n’est pas copié dans l’autre espace de travail, mais est simplement mis en signet pour y accéder facilement.

## Types d’actifs dans les espaces de travail

**Les données** peuvent être stockées dans Data 360 ou être externes tout en étant référencées par un objet Data 360. Un espace de travail Tableau Next contient simplement les informations de connexion aux données.

- Tableau Next peut se connecter aux DMO (objets de modèle de données), aux DLO (objets de lac de données) et aux CIO (objets de connaissances calculées) depuis Data 360.
- Un fichier CSV peut être connecté à un espace de travail Tableau Next, et ses données peuvent être téléversées et stockées dans Data 360 en tant que DLO.

Pour une analyse plus approfondie des données dans le contexte de Tableau et Tableau Next, consultez [Termes et concepts de données essentiels](https://help.tableau.com/current/tableau-next/fr-ca/tableau_next_sf_datacloud_terms.htm#data-terms-essentials).

**Les modèles sémantiques** forment la couche sémantique et comprennent un modèle de données (DMO à utiliser et relations entre eux) et des définitions métier sur les données (noms de champs, agrégations, calculs, etc). Fondamentalement, la sémantique donne du sens en fournissant un contexte aux données brutes. Les modèles sémantiques sont créés à l’aide du générateur de modèles sémantiques, présent dans Tableau Next et Data 360. Tableau Semantics est le moteur des modèles sémantiques et contrôle les requêtes nécessaires pour l’analytique.

Pour un examen détaillé des modèles sémantiques dans le contexte de Tableau et Tableau Next, consultez [Fondamentaux de la sémantique des données](https://help.tableau.com/current/tableau-next/fr-ca/tableau_next_sf_datacloud_terms.htm#semantics-essentials).

Les **métriques** sont basées sur des modèles sémantiques dans Tableau Next ou dans [Data 360](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm&type=5), et permettent d’optimiser le suivi des modifications apportées à une mesure dans le temps. Les métriques peuvent être regroupées et filtrées selon différentes dimensions. À la différence des visualisations, les métriques présentent un format uniforme et des connaissances instantanées sur les principales tendances des données.

**Les visualisations** sont des unités d’analyse. Une visualisation est un graphique ou un diagramme unique, créé à l’aide d’un générateur de visualisation par glisser-déposer. Par exemple, il peut s’agir de graphiques à barres, de graphiques en courbes ou de nuages de points.

**Les tableaux de bord** peuvent contenir des métriques de Tableau Next ou de Data 360, des visualisations de Tableau Next et des widgets spécifiques aux tableaux de bord, comme du texte, des filtres et des boutons. Les tableaux de bord intègrent également des actions pilotées par des flux Salesforce. Comme le tableau de bord permet une mise en forme et plus de contexte qu’une visualisation, la plupart des analyses destinées aux utilisateurs métier doivent être présentées sous forme de tableaux de bord plutôt que de visualisations.

## Travailler avec Tableau Next

### Accédez à vos données et votre sémantique où que vous soyez

Alors que [Tableau Next et Tableau](https://help.tableau.com/current/online/fr-ca/tableau_next_tableau_product_overview.htm) renforcent leurs intégrations, nous ajoutons la possibilité d’effectuer des analyses où vous le souhaitez, peu importe où vos données sont hébergées.

Quel est l’intérêt d’avoir des données ici et de les analyser ailleurs? Vous souhaitez peut-être effectuer une analyse dans un environnement différent de celui où sont hébergées vos données, et ce pour un certain nombre de raisons :

- Vous souhaitez travailler dans un environnement plus familier.
- Vous devez utiliser les fonctionnalités disponibles uniquement dans une plateforme spécifique.
- Vous souhaitez effectuer l’analyse là où se trouvent vos consommateurs.

### Interopérabilité

Tableau Cloud, Tableau Server et Tableau Desktop disposent d’un [connecteur Sémantique Tableau](https://help.tableau.com/current/pro/desktop/fr-ca/examples_tableau_semantics.htm) pour accéder aux modèles sémantiques de Tableau Sémantique et les utiliser.

Tableau Next permet de créer un [modèle sémantique à partir d’une source de données publiée (PDS)](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_from_pds.htm&type=5) sur un site Tableau Cloud.

- **Remarque** : pour créer un modèle sémantique à partir d’une source de données publiée, un lien doit exister entre l’utilisateur Salesforce et un utilisateur Tableau Cloud. Pour plus d’informations, consultez [Configurer la confiance entre Salesforce et Tableau](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_pds_trust.htm&type=5) dans l’aide de Salesforce.

### Agentforce for Analytics

Agentforce fait partie intégrante de Tableau Next. Avec [Agentforce Tableau](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa.htm&type=5), Data Pro, Concierge et Inspector vous permettent de transformer plus rapidement les données en connaissances.

### Configuration de Tableau Next pour l’administrateur de site

Tableau Next est profondément intégré à Data 360. L’intégration des analystes et des utilisateurs d’analytique à Tableau Next implique plusieurs étapes :

1. Configurer Data 360 pour Tableau Next
2. Configurer Sémantique Tableau
3. Créer l’administrateur Tableau Next
4. Activer Tableau Next
5. Attribuer à un utilisateur l’ensemble d’autorisations Tableau Next

Pour plus d’informations, consultez [Admin : Configurer Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin.htm&type=5) dans l’Aide de Tableau Next ou le [Guide de configuration de Tableau Next](https://help.tableau.com/current/tableau-next/fr-ca/tableau_next_setup_guide.htm) dans l’Aide de Tableau.