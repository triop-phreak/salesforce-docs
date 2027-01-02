---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1752c9af67cadde80d27519cb5585b2b798049c8ac78b3311283f1cdeaa406f6
title: Comprendre les modèles de licences
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/license_product_keys.md
canonical_url: https://help.tableau.com/current/online/fr-fr/license_product_keys.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7946a64cea607881c6fb62a467b2b5de9b4af225faae07cf092e29bcf14cccfa
description: Understand Tableau license models, editions, product keys, and subscriptions.
---
[Passer au contenu principal](#main-content)

# Comprendre les modèles de licences

Cette rubrique décrit les différents modèles de licence ainsi que les clés produit ou les abonnements qui peuvent leur être associés. Un visuel utile de la façon dont les clés produit et les abonnements sont représentés dans Tableau Cloud est disponible sur le [Portail client de Tableau](http://customer.tableausoftware.com/).

Lors de l’affichage des clés produit à l’aide du Portail client de Tableau (Tableau Desktop et Tableau Prep Builder), notez les préfixes spécifiques au produit.

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td>Préfixe de clé produit</td><td>Description</td></tr><tr><td>TC</td><td>Clé produit de Tableau Creator, qui peut être utilisée pour activer ou désactiver <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> et <span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span>.</td></tr><tr><td>TD</td><td>Clé produit de <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, qui peut être utilisée pour activer ou désactiver <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> uniquement. Il s’agit d’une ancienne clé produit qui n’est plus vendue ni fournie.</td></tr></tbody></table>

## Modèles de licences à durée limitée

Le modèle de licences à durée limitée de Tableau est défini par la métrique autorisant l’utilisation de Tableau Cloud. Les licences à durée limitée sont également appelées licences par souscription. Tableau vend actuellement l’accès à Tableau Cloud avec des licences à durée limitée. Dans le modèle de licences par souscription, les clients paient des frais de souscription annuels. Si l’abonnement expire, le logiciel cesse de fonctionner.

Les licences par souscription Tableau Cloud sont basées sur les rôles, les cœurs ou la capacité. Une seule clé produit peut être achetée avec tous les rôles et fonctionnalités et cette licence est appelée licence par souscription actualisable (USL). Une seule clé doit être activée sur Tableau Cloud pour représenter l’intégralité de l’achat.

- Une _licence basée sur les utilisateurs_ vous permet d’ajouter des utilisateurs en fonction des licences disponibles pour chaque type de rôle.
- Une _licence basée sur l’utilisation_ n’impose aucune contrainte quant au nombre de comptes utilisateur de type Viewer dans Tableau Cloud. Au lieu de cela, la licence est basée sur utilisation, plus spécifiquement sur les impressions analytiques. Une _Licence basée sur l’utilisation d’Analytique embarquée_ est un type de licence basée sur l’utilisation.
- Une _licence basée sur la capacité_ approvisionne un nombre illimité d’utilisateurs Viewer pour Tableau Cloud, en remplacement d’une licence Viewer par utilisateur par mois. Au lieu de payer par Viewer, vous achetez des unités de capacité qui définissent la quantité d’utilisation simultanée que votre déploiement peut prendre en charge. Au moins un déploiement de licence Creator est requis. Les utilisateurs Creator et Explorer continuent d’être titulaires d’une licence par utilisateur et par mois.

### Modèle de licences basées sur les utilisateurs

Tableau propose des licences à durée limitée basées sur les utilisateurs et offrant toute une gamme de fonctionnalités à plusieurs niveaux de prix. Quatre types de licences à durée limitée basées sur les utilisateurs sont disponibles : Affichage, Viewer, Explorer et Creator.

- _Les licences de type Affichage_ permettent aux utilisateurs de partager et d’afficher du contenu Tableau avec un large public interne d’utilisateurs qui consomment des tableaux de bord via des affichages partagés sans interaction. Il n’y a pas de rôle sur le site distinct pour les licences d’affichage. Lors de l’utilisation d’une licence d’affichage, les administrateurs créent un compte de connexion dédié pour chaque emplacement d’affichage sous licence, qui n’est pas le même que le compte de connexion d’un utilisateur individuel, et attribuent le rôle sur le site maximal de Viewer.
- Les _licences Viewer_ permettent aux utilisateurs d’afficher et de modifier des classeurs dans Tableau Cloud. Les licences Viewer permettent également aux utilisateurs d’accéder à Tableau Mobile, d’ajouter des commentaires aux classeurs, d’exporter des visualisations dans différents formats, de télécharger des données résumées des classeurs, de créer des abonnements pour eux-mêmes et de recevoir des alertes basées sur les données.
- Les _licences Explorer_ sont équivalentes aux licences basées sur les utilisateurs qui étaient disponibles dans les versions précédentes de Tableau Cloud et incluent les fonctionnalités fournies avec les licences Viewer, ainsi que des fonctionnalités supplémentaires. Une licence Explorer permet d’accéder aux fonctionnalités de création de classeurs à l’aide d’un navigateur Web, ainsi qu’à un ensemble complet de fonctionnalités de collaboration.
- Les _licences Creator_ fournissent une large gamme de fonctionnalités pour Tableau Cloud, et permettent aussi d’utiliser Tableau Desktop et Tableau Prep Builder. Une licence Creator offre toutes les fonctionnalités disponibles sous la licence Explorer, ainsi que les fonctionnalités suivantes en cas d’utilisation de Tableau Cloud :
    - Créer et publier de nouveaux classeurs à partir d’une nouvelle source de données.
    - Modifier les sources de données intégrées dans le volet Données.
    - Créer et publier de nouvelles connexions de données.
    - Utiliser l’activation de Gestion des licences basée sur la connexion activation sur Tableau Desktop et Tableau Prep Builder.

### Modèle de licences basées sur l’utilisation

Dans un modèle de licences basées sur l’utilisation (UBL), les utilisateurs d’utilisation Viewer bénéficient d’une licence par utilisation mesurée en impressions analytiques, tandis que les utilisateurs Creator et Explorer sont définis par utilisateur.

Une impression analytique est générée lorsqu’un utilisateur d’utilisation Viewer (observateur extérieur à votre organisation) accède à une ou plusieurs analytiques embarquées au sein de (ou liées à) votre application externe, ou à une métrique Pulse. Par exemple, lorsqu’un observateur effectue les actions suivantes :

- Chargement d’un tableau de bord.
- Chargement d’une feuille de calcul.
- Téléchargement ou exportation d’une visualisation (tableau de bord ou feuille de calcul) telle qu’une image, un PDF, un PowerPoint ou un classeur Tableau via l’API ou l’interface utilisateur.
- Réception d’un abonnement.
- Demandes réussies d’informations détaillées Pulse. Une demande réussie de détails peut provenir soit d’utilisateurs interagissant avec l’interface Pulse dans Tableau, soit de scénarios intégrés dans lesquels une application externe envoie des requêtes à l’API Pulse Insights.
- Obtenir une réponse à une demande de service de données VizQL.

**Remarque :** Tableau Pulse sera disponible pour les sites basés sur l’utilisation dès sa sortie et commencera à mesurer les impressions analytiques en juin 2024.

Les administrateurs du site recevront des [e-mails de présentation mensuels](https://help.salesforce.com/s/articleView?id=000390885&type=1) les informant sur la consommation d’impressions analytiques afin qu’ils puissent suivre leur utilisation et gérer leur budget. Vous pouvez également demander à tout moment des métriques d’utilisation à vos gestionnaires de compte pour surveiller l’utilisation.

### Modèle de licences basées sur la capacité

Depuis juillet 2026, le modèle de licences basées sur la capacité offre la possibilité d’acheter des unités basées sur la capacité aux clients cherchant à développer et mettre à l’échelle plus largement l’accès à l’analytique.

Dans un modèle de licences basées sur la capacité, les utilisateurs du type Viewer ne disposent pas d’une licence par compte utilisateur. Au lieu de cela, vous pouvez acheter des blocs Viewer basés sur la capacité qui définissent la quantité d’utilisation simultanée que votre déploiement doit prendre en charge. Avec ce modèle, il n’y a pas de limite au nombre de comptes utilisateur de type Viewer que vous pouvez ajouter à Tableau Cloud.

Les licences Creator et Explorer continuent d’être gérées par utilisateur et par mois. Au moins une licence Creator est requise par déploiement pour pouvoir acheter des blocs Viewer basés sur la capacité. Un déploiement peut utiliser des licences Viewer basées sur la capacité ou sur les rôles, mais pas les deux.

Chaque bloc Viewer basé sur la capacité définit des limites pour les types d’actions suivants. Ces types sont sujets à modification à mesure que nous faisons évoluer notre infrastructure.

**Actions de visualisation :**

- Ouverture et actualisation de tableaux de bord et de vues
- Appels d’API VizQL Data Service (VDS)
- Exploration de métriques Pulse
- Appels d’API Pulse Insights

**Actions d’arrière-plan :** 

- Actualisations d’extraits simultanées
- Appels d’API Extrait
- Appels d’API Publication
- Abonnements simultanés
- Synthèses Pulse planifiées

Les licences basées sur la capacité sont disponibles dans les éditions Standard, Enterprise, Cloud+ et Tableau+ Bundle. La capacité est provisionnée au niveau du locataire et peut être allouée à des sites individuels par les administrateurs Tableau Cloud dans Tableau Cloud Manager (TCM). Pour plus d’informations sur les types de capacité et les limites de capacité spécifiques, consultez [Capacité Tableau Cloud](https://help.tableau.com/current/online/fr-fr/to_site_capacity.htm).

## d’Analytique embarquée

L’offre Analytique embarquée (Embedded Analytics) de Tableau est une licence à usage limité pour Tableau Cloud. Elle est mise à la disposition des clients qui souhaitent intégrer l’analytique Tableau Cloud dans une solution extérieure pour fournir du contenu et des informations Tableau aux clients en dehors de leur entreprise.

**Remarque :** les licences Analytique embarquée ne peuvent pas être utilisées dans le même environnement que les licences d’utilisation complète. Pour passer à une licence Analytique embarquée, désactivez d’abord vos licences d’utilisation complète existantes, puis activez la licence Analytique embarquée.

Imaginons par exemple une entreprise qui gère un service où elle analyse les données des consommateurs et génère des rapports sur les modèles comportementaux relatifs aux différentes données démographiques des consommateurs. Dans ce scénario, Tableau Cloud intervient en soutien d’une application propriétaire spécifique intitulée « Analyse démographique » et se connecte avec des fichiers TXT exportés et une base de données SQL. L’entreprise met à la disposition de ses clients des visualisations dans un portail sécurisé où les clients se connectent pour gérer leur compte et consulter les résultats. Les utilisateurs finaux sont identifiés de manière unique par le compte qu’ils utilisent pour accéder au portail.

Pour vérifier la licence, contactez le service [Réussite client](https://www.tableau.com/fr-fr/support/customer-success).

## Éditions de licence

Les éditions de licence incluent une suite de fonctionnalités auxquelles les utilisateurs ont droit. Les éditions de licence ne peuvent pas être mélangées au sein d’un déploiement, ce qui signifie que tous les utilisateurs d’un déploiement doivent utiliser la même édition de licence. Tenez compte des besoins de l’ensemble de votre déploiement au moment où vous sélectionnez votre édition de licence.

### Éditions de licence Tableau Cloud

- #### Licence de l’édition Tableau Standard
    
    L’édition Tableau Standard est l’édition de base de Tableau Cloud. Elle offre un accès à Tableau Cloud pour chaque utilisateur sous licence, ainsi que des fonctionnalités de gouvernance, de collaboration, de préparation des données et d’analytique visuelle.
- #### Licence de l’édition Tableau Enterprise
    
    L’édition Enterprise est conçue pour les environnements professionnels sophistiqués sur Tableau Cloud. Elle convient aux organisations qui ont besoin de fonctionnalités avancées d’administration, de sécurité et de gestion des données pour s’adapter à un plus grand nombre d’utilisateurs dans des environnements de données plus complexes et répondre à des normes d’entreprise.
    
    Pour plus d’informations et une liste des fonctionnalités incluses avec Tableau Enterprise, consultez [À propos de Tableau Enterprise](https://help.tableau.com/current/online/fr-fr/to_tab_enterprise_features.htm).
- #### Licence de l’édition Tableau Cloud+
    
    L’édition Tableau Cloud+ est disponible pour Tableau Cloud exclusivement. Elle est conçue sur mesure pour l’adoption totale de l’analytique en libre-service pilotée par l’IA. Elle comprend des fonctionnalités supérieures adaptées aux déploiements plus importants ou plus complexes, comme les fonctionnalités d’IA premium avec Tableau Agent, une limite de 50 sites, les versions préliminaires et Premier Success pour Tableau Cloud.
    
    Pour plus d’informations et accéder à la liste des fonctionnalités incluses avec l’édition Tableau Cloud+, consultez [À propos de l’édition Tableau Cloud+](https://help.tableau.com/current/online/fr-fr/to_tab_cloud_plus_features.htm).
- #### Licence Tableau+ Bundle
    
    Tableau+ Bundle est disponible pour Tableau Cloud. Elle inclut l’analytique agentique avec Tableau Next et la licence de l’édition Tableau Cloud+.
    
    Pour plus d’informations et accéder à la liste des fonctionnalités incluses avec Tableau+ Bundle, consultez [À propos de Tableau+ Bundle](https://help.tableau.com/current/online/fr-fr/to_tab_plus_features.htm).

### Éditions de licence Tableau Serveur

- #### Licence de l’édition Tableau Standard
    
    L’édition Tableau Standard est l’édition de base de Tableau Server. Elle offre un accès à Tableau Server pour chaque utilisateur sous licence, ainsi que des fonctionnalités de gouvernance, de collaboration, de préparation des données et d’analytique visuelle.
- #### Licence de l’édition Tableau Enterprise
    
    L’édition Enterprise est conçue pour les environnements professionnels sophistiqués sur Tableau Server. Elle convient aux organisations qui ont besoin de fonctionnalités avancées d’administration, de sécurité et de gestion des données pour s’adapter à un plus grand nombre d’utilisateurs dans des environnements de données plus complexes et répondre à des normes d’entreprise.
    
    Pour plus d’informations et une liste des fonctionnalités incluses avec Tableau Enterprise, consultez [À propos de Tableau Enterprise](https://help.tableau.com/current/online/fr-fr/to_tab_enterprise_features.htm).
- #### Licence de l’édition Tableau Server+
    
    L’édition Tableau Server+ est conçue pour les organisations qui souhaitent bénéficier de la pleine puissance de Tableau Server avec la flexibilité et l’intelligence permettant d’aller plus loin. Elle convient aux entreprises qui ont besoin d’environnements de déploiement étendus (1 environnement de production et jusqu’à 6 environnements supplémentaires hors production pour les tests), une configuration accélérée avec des conteneurs prédéfinis, et un support premium pour favoriser l’adoption et maximiser la valeur dans l’entreprise.
    
    Pour plus d’informations et accéder à la liste des fonctionnalités incluses avec l’édition Tableau Server+, consultez [À propos de Tableau Server+](https://help.tableau.com/current/online/fr-fr/tab_server_plus_features.htm "Lien vers la rubrique couvrant les fonctionnalités de Tableau Server+") dans l’Aide de Tableau Server.

## Licences Connexion privée

Si vous disposez de Tableau Cloud avec une édition Tableau Enterprise, Tableau Cloud+ ou Tableau+ Bundle, vous pouvez acheter la Connexion privée en tant que licence complémentaire. Vous avez besoin d’une licence complémentaire pour chaque connexion privée.

Vous devez également acheter des blocs d’utilisation de données pour envoyer et recevoir des données via la connexion privée. L’utilisation des données de connexion privée est facturée au téraoctet.

Les résumés mensuels d’utilisation sont envoyés comme décrit dans la [FAQ sur le Résumé de compte mensuel](https://help.salesforce.com/s/articleView?id=000390885&type=1). Les administrateurs cloud qui souhaitent des statistiques plus fréquentes et plus granulaires peuvent utiliser le [Journal d’activité](https://help.tableau.com/current/online/fr-fr/activity_log_overview.htm) pour obtenir des données d’utilisation. L’’ID de point de terminaison de la connexion privée qui apparaît dans la liste des connexions privées dans Tableau Cloud Manager correspond à `endpointID` dans les événements du journal d’activité.

## Licences de fonctionnalités

**Important :** depuis le 16 septembre 2024, Advanced Management et Data Management ne sont plus disponibles en tant qu’options de modules complémentaires indépendants. Les fonctionnalités Advanced Management et Data Management ne sont disponibles que si vous les aviez achetées précédemment ou si vous achetez des éditions de licence spécifiques : Tableau Enterprise, Tableau Cloud+ ou Tableau+ Bundle (disponible pour Tableau Cloud), ou Tableau Enterprise ou Tableau Server+ (disponible pour Tableau Server).

Les licences de fonctionnalités sont vendues sous une forme différente des autres licences. Les fonctionnalités avec licences indépendantes doivent faire l’objet d’un octroi de licence pour chaque utilisateur dans le déploiement.

Ces fonctionnalités utilisent une licence annuelle et, dans le cadre de l’octroi de licences, la mise à disposition de ces fonctionnalités à la base des utilisateurs est du type « Tout ou Aucune ».

- Data Management
- Advanced Management
- Gestion des licences basée sur la connexion

**Remarque :** les licences par souscription pouvant être mises à jour incluent à la fois des fonctionnalités et des rôles dans une seule licence. Vous n’avez plus besoin d’activer plusieurs licences et clés produit pour différentes fonctionnalités et leurs rôles associés.

### Data Management

La licence Data Management comprend Tableau Catalog et Tableau Prep Conductor. Pour plus d’informations, consultez [À propos de Data Management](https://help.tableau.com/current/online/fr-fr/dm_overview.htm).

### Advanced Management

Les licences Tableau Cloud Advanced Management sont gérées par déploiement. Pour plus d’informations sur Advanced Management et les fonctionnalités incluses, consultez [À propos de Tableau Advanced Management sur Tableau Cloud](https://help.tableau.com/current/online/fr-fr/itm_intro.htm).

### Gestion des licences basée sur la connexion

La gestion des licences basée sur la connexion (LBLM) simplifie la gestion des licences pour Tableau Desktop et Tableau Prep Builder. Au lieu que les utilisateurs finaux aient besoin d’activer les clés produit, les utilisateurs cloud de type Creator peuvent activer et utiliser Tableau Desktop et Tableau Prep Builder en se connectant au site Cloud (LBLM).

Pour plus d’informations, consultez [Activer Tableau en utilisant la gestion des licences basée sur la connexion](https://help.tableau.com/current/online/fr-fr/license_lblm.htm).