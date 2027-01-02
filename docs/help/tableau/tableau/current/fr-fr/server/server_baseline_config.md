---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f8b5f8dfffc2ea1f11bec6ba8decf0200491ce53b9d0ba63e92f4cf7342eda30
title: Configurations de base recommandées
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/server_baseline_config.md
canonical_url: https://help.tableau.com/current/server/fr-fr/server_baseline_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 64bb903e66ac692168895dca76fc8290d06c54d38870003dbb8811cc8b5fb39d
description: Understand recommended baseline configurations for Tableau Server deployments.
---
[Passer au contenu principal](#main-content)

# Configurations de base recommandées

Pour déterminer la topologie (nombre de nœuds, nombre de processus Tableau Server) de votre déploiement Tableau Server, vous devez prendre en compte ces variables : votre environnement, vos sources de données et leur gestion afin de fournir un accès, une charge de travail et une utilisation des données en libre-service. Toutefois, vous ne disposez pas nécessairement d’informations suffisantes sur ces variables au moment du déploiement initial de Tableau Server. Cette rubrique décrit trois architectures de base qui peuvent servir de points de départ pour vos installations Tableau Server.

## Validation du plan de déploiement de votre serveur

Avant de valider l’installation d’un nouveau déploiement de Tableau Server dans votre organisation, veillez à évaluer vos options avec soin. Pour la plupart des organisations, Tableau Cloud fournit une solution analytique plus fiable, plus performante et plus économique par rapport à une instance auto-hébergée de Tableau Server. Pour des informations sur la viabilité de Tableau Cloud pour votre organisation, consultez ce billet de blog, [Devrais-je déplacer mon analytique vers le cloud ?](https://www.tableau.com/fr-fr/blog/should-i-move-my-analytics-cloud)

Vous utilisez déjà Tableau Server et vous souhaitez migrer vers Tableau Cloud ? Consultez le [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/emg_intro.htm).

## Recommandations matérielles pour les installations de production

Les recommandations matérielles présentées ci-dessous pour les installations de production Tableau Server sont basées sur le matériel utilisé par l’équipe Tableau pour tester l’évolutivité de Tableau Server. Nous vous suggérons d’utiliser ces recommandations comme point de départ pour vos déploiements de production. Pour les déploiements de faisabilité, nous vous recommandons d’utiliser Tableau Cloud. Pour plus d’informations, consultez [Configuration matérielle minimale requise](https://help.tableau.com/current/server/fr-fr/server_hardware_min.htm#MinReq).

<table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Type d’installation</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Processeur</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>CPU</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>RAM</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Espace disque disponible</i></p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3"><p>Nœud unique</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>64 bits (chipsets x86_64)</li><li>Doit prendre en charge les ensembles d’instructions SSE4.2 et POPCNT</li><li>Les processeurs ARM ne sont pas pris en charge</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>8 cœurs (16&nbsp;vCPU), 2&nbsp;GHz ou supérieur</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Version 2022.3 et versions ultérieures&nbsp;:</p><ul><li>128&nbsp;Go</li></ul><p>Version 2021.4.0 à version 2022.1.x&nbsp;:</p><ul><li>64&nbsp;Go</li></ul><p>Version 2021.3.x et versions antérieures&nbsp;:</p><ul><li>32 Go</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>500&nbsp;Go - 1&nbsp;To</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Si vous ajoutez Tableau Prep Conductor à votre installation Tableau Server, nous vous recommandons d’ajouter un deuxième nœud et de le dédier à l’exécution de Tableau Server Prep Conductor. Ce nœud doit comporter un minimum de 4&nbsp;cœurs (8&nbsp;vCPU) et 16&nbsp;Go de RAM.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Mémoire d’échange recommandée : paramètre de fichier d’échange par défaut de Windows. </td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Déploiements multinœud et dans toute l’entreprise</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" colspan="4"><p colspan="4">Contactez Tableau pour obtenir des conseils techniques.</p><p>Les nœuds doivent présenter ou dépasser les recommandations matérielles minimales, sauf dans les cas suivants&nbsp;:</p><ul><li><p>Nœuds backgrounder dédiés exécutant jusqu’à deux instances de backgrounder, où 4&nbsp;cœurs peuvent être une configuration acceptable.</p></li><li><p>Nœud dédié pour Tableau Prep Conductor&nbsp;: 4&nbsp;cœurs (8&nbsp;vCPU) et 16&nbsp;Go de RAM au minimum.</p></li><li><p>Nœud dédié pour la passerelle indépendante&nbsp;: minimum de 2&nbsp;cœurs (4&nbsp;vCPU), 8&nbsp;Go de RAM et 100&nbsp;Go d’espace disque disponible.</p></li></ul></td></tr></tbody></table>

**Remarque :** pour les déploiements utilisant des machines virtuelles, Tableau recommande d’utiliser des processeurs dédiés. Si vous exécutez Tableau Server dans un environnement virtuel, utilisez les bonnes pratiques concernant l’hôte de la machine virtuelle pour allouer la vCPU en fonction du nombre de cœurs de processeur physiques sur l’hôte de la machine virtuelle. En règle générale, 2 vCPU = 1 cœur physique pour Tableau Server. Par exemple, pour les installations AWS, la recommandation de 4 cœurs au minimum équivaut à 8 vCPU AWS. De même, suivez les meilleures pratiques fournies par votre fournisseur d’infrastructure virtuelle afin que Tableau Server ait accès aux ressources appropriées en matière de processeur, mémoire et données. Si vous installez Tableau Server dans un environnement virtuel ou un déploiement basé dans le cloud, consultez la section [Déploiements avec machines virtuelles et cloud public](#virtual_and_cloud) plus loin dans cette rubrique.

### Estimation de l’espace disque

Plusieurs facteurs affectent les besoins en espace disque, par exemple selon que vous publierez ou non des extraits, selon les flux, et le nombre de classeurs sur Tableau Server. Pour plus d’informations consultez [Exigences d’espace disque](https://help.tableau.com/current/server/fr-fr/requ_diskspace.htm).

## Configurations de base

- [Installations sur un seul disque](#single_server)
- [Installations sur deux nœuds (spécialement pour les environnements avec utilisation intensive des extraits)](#two_node_extract_heavy)
- [Installation à deux nœuds (spécialement pour les environnements de flux)](#two-node_flow_heavy)
- [Installations à haute disponibilité (HA)](#ha)

### Installations sur un seul disque

#### Recommandations

Nous vous recommandons d’utiliser une seule machine pour installer Tableau Server dans vos déploiements initiaux non essentiels à utilisation limitée. Les installations sur un seul serveur peuvent également être étendues à des installations multinœud à mesure que vos charges de travail augmentent.

Voici quelques cas où une installation sur un seul serveur peut vous convenir :

- Si votre système est considéré comme critique et a besoin de haute disponibilité. La haute disponibilité a pour but de minimiser les immobilisations du système. Vous pouvez la mettre en place en éliminant les points de défaillance uniques et en utilisant un mécanisme fiable de basculement. Tableau Server nécessite une configuration de trois nœuds au minimum pour fournir la redondance et éliminer les points de défaillance uniques. C’est l’une des raisons principales de passer à une configuration multinœud.
- Si vous avez beaucoup d’utilisateurs actifs et beaucoup d’actualisations d’extraits, les deux types de charges peuvent entrer en concurrence pour les mêmes ressources sur la machine. Dans un scénario de ce type, une configuration sur un seul serveur peut ne pas être l’option adaptée puisque vous pouvez avoir besoin de nœuds spécialisés pour isoler les différentes charges de travail.

**Remarque :** les utilisateurs actifs représentent les demandes interactives simultanées envoyées à Tableau Server, y compris l’utilisation de tableaux de bord sur un ordinateur portable ou un appareil mobile, la création Web, la connexion à des sources de données publiées et leur interrogation.

#### Configuration du serveur

![Diagramme de topologie pour une instance Tableau Server à nœud unique](/tableau/current/fr-fr/server/fr-fr/Img/baseline_config_onenode1.png)

- Nœud de serveur unique autonome avec tous les processus installés sur une machine.
- Par défaut, le programme d’installation de Tableau Server configure le nombre d’instances de processus en se basant uniquement sur le matériel de la machine. Nous vous recommandons de conserver la configuration par défaut comme point de départ. Vous trouverez ci-dessous le nombre de processus pour un machine à 8 cœurs .
    
    - VizQL Server : définissez sur 2 instances (calcul par défaut : nombre de cœurs physiques divisés par 4, jusqu’à un maximum de 4).
    - Backgrounder, serveur de cache et serveur de données : définissez sur 2 instances.
    - Tous les autres processus, une seule instance du processus est installée, quel que soit le matériel.

**Remarque :** une instance de Tableau Prep Conductor est automatiquement configurée avec le Backgrounder, lorsque la clé produit Data Management est activée sur votre serveur. Il est toutefois recommandé d’utiliser un nœud dédié pour Tableau Prep Conductor. Si vous prévoyez d’exécuter des flux sur votre Tableau Server, nous vous recommandons d’utiliser deux nœuds au minimum et de dédier l’un de ces nœuds à l’exécution des flux uniquement. L’exemple de configuration décrit ci-dessus n’inclut pas Tableau Prep Conductor puisqu’il s’agit d’un serveur à nœud unique.

## Installations distribuées

L’exécution de Tableau Server sur plus d’une machine est appelée installation distribuée, ou cluster. Vous pouvez choisir une installation distribuée pour diverses raisons. Par exemple, vous pouvez avoir des environnements avec beaucoup d’extraits, ce qui signifie dédier des ressources matérielles au processus Backgrounder. Pour les systèmes ayant besoin de la haute disponibilité, il vous faut un environnement distribué comportant au moins trois nœuds.

### Installations sur deux nœuds (spécialement pour les environnements avec utilisation intensive des extraits)

#### Recommandations

Commencez par une configuration à deux nœuds lorsque les conditions suivantes s’appliquent à votre installation :

- **Environnement utilisant beaucoup les extraits :** La majorité de vos sources de données sont des extraits. Si vous avez simplement quelques extraits extrêmement volumineux, ou de très nombreux petits extraits, votre déploiement peut entrer dans cette catégorie.
- **Actualisations d’extraits fréquentes** : L’actualisation d’un extrait sollicite énormément le processeur. En général, vous pouvez soulager les déploiements où les extraits sont fréquemment actualisés (par exemple plusieurs fois par jour durant les horaires de bureau) en privilégiant le processus d’arrière-plan qui gère les tâches d’actualisation.

**Important :** les configurations à deux nœuds ne répondent pas aux besoins minimum de haute disponibilité. Si vous avez besoin d’un système à haute disponibilité, consultez [Installations à haute disponibilité (HA)](#ha).

#### Configuration du serveur

![Diagramme de topologie d’une instance Tableau Server à deux nœuds avec un processus Backgrounder isolé sur le deuxième nœud](/tableau/current/fr-fr/server/fr-fr/Img/baseline_config_twonode_backgrounder_tsm1.png)

- Sur le nœud initial, installez tous les processus à l’exception du backgrounder. Vous trouverez ci-dessous le nombre de processus pour un machine à 8 cœurs :
    
    - VizQL Server : définissez sur 2 instances. (Calcul par défaut : nombre de cœurs physiques divisés par 4, jusqu’à un maximum de 4 ).
    - Serveur de cache et serveur de données : définissez sur 2 instances. Une instance de la fonctionnalité « Parlez aux données » (Ask Data) est automatiquement configurée sur le nœud qui possède le serveur de données.
    
    - Serveur d’indexation et de recherche : la mémoire du Serveur d’indexation et de recherche peut être paramétrée à l’aide de l’option de configuration TSM `indexandsearchserver.vmopts` de manière à améliorer les performances. Consultez [Options tsm configuration set](https://help.tableau.com/current/server/fr-fr/cli_configuration-set_tsm.htm) pour plus d’informations.
    - Tous les autres processus, une seule instance du processus est installée, quel que soit le matériel. Une instance de conteneur de microservices interactif est installée sur un nœud sur lequel le serveur d’application est activé, et une instance de conteneur de microservices non interactif est installée sur un nœud sur lequel le backgrounder est activé.
- Isolez le backgrounder sur le nœud supplémentaire. Pour calculer le nombre minimum de processus Backgrounder à exécuter sur ce nœud, divisez par 4 le nombre total de cœurs physiques de l’ordinateur. Pour calculer le nombre maximum, divisez le nombre total de cœurs physiques de l’ordinateur par 2. Dans l’exemple ci-dessus, les deux nœuds sont sur des machines comportant 8 cœurs physiques. Lorsque vous installez le backgrounder, Tableau Server installe automatiquement une instance du moteur de données.

**Remarque :** cette configuration suppose que Tableau Prep Conductor n’est pas activé sur votre Tableau Server. Si vous utilisez Tableau Prep Conductor pour planifier et gérer les flux, et que votre environnement utilise les extraits de manière intensive, nous vous recommandons d’avoir au moins 3 nœuds et d’utiliser la configuration 3 nœuds décrite plus loin dans cette rubrique.

Lorsque vous surveillez et collectez des données sur les performances et l’utilisation, vous pouvez ajuster et configurer le nombre d’instances pour ces processus. Par exemple, sur le nœud dédié à l’exécution du backgrounder, vous pouvez initialement définir le nombre de backgrounders sur le minimum recommandé (nombre total de cœurs divisés par quatre) et augmenter le nombre de processus backgrounder ultérieurement si vous constatez que :

- Les actualisations d’extraits demandent beaucoup de temps
- Les abonnements et les alertes ne sont pas terminées à temps

Pour le backgrounder dédié ou les nœuds Tableau Prep Conductor, en fonction de la charge de travail et des ressources système, vous devrez peut-être augmenter ou diminuer le nombre d’instances de backgrounder ou de Tableau Prep Conductor. L’ajustement du nombre de ces instances peut avoir un impact positif ou négatif sur le fonctionnement du nœud. Vous êtes responsable de la surveillance attentive des ressources RAM et CPU ainsi que d’autres aspects de Tableau Server afin de déterminer la meilleure configuration pour votre environnement et les charges de travail. Les recommandations décrites ici sont des points de départ adaptés au cas d’utilisation moyen et peuvent ne pas répondre à vos besoins spécifiques. Si vous avez besoin d’une aide supplémentaire, contactez [Tableau Professional Services](https://www.tableau.com/fr-fr/resources/teams-organizations/professional-services).

Pour plus d’informations sur l’ajustement des performances, consultez la rubrique [Réglage des performances](https://help.tableau.com/current/server/fr-fr/perf_tuning.htm).

### Installation à deux nœuds (spécialement pour les environnements de flux)

Commencez par une configuration à deux nœuds si vous prévoyez de publier, programmer et gérer des flux sur votre Tableau Server.

**Important :** les configurations à deux nœuds ne répondent pas aux besoins minimum de haute disponibilité. Si vous avez besoin d’un système à haute disponibilité, consultez [Installations à haute disponibilité (HA)](#ha).

#### Configuration du serveur

![Diagramme de topologie à deux nœuds de Tableau Server avec un deuxième nœud Prep Conductor dédié. ](/tableau/current/fr-fr/server/fr-fr/Img/baseline_config_twonode_prepconductor1.png)

- Sur le nœud initial, installez tous les processus. Vous trouverez ci-dessous le nombre de processus pour un machine à 8 cœurs :
    
    - VizQL Server : définissez sur 2 instances. (Calcul par défaut : nombre de cœurs physiques divisés par 4, jusqu’à un maximum de 4 ).
    - Serveur de cache et serveur de données : définissez sur 2 instances. Une instance de la fonctionnalité « Parlez aux données » (Ask Data) est automatiquement configurée sur le nœud qui possède le serveur de données.
    - Backgrounder : minimum 2, maximum 4. Le diagramme ci-dessus affiche le maximum pour un nœud à 8 cœurs. Tableau Prep Conductor est automatiquement configuré sur le nœud où vous avez installé le backgrounder. Sur le nœud initial, définissez le rôle de nœud Backgrounder sur l’exécution de tous les types de tâches, y compris les flux, en utilisant la configuration tsm `tsm topology set-node-role`. Pour plus d’informations, consultez [Topologie tsm set-node-role](https://help.tableau.com/current/server/fr-fr/cli_topology_tsm.htm#TSMSetNodeRole).
    - Serveur d’indexation et de recherche : la mémoire du Serveur d’indexation et de recherche peut être paramétrée à l’aide de l’option TSM `indexandsearchserver.vmopts` de manière à améliorer les performances. Consultez [Options tsm configuration set](https://help.tableau.com/current/server/fr-fr/cli_configuration-set_tsm.htm) pour plus d’informations.
    - Tous les autres processus, une seule instance du processus est installée, quel que soit le matériel. Une instance de conteneur de microservices interactif est installée sur un nœud sur lequel le serveur d’application est activé, et une instance de conteneur de microservices non interactif est installée sur un nœud sur lequel le backgrounder est activé.
- Sur le deuxième nœud, configurez le backgrounder et Tableau Prep Conductor pour prendre en charge les flux.
    
    - Isolez le backgrounder sur le nœud supplémentaire et configurez-le pour qu’il n’exécute que les flux. Utilisez la commande tsm `tsm topology set-node-role` pour configurer ce paramètre. Pour plus d’informations, consultez [Topologie tsm set-node-role](https://help.tableau.com/current/server/fr-fr/cli_topology_tsm.htm#TSMSetNodeRole).

**Remarque :** si votre environnement utilise les extraits de manière intensive, et que vous programmez et gérez des flux sur votre serveur, ou que vous avez besoin de prendre en charge des flux avec des charges de travail intensives, nous vous recommandons d’utiliser la configuration à 3 nœuds décrite ci-dessous.

### Installations à haute disponibilité (HA)

#### Recommandations

Une installation à haute disponibilité (HA) de Tableau Server est une installation distribuée conçue pour maximiser la disponibilité de Tableau Server. La haute disponibilité signifie que le système est disponible avec une durée minimale d’immobilisation. Pour intégrer la redondance dans les éléments liés à la haute disponibilité, par exemple le référentiel, la redondance de fichiers et le basculement, vous avez besoin d’un **minimum de trois nœuds**. La tolérance en matière de temps d’immobilisation varie selon chaque organisation et dépend des contrats de niveau de service que vous avez conclus dans votre entreprise.

La haute disponibilité est atteinte en éliminant les points de défaillance uniques, en détectant les défaillances et en configurant un système de basculement fiable. La haute disponibilité dans Tableau Server est principalement atteinte par :

- Redondance de fichiers avec plusieurs instances de répertoire de fichiers/moteur de données.
- Référentiel actif/passif sur deux nœuds.
- Serveur d’indexation et de recherche sur les trois nœuds.
- Ajout d’un équilibreur de charge externe afin que votre installation résiste aux défaillances de passerelle et que les demandes soient uniquement acheminées vers des processus de passerelle opérationnels.

#### Configuration du serveur

Configuration à trois nœuds :

![Topologie haute disponibilité de base à trois nœuds pour Tableau Server](/tableau/current/fr-fr/server/fr-fr/Img/baseline_config_ha_tsm1.png)

- Pour créer la redondance, vous devez ajouter des nœuds supplémentaires afin d’héberger les instances du référentiel et les processus de répertoire de fichiers/moteur de données. Vous pouvez ajouter des instances d’autres processus, y compris plusieurs instances d’un processus sur un nœud.
- Pour créer une redondance pour le type de tâches de backgrounder, configurez l’un des nœuds (nœud initial dans cet exemple) pour qu’il exécute tous les types de tâches. Les backgrounders exécutent tous les types de tâches par défaut. Sur l’un des nœuds supplémentaires, configurez le backgrounder pour qu’il exécute uniquement les flux, et l’autre nœud supplémentaire pour qu’il exécute toutes les tâches, à l’exception des flux.
- Le bon fonctionnement de Tableau Server dépend du bon fonctionnement du service de coordination. Pour les installations de serveurs sur trois nœuds ou plus, nous vous recommandons d’ajouter des instances supplémentaires de service de coordination en déployant un nouvel ensemble de service de coordination. Vous bénéficierez ainsi de redondance et d’une disponibilité améliorée en cas de problème avec une instance du service de coordination. Pour plus d’informations, voir [Déployer un ensemble de service de coordination](https://help.tableau.com/current/server/fr-fr/distrib_ha_zk.htm).
- La mémoire du Serveur d’indexation et de recherche est ajoutée sur les trois nœuds à des fins de redondance et peut être paramétrée à l’aide de l’option de configuration TSM `indexandsearchserver.vmopts` de manière à améliorer les performances. Consultez [indexandsearchserver.vmopts](https://help.tableau.com/current/server/fr-fr/cli_configuration-set_tsm.htm#indexandsearchserver) pour plus d’informations.
- Pour réduire la vulnérabilité du système, vous pouvez exécuter plusieurs passerelles et des instances supplémentaires de certains processus du serveur. Pour ce faire, le nombre minimum d’ordinateurs requis est de trois.
- Le référentiel a également été déplacé depuis le nœud initial vers l’un des nœuds supplémentaires, et une seconde instance passive a été ajoutée à l’autre nouveau nœud.
- Une instance de conteneur de microservices interactif est installée sur un nœud sur lequel le serveur d’application est activé, et une instance de conteneur de microservices non interactif est installée sur un nœud sur lequel le backgrounder est activé.
    
    Pour le backgrounder dédié ou les nœuds Tableau Prep Conductor, en fonction de la charge de travail et des ressources système, vous devrez peut-être augmenter ou diminuer le nombre d’instances de backgrounder ou de Tableau Prep Conductor. L’ajustement du nombre de ces instances sur le nœud peut avoir un impact positif ou négatif sur le fonctionnement du nœud. Vous êtes responsable de la surveillance attentive des ressources RAM et CPU ainsi que d’autres aspects de Tableau Server afin de déterminer la meilleure configuration pour votre environnement et les charges de travail. Les recommandations décrites ici sont des points de départ adaptés au cas d’utilisation moyen et peuvent ne pas répondre à vos besoins spécifiques. Si vous avez besoin d’une aide supplémentaire, contactez [Tableau Professional Services](https://www.tableau.com/fr-fr/resources/teams-organizations/professional-services).

**REMARQUE :** dans certains cas, vous pouvez souhaiter limiter les processus qui s’exécutent sur votre nœud initial. pour diverses raisons, par exemple exécuter aussi peu de processus que possible sur le nœud afin de limiter les demandes de traitement sur le nœud. Vous pouvez également supprimer des processus Tableau Server sous licence du nœud si vous avez une licence basée sur des cœurs et que vous ne souhaitez pas comptabiliser les cœurs du nœud initial dans votre utilisation des cœurs. Pour plus d’informations sur les processus Tableau Server sous licence, consultez [Processus Tableau Server](https://help.tableau.com/current/server/fr-fr/processes.htm) depuis le nœud.

### Déploiements avec machines virtuelles et cloud public

En général, les considérations et recommandations décrites dans cette rubrique s’appliquent aux environnements virtuels et déploiements dans le cloud.

Si vous exécutez Tableau Server dans un environnement virtuel, utilisez les bonnes pratiques concernant l’hôte de la machine virtuelle pour allouer la vCPU en fonction du nombre de cœurs de processeur physiques sur l’hôte de la machine virtuelle. En règle générale, 2 vCPU = 1 cœur physique pour Tableau Server. Par exemple, pour les installations AWS, la recommandation de 4 cœurs au minimum équivaut à 8 vCPU AWS.

Pour plus d’informations sur les déploiements basés sur le cloud, consultez :

- [Auto-héberger Tableau Server dans un service de cloud public](https://help.tableau.com/current/server/fr-fr/ts_tableau_server_cloud_overview.htm).

## Aller au-delà les configurations de base

Si vous planifiez un système dont la configuration dépasse les limites documentées ici, contactez les [Services professionnels Tableau](https://www.tableau.com/fr-fr/support/consulting).

#### Considérations relatives aux pics d’utilisation de VizQL

Pour des performances optimales dans Tableau Server, nous vous recommandons d’isoler le référentiel sur un nœud dédié de votre déploiement. Si vous disposez d’une licence Advanced Management, envisagez d’exécuter le référentiel en tant que base de données externe.

Si votre organisation a une charge maximale de plus de 1 000 sessions VizQL par heure, nous vous recommandons également d’exécuter Tableau Server sur Linux. Dans ce cas, les sessions VizQL font référence à toutes les actions utilisateur qui affichent ou génèrent des visualisations à partir de Tableau Server.

Pour plus d’informations, consultez [Référentiel externe Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/server_external_repo.htm).

#### Considérations relatives à la récupération d’urgence

Si les configurations HA réduisent les temps d’immobilisation, vous pouvez par contre toujours rencontrer des défaillances en cas de sinistre ou de panne matérielle. Outre les considérations ci-dessus, vous devriez évaluer l’importance de la récupération d’urgence dans votre entreprise et prévoir un déploiement qui vous aide à atteindre vos objectifs en matière de récupération d’urgence.

Lorsque vous planifiez la récupération d’urgence dans votre environnement Tableau, prenez en compte les deux facteurs principaux suivants :

- Objectif de délai de récupération (RTO), une mesure qui évalue la durée d’immobilisation que votre entreprise peut accepter avant une reprise complète d’activité.
    
    - Influence la fréquence de restauration des sauvegardes sur un cluster alternatif et la quantité d’investissements en infrastructure.
- Objectif de point de récupération (RPO), une mesure qui indique la quantité de perte de données que votre entreprise peut tolérer.
    
    - Influence la fréquence des sauvegardes de votre système.
    - Pour Tableau Server, le RPO ne peut pas être plus court que la durée nécessaire à une sauvegarde complète du serveur.

Le schéma ci-dessous illustre comment planifier divers exigences RTO :

![Un diagramme affiche des conseils pour planifier les exigences des objectifs de temps de récupération.](/tableau/current/fr-fr/server/fr-fr/Img/baseline_config_dr.png)

#### Évolutivité de Tableau Server

Ces configurations de base peuvent ne pas être suffisantes à mesure que vos besoins changent et augmentent, et vous devrez peut-être faire évoluer votre installation Tableau Server au-delà de ces configurations. Comme toute plate-forme d’entreprise, Tableau Server monte en puissance en ajoutant des processeurs, de la mémoire et de l’espace disque à des nœuds existants, et augmente en capacité en ajoutant des nœuds supplémentaires à un cluster. L’évolutivité et les performances dépendant toutefois largement des systèmes externes et de l’activité des utilisateurs. La configuration de votre Tableau Server peut varier selon vos besoins et des variables :

![Un diagramme illustre les facteurs influençant les performances de la base de données, notamment l’environnement, les données, la charge de travail et l’utilisation.](/tableau/current/fr-fr/server/fr-fr/Img/baseline_config_variables.png)

Pour plus d’informations sur l’évolutivité de Tableau Server et les facteurs affectant l’évolutivité, consultez le [Livre blanc Évolutivité de Tableau Server](https://www.tableau.com/fr-fr/learn/whitepapers/tableau-server-scalability-10-5) (en anglais).