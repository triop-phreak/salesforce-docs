---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ba44d3ef2c0b0ac288079e3fbca358a1b5373c462b8d7ab5fbe98cbdd746c522
title: Déploiement automatique de Tableau Server sur AWS dans un environnement distribué
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/ts_aws_multiple_server.md
canonical_url: https://help.tableau.com/current/server/fr-ca/ts_aws_multiple_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 52651d90e19d72928340afb97f12e6b0bf756855c2695677101b602a666abe0a
description: Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Déploiement automatique de Tableau Server sur AWS dans un environnement distribué

## Ceci est un contenu archivé

Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour.

Pour consulter le dernier contenu de déploiement de Tableau Server, consultez le et la section [Déployer](https://help.tableau.com/current/server/fr-ca/install.htm) de l’aide de Tableau Server.

Pour les clients qui ont accès, nous recommandons Tableau Cloud. Pour en savoir plus, consultez :

- [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/emg_intro.htm)
- [Version d’évaluation de Tableau Cloud pour administrateur](https://help.tableau.com/current/server-linux/fr-ca/install.htm)
- [Tableau Cloud : Premiers pas pour l’administrateur](https://www.tableau.com/fr-ca/learn/get-started/online-admin)

## Introduction

Vous pouvez exécuter Tableau Server sur deux machines virtuelles (VM) dans un environnement distribué, également appelé groupement. Par contre, si vous souhaitez exécuter Tableau Server dans un environnement distribué à haute disponibilité, également appelé groupement, vous devez lancer au moins trois instances Amazon EC2 du même type et de la même capacité sur votre Amazon Virtual Private Cloud (VPC) et les configurer comme nœuds supplémentaires.

Le scénario suivant part de l’hypothèse que vous avez trois instances Amazon EC2 avec Tableau Server installé sur chaque instance. Une instance est configurée comme nœud initial, et les deux autres instances sont configurées comme nœuds supplémentaires.

Les étapes suivantes expliquent comment installer et déployer Tableau Server sur un groupement de trois instances Amazon EC2 dans une configuration à haute disponibilité et évolutivité.

## Étape 1 : Créer un nuage virtuel privé (NVP)

Les étapes suivantes partent de l’hypothèse que votre Amazon VPC comporte au moins six sous-réseaux (trois publics et trois privés) dans différentes zones de disponibilité, comme montré ci-dessous. Assurez-vous d’utiliser des adresses IP statiques lorsque vous configurez les adresses IP. Pour en savoir plus sur la création d’un NVP avec sous-réseaux publics et privés, consultez [Scénario 2 : VPC avec sous-réseaux publics et privés](http://docs.aws.amazon.com/AmazonVPC/latest/UserGuide/VPC_Scenario2.html) dans le _guide de l’utilisateur d’Amazon Virtual Private Cloud_ sur le site Web d’AWS.

![Schéma d’un nuage privé virtuel avec trois zones de disponibilité.](/tableau/current/fr-ca/server/fr-ca/Img/ts_aws_three_az.png)

Lancez une instance EC2 sur chacun des trois sous-réseaux de votre VPC que vous utiliserez comme passerelles de Bureau distant.

Pour plus d’informations sur le lancement et la connexion à une instance Windows, consultez [Bien démarrer avec les instances Amazon EC2 sous Windows](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/EC2Win_GetStarted.html) dans le _guide de l’utilisateur d’Amazon EC2 pour les instances Windows_ sur le site Web d’AWS.

## (Facultatif) Étape 2 : Créer un annuaire AWS Directory Service pour le VPC

Suivez les étapes décrites dans la section [Création d’un annuaire Simple AD](https://docs.aws.amazon.com/directoryservice/latest/admin-guide/how_to_create_simple_ad.html) du _Guide d’administration AWS Directory Service_ sur le site Web AWS pour créer un annuaire basé Samba entièrement géré dans AWS. Lorsque vous créez un annuaire avec Microsoft AD, AWS Directory Service crée deux serveurs d’annuaire et serveurs DNS. Les serveurs d’annuaire sont créés dans différents sous-réseaux de votre Amazon VPC à des fins de redondance, afin que votre annuaire reste accessible même en cas de panne.

Utilisez les deux sous-réseaux privés disponibles dans votre Amazon VPC pour créer Microsoft AD afin de pouvoir exécuter Tableau Server sur différentes zones de disponibilité.

## Étape 3 : Déployer trois instances Amazon EC2

Déployez trois instances Amazon EC2 sur trois zones de disponibilité, comme affiché dans la figure suivante. Vous installerez Tableau Server sur le premier nœud en tant que serveur initial et Tableau Server sur les deux nœuds restants en tant que serveurs supplémentaires. Toutes les instances doivent être du même type et de la même capacité.

Ces instances Amazon EC2 peuvent être jointes automatiquement au domaine Simple AD créé à l’étape 2 sur la console ou en suivant les étapes décrites dans [Joindre une instance Windows à un domaine AWS Directory Service](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-join-aws-domain.html) dans le _guide de l’utilisateur d’Amazon EC2 pour les instances Windows_ sur le site Web d’AWS.

![Schéma d’une architecture multizone sur AWS.](/tableau/current/fr-ca/server/fr-ca/Img/ts_aws_three_az_primary_worker_691x603.png)

Après avoir lancé les instances EC2, connectez-vous à elles depuis l’une des instances Remote Desktop Gateway (RDGW) en utilisant les informations d’identification que vous avez déchiffrées pour le compte d’administrateur local.

## Étape 4 : Installer et configurer Tableau Server

Vous allez installer Tableau Server sur les instances Amazon EC2 que vous avez lancées dans [Déploiement automatique de Tableau Server sur AWS dans un environnement distribué](#Step3) et configurer les instances en tant que serveur initial et le reste en tant que serveurs supplémentaires. Pour plus d’informations sur l’installation et la configuration de Tableau Server sur un serveur initial et des serveurs supplémentaires, consultez [Installer Tableau Server sur des nœuds supplémentaires](https://help.tableau.com/current/server/fr-ca/install_additional_nodes.htm).

**Remarque :** lors de l’ajout de nœuds supplémentaires dans Amazon Web Services (AWS), il peut être nécessaire de modifier le fichier hosts Windows pour ajouter une entrée pour chacun des nœuds supplémentaires. Ceci est dû au fait que le DNS ne peut pas résoudre les noms d’instance Elastic Compute Cloud (EC2).

Pour modifier le fichier hosts Windows :

1. Exécutez Notepad en tant qu’administrateur.
2. Ouvrez le fichier `C:\Windows\system32\drivers\etc\hosts`.
3. Ajoutez une entrée dans le fichier hosts pour chacun des nœuds. Chaque entrée doit inclure l’adresse IP du nœud suivie du nom de domaine.
4. Enregistrez le fichier.

## Étape 5 : Créer un équilibreur de charge pour le groupement Tableau Server

Suivez la procédure décrite dans [Mise en route avec Elastic Load Balancing](http://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/load-balancer-getting-started.html) dans le _guide de l’utilisateur d’Elastic Load Balancing_ sur le site Web d’AWS pour lancer un équilibreur de charge dans votre NVP.

1. Dans [Étape 1 : Sélection d’un type d’équilibreur de charge](http://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/load-balancer-getting-started.html#select-load-balancer-type), si vous souhaitez que l’équilibreur de charge soit accessible publiquement, sélectionnez les deux sous-réseaux publics. Sinon, cochez la case **Create an interna lad balancer (Créer un équilibreur de charge interne)** et choisissez les deux sous-réseaux privés.
    
    Si vous choisissez d’exposer l’équilibreur de charge avec un point de terminaison public, assurez-vous de configurer Elastic Load Balancing avec SSL, comme expliqué dans [Création d’un Classic Load Balancer avec un écouteur HTTPS](http://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-create-https-ssl-load-balancer.html) dans le _guide Elastic Load Balancing Classic Load Balancer_ sur le site Web d’AWS.
2. Dans [Étape 2 : Configuration de l’équilibreur de charge et de l’écouteur](http://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/load-balancer-getting-started.html#configure-load-balancer) des instructions, dans le _guide de l’utilisateur d’Elastic Load Balancing_ sur le site Web d’AWS, vérifiez que votre groupe de sécurité est configuré pour autoriser l’accès sur le port 80 ou 443 uniquement, avec la source limitée aux hôtes et aux plages d’hôtes qui accéderont à Tableau Server.
3. Dans [Étape 4 : Création d’un groupe cible](http://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/load-balancer-getting-started.html#configure-target-group), vous pouvez spécifier le chemin du pin sous la forme /.
4. Dans [Étape 5 : Enregistrement de cibles avec votre groupe cible](http://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/load-balancer-getting-started.html#add-targets), sélectionnez les instances Tableau Server et assurez-vous que l’option **Enable CrossZone Load Balancing (Activer l’équilibrage de charge entre zones)** est sélectionnée afin que l’équilibreur de charge puisse équilibrer la charge du trafic sur les différentes instances dans plusieurs zones de disponibilité.
5. Mettez à jour Tableau Server de manière à utiliser l’équilibreur de charge. Pour plus d’informations, consultez [Ajouter un équilibreur de charge](https://help.tableau.com/current/server/fr-ca/distrib_lb.htm) dans l’aide de Tableau Server.

Sinon, vous pouvez configurer Tableau Server de manière à utiliser un équilibreur de charge en procédant comme suit.

1. Créez un sous-réseau pour votre équilibreur de charge équipé d’un bloc CIDR avec /27 bitmap, pour 32 adresses IP.
    
    **Remarque :** les adresses IP fournies par Elastic Load Balancing sont dynamiques, et Tableau Server a besoin d’une liste d’adresses IP statiques pour cette configuration. Pour que cela fonctionne, nous créons un sous-réseau avec la plage CIDR la plus petite possible de manière à ce que les adresses IP de l’équilibreur de charge soient limitées à un ensemble fini.
    
    Pour les étapes suivantes, nous utiliserons l’interface de ligne commande tsm qui est installée par défaut avec Tableau Server. Vous pouvez utiliser tsm pour effectuer des tâches administratives à la ligne de commande sur Tableau Server. Pour une vue d’ensemble, consultez [Référence de ligne de commande tsm](https://help.tableau.com/current/server/fr-ca/tsm.htm) dans l’aide de Tableau Server.
2. Dans le répertoire bin de Tableau Server, entrez la commande suivante, où le nom est l’URL qui sera utilisée pour joindre Tableau Server par le biais de l’équilibreur de charge :
    
    `tsm configuration set gateway.public.host "name"`
3. Entrez la commande suivante, où server1, server2, etc. sont les adresses IP pour la plage CIDR de sous-réseaux pour Elastic Load Balancing :
    
    `tsm configuration set gateway.trusted "server1,server2,..,server30"`
4. Appliquez les modifications :
    
    `tsm apply-pending-changes`
    
    Si les modifications en attente nécessitent un redémarrage du serveur, la commande `pending-changes apply` affichera une invite pour vous informer qu’un redémarrage va avoir lieu. Cette invite s’affiche même si le serveur est arrêté, mais dans ce cas, il n’y a pas de redémarrage. Vous pouvez supprimer l’invite à l’aide de l’option `--ignore-prompt`, mais cela ne modifiera pas le comportement de redémarrage. Si les modifications ne nécessitent pas de redémarrage, les modifications sont appliquées sans invite. Pour plus d’informations, consultez [tsm pending-changes apply](https://help.tableau.com/current/server/fr-ca/cli_pending-changes.htm#pending-changes-apply).
5. Démarrez le serveur de manière à ce que les modifications puissent prendre effet.
    
    `tsm start`