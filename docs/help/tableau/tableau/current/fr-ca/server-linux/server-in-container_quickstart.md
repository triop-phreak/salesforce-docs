---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b3c98fb419ed9b514897e2b77e2ff36fa3a5606feea88743677d4629e0a9d8e0
title: Tableau Server dans un conteneur - Démarrage rapide
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/server-in-container_quickstart.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/server-in-container_quickstart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 46731ce23d70367ccbc828f6bed6e40396d7d3fb987058389ddacae386f7a26c
description: Quick start guide for building and running Tableau Server in a container.
---
[Passer au contenu principal](#main-content)

# Tableau Server dans un conteneur - Démarrage rapide

## Introduction

Tableau Server dans un conteneur est la première offre de Tableau d’un serveur basé sur un conteneur. Tableau Server dans un conteneur est une instance Tableau Server tout-en-un qui s’exécute dans un conteneur Linux Docker. En d’autres termes, une image Tableau Server dans un conteneur est une image Docker qui exécute une application Tableau Server autonome complète. Tableau Server dans un conteneur est notre première étape parmi de nombreuses étapes prenant en charge l’exécution de Tableau Server dans des environnements basés sur un conteneur. Pour comprendre simplement le concept de de Tableau Server dans un conteneur, considérez-le comme une machine virtuelle sur laquelle Tableau Server est préinstallé. L’image créée est basée sur une image UBI 9 (UBI 8 pour la version 2026.2 et les versions antérieures) et exécute `supervisord` (au lieu de `systemd`) à l’intérieur du conteneur. Lorsque le conteneur démarre `supervisord`, il tente immédiatement d’initialiser et de démarrer Tableau Server. Une grande partie de la présente documentation s’applique à décrire comment automatiser la configuration et l’utilisation afin que vous puissiez exécuter Tableau Server dans des environnements Docker.

L’outil d’installation de l’image Tableau Server dans un conteneur vous aide à créer et à personnaliser les images de conteneur de manière à inclure des packages et des artefacts personnalisés. L’une des fonctions principales de l’outil consiste à créer l’image du conteneur et à installer des connecteurs de données personnalisés. Pour des informations détaillées sur l’utilisation de l’outil d’installation, consultez [Tableau Server dans un conteneur - Utilisation de l’outil d’installation](https://help.tableau.com/current/server-linux/fr-ca/server-in-container_setup-tool.htm).

## Limitations de Tableau Server dans un conteneur

- Tableau Server dans un conteneur prend uniquement en charge l’activation de licence à l’aide de Server ATR. L’activation hors ligne n’est pas prise en charge.
- Tableau Server dans un conteneur ne prend actuellement pas en charge l’agent Resource Monitoring Tool (RMT).
- Tableau Server dans un conteneur ne prend pas en charge Kerberos.

## Tableau Server dans un conteneur - Guide de démarrage rapide

Cette rubrique décrit toutes les étapes nécessaires au déploiement de base avec démarrage rapide d’une image Tableau Server dans un conteneur à l’aide de la ligne de commande. L’objectif de la configuration décrite ici est de fournir le chemin le plus rapide et le plus simple pour une installation de Tableau Server à l’intérieur d’un conteneur sur Linux. Pour une analyse plus approfondie des avantages de Tableau Server dans un conteneur, consultez [Outil d’installation de Tableau Server dans un conteneur](https://help.tableau.com/current/server-linux/fr-ca/server-in-container_setup-tool.htm#SetupTool-container) et [Image Tableau Server dans un conteneur](https://help.tableau.com/current/server-linux/fr-ca/server-in-container_image.htm#Image-container).

**Important :** n’utilisez pas cette procédure de démarrage rapide comme ressource autonome pour le déploiement de Tableau Server dans un environnement de production.

### Avant de commencer

Deux étapes de base sont requises pour utiliser Tableau Server dans un conteneur :

1. Création de l’image Docker
    
    La création d’une image Docker de Tableau Server dans un conteneur n’est prise en charge que sur un système Linux basé sur RHEL (RHEL, CentOS ou Amazon Linux 2). Il est possible d’utiliser d’autres distributions Linux, mais cette option n’est actuellement ni testée ni prise en charge. La création d’images sur macOS n’est pas prise en charge. L’image créée est basée sur une image UBI 9 (UBI 8 pour la version 2026.2 et les versions antérieures) et exécute `supervisord` (au lieu de `systemd`) à l’intérieur du conteneur.
    
    La version 18.09 ou ultérieure de Docker doit être installée sur l’hôte pour créer les images de conteneur. En général, nous vous recommandons d’utiliser la dernière version stable de Docker. Certaines distributions Linux ne fournissent que des versions plus anciennes de Docker dans leurs référentiels de logiciels, auquel cas vous devrez peut-être installer Docker à partir d’une source différente. Les versions de Docker antérieures à la version 18,09 n’incluent pas les fonctionnalités requises pour Tableau Server dans un conteneur.
2. Exécution de l’image Docker
    
    L’utilisation en production de Tableau Server dans un conteneur n’est prise en charge que sous Linux. Pour les travaux de prototypage et de test exploratoires, tout système pouvant exécuter des images Docker basées sur Linux doit pouvoir exécuter des images Tableau Server dans un conteneur (en supposant qu’il satisfasse aux exigences matérielles et de systèmes d’exploitation décrites dans [Avant l’installation...](https://help.tableau.com/current/server-linux/fr-ca/requ.htm)).
    
    Les images Tableau Server dans un conteneur exigent les mêmes ressources matérielles que Tableau Server lui-même pour s’exécuter. Pour les déploiements de production, suivez les recommandations décrites dans [Recommandations matérielles minimales de production](https://help.tableau.com/current/server-linux/fr-ca/server_hardware_min.htm#MinRecs). Pour les travaux exploratoires, suivez les recommandations décrites dans [Configuration matérielle minimale requise pour l’installation](https://help.tableau.com/current/server-linux/fr-ca/server_hardware_min.htm#MinReq). Si vous effectuez un déploiement dans un environnement de nuage public, consultez les liens au bas de la page [Configuration matérielle minimale requise et recommandée pour Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/server_hardware_min.htm) pour des recommandations détaillées sur le dimensionnement des instances. Si vous utilisez Docker Desktop sous Windows ou macOS pour un travail exploratoire, notez que les limites de ressources par défaut pour les conteneurs sont définies bien en dessous des exigences minimales et devront être augmentées pour exécuter le conteneur avec succès.

**Remarque :** l’assistance Tableau ne peut pas résoudre les problèmes sur les plates-formes ou les configurations non prises en charge.

Les étapes ci-dessous supposent que vous disposez d’un système Linux avec Docker installé et que vous avez téléchargé l’outil d’installation de Tableau Server dans un conteneur et un programme d’installation RPM de Tableau Server compatible.

1. Décompresser l’outil d’installation de Tableau Server dans un conteneur
    
    L’outil d’installation de Tableau Server dans un conteneur est fourni sous forme d’archive. Pour décompresser l’archive tar, il suffit d’utiliser la commande suivante :
    
    tar -xzf tableau-server-container-setup-tool-<VERSION>.tar.gz
2. Modifiez le fichier d’enregistrement pour fournir vos identifiants uniques nécessaires pour enregistrer Tableau Server conformément au contrat de licence de l’utilisateur final. Le fichier `reg-info.json` sert de modèle pour vos informations d’enregistrement requises qui vous identifient de manière unique. Vous le trouverez dans le répertoire supérieur de l’outil d’installation de Tableau Server dans un conteneur. Ce fichier sera utilisé pour enregistrer l’instance Tableau Server exécutée dans l’image. Il est important de fournir des informations exactes pour assurer le bon déroulement du processus d’enregistrement.
    
    La valeur de champ `eula` est pré-remplie avec « accepter » pour indiquer que vous acceptez notre contrat de licence de l’utilisateur final (CLUF). Vous pouvez afficher le CLUF dans le répertoire CLUF de l’outil de build. Comme indiqué dans le CLUF, vous devez soumettre un enregistrement d’utilisateur qui vous identifie de manière unique lors de l’activation de Tableau Server. Lorsque vous avez terminé de modifier le fichier d’enregistrement, les autres champs doivent présenter des valeurs reflétant vos informations uniques. Ce fichier sera utilisé pour enregistrer l’instance Tableau Server exécutée dans l’image. La fourniture d’information exacte garantira que le processus d’enregistrement est terminé et que votre soumission répond aux exigences de l’octroi de la licence.
    
    **Remarque :** vous devez accepter le CLUF pour utiliser Tableau Server. Si vous n’acceptez pas le CLUF, vous ne pouvez pas exécuter Tableau Server.
    
    Modèle du fichier d’enregistrement `reg-info.json` avant modification :
    
    {
    "zip" : "<value>",
    "country" : "<value>",
    "city" : "<value>",
    "last\_name" : "<value>",
    "industry" : "<value>",
    "eula" : "accept",
    "title" : "<value>",
    "phone" : "<value>",
    "company" : "<value>",
    "state" : "<value>",
    "department" : "<value>",
    "first\_name" : "<value>",
    "email" : "<value>"
    }
3. Créer l’image Tableau Server dans un conteneur
    
    Exécuter le script build-image dans l’outil d’installation de Tableau Server dans un conteneur
    
    ./build-image --accepteula -i <Tableau Server Installer>.rpm
4. Exécuter l’image Tableau Server dans un conteneur
    
    1. Exécuter la commande Docker après avoir rempli tous les arguments. Vous devrez fournir les informations suivantes dans la ligne de commande :
        
        - Clé produit ou fichier de clé produit
        - Nom d’utilisateur et mot de passe pour un nouveau compte d’administrateur initial (vous l’utiliserez pour vous connecter à Tableau Server après son démarrage)
        - Un nom d’hôte statique (interne) pour l’ordinateur
        - Nom de l’image Tableau Server dans un conteneur
    2. Une fois que vous avez recueilli ces informations, exécutez cette commande Docker sur un hôte présentant les spécifications minimum :
        
        docker run \\
        -e LICENSE\_KEY=<key> \\
        -e TABLEAU\_USERNAME=<username> \\
        -e TABLEAU\_PASSWORD=<password> \\
        --hostname=<static (internal) name of host machine> \\
        -p 8080:8080 -d <Tableau Server in a Container image ID or tag>
    3. Tableau Server est initialisé dans un délai de 10 à 20 minutes.
5. Accéder à Tableau Server
    
    Une fois que l’initialisation complète de Tableau Server est terminée, vérifiez que le serveur fonctionne correctement en ouvrant un navigateur Web et en accédant à `http://<hostname>:8080` où `<hostname>` est le nom d’hôte de la machine exécutant l’image.

À ce stade, une instance opérationnelle de Tableau Server dans un conteneur Docker devrait être en cours d’exécution. Pour des déploiements plus avancés et personnalisés, utilisez la documentation ci-dessous pour vous guider.

### Exemples de configuration de déploiement

#### Docker

##### Utilisation de base de Tableau Server dans un conteneur

docker run \\
-e LICENSE\_KEY=<key>
-p 8080:8080
-d <Tableau Server in a Container image ID or tag>

##### Utilisation de base de Tableau Server dans un conteneur avec un utilisateur administrateur initial automatisé

docker run \\
-e LICENSE\_KEY=<key> \\
-e TABLEAU\_USERNAME=<myadmin> \\
-e TABLEAU\_PASSWORD\_FILE=/etc/tableau-admin-secret \\
-v <full-path-to-pw-file>:/etc/tableau-admin-secret \\
-p 8080:8080 -d <Tableau Server in a Container image ID or tag>

##### Mode TSM uniquement

docker run \\
-e TSM\_ONLY=1 \\
-p 8080:8080 -d <Tableau Server in a Container image ID or tag>

##### Utilisation de base d’une topologie multinœud

###### Nœud initial

**Option 1 :** utilisez cette option si la configuration du serveur (`CONFIG_FILE`) spécifie une topologie multinœud :

docker run \\
-v <network-shared-directory>:/docker/config/bootstrap \\
-v <full-path-to-config-file>:/docker/config/config.json:ro \\
-e LICENSE\_KEY=<key> \\
-p 8080:8080 -p 8800-9000:8800-9000 -p 27000-27010:27000-27010 \\
--hostname=<static (internal) name of host machine> \\
-d <Tableau Server in a Container image ID or tag>

**Option 2 :** utilisez cette option si vous souhaitez un déploiement multinœud même si la configuration du serveur ne spécifie pas une topologie multinœud :

docker run \\
-v <network-shared-directory>:/docker/config/bootstrap \\
-e LICENSE\_KEY=<key> -e ALWAYS\_WRITE\_BOOTSTRAP\_FILE=1 \\
-p 8080:8080 -p 8800-9000:8800-9000 -p 27000-27010:27000-27010 \\
--hostname=<static (internal) name of host machine> \\
-d <Tableau Server in a Container image ID or tag>

###### Nœud supplémentaire

docker run \\
-v <network-shared-directory>:/docker/config/bootstrap \\
-e BOOTSTRAP\_INSTALL=1 \\
-p 8080:8080 -p 8800-9000:8800-9000 \\
--hostname=<static (internal) name of host machine> \\
-d <Tableau Server in a Container image ID or tag>

##### Externaliser l’utilisation des données

docker run \\
-v <empty-data-dir>:/var/opt/tableau \\
-e LICENSE\_KEY=<key> \\
--hostname=<static (internal) name of host machine> \\
-p 8080:8080 -d <Tableau Server in a Container image ID or tag>

##### Utilisation de base d’init-container

**Init Container**

docker run \\
-v <empty-data-dir>:/var/opt/tableau \\
-e LICENSE\_KEY=<key> \\
-e INIT\_CONTAINER=1 \\
--hostname=<static (internal) name of host machine> \\
-p 8080:8080 -d <Tableau Server in a Container image ID or tag>

**Run Container**

docker run \\
-v <empty-data-dir>:/var/opt/tableau \\
--hostname=<static (internal) name of host machine> \\
-p 8080:8080 -d <Tableau Server in a Container image ID or tag>

##### Restauration de base depuis une sauvegarde sur un seul nœud

docker run \\
-v <full-path-to-backup-file>:/docker/config/backup/backup-file.tsbak \\
-v <full-path-to-config-only-file>:/docker/config/config.json:ro \\
-e LICENSE\_KEY=<key> \\
-p 8080:8080 -d <Tableau Server in a Container image ID or tag>

#### Docker-Compose

version: '3.2'
services:
    tableau-server:
         hostname: localhost
         volumes:
              - <your-tsm-command-file>:/docker/config/tsm-commands:ro
              - <your-config-file >:/docker/config/config.json:ro
         ports:
              - "8080:8080"
         image: ${IMAGE\_NAME}
         environment:
              - LICENSE\_KEY=<license-key>