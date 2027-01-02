---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c796b1b03f890b8e788500a0b16db32bb056057d5daba10a66ed4f42b5144fa5
title: Cloner Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/server_clone.md
canonical_url: https://help.tableau.com/current/server/fr-ca/server_clone.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e6e2b893a3247eb4eb4535a0d151cd6b006719a2890b7c082958817a0eb13e23
description: Clone a Tableau Server deployment using the tsm settings clone command.
---
[Passer au contenu principal](#main-content)

# Cloner Tableau Server

Depuis la version 2022.3 de Tableau Server, une nouvelle commande tsm permet de créer une copie de la configuration et de la topologie d’un déploiement Tableau Server et de l’utiliser pour créer une réplique parfaite du déploiement d’origine. La commande, `tsm settings clone`, clone, crée un ensemble de fichiers (« charge utile clonée ») comprenant les paramètres, les secrets, la configuration et la topologie, y compris les ports utilisés et les renseignements sur les services externes.

## Considérations de sécurité

La commande `tsm settings clone` génère un ensemble de fichiers (« charge utile clonée ») avec tous les secrets générés par Tableau Server, ainsi que ceux fournis par l’administrateur du serveur lors de la configuration, notamment un keystore avec des paires de clés et des certificats. Pour des raisons de sécurité, il est très important des sécuriser la charge utile du clone et l’emplacement de sortie. Procédure :

- si le répertoire de sortie n’existe pas, tsm le crée en limitant l’accès à l’utilisateur exécutant la commande `tsm settings clone`.
- Si le répertoire de sortie existe lors de l’exécution de la commande, tsm vérifie qu’il appartient à l’utilisateur exécutant la commande et que les autorisations sont limitées à cet utilisateur. Si le répertoire n’a pas les autorisations prévues, un message s’affiche :
    
    The output directory '<path/to/directory>' exists, but must be restricted to owner only.

## Limitations de la charge utile du clone

- La version de Tableau Server clonée doit correspondre à la version en création. Vous ne pouvez pas installer une version plus récente de Server en utilisant une charge utile clonée d’une version antérieure.

## Utiliser la commande de clonage pour créer une copie de Tableau Server

La création d’une copie clonée de Tableau Server est un processus multi-étapes, dont les deux principales sont les suivantes :

1. Créez une charge utile clonée à partir de l’installation Tableau Server que vous voulez dupliquer.
2. Utilisez la charge utile clonée pour installer un deuxième déploiement de Tableau Server. Il vous incombe d’associer la topologie des deux installations, en ajoutant des nœuds supplémentaires pour qu’ils correspondent au déploiement d’origine.

### Créer une charge utile clonée

Pour générer un ensemble de fichiers (charge utile clonée) avec les paramètres de configuration et de topologie pour Tableau Server, utilisez la commande `[tsm settings clone](https://help.tableau.com/current/server/fr-ca/cli_settings_tsm.htm#TSMSettingsClone)`. La commande prend un seul argument, le répertoire de sortie où l’ensemble des fichiers doit être enregistré :

tsm settings clone --output-directory <output\_directory>

Une fois la charge utile du clone créée, vous pouvez l’utiliser pour installer une nouvelle instance de Tableau Server avec une configuration et une topologie identiques à celles de l’installation source.

### Utiliser la charge utile du clone pour créer une copie de Tableau Server

Lors de l’installation de Tableau Server sur Windows, l’administrateur de serveur doit suivre les étapes suivantes :

1. définir la variable d’environnement `CLONE_ARTIFACT_DIR` pour qu’elle pointe vers l’emplacement de la charge utile clonée.
2. exécuter le programme d’installation de Tableau Server en tant qu’administrateur.
    
    ne pas initialiser Tableau Server si votre topologie comprend des nœuds supplémentaires. ajouter ces nœuds avant de terminer le processus d’initialisation de Tableau Server.
3. Facultatif : Ajouter des nœuds worker
    
    Après l’initialisation de TSM (mais avant l’initialisation de Tableau Server), l’administrateur doit ajouter des nœuds supplémentaires si la topologie originale comportait plus d’un nœud.
    
    Il faut pour cela suivre le processus habituel d’ajout de nouveaux nœuds, c’est-à-dire générer un fichier bootstrap et exécuter le script initialize-tsm sur les nœuds worker où se trouve le fichier bootstrap.
    
    Pour plus d’information, consultez [Installer et configurer des nœuds supplémentaires](https://help.tableau.com/current/server/fr-ca/install_additional_nodes.htm).
4. Initialisez Tableau Server par l’intermédiaire de l’interface Web TSM ou de l’interface en ligne de commande :
    
    `tsm initialize`
5. Attendez que Tableau Server s’initialise sur tous les nœuds.