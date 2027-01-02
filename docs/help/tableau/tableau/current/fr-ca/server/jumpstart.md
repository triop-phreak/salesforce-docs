---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2865ea72f124c69220a47968b0478700efba12dc56541b866423b62a9b9a3fdd
title: Lancer l’installation
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/jumpstart.md
canonical_url: https://help.tableau.com/current/server/fr-ca/jumpstart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 915871a380bfd142ae46bcb67250244b20f5601484580813e6907bb79c3a838c
description: Perform a basic, quick-start installation of Tableau Server.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Lancer l’installation

Cette rubrique décrit toutes les étapes nécessaires pour effectuer une installation de base avec démarrage rapide de Tableau Server. L’objectif de la configuration décrite ici est de fournir le chemin le plus rapide et le plus simple pour une installation de Tableau Server. Utilisez cette procédure pour vous entraîner, essayer l’installation, la gestion et l’expérience utilisateur de Tableau Server avant le déploiement serveur effectif.

**Important :** n’utilisez pas cette procédure comme ressource autonome pour le déploiement de Tableau Server dans un environnement de production. Pour déployer Tableau Server dans un environnement de production, consultez le contenu de la section [Installer et configurer Tableau Server](https://help.tableau.com/current/server/fr-ca/install_config_top.htm).

Les procédures de cette rubrique installeront une instance de Tableau Server pour Windows qui utilise un magasin d’identités local.

## Avant de commencer

Avant de continuer, consultez la rubrique [Avant l’installation...](https://help.tableau.com/current/server/fr-ca/requ.htm). La procédure décrite ici part de l’hypothèse que vous avez installé Windows sur un matériel conforme et répondant aux exigences d’environnement spécifiées dans cette rubrique.

Notez que l’ordinateur sur lequel vous effectuez l’installation doit présenter la configuration matérielle minimale requise spécifiée dans [Configuration matérielle minimale requise et recommandée pour Tableau Server](https://help.tableau.com/current/server/fr-ca/server_hardware_min.htm). Le programme d’installation n’installera pas Tableau Server sur les systèmes non conformes aux exigences matérielles minimales.

## Étape 1 : Installer Tableau Server et démarrer Tableau Services Manager

1. Double-cliquez sur le fichier d’installation.
2. Suivez les instructions à l’écran pour effectuer la configuration et installer l’application.
    
    ![Image de la configuration qui vous permet de modifier le chemin d’accès du fichier](/tableau/current/fr-ca/server/fr-ca/Img/tsm-install-path.png)
    
    Le chemin d’installation par défaut est `C:\Program Files\Tableau\Tableau Server`. Vous pouvez choisir un emplacement différent, y compris un lecteur différent, en accédant à l’emplacement ou en saisissant un nouveau chemin.
    
    Si vous y êtes invité par le pare-feu Windows Defender, cliquez sur Autoriser l’accès. Vous devrez peut-être effectuer cette opération plusieurs fois pour terminer l’installation.
3. Cliquez sur Suivant.
    
    ![Image de la configuration qui vous permet de modifier le type d’installation](/tableau/current/fr-ca/server/fr-ca/Img/tsm-install-type.png)
    
    Dans la page Type d’installation du serveur, vous pouvez spécifier si vous installez le premier nœud d’une installation Server, ou des nœuds supplémentaires dans un installation multinœud. Vous n’avez pas besoin de modifier la valeur par défaut (créer une nouvelle installation Tableau Server.) sauf si vous installez Tableau Server sur plusieurs nœuds. Si vous installez Tableau Server sur plusieurs nœuds, consultez la section [Installer et configurer des nœuds supplémentaires](https://help.tableau.com/current/server/fr-ca/install_additional_nodes.htm).
4. Cliquez sur Suivant.
    
    ![Image de la configuration qui vous permet de modifier le type d’installation](/tableau/current/fr-ca/server/fr-ca/Img/tsm-install-activation-type.png)
    
    Dans la page Type d’activation du produit, sélectionnez si vous souhaitez utiliser le service ATR (Authorization-To-Run) pour activer Tableau Server, puis cliquez sur Installer.
5. Une fois l’installation terminée, cliquez sur Terminer. Le programme d’installation ouvre alors la page Web de configuration TSM sur l’ordinateur sur lequel vous installez Tableau Server.

## Étape 2 : Activer et enregistrer Tableau Server

Avant de pouvoir configurer Tableau Server, vous devez activer une licence et l’enregistrer. Pour plus de détails, consultez [Activer et enregistrer Tableau Server](https://help.tableau.com/current/server/fr-ca/activate.htm).

1. [Se connecter à l’interface utilisateur Web Tableau Services Manager](https://help.tableau.com/current/server/fr-ca/sign_in_tsm.htm).
2. Dans la page **Activer**, entrez ou collez votre clé produit, puis cliquez sur **Activer la clé produit**.
    
    Une fois que votre clé produit est activée, elle apparaît sous **Clés produit activées**.
    
    ![Un écran d’activation de Tableau Server, comportant un champ pour la saisie de la clé produit de licence à 20 caractères.](/tableau/current/fr-ca/server/fr-ca/Img/install_01_activate.png)
3. Pour activer une autre clé produit, entrez la nouvelle clé produit, puis cliquez sur Activer la clé produit. Une fois que votre clé produit est activée, elle apparaît sous Clés produit activées.
4. Lorsque vous avez fini d’activer les clés produit, cliquez sur Suivant.
    
    **Remarque :** Si les clés produit que vous avez activées n’ont pas la capacité nécessaire, par exemple un nombre insuffisant de cœurs ou une clé produit avec un rôle Viewer uniquement, Tableau Services Manager affiche la boîte de dialogue Nombre insuffisant de licences appliquées. Cliquez sur Activer une autre clé produit pour ajouter une autre clé produit et augmenter la capacité de votre installation Tableau Server.
    
    ![Une notification indiquant que l’activation des clés produit ne suffisent pas pour activer le déploiement de Tableau Server.](/tableau/current/fr-ca/server/fr-ca/Img/install_01_insufficient_product_keys.png)
5. Dans la page S’enregistrer, entrez votre information dans les champs et cliquez sur S’enregistrer.
    
    ![Étape d’enregistrement de l’assistant d’activation de Tableau Server, avec des champs obligatoires où renseigner les coordonnées, les informations sur l’entreprise et les détails concernant la région.](/tableau/current/fr-ca/server/fr-ca/Img/install_02_register.png)

## Étape 3 : Configurer le magasin d’identités local

Vous devez configurer les paramètres du magasin d’identités. Cette procédure simplifie l’installation en définissant le magasin d’identités sur l’authentification locale. Pour en savoir plus sur la personnalisation de ces paramètres par défaut, consultez [Configurer les paramètres du nœud initial](https://help.tableau.com/current/server/fr-ca/config_general.htm).

![Un formulaire de configuration avec des paramètres d’installation personnalisables.](/tableau/current/fr-ca/server/fr-ca/Img/config_setup_default_win.png)

Après avoir configuré les options sur cette page, cliquez sur Initialiser.

Le processus d’initialisation peut demander un certain temps. Une fois l’initialisation terminée, la page suivante s’affiche :

![Boîte de dialogue indiquant la réussite de l’initialisation.](/tableau/current/fr-ca/server/fr-ca/Img/config_setup_initialize_complete.png)

## Étape 4 : Ajouter un compte Administrateur

La dernière étape pour activer Tableau Server consiste à ajouter le compte Administrateur initial. L’administrateur pourra accéder librement au serveur; il pourra notamment gérer les utilisateurs, les groupes et les projets. Pour plus d’informations, consultez [Ajouter un compte Administrateur](https://help.tableau.com/current/server/fr-ca/startup.htm).

Une fois l’initialisation de Tableau Server terminée, le programme d’installation affiche une page permettant de créer l’administrateur Tableau Server.

Spécifiez un nom et un mot de passe que vous souhaitez utiliser pour le compte administratif.

Si vous effectuez une installation à distance, vous devez vous connecter à TSM sur l’ordinateur physique sur lequel Tableau Server est installé, ou vous pouvez vous connecter à distance à l’ordinateur et exécuter la commande tabcmd [initialuser](https://help.tableau.com/current/server/fr-ca/tabcmd_cmd.htm#initialu) depuis un interpréteur.

Utilisez le compte Administrateur que vous avez créé pour accéder aux pages Web de l’administrateur de Tableau Server. Consultez [Se connecter à la zone d’administration de Tableau Server](https://help.tableau.com/current/server/fr-ca/sign_in_server_admin.htm).

## Étape 5 : Valider votre installation

Cette étape est facultative, mais une manière efficace de vérifier que Tableau Server est correctement installé et fonctionne comme attendu consiste à examiner les [Vues administratives](https://help.tableau.com/current/server/fr-ca/adminview.htm) intégrées dans Tableau Server.