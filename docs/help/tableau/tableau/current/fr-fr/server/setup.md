---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 717c7b2228b3633f2f321f64efa660b6202d7d11bbb5f184ba1845509dbda2c2
title: Installer TSM
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/setup.md
canonical_url: https://help.tableau.com/current/server/fr-fr/setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 690e9d2f052c5a58babac12e20d3c56e7e7391d0724202748dccc192af8ec03c
description: Install Tableau Services Manager (TSM) and Tableau Server.
---
[Passer au contenu principal](#main-content)

# Installer TSM

Cette section vous guide tout au long du processus d’installationTableau Server de Tableau Services Manager (TSM).

**Important :** n’installez pas une version bêta de Tableau Server dans votre environnement de production. Par ailleurs, il ne faut jamais restaurer une installation de production de Tableau Server en utilisant la sauvegarde d’une version bêta.

## Conditions préalables

Avant de continuer, consultez la rubrique [Avant l’installation...](https://help.tableau.com/current/server/fr-fr/requ.htm).

## Exécution du programme d’installation

Une fois que vous avez téléchargé le fichier d’installation de Tableau Server, suivez les instructions ci-dessous pour procéder à l’installation du serveur.

**Important :** n’installez pas une version bêta de Tableau Server dans votre environnement de production. Par ailleurs, il ne faut jamais restaurer une installation de production de Tableau Server en utilisant la sauvegarde d’une version bêta.

1. Connectez-vous en tant qu’utilisateur avec accès administrateur à l’ordinateur sur lequel vous souhaitez installer Tableau Server et double-cliquez sur le fichier d’installation.
2. Suivez les instructions à l’écran pour effectuer la configuration et installer l’application.
    
    ![Image de la configuration qui vous permet de modifier le chemin d’accès du fichier](/tableau/current/fr-fr/server/fr-fr/Img/tsm-install-path.png)
    
    Le chemin d’installation par défaut est `C:\Program Files\Tableau\Tableau Server\<version>`. Le programme d’installation affiche le chemin d’installation sans la version, comme ceci : `C:\Program Files\Tableau\Tableau Server`. Vous pouvez choisir un emplacement différent, y compris un lecteur différent, en accédant à l’emplacement ou en saisissant un nouveau chemin. Sachez que si vous naviguez vers un emplacement, le programme de configuration ajoute `\Tableau Server` à la fin du chemin. Vous pouvez le supprimer si ce n’est pas l’emplacement que vous souhaitez.
    
    Si vous mettez à niveau depuis Tableau Server version 2018.1 ou antérieur et que Tableau a été installé sur un emplacement non par défaut, vous devez spécifier l’emplacement de votre version existante. Les étapes de mise à niveau varient en fonction de la version cible et de l’emplacement de l’installation. Consultez la rubrique [Présentation de la mise à niveau de Tableau Server](https://help.tableau.com/current/server/fr-fr/upgrade.htm) pour savoir comment choisir vos étapes de mise à niveau.
    
    **Remarque :** Si vous y êtes invité par le pare-feu Windows Defender, cliquez sur Autoriser l’accès. Vous devrez peut-être effectuer cette opération plusieurs fois pour terminer l’installation.
3. Cliquez sur Suivant.
    
    ![Image de la configuration qui vous permet de modifier le type d’installation](/tableau/current/fr-fr/server/fr-fr/Img/tsm-install-type.png)
    
    Dans la page Type d’installation du serveur, vous pouvez spécifier si vous installez le premier nœud d’une installation Server, ou des nœuds supplémentaires dans un installation multinœud. Vous n’avez pas besoin de modifier la valeur par défaut (créer une nouvelle installation Tableau Server.) sauf si vous installez Tableau Server sur plusieurs nœuds. Si vous installez Tableau Server sur plusieurs nœuds, consultez la section [Installer et configurer des nœuds supplémentaires](https://help.tableau.com/current/server/fr-fr/install_additional_nodes.htm).
4. Cliquez sur Suivant.
    
    **Important :** depuis la version 2025.1.0, cet écran ne s’affiche plus. Le service ATR est utilisé par défaut. Si vous souhaitez utiliser l’ancien service de licences, vous devez installer Tableau Server depuis la ligne de commande à l’aide du commutateur `ACTIVATIONSERVICE` pour spécifier l’option qui n’est pas celle par défaut. Pour plus d’informations, consultez [Commutateurs d’installation et propriétés pour Tableau Server](https://help.tableau.com/current/server/fr-fr/silent_installer_flags.htm)
    
    ![Image de la configuration qui vous permet de modifier le type d’installation](/tableau/current/fr-fr/server/fr-fr/Img/tsm-install-activation-type.png)
    
    Dans la page Type d’activation du produit, sélectionnez si vous souhaitez utiliser le service ATR (Authorization-To-Run) de Tableau pour activer Tableau Server, puis cliquez sur Installer. Pour plus d’informations sur le service ATR (Authorization-To-Run) de Tableau, consultez [Activer Tableau Server à l’aide du service ATR (Authorization-To-Run)](https://help.tableau.com/current/server/fr-fr/atr_service.htm).
5. Une fois l’installation terminée, cliquez sur Terminer. Le programme d’installation ouvre alors la page Web de configuration TSM sur l’ordinateur sur lequel vous installez Tableau Server.
    
    Si vous avez besoin de la prise en charge de caractères qui ne sont pas dans l’ensemble Latin-1, installez les packs de langues de Windows via Panneau de configuration > Options régionales et linguistiques. Les packs de langues devront être installés sur le serveur initial ainsi que sur les nœuds supplémentaires.

### Installation de Tableau Server

1. Ouvrez une invite de commande en tant qu’utilisateur doté d’un accès administrateur à l’ordinateur où vous souhaitez installer Tableau Server.
2. Téléchargez le programme d’installation depuis la page [Téléchargements de Tableau Server](https://www.tableau.com/fr-fr/support/releases/server/).
3. Accédez au répertoire où vous avez copié le programme d’installation.
4. Exécutez le programme d’installation à partir de la ligne de commande à l’aide des propriétés `/silent flag` (exécution sans surveillance et en silence sans invites d’interface utilisateur), `ACCEPTEULA` (accepter le contrat de licence de l’utilisateur final) et `ACTIVATIONSERVICE` (utiliser le service ATR du serveur pour activer Tableau Server) :
    
    TableauServer-64bit-<version>.exe /silent ACCEPTEULA=1 ACTIVATIONSERVICE="1"
    
    **Remarque :** il existe différentes options d’installation que vous pouvez spécifier lors de l’installation depuis l’interface en ligne de commande par exemple, pour modifier les chemins d’installation et de journalisation, ou pour spécifier le port du contrôleur TSM. Pour obtenir la liste complète des commutateurs que vous pouvez spécifier lors de l’installation depuis l’interface en ligne de commande, consultez [Commutateurs d’installation et propriétés pour Tableau Server](https://help.tableau.com/current/server/fr-fr/silent_installer_flags.htm).
5. Fermez la fenêtre de commande et ouvrez une nouvelle fenêtre, puis vérifiez que TSM est installé et en cours d’exécution :
    
    tsm status -v
    
    L’état sera `STOPPED` mais les processus spécifiques à tsm s’exécuteront :
    
    node1: localhost
    Status: STOPPED
    'Tableau Server Coordination Service 0' is running.
    'Tableau Server Administration Agent 0' is running.
    'Tableau Server Administration Controller 0' is running.
    'Tableau Server License Manager 0' is running.
    'Tableau Server Client File Service 0' is running.

### Configurer Tableau Server pour qu’il utilise un proxy de transfert

Si votre entreprise utilise une solution de proxy de transfert pour accéder à Internet, configurez Tableau Server de manière à ce qu’il utilise le serveur proxy. Tableau Server doit accéder à Internet pour les données de carte et pour la fonctionnalité de licence par défaut.

Nous vous recommandons de configurer Tableau Server pour une solution de proxy de transfert à ce stade du processus d’installation. Voir [Configurer Tableau Server sur Windows pour qu’il utilise un proxy de transfert](https://help.tableau.com/current/server/fr-fr/proxy.htm#Configure4-win-forward-proxy).

## Étape suivante

- [Activer et enregistrer Tableau Server](https://help.tableau.com/current/server/fr-fr/activate.htm)