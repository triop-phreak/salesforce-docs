---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7bf79e3b03f4776df02b9e93d6fbfd8192c85334eb512c2972be595bc6b6b9ac
title: Configurations de base recommandées
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/server_baseline_config.md
canonical_url: https://help.tableau.com/current/server/fr-ca/server_baseline_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 91f5c4e31469df727b7795442410f13366a918327567d3db4002098e3258144c
description: Understand recommended baseline configurations for Tableau Server deployments.
---
[Passer au contenu principal](#main-content)

# Configurations de base recommandées

Pour déterminer la topologie (nombre de nœuds, nombre de processus Tableau Server) de votre déploiement Tableau Server, vous devez prendre en compte ces variables : votre environnement, vos sources de données et leur gestion afin de fournir un accès, une charge de travail et une utilisation des données en libre-service. Toutefois, vous ne disposez pas nécessairement d’informations suffisantes sur ces variables au moment du déploiement initial de Tableau Server. Cette rubrique décrit trois architectures de base qui peuvent servir de points de départ pour vos installations Tableau Server.

## Validation de votre plan de déploiement de serveur

Avant de vous engager à installer un nouveau déploiement Tableau Server dans votre organisation, assurez-vous d’évaluer soigneusement vos options. Pour la plupart des organisations, Tableau Cloud fournira une solution d’analyse plus fiable, performante et rentable par rapport à l’auto-hébergement de Tableau Server. Pour plus d’informations sur la viabilité de Tableau Cloud pour votre organisation, consultez ce billet de blogue : [Should I move my analytics to the cloud?](https://www.tableau.com/fr-ca/blog/should-i-move-my-analytics-cloud)

Vous utilisez déjà Tableau Server et souhaitez migrer vers Tableau Cloud? Consultez [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/emg_intro.htm).

## Recommandations matérielles pour les installations de production

Les recommandations matérielles pour les installations de production de Tableau Server ci-dessous sont basées sur le matériel utilisé par l’équipe Tableau pour tester l’évolutivité de Tableau Server. Nous vous suggérons d’utiliser ces recommandations comme point de départ pour vos déploiements de production. Pour les déploiements de preuve de concept (PoC), nous vous recommandons d’utiliser Tableau Cloud. Pour plus d’informations, consultez [Configuration matérielle minimale requise pour l’installation](https://help.tableau.com/current/server/fr-ca/server_hardware_min.htm#MinReq).

<table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Type d’installation</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Processeur</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Unité centrale de traitement</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>RAM</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Espace disque disponible</i></p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3"><p>Nœud unique</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>64&nbsp;bits (chipsets&nbsp;x86_64)</li><li>Doit prendre en charge les ensembles d’instructions SSE4.2 et POPCNT</li><li>Les processeurs ARM ne sont pas pris en charge</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>8&nbsp;cœurs (16&nbsp;processeurs virtuels), 2,0&nbsp;GHz ou plus</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Version&nbsp;2022.3 et versions ultérieures&nbsp;:</p><ul><li>128&nbsp;Go</li></ul><p>Versions&nbsp;2021.4.0 à la version&nbsp;2022.1.x&nbsp;:</p><ul><li>64&nbsp;Go</li></ul><p>Version 2021.3.x et versions antérieures&nbsp;:</p><ul><li>32&nbsp;Go</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>500&nbsp;Go - 1&nbsp;To</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Si vous ajoutez Tableau Prep Conductor à votre installation Tableau Server, nous vous recommandons d’ajouter un deuxième nœud et de le dédier à l’exécution de Tableau Server Prep Conductor. Ce nœud doit comporter un minimum de 4&nbsp;cœurs (8&nbsp;processeurs virtuels) et 16&nbsp;Go de RAM.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Mémoire swap recommandée : paramètre de fichier d’échange par défaut de Windows. </td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Déploiements multinœud et dans toute l’entreprise</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" colspan="4"><p colspan="4">Communiquez avec Tableau pour obtenir des conseils techniques.</p><p>Les nœuds doivent présenter ou dépasser les recommandations matérielles minimales, sauf dans les cas suivants&nbsp;:</p><ul><li><p>Nœuds Gestionnaire de processus en arrière-plan dédiés exécutant jusqu’à deux instances du gestionnaire de processus en arrière-plan, où 4&nbsp;cœurs peuvent être acceptables.</p></li><li><p>Nœud dédié pour Tableau Prep Conductor&nbsp;: 4 cœurs (8&nbsp;processeurs virtuels) et 16&nbsp;Go de RAM au minimum.</p></li><li><p>Nœud dédié pour la passerelle indépendante&nbsp;: 2&nbsp;cœurs (4&nbsp;processeurs virtuels), 8&nbsp;Go de RAM et 100&nbsp;Go d’espace disque disponible au minimum.</p></li></ul></td></tr></tbody></table>

**Remarque :** Pour les déploiements utilisant des machines virtuelles, Tableau recommande d’utiliser des processeurs dédiés. Si vous exécutez Tableau Server dans un environnement virtuel, utilisez les bonnes pratiques concernant l’hôte de la machine virtuelle pour allouer la vCPU en fonction du nombre de cœurs de processeur physiques sur l’hôte de la machine virtuelle. En règle générale, 2 vCPU = 1 cœur physique pour Tableau Server. Par exemple, pour les installations AWS, la recommandation de 4 cœurs au minimum équivaut à 8 vCPU AWS. De même, suivez les meilleures pratiques fournies par votre fournisseur d’infrastructure virtuelle afin que Tableau Server ait accès aux ressources appropriées en matière de processeur, mémoire et données. Si vous installez Tableau Server dans un environnement virtuel ou un déploiement basé dans le nuage, consultez la section [Déploiements avec machines virtuelles et nuage public](#virtual_and_cloud) plus loin dans cette rubrique.

### Estimation de l’espace disque

Plusieurs facteurs affectent les besoins en espace disque, par exemple selon que vous publierez ou non des extraits, selon les flux, et le nombre de classeurs sur Tableau Server. Pour plus d’informations consultez [Exigences d’espace disque](https://help.tableau.com/current/server/fr-ca/requ_diskspace.htm).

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

![Schéma de topologie pour un seul nœud Tableau Server](/tableau/current/fr-ca/server/fr-ca/Img/baseline_config_onenode1.png)

- Nœud de serveur unique autonome avec tous les processus installés sur une machine.
- Par défaut, le programme d’installation de Tableau Server configure le nombre d’instances de processus en se basant uniquement sur le matériel de la machine. Nous vous recommandons de conserver la configuration par défaut comme point de départ. Vous trouverez ci-dessous le nombre de processus pour un machine à 8 cœurs .
    
    - VizQL Server : définissez sur 2 instances (calcul par défaut : nombre de cœurs physiques divisés par 4, jusqu’à un maximum de 4).
    - Gestionnaire de processus en arrière-plan, serveur de cache et serveur de données : définissez sur 2 instances.
    - Tous les autres processus, une seule instance du processus est installée, quel que soit le matériel.

Remarque : Une instance de Tableau Prep Conductor est automatiquement configurée avec le gestionnaire de processus en arrière-plan, lorsque la clé produit Data Management est activée sur votre serveur. Il est toutefois recommandé d’utiliser un nœud dédié pour Tableau Prep Conductor. Si vous prévoyez d’exécuter des flux sur votre Tableau Server, nous vous recommandons d’utiliser deux nœuds au minimum et de dédier l’un de ces nœuds à l’exécution des flux uniquement. L’exemple de configuration décrit ci-dessus n’inclut pas Tableau Prep Conductor puisqu’il s’agit d’un serveur à nœud unique.

## Installations distribuées

L’exécution de Tableau Server sur plus d’une machine est appelée installation distribuée, ou groupement. Vous pouvez choisir une installation distribuée pour diverses raisons. Par exemple, vous pouvez avoir des environnements avec beaucoup d’extraits, ce qui signifie dédier des ressources matérielles au processus du gestionnaire de processus en arrière-plan. Pour les systèmes ayant besoin de la haute disponibilité, il vous faut un environnement distribué comportant au moins trois nœuds.

### Installations sur deux nœuds (spécialement pour les environnements avec utilisation intensive des extraits)

#### Recommandations

Commencez par une configuration à deux nœuds lorsque les conditions suivantes s’appliquent à votre installation :

- **Environnement utilisant beaucoup les extraits :** La majorité de vos sources de données sont des extraits. Si vous avez simplement quelques extraits extrêmement volumineux, ou de très nombreux petits extraits, votre déploiement peut entrer dans cette catégorie.
- **Actualisations d’extraits fréquentes :** L’actualisation d’un extrait sollicite énormément le processeur. En général, vous pouvez soulager les déploiements où les extraits sont fréquemment actualisés (par exemple plusieurs fois par jour durant les horaires de bureau) en privilégiant le processus en arrière-plan qui gère les tâches d’actualisation.

**Important :** les configurations à deux nœuds ne répondent pas aux besoins minimum de haute disponibilité. Si vous avez besoin d’un système à haute disponibilité, consultez [Installations à haute disponibilité (HA)](#ha).

#### Configuration du serveur

![Schéma de topologie d’un Tableau Server à deux nœuds avec un processus en arrière plan isolé sur le deuxième nœud](/tableau/current/fr-ca/server/fr-ca/Img/baseline_config_twonode_backgrounder_tsm1.png)

- Sur le nœud initial, installez tous les processus à l’exception du gestionnaire de processus en arrière-plan. Vous trouverez ci-dessous le nombre de processus pour un machine à 8 cœurs :
    
    - VizQL Server : définissez sur 2 instances. (Calcul par défaut : nombre de cœurs physiques divisés par 4, jusqu’à un maximum de 4 ).
    - Serveur de cache et serveur de données : définissez sur 2 instances. Une instance de la fonctionnalité « Parlez aux données » (Ask Data) est automatiquement configurée sur le nœud qui possède le serveur de données.
    
    - Serveur d’indexation et de recherche : la mémoire du serveur d’index et de recherche peut être configurée pour améliorer les performances en utilisant l’option de configuration TSM `indexandsearchserver.vmopts`. Consultez [Options tsm configuration set](https://help.tableau.com/current/server/fr-ca/cli_configuration-set_tsm.htm) pour plus d’informations.
    - Tous les autres processus, une seule instance du processus est installée, quel que soit le matériel. Une instance de conteneur de microservices interactif est installée sur un nœud sur lequel le serveur d’applications est activé, et une instance de conteneur de microservices non interactif est installée sur un nœud sur lequel le gestionnaire de processus en arrière-plan est activé.
- Isolez le gestionnaire de processus en arrière-plan sur le nœud supplémentaire. Pour calculer le nombre minimum de processus du gestionnaire de processus en arrière-plan à exécuter sur ce nœud, divisez par 4 le nombre total de cœurs physiques de l’ordinateur. Pour calculer le nombre maximum, divisez le nombre total de cœurs physiques de l’ordinateur par 2. Dans l’exemple ci-dessus, les deux nœuds sont sur des machines comportant 8 cœurs physiques. Lorsque vous installez le gestionnaire de processus en arrière-plan, Tableau Server installe automatiquement une instance du moteur de données.

**Remarque :** Cette configuration suppose que Tableau Prep Conductor n’est pas activé sur votre Tableau Server. Si vous utilisez Tableau Prep Conductor pour programmer et gérer les flux, et que votre environnement utilise les extraits de manière intensive ou doit prendre en charge des flux avec des charges de travail intensives, nous vous recommandons d’avoir au moins 3 nœuds et d’utiliser la configuration à 3 nœuds décrite plus loin dans cette rubrique.

Lorsque vous surveillez et collectez des données sur les performances et l’utilisation, vous pouvez ajuster et configurer le nombre d’instances pour ces processus. Par exemple, sur le nœud dédié à l’exécution du gestionnaire de processus en arrière-plan, vous pouvez initialement définir le nombre de gestionnaires de processus en arrière-plan au minimum recommandé (nombre total de cœurs divisé par quatre), et augmenter le nombre de processus en arrière-plan ultérieurement si vous constatez que :

- Les actualisations d’extraits demandent beaucoup de temps
- Les abonnements et les alertes ne sont pas terminés à temps

Pour les nœuds dédiés au gestionnaire de processus en arrière-plan ou à Tableau Prep Conductor, en fonction de la charge de travail et des ressources système, vous devrez peut-être augmenter ou diminuer le nombre d’instances du gestionnaire de processus en arrière-plan ou de Tableau Prep Conductor. En ajustant le nombre de ces instances, cela peut avoir un impact positif et négatif sur les performances des nœuds. Vous êtes chargé de surveiller attentivement les ressources RAM et UCT ainsi que d’autres aspects de Tableau Server, afin de déterminer la meilleure configuration pour votre environnement et vos charges de travail. Les recommandations décrites ici sont des bases de départ censées répondre à un cas d’utilisation moyen et ne seront peut-être pas adaptées à vos besoins spécifiques. Si vous avez besoin d’aide supplémentaire, communiquez avec les [services de conseil de Tableau](https://www.tableau.com/fr-ca/resources/teams-organizations/professional-services).

Pour plus d’informations sur l’ajustement des performances, consultez la rubrique [Réglage des performances](https://help.tableau.com/current/server/fr-ca/perf_tuning.htm).

### Installation à deux nœuds (spécialement pour les environnements de flux)

Commencez par une configuration à deux nœuds si vous prévoyez de publier, programmer et gérer des flux sur votre Tableau Server.

**Important :** les configurations à deux nœuds ne répondent pas aux besoins minimum de haute disponibilité. Si vous avez besoin d’un système à haute disponibilité, consultez [Installations à haute disponibilité (HA)](#ha).

#### Configuration du serveur

![Schéma de topologie à deux nœuds de Tableau Server avec un deuxième nœud Prep Conductor dédié. ](/tableau/current/fr-ca/server/fr-ca/Img/baseline_config_twonode_prepconductor1.png)

- Sur le nœud initial, installez tous les processus. Vous trouverez ci-dessous le nombre de processus pour un machine à 8 cœurs :
    
    - VizQL Server : définissez sur 2 instances. (Calcul par défaut : nombre de cœurs physiques divisés par 4, jusqu’à un maximum de 4 ).
    - Serveur de cache et serveur de données : définissez sur 2 instances. Une instance de la fonctionnalité « Parlez aux données » (Ask Data) est automatiquement configurée sur le nœud qui possède le serveur de données.
    - Gestionnaire de processus en arrière-plan : minimum 2, maximum 4. Le diagramme ci-dessus affiche le maximum pour un nœud à 8 cœurs. Tableau Prep Conductor est automatiquement configuré sur le nœud où vous avez installé le gestionnaire de processus en arrière-plan. Sur le nœud initial, définissez le rôle de nœud Gestionnaire de processus en arrière-plan sur l’exécution de tous les types de tâches, y compris les flux, en utilisant la configuration tsm `tsm topology set-node-role`. Pour plus d’informations, consultez [Topologie tsm set-node-role](https://help.tableau.com/current/server/fr-ca/cli_topology_tsm.htm#TSMSetNodeRole).
    - Serveur d’indexation et de recherche : la mémoire du serveur d’indexation et de recherche peut être configurée pour améliorer les performances en utilisant l’option de configuration TSM `indexandsearchserver.vmopts`. Consultez [Options tsm configuration set](https://help.tableau.com/current/server/fr-ca/cli_configuration-set_tsm.htm) pour plus d’informations.
    - Tous les autres processus, une seule instance du processus est installée, quel que soit le matériel. Une instance de conteneur de microservices interactif est installée sur un nœud sur lequel le serveur d’applications est activé, et une instance de conteneur de microservices non interactif est installée sur un nœud sur lequel le gestionnaire de processus en arrière-plan est activé.
- Sur le second nœud, configurez le gestionnaire de processus en arrière-plan et Tableau Prep Conductor pour prendre en charge les flux.
    
    - Isolez le gestionnaire de processus en arrière-plan sur le nœud supplémentaire et configurez-le pour qu’il n’exécute que les flux. Utilisez la commande tsm `tsm topology set-node-role` pour configurer ce paramètre. Pour plus d’informations, consultez [Topologie tsm set-node-role](https://help.tableau.com/current/server/fr-ca/cli_topology_tsm.htm#TSMSetNodeRole).

**Remarque :** Si votre environnement utilise les extraits de manière intensive, et que vous programmez et gérez des flux sur votre serveur ou que vous devez prendre en charge des flux avec des charges de travail intensives, nous vous recommandons d’utiliser la configuration à 3 nœuds décrite ci-dessous.

### Installations à haute disponibilité (HA)

#### Recommandations

Une installation haute disponibilité (HA) de Tableau Server est une installation distribuée conçue pour maximiser la disponibilité de Tableau Server. La haute disponibilité signifie que le système est disponible avec une durée minimale d’immobilisation. Pour intégrer la redondance dans les éléments liés à la haute disponibilité, par exemple le référentiel, la redondance de fichiers et le basculement, vous avez besoin d’un **minimum de trois nœuds**. La tolérance en matière de temps d’immobilisation varie selon chaque organisation et dépend des contrats de niveau de service que vous avez conclus dans votre entreprise.

La haute disponibilité est atteinte en éliminant les points de défaillance uniques, en détectant les défaillances et en configurant un système de basculement fiable. La haute disponibilité dans Tableau Server est principalement atteinte par :

- Redondance de fichiers avec plusieurs instances de stockage de fichiers/moteur de données.
- Référentiel actif/passif sur deux nœuds.
- Serveur d’indexation et de recherche sur les trois nœuds.
- Ajout d’un équilibreur de charge externe afin que votre installation résiste aux défaillances de passerelle et que les demandes soient uniquement acheminées vers des processus de passerelle opérationnels.

#### Configuration du serveur

Configuration à trois nœuds :

![Topologie haute disponibilité à trois nœuds de base pour Tableau Server](/tableau/current/fr-ca/server/fr-ca/Img/baseline_config_ha_tsm1.png)

- Pour créer la redondance, vous devez ajouter des nœuds supplémentaires afin d’héberger les instances du référentiel et les processus de stockage de fichiers/moteur de données. Vous pouvez ajouter des instances d’autres processus, y compris plusieurs instances d’un processus sur un nœud.
- Pour créer une redondance pour le type de tâches de gestionnaire de processus en arrière-plan, configurez l’un des nœuds (nœud initial dans cet exemple) pour qu’il exécute tous les types de tâches. Les gestionnaires de processus en arrière-plan exécutent tous les types de tâches par défaut. Sur l’un des nœuds supplémentaires, configurez le gestionnaire de processus en arrière-plan pour qu’il exécute uniquement les flux, et l’autre nœud supplémentaire pour qu’il exécute toutes les tâches, à l’exception des flux.
- Le bon fonctionnement de Tableau Server dépend du bon fonctionnement du service de coordination. Pour les installations de serveurs sur trois nœuds ou plus, nous vous recommandons d’ajouter des instances supplémentaires de service de coordination en déployant un nouvel ensemble de service de coordination. Vous bénéficierez ainsi de redondance et d’une disponibilité améliorée en cas de problème avec une instance du service de coordination. Pour plus d’informations, consultez [Déployer un ensemble de service de coordination](https://help.tableau.com/current/server/fr-ca/distrib_ha_zk.htm).
- La mémoire du serveur d’indexation et de recherche est ajoutée aux trois nœuds pour la redondance et peut être configurée pour améliorer les performances à l’aide de l’option de configuration TSM `indexandsearchserver.vmopts`. Consultez [indexandsearchserver.vmopts](https://help.tableau.com/current/server/fr-ca/cli_configuration-set_tsm.htm#indexandsearchserver) pour plus d’informations.
- Pour réduire la vulnérabilité du système, vous pouvez exécuter plusieurs passerelles et des instances supplémentaires de certains processus du serveur. Pour ce faire, le nombre minimum d’ordinateurs requis est de trois.
- Le référentiel a également été déplacé depuis le nœud initial vers l’un des nœuds supplémentaires, et une seconde instance passive a été ajoutée à l’autre nouveau nœud.
- Une instance de conteneur de microservices interactif est installée sur un nœud sur lequel le serveur d’applications est activé, et une instance de conteneur de microservices non interactif est installée sur un nœud sur lequel le gestionnaire de processus en arrière-plan est activé.
    
    Pour les nœuds dédiés au gestionnaire de processus en arrière-plan ou à Tableau Prep Conductor, en fonction de la charge de travail et des ressources système, vous devrez peut-être augmenter ou diminuer le nombre d’instances du gestionnaire de processus en arrière-plan ou de Tableau Prep Conductor. En ajustant le nombre de ces instances sur le nœud, cela peut avoir un impact positif et négatif sur les performances des nœuds. Vous êtes chargé de surveiller attentivement les ressources RAM et UCT ainsi que d’autres aspects de Tableau Server, afin de déterminer la meilleure configuration pour votre environnement et vos charges de travail. Les recommandations décrites ici sont des bases de départ censées répondre à un cas d’utilisation moyen et ne seront peut-être pas adaptées à vos besoins spécifiques. Si vous avez besoin d’aide supplémentaire, communiquez avec les [services de conseil de Tableau](https://www.tableau.com/fr-ca/resources/teams-organizations/professional-services).

**REMARQUE :** dans certains cas, vous pouvez souhaiter limiter les processus qui s’exécutent sur votre nœud initial. pour diverses raisons, par exemple exécuter aussi peu de processus que possible sur le nœud afin de limiter les demandes de traitement sur le nœud. Vous pouvez également supprimer des processus Tableau Server sous licence du nœud si vous avez une licence basée sur des cœurs et que vous ne souhaitez pas comptabiliser les cœurs du nœud initial dans votre utilisation des cœurs. Pour plus d’informations sur les processus Tableau Server sous licence, consultez [Processus Tableau Server](https://help.tableau.com/current/server/fr-ca/processes.htm) depuis le nœud.

### Déploiements avec machines virtuelles et nuage public

En général, les considérations et recommandations décrites dans cette rubrique s’appliquent aux environnements virtuels et déploiements dans le nuage.

Si vous exécutez Tableau Server dans un environnement virtuel, utilisez les bonnes pratiques concernant l’hôte de la machine virtuelle pour allouer la vCPU en fonction du nombre de cœurs de processeur physiques sur l’hôte de la machine virtuelle. En règle générale, 2 vCPU = 1 cœur physique pour Tableau Server. Par exemple, pour les installations AWS, la recommandation de 4 cœurs au minimum équivaut à 8 vCPU AWS.

Pour plus d’informations sur les déploiements dans le nuage, consultez :

- [Hébergement autonome du serveur Tableau dans un service de nuage public](https://help.tableau.com/current/server/fr-ca/ts_tableau_server_cloud_overview.htm).

## Aller au-delà les configurations de base

Si vous planifiez un système dont la configuration dépasse les limites documentées ici, contactez les [Services professionnels Tableau](https://www.tableau.com/fr-ca/support/consulting).

#### Considérations relatives à l’utilisation maximale de High VizQL

Pour des performances optimales pour Tableau Server, nous vous recommandons d’isoler le référentiel sur un nœud dédié dans votre déploiement. Si vous disposez d’une licence Advanced Management, envisagez d’exécuter le référentiel en tant que base de données externe.

Si votre organisation a une charge maximale de plus de 1 000 sessions VizQL par heure, nous vous recommandons également d’exécuter Tableau Server sur Linux. Dans ce scénario, les sessions VizQL font référence à toutes les actions utilisateur qui affichent ou génèrent des visualisations à partir de Tableau Server.

Pour plus d’informations, consultez [Référentiel externe Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/server_external_repo.htm).

#### Considérations relatives à la récupération d’urgence

Si les configurations HA réduisent les temps d’immobilisation, vous pouvez par contre toujours rencontrer des défaillances en cas de sinistre ou de panne matérielle. Outre les considérations ci-dessus, vous devriez évaluer l’importance de la récupération d’urgence dans votre entreprise et prévoir un déploiement qui vous aide à atteindre vos objectifs en matière de récupération d’urgence.

Lorsque vous planifiez la récupération d’urgence dans votre environnement Tableau, prenez en compte les deux facteurs principaux suivants :

- Objectif de délai de récupération (RTO), une mesure qui évalue la durée d’immobilisation que votre entreprise peut accepter avant une reprise complète d’activité.
    
    - Influence la fréquence de restauration des sauvegardes sur un groupement alternatif et la quantité d’investissements en infrastructure.
- Objectif de point de récupération (RPO), une mesure qui indique la quantité de perte de données que votre entreprise peut tolérer.
    
    - Influence la fréquence des sauvegardes de votre système.
    - Pour Tableau Server, le RPO ne peut pas être plus court que la durée nécessaire à une sauvegarde complète du serveur.

Le schéma ci-dessous illustre comment planifier divers exigences RTO :

![Un diagramme affiche des conseils pour planifier les exigences relatives aux objectifs de délai de récupération.](/tableau/current/fr-ca/server/fr-ca/Img/baseline_config_dr.png)

#### Évolutivité de Tableau Server

Ces configurations de base peuvent ne pas être suffisantes à mesure que vos besoins changent et augmentent, et vous devrez peut-être faire évoluer votre installation Tableau Server au-delà de ces configurations. Comme toute plateforme d’entreprise, Tableau Server monte en puissance en ajoutant des processeurs, de la mémoire et de l’espace disque à des nœuds existants, et augmente en capacité en ajoutant des nœuds à un groupement. L’évolutivité et les performances dépendant toutefois largement des systèmes externes et de l’activité des utilisateurs. La configuration de votre Tableau Server peut varier selon vos besoins et des variables :

![Un diagramme illustre les facteurs qui influencent les performances de la base de données, notamment l’environnement, les données, la charge de travail et l’utilisation.](/tableau/current/fr-ca/server/fr-ca/Img/baseline_config_variables.png)

Pour plus d’informations sur l’évolutivité de Tableau Server et les facteurs affectant l’évolutivité, consultez le [Document technique Évolutivité de Tableau Server](https://www.tableau.com/fr-ca/learn/whitepapers/tableau-server-scalability-10-5) (en anglais).