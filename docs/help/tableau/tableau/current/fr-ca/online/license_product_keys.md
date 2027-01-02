---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 22bc6cfe89ab56d2f626e866253010a40f1cc4a70fd337a2ae738057a3bc4c72
title: Comprendre les modèles de licences
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/license_product_keys.md
canonical_url: https://help.tableau.com/current/online/fr-ca/license_product_keys.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e05f3100cb052bb3dfa4a8f31bda66deb8ca3034e8c7e66ee9c7f92c65190f1
description: Understand Tableau license models, editions, product keys, and subscriptions.
---
[Passer au contenu principal](#main-content)

# Comprendre les modèles de licences

Cette rubrique décrit les différents modèles de licence et les clés produit ou les abonnements qui leur sont éventuellement associés. Vous trouverez un visuel utile de la façon dont les clés de produit et les abonnements sont représentés dans Tableau Cloud dans le [portail client Tableau](http://customer.tableausoftware.com/fr-ca).

Lors de l’affichage des clés produit à l’aide du portail client Tableau (Tableau Desktop et Tableau Prep Builder), notez les préfixes spécifiques au produit.

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td>Préfixe de clé produit</td><td>Description</td></tr><tr><td>TC</td><td>Clé produit de Tableau Creator, qui peut être utilisée pour activer ou désactiver <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> et <span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span>.</td></tr><tr><td>TD</td><td>Clé produit de <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, qui peut être utilisée pour activer ou désactiver <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> uniquement. Il s’agit d’une ancienne clé de produit qui n’est plus vendue ni fournie.</td></tr></tbody></table>

## Modèles de licences à durée limitée

Le modèle de licences à durée limitée de Tableau est défini par la métrique autorisant l’utilisation de Tableau Cloud. Les licences à durée limitée sont également appelées licences par souscription. Tableau permet actuellement d’accéder à Tableau Cloud au moyen de licences par souscription. Dans le modèle de licences par souscription, les clients paient des frais d’abonnement chaque année. Si l’abonnement expire, le logiciel cesse de fonctionner.

Les Tableau Cloud licences par souscription sont basés sur les rôles, basés sur les cœurs ou basés sur la capacité. Il est possible d’acheter une seule clé produit avec tous les rôles et fonctionnalités, et cette licence est une licence par souscription pouvant être mise à jour (USL). Une seule clé doit être activée sur Tableau Cloud pour constituer l’achat global.

- Une _licence basée sur les utilisateurs_ vous permet d’ajouter des utilisateurs en fonction des licences disponibles pour chaque type d’utilisateur.
- Une _licence basée sur l’utilisation_ n’impose aucune contrainte quant au nombre de comptes utilisateur Viewer dans Tableau Cloud. Au contraire, la licence est basée sur l’utilisation, plus spécifiquement les impressions analytiques. Une _licence d’analytique embarquée basée sur l’utilisation_ est un type de licence basée sur l’utilisation.
- Une _licence basée sur la capacité_ permet d’avoir un nombre illimité d’utilisateurs Viewer dans Tableau Cloud, en remplacement des licences Viewer concédées sous licence par utilisateur et par mois. Au lieu de payer pour chaque utilisateur Viewer, vous achetez des unités de capacité qui déterminent le niveau d’utilisation simultanée que votre déploiement peut prendre en charge. Au moins une licence Creator doit être déployée. Les licences Creator et Explorer continuent d’être concédées sous licence par utilisateur et par mois.

### Modèle de licences basées sur les utilisateurs

Tableau propose des licences à durée limitée basées sur les utilisateurs et offrant toute une gamme de fonctionnalités à plusieurs niveaux de prix. Quatre types de licences à durée limitée basées sur les utilisateurs sont disponibles : Display, Viewer, Explorer et Creator.

- _Les licences Display_ permettent aux utilisateurs de partager et d’afficher le contenu Tableau avec un vaste public interne d’utilisateurs qui consomment les tableaux de bord au moyen du partage d’affichages sans interaction. Il n’existe pas de rôle sur le site distinct pour les licences Display; lors de l’utilisation d’une licence Display, les administrateurs créent un compte de connexion dédié pour chaque emplacement Display sous licence, différent du compte de connexion d’un utilisateur individuel, et attribuent le rôle sur le site maximal Viewer.
- Les _licences Viewer_ permettent aux utilisateurs d’afficher et de modifier des classeurs dans Tableau Cloud. Les licences Viewer permettent également aux utilisateurs d’accéder à Tableau Mobile, d’ajouter des commentaires aux classeurs, d’exporter des visualisations dans différents formats, de télécharger des données résumées des classeurs, de créer des abonnements pour eux-mêmes et de recevoir des alertes basées sur les données.
- Les _licences Explorer_ sont équivalentes aux licences basées sur les utilisateurs qui étaient disponibles dans les versions précédentes de Tableau Cloud et incluent les fonctionnalités fournies avec les licences Viewer, ainsi que des fonctionnalités supplémentaires. Une licence Explorer permet d’accéder aux fonctionnalités de création de classeurs à l’aide d’un navigateur Web, ainsi qu’à un ensemble complet de fonctionnalités de collaboration.
- Les _licences Creator_ fournissent une large gamme de fonctionnalités pour Tableau Cloud et permettent aussi d’utiliser Tableau Desktop et Tableau Prep Builder. Une licence Creator offre toutes les fonctionnalités disponibles sous la licence Explorer, ainsi que les fonctionnalités suivantes en cas d’utilisation de Tableau Cloud :
    - Créer et publier de nouveaux classeurs à partir d’une nouvelle source de données.
    - Modifier les sources de données intégrées dans le volet Données.
    - Créer et publier de nouvelles connexions de données.
    - Utiliser l’activation Gestion des licences basée sur la connexion sur Tableau Desktop et Tableau Prep Builder.

### Modèle de licence basée sur l’utilisation

Dans un modèle de licence basée sur l’utilisation (UBL), les utilisateurs Viewers font l’objet d’un octroi de licence en fonction de l’utilisation mesurée en impressions analytiques, tandis que Creator et Explorer sont définis par utilisateur.

Une impression d’analytique est générée lorsqu’un utilisateur Viewer (Viewer extérieur à votre entreprise) accède à une ou plusieurs analytiques embarquées dans (ou liées à) votre application externe ou à une métrique Pulse. Par exemple, lorsqu’un Viewer effectue les actions suivantes :

- Chargement d’un tableau de bord.
- Chargement d’une feuille de calcul.
- Téléchargement ou exportation d’une visualisation (tableau de bord ou feuille de calcul) comme une image, un PDF, un PowerPoint ou un classeur Tableau via l’API ou l’interface utilisateur.
- Réception d’un abonnement.
- Demandes d’information sur Pulse Insights réussies. Une demande d’information réussie peut provenir soit d’utilisateurs interagissant avec l’interface Pulse dans Tableau, soit de scénarios intégrés dans lesquels une application externe envoie des requêtes à l’API Pulse Insights.
- Obtenez une réponse à une demande du service de données VizQL.

**Remarque :** Tableau Pulse sera disponible pour les sites avec une licence basée sur l’utilisation dès son lancement et commencera à mesurer les impressions analytiques en juin 2024.

Les administrateurs de site recevront des [courriels de présentation mensuels](https://help.salesforce.com/s/articleView?id=000390885&type=1) les renseignant sur la consommation d’impressions d’analytiques afin qu’ils puissent suivre leur utilisation et gérer leur budget. Vous pouvez également demander des mesures d’utilisation à tout moment à vos gestionnaires de compte pour surveiller l’utilisation.

### Modèle de licence basée sur la capacité

Depuis juillet 2026, le modèle de licence basée sur la capacité offre aux clients qui souhaitent élargir et faire évoluer l’accès à leurs outils d’analyse la possibilité d’acheter des unités basées sur la capacité.

Dans un modèle de licence basée sur la capacité, les utilisateurs Viewer ne sont pas titulaires d’une licence individuelle par compte utilisateur. Vous pouvez plutôt acheter des blocs Viewer basés sur la capacité, qui déterminent le niveau d’utilisation simultanée que votre déploiement doit prendre en charge. Avec ce modèle, le nombre de comptes utilisateur Viewer que vous pouvez ajouter à Tableau Cloud est illimité.

Les licences Creator et Explorer continuent d’être concédées sous licence par utilisateur et par mois. Au moins une licence Creator est requise par déploiement pour pouvoir acheter des blocs Viewer basés sur la capacité. Un déploiement peut utiliser soit une licence Viewer basée sur la capacité, soit une licence Viewer basée sur les rôles, mais pas les deux.

Chaque bloc Viewer basé sur la capacité définit des limites pour les types d’actions suivants. Ces types sont susceptibles de changer à mesure que notre infrastructure évolue.

**Actions de visualisation :**

- Ouverture et actualisation de tableaux de bord et de vues
- Appels de l’API du service de données VizQL (VDS)
- Exploration des métriques Pulse
- Appels de l’API des connaissances Pulse

**Actions en arrière-plan :** 

- Actualisations d’extraits simultanées
- Appels de l’API d’extrait
- Appels de l’API de publication
- Abonnements simultanés
- Synthèses Pulse programmées

Les licences basées sur la capacité sont disponibles dans les éditions Standard, Enterprise, Cloud+ et Tableau+. La capacité est mise en service au niveau du locataire et peut être attribuée à des sites individuels par les administrateurs Tableau Cloud dans Tableau Cloud Manager (TCM). Pour plus d’informations sur les types de capacité et les limites propres à chacun, consultez [Capacité de Tableau Cloud](https://help.tableau.com/current/online/fr-ca/to_site_capacity.htm).

## Modèle d’analytique embarquée

L’offre d’analytique embarquée de Tableau est une licence à usage limité pour Tableau Cloud. Elle est mise à la disposition des clients qui souhaitent intégrer l’analytique Tableau Cloud dans une solution extérieure pour fournir du contenu et des découvertes Tableau aux clients en dehors de leur entreprise.

**Remarque :** les licences d’analytique embarquée ne peuvent pas être utilisées dans le même environnement que les licences complètes. Pour passer à une licence d’analytique embarquée, désactivez d’abord vos licences d’utilisation complète existantes, et puis activez la licence d’analytique embarquée.

Imaginons par exemple une entreprise qui gère un service où elle analyse les données des consommateurs et génère des rapports sur les modèles comportementaux relatifs aux différentes données démographiques des consommateurs. Dans ce scénario, Tableau Cloud intervient en soutien d’une application propriétaire spécifique intitulée « Analyse démographique » et se connecte avec des fichiers TXT exportés et une base de données SQL. L’entreprise met à la disposition de ses clients des visualisations dans un portail sécurisé où les clients se connectent pour gérer leur compte et consulter les résultats. Les utilisateurs finaux sont identifiés de manière unique par le compte qu’ils utilisent pour accéder au portail.

Pour vérifier la licence, communiquez avec le service [Réussite client](https://www.tableau.com/fr-ca/support/customer-success).

## Éditions de licence

Les éditions de licence sont constituées d’une série de fonctionnalités auxquelles les utilisateurs ont droit. Les éditions de licence ne peuvent pas être mélangées au sein d’un déploiement, ce qui signifie que tous les utilisateurs d’un déploiement doivent utiliser la même édition de licence. Tenez compte des besoins de l’ensemble de votre déploiement lors de la sélection de votre édition de licence.

### Éditions de licence Tableau Cloud

- #### Licence Tableau Standard Edition
    
    La licence Tableau Standard Edition est l’édition de base pour Tableau Cloud. Elle offre l’accès à Tableau Cloud pour chaque utilisateur titulaire d’une licence, ainsi que les fonctionnalités de gouvernance, de collaboration, de préparation des données et d’analytique visuelle.
- #### Licence Tableau Enterprise Edition
    
    L’édition Enterprise est conçue pour les environnements professionnels sophistiqués sur Tableau Cloud. Il est idéal pour les organisations qui ont besoin de fonctionnalités avancées d’administration, de sécurité et de gestion des données pour s’adapter à un plus grand nombre d’utilisateurs dans des environnements de données plus complexes et répondre aux normes d’entreprise.
    
    Pour plus d’informations et une liste des fonctionnalités incluses avec Tableau Enterprise, consultez [À propos de Tableau Entreprise](https://help.tableau.com/current/online/fr-ca/to_tab_enterprise_features.htm).
- #### Licence Tableau Cloud+ Edition
    
    L’édition Tableau Cloud+ est disponible avec Tableau Cloud uniquement. Elle est conçue pour l’adoption intégrale d’analyses en libre-service basées sur l’IA. Elle comprend des fonctionnalités haut de gamme adaptées aux déploiements plus importants ou plus complexes, comme les fonctionnalités haut de gamme d’IA avec Tableau Agent, une limite de 50 sites, l’accès aux versions préliminaires et Premier Success pour Tableau Cloud.
    
    Pour plus d’informations et pour obtenir une liste des fonctionnalités incluses avec l’édition Tableau Cloud+, consultez [À propos de l’édition Tableau Cloud+](https://help.tableau.com/current/online/fr-ca/to_tab_cloud_plus_features.htm).
- #### Licence Tableau+ Bundle
    
    Tableau+ Bundle est disponible avec Tableau Cloud uniquement. Cette licence inclut l’analytique agentique avec Tableau Next, ainsi que la licence Tableau Cloud+ Edition.
    
    Pour plus d’informations et pour obtenir une liste des fonctionnalités incluses dans l’offre groupée Tableau+, consultez [À propos de Tableau+ Bundle](https://help.tableau.com/current/online/fr-ca/to_tab_plus_features.htm).

### Éditions de licence Tableau Server

- #### Licence Tableau Standard Edition
    
    L’édition Standard de Tableau est l’édition de base de Tableau Server. Elle offre l’accès à Tableau Server pour chaque utilisateur titulaire d’une licence, ainsi que les fonctionnalités de gouvernance, de collaboration, de préparation des données et d’analytique visuelle.
- #### Licence Tableau Enterprise Edition
    
    L’édition Enterprise est conçue pour les environnements professionnels sophistiqués sur Tableau Server. Il est idéal pour les organisations qui ont besoin de fonctionnalités avancées d’administration, de sécurité et de gestion des données pour s’adapter à un plus grand nombre d’utilisateurs dans des environnements de données plus complexes et répondre aux normes d’entreprise.
    
    Pour plus d’informations et une liste des fonctionnalités incluses avec Tableau Enterprise, consultez [À propos de Tableau Entreprise](https://help.tableau.com/current/online/fr-ca/to_tab_enterprise_features.htm).
- #### Licence édition Tableau Server+
    
    L’édition Server+ est conçue pour les organisations qui souhaitent profiter de toute la puissance de Tableau Server, avec la flexibilité et l’intelligence nécessaires pour évoluer davantage. Elle convient parfaitement aux entreprises qui ont besoin d’environnements de déploiement étendus (un environnement de production et jusqu’à six environnements hors production supplémentaires pour les tests), d’une configuration accélérée grâce à des conteneurs prédéfinis, de et d’une assistance Premium Success pour favoriser l’adoption et maximiser la valeur dans l’ensemble de leur organisation.
    
    Pour plus d’informations et pour obtenir une liste des fonctionnalités incluses dans l’édition Tableau Server+, Consultez [À propos de l’édition Tableau Server+](https://help.tableau.com/current/online/fr-ca/tab_server_plus_features.htm "Lien vers la rubrique consacrée aux fonctionnalités de Tableau Server+") dans l’aide de Tableau Server.

## Licences pour la connexion privée

Si vous disposez de Tableau Cloud avec une édition sous licence Tableau Enterprise, Tableau Cloud+ ou Tableau+ Bundle, Connexion privée peut être achetée en tant que licence complémentaire. Vous avez besoin d’une licence complémentaire pour chaque connexion privée.

Vous devez également acheter des blocs d’utilisation de données pour envoyer et recevoir des données via la connexion privée. Les données utilisées via la connexion privée sont facturées au téraoctet.

Les relevés mensuels d’utilisation sont envoyés comme décrit dans la [FAQ sur les relevés mensuels des comptes](https://help.salesforce.com/s/articleView?id=000390885&type=1). Les administrateurs Cloud souhaitant des statistiques plus fréquentes et plus granulaires peuvent utiliser le [Journal d’activité](https://help.tableau.com/current/online/fr-ca/activity_log_overview.htm) pour obtenir ces données d’utilisation. L’ID de point de terminaison de connexion privée affiché dans la liste des connexions privées de Tableau Cloud Manager correspond au champ `endpointID` dans les événements du journal d’activité.

## Licences de fonctionnalités

**Important :** À compter du 16 septembre 2024, Advanced Management et Gestion des données ne seront plus vendus en tant qu’options complémentaires indépendantes. Les fonctionnalités Advanced Management et Gestion des données sont disponibles uniquement si vous les avez déjà achetées ou si vous achetez certaines éditions de licence : Tableau Enterprise, Tableau Cloud+ ou l’offre groupée Tableau+ (disponible pour Tableau Cloud) ou Tableau Enterprise ou Tableau Server+ (disponible pour Tableau Server).

Les licences de fonctionnalités sont vendues sous une forme différente des autres licences. Les fonctionnalités avec licences indépendantes doivent faire l’objet d’un octroi de licences pour chaque utilisateur dans le déploiement.

Ces fonctionnalités sont sous licence annuelle et, dans le cadre de l’octroi de licences, la mise à disposition de ces fonctionnalités à la base des utilisateurs est du type « Tout ou Aucune » :

- Gestion des données
- Advanced Management
- Gestion des licences basée sur la connexion

**Remarque :** les licences par souscription pouvant être mises à jour intègrent à la fois des fonctionnalités et des rôles dans une seule licence. Vous n’avez plus besoin d’activer plusieurs licences et clés produit pour différentes fonctionnalités et leurs rôles associés.

### Gestion des données

La licence Gestion des données comprend Tableau Catalog et Tableau Prep Conductor. Pour plus d’informations, consultez [À propos de Gestion des données](https://help.tableau.com/current/online/fr-ca/dm_overview.htm).

### Advanced Management

Tableau Cloud Advanced Management est concédé sous licence par déploiement. Pour plus d’informations sur Advanced Management et ses fonctionnalités, consultez [À propos de Tableau Advanced Management sur Tableau Cloud](https://help.tableau.com/current/online/fr-ca/itm_intro.htm).

### Gestion des licences basée sur la connexion

La gestion des licences basée sur la connexion (LBLM) simplifie la gestion des licences pour Tableau Desktop et Tableau Prep Builder. Au lieu que les utilisateurs finaux aient besoin d’activer les clés de produit, les utilisateurs Creators de Cloud peuvent activer et utiliser Tableau Desktop et Tableau Prep Builder en se connectant au site Cloud (LBLM).

Pour plus d’informations, consultez [Activer Tableau en utilisant la gestion des licences basée sur la connexion](https://help.tableau.com/current/online/fr-ca/license_lblm.htm).