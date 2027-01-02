---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e35e610e82584b51fea52ae27a2e7d55e0ee7e0f1a7efe3b351647fa907ad8d4
title: Tableau Agent dans les tableaux de bord
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/dashboard_narratives_overview.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/dashboard_narratives_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 72ee26c269e1bfabf97ad62b8b818d5e98ad70521c1faf19de5bb33860e6b55e
description: Create AI-generated dashboard narratives and insights with Tableau Agent (beta).
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Tableau Agent dans les tableaux de bord

**Remarque** : Tableau Agent dans les tableaux de bord est disponible dans Tableau Server 2026.3 et les versions ultérieures.Si vous vous connectez à votre fournisseur de GML à l’aide d’une passerelle personnalisée avec authentification OAuth, Tableau Agent dans les tableaux de bord n’est pas pris en charge.Pour utiliser Tableau Agent dans les tableaux de bord avec Tableau Server, vous devez utiliser la version bêta.Pour plus d’informations, consultez [Activer l’IA dans votre site Tableau Server](https://help.tableau.com/current/server/fr-ca/sites_gai_server.htm).

En tant qu’analyste de données, vous travaillez d’arrache-pied pour concevoir des tableaux de bord permettant aux utilisateurs métier de trouver rapidement des connaissances sur les données afin d’intervenir là où ça compte.Cependant, il faut du temps à ces utilisateurs pour trouver les bonnes connaissances, parcourir le tableau de bord afin d’identifier les données prioritaires, ou même savoir si ce tableau de bord leur est destiné.

De plus, ils pourraient avoir des questions ou vouloir approfondir leur analyse pour mieux comprendre certains points de données.Cela peut entraîner du travail supplémentaire pour vous, en tant qu’auteur.

Découvrez Tableau Agent dans les tableaux de bord, un assistant d’IA destiné aux utilisateurs de vos tableaux de bord.Tableau Agent peut fournir une vue d’ensemble des données d’un tableau de bord et obtenir rapidement des connaissances pertinentes d’un simple clic.Les utilisateurs peuvent également poser des questions approfondies sur les données sous-jacentes en saisissant simplement leur question en langage naturel dans une zone de texte.

Tableau Agent ne peut pas vous aider à créer un tableau de bord.Par contre, il peut fournir un bref résumé du tableau de bord, présenter des connaissances pour chaque graphique et répondre à des questions avec du texte et des tables.

![Tableau de bord Tableau avec le volet Tableau Agent ouvert, affichant une vue d’ensemble, des connaissances et des réponses aux questions.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tab_gai_dashboard_all_264.1.png)

## Ce qui est inclus

Tableau Agent dans les tableaux de bord comprend trois fonctionnalités :

- Vue d’ensemble du tableau de bord
- Connaissances du tableau de bord
- Q et R de tableau de bord

Toutes ces fonctionnalités sont conçues dans le respect de la sécurité et se conforment rigoureusement à l’ensemble de vos autorisations, contrôles d’accès et règles de sécurité au niveau des lignes existants dans Tableau.Les utilisateurs pourront uniquement accéder aux données que vous souhaitez leur permettre de consulter.Pour utiliser pleinement toutes ces fonctionnalités, les utilisateurs doivent disposer des autorisations Accès à l’IA et Requête de données complètes.Pour plus d’informations, consultez [Conditions préalables](#Prerequisites).

### Vue d’ensemble du tableau de bord

_Prise en charge dans Tableau Cloud (avec Tableau Cloud+ ou Tableau+) et Tableau Server, version 2026.3 et versions ultérieures (avec Tableau Server+)_

La fonctionnalité Vue d’ensemble du tableau de bord analyse les visualisations d’un tableau de bord et génère une synthèse qui permet à l’utilisateur Viewer de comprendre en quoi consiste le tableau de bord.Cela aide les utilisateurs finaux du tableau de bord à en comprendre le contexte, à se familiariser rapidement avec son contenu et à déterminer s’il répond à leurs besoins.

En tant qu’auteur de tableau de bord, vous pouvez activer ou désactiver cette fonctionnalité pour chaque tableau de bord.L’option de configuration des fonctionnalités de Tableau Agent dans les tableaux de bord est disponible dans Tableau Desktop, et sur le Web dans Tableau Cloud et Tableau Server.

![Tableau de bord Tableau avec Tableau Agent ouvert, affichant un résumé du tableau de bord.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tab_gai_dashboard_overview_264.1.png)

### Connaissances du tableau de bord

_Prise en charge dans Tableau Cloud (avec Tableau Cloud+ ou Tableau+) et Tableau Server, version 2026.3 et versions ultérieures (avec Tableau Server+)_

La fonctionnalité Connaissances du tableau de bord crée un ensemble de synthèses des connaissances basé sur les visualisations du tableau de bord.Les connaissances générées n’utilisent ni n’incluent aucun champ inutilisé de votre source de données.Grâce à la fonctionnalité Connaissances du tableau de bord, les utilisateurs de tableaux de bord peuvent rapidement se concentrer sur les connaissances les plus pertinentes, une visualisation à la fois.

En tant qu’auteur de tableau de bord, vous pouvez activer ou désactiver les narratifs de tableau de bord pour les utilisateurs finaux, et ce spécifiquement pour chaque tableau de bord.Vous pouvez également configurer le narratif de tableau de bord de manière à inclure ou à exclure certaines feuilles de calcul, ou à vous concentrer uniquement sur certains types de connaissances.

L’option de configuration des fonctionnalités de Tableau Agent dans les tableaux de bord est disponible dans Tableau Desktop, et sur le Web dans Tableau Cloud et Tableau Server.

![Tableau de bord Tableau avec Tableau Agent ouvert, affichant des connaissances pour chaque visualisation.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tab_gai_dashboard_insights_264.1.png)

Tableau Agent peut créer les types de connaissances suivants :

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td><b>Type de connaissance</b></td><td><b>Définition</b></td></tr><tr><td>Concentration des contributions</td><td>Signale lorsqu’un petit nombre de membres de dimension constituent la majorité (50&nbsp;% ou plus) de la contribution à une métrique.</td></tr><tr><td>Plus grands moteurs</td><td>Affiche les valeurs des membres de dimension qui ont le plus changé dans le même sens que la modification observée dans la métrique.</td></tr><tr><td>Tendance actuelle</td><td>Affiche les tendances actuelles pour communiquer le taux de changement, la direction et les fluctuations de la valeur de métrique.</td></tr><tr><td>Modification de la tendance</td><td>Affiche de nouvelles tendances considérablement différentes de la tendance actuelle.Cette découverte communique le taux de changement, la direction et les fluctuations de la valeur de métrique.</td></tr><tr><td>Plus petits contributeurs</td><td>Affiche les valeurs les plus basses d’une dimension pour une métrique au cours d’une période donnée.</td></tr><tr><td>Plus grands détracteurs</td><td>Affiche les valeurs des membres de dimension qui ont le plus changé dans le sens opposé de la modification observée dans la métrique.</td></tr><tr><td>Valeurs inattendues (valeurs atypiques)</td><td>Indique quand la valeur d’une métrique pour une période donnée est supérieure ou inférieure à la plage attendue en fonction des observations historiques de la métrique.</td></tr></tbody></table>

### Q et R de tableau de bord

Prise en charge dans Tableau Cloud (avec Tableau Cloud+ ou Tableau+) et Tableau Server, version 2026.3 et versions ultérieures (avec Tableau Server+)

Lorsque vous avez une question sur votre tableau de bord ou que vous souhaitez simplement approfondir l’analyse des données, la fonctionnalité Q et R sur le tableau de bord est là pour vous aider.Avec les autorisations appropriées, même les utilisateurs disposant du rôle Viewer peuvent saisir une question sur leurs données, et Tableau Agent interrogera la source de données sous-jacente.

Avec la fonctionnalité « Q et R sur le tableau de bord », vous pouvez poser des questions de type « Quoi » et « Pourquoi » en langage naturel.Par exemple : « Quels établissements de soins d’urgence en Californie ont un temps d’attente moyen supérieur à 90 minutes? »« Pourquoi le « Client A » affiche-t-il un bénéfice négatif important? »

Tableau Agent peut répondre à ces questions en utilisant la source de données du classeur, qu’elle soit publiée ou intégrée.

Tableau Agent peut répondre sous forme de texte, de tableaux ou même de visualisation, et vous pouvez approfondir une réponse pour savoir comment il est arrivé à cette conclusion.La fonctionnalité « Q et R sur le tableau de bord » présente toutes les étapes de raisonnement suivies par Tableau Agent pour trouver sa réponse, ainsi qu’un résumé des données utilisées, pour que vous puissiez avoir confiance en l’exactitude de la réponse.

En tant qu’auteur de tableau de bord, vous pouvez activer ou désactiver cette fonctionnalité pour chaque tableau de bord.L’option de configuration des fonctionnalités de Tableau Agent dans les tableaux de bord est disponible dans Tableau Desktop, et sur le Web dans Tableau Cloud et Tableau Server.

Vous pouvez également améliorer la qualité des réponses de Tableau Agent en téléversant les préférences métier de votre entreprise, par exemple la manière dont votre entreprise utilise des données spécifiques ou une terminologie propre à votre entreprise.Le téléversement des préférences métier est actuellement pris en charge uniquement dans Tableau Cloud.

De plus, si votre organisation utilise Tableau Knowledge, la fonctionnalité Q et R de tableau de bord de Tableau Agent se connecte directement à votre graphique de connaissances.Il évalue les préférences métier générales définies à travers le graphique pour orienter ses réponses, tout en ingérant automatiquement toutes les préférences métier au niveau du classeur que vous téléversez.Pour plus d’informations, consultez [Améliorer la qualité des réponses pour les Q et R de tableau de bord](https://help.tableau.com/current/pro/desktop/fr-ca/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A) et [À propos de Tableau Knowledge](https://help.tableau.com/current/online/fr-ca/tableau_knowledge_about.htm).

**Remarque** : Tableau Knowledge est actuellement pris en charge dans Tableau Cloud, mais n’est pas disponible lors de la connexion à Tableau Server.

![Tableau de bord Tableau affichant une réponse de Tableau Agent.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tab_gai_dashboard_Q_A_264.1.png)

## Tableau Agent et la confiance

_S’applique uniquement à Tableau Cloud_

Tableau Agent repose sur la [couche de confiance Einstein](https://help.tableau.com/current/tableau/fr-ca/tableau_gai_einstein_trust_layer.htm) et hérite de toutes ses fonctionnalités de sécurité, de gouvernance et de confiance.Lorsque vous interagissez avec Tableau Agent, aucune donnée envoyée au grand modèle de langage (GML) n’est enregistrée dans le GML, et aucune donnée client n’est utilisée pour entraîner le modèle.

La Couche de confiance Einstein peut être utilisée pour masquer les données personnelles identifiables (DPI) avant qu’elles ne soient envoyées au GML à l’aide du masquage des données basé sur des modèles.À l’aide de techniques d’apprentissage automatique et de filtrage par motif, les DPI dans les invites sont remplacées par des jetons génériques, puis démasquées avec les valeurs d’origine dans la réponse.Pour plus d’informations sur la configuration du masquage des données, consultez [Selectionner les données à masquer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5) (en anglais) dans l’aide de Salesforce.Pour une couche de protection supplémentaire, la Couche de confiance Einstein garantit qu'une fois que la requête et la réponse ont été traitées par le GML, celui-ci ne retient ni la requête ni la réponse.

### Tableau Server (2026.3 et versions ultérieures)

Lorsqu’elles sont connectées à Tableau Server, les fonctionnalités de l’IA dans Tableau ne transitent pas par la couche de confiance Einstein.Vos demandes sont plutôt envoyées à votre fournisseur de GML, directement ou via une passerelle personnalisée.Cela inclut le masquage des DPI pour les différentes langues.Vous devez veiller à ce que leur service et votre entente détectent et protègent efficacement les DPI dans toutes les langues prises en charge par Tableau Agent.

## Éléments à prendre en compte pour la facturation de Tableau Agent

**Remarque** : Depuis octobre 2025, l’IA dans Tableau ne consomme plus de crédits Einstein Request pour son utilisation de l’IA. D’autres services, comme les services Data 360, peuvent néanmoins consommer d’autres types de crédits. Les crédits Data 360 incluent les crédits Data Service et les crédits Flex. Le type et le nombre de crédits consommés varient en fonction du modèle de crédit que vous avez choisi pour votre organisation Salesforce. Pour plus d’informations, consultez [FAQ sur les mises à jour de la fiche de tarification des requêtes Einstein et des crédits Flex](https://help.salesforce.com/s/articleView?id=005197697&type=1) et [Considérations relatives à la facturation pour l’audit et les commentaires](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) dans le Centre d’aide de Salesforce.

Lorsque vous utilisez les fonctionnalités de l’IA générative et que vous êtes connecté à Tableau Cloud, celles-ci peuvent consommer des crédits Data 360 si vous utilisez la fonctionnalité de collecte et de stockage des données Einstein (également appelée piste d’audit) dans le cadre de votre configuration de l’IA dans Tableau. Pour plus d’informations, consultez [Utilisation de l’IA dans Tableau](https://help.tableau.com/current/tableau/fr-ca/tableau_gai_usage.htm).

Vous pouvez suivre votre consommation de crédits dans votre organisation Salesforce à l’aide de tableaux de bord prédéfinis et du portefeuille numérique. Vous pouvez aussi vous connecter à vos données Data 360 à partir de Tableau et créer des visualisations à l’aide des données issues des tables du portefeuille numérique. Pour plus d’informations, consultez [Afficher la consommation de crédits](https://help.tableau.com/current/tableau/fr-ca/tableau_gai_usage_view.htm).

Lorsque vous vous connectez à Tableau Agent dans Tableau Server, vous utilisez votre propre instance de fournisseur de GML.Comme vos données transitent par cette connexion dédiée, vos requêtes ne passent pas par la couche de confiance Einstein et n’entraînent aucune facturation connexe.Votre utilisation sera facturée directement, conformément à votre entente spécifique avec le fournisseur de GML.

## Conditions préalables

Avant de pouvoir utiliser Tableau Agent dans les tableaux de bord Tableau, vous devez remplir les conditions préalables suivantes :

- Connectez-vous à un site Tableau Cloud avec Tableau Cloud+ ou Tableau+, à un site d’essai Tableau Cloud, ou à Tableau Server (2026.3 et versions ultérieures) avec Server+.
- (Administrateur) Vérifiez que le paramètre de site « IA dans Tableau » pour Tableau Agent dans les tableaux de bord est activé.Pour plus d’informations, consultez [Activer l’IA dans votre site Tableau Cloud](https://help.tableau.com/current/online/fr-ca/setup_tabAI_site_setting.htm)
- (Administrateur, responsable de projet ou propriétaire de contenu) Accordez aux utilisateurs de votre tableau de bord les autorisations de classeur Accès à l’IA et Requête de données complètes.Si l’option est activée, les utilisateurs de Tableau Cloud peuvent également demander l’accès directement depuis Tableau Agent dans le classeur.Pour plus d’informations, consultez [Configurer l’IA dans Tableau](https://help.tableau.com/current/online/fr-ca/setup_tabAI_site_setting.htm#configure-ai-in-tableau) et [Autorisations](https://help.tableau.com/current/online/fr-ca/permissions.htm#DashboardAgent).
- (Auteur) Utilisez [Liste de contrôle des meilleures pratiques](https://help.tableau.com/current/online/fr-ca/web_author_einstein_best_practice.htm) de Tableau Agent pour s’assurer que votre source de données, vos classeurs et votre tableau de bord sont optimisés pour Tableau Agent.
- (Auteur) Créez un fichier .txt ou .md de préférences métier pour aider Tableau Agent à mieux comprendre vos données métier, ainsi que les pratiques et la terminologie de votre entreprise.Pour plus d’informations, consultez [Améliorer la qualité des réponses pour les Q et R de tableau de bord](https://help.tableau.com/current/pro/desktop/fr-ca/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A).

## Qui peut le faire?

Votre rôle sur le site détermine ce que vous pouvez faire avec Tableau Agent dans les tableaux de bord.

- **Creator** et **Administrateur de site - Creator** : consultez et utilisez Tableau Agent dans les tableaux de bord en mode création et en mode affichage.Configurez les paramètres en mode création.
- **Explorer (peut publier**) et **Administrateur de site - Explorer** : consultez et utilisez Tableau Agent dans les tableaux de bord en mode création et en mode affichage.Configurez les paramètres en mode création.
- **Explorer** : consultez et utilisez Tableau Agent dans les tableaux de bord en mode affichage.
- **Viewer** : consultez et utilisez Tableau Agent dans les tableaux de bord en mode affichage.Les autorisations de classeur Accès à l’IA et Requête de données complètes sont requises.

## Autres articles de cette section