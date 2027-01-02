---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c3ef5b8c9ad30627f786426454b8bc036c6b90e215e68a9edd7ec24736970ad
title: "Étape 1 (Nouvelle installation) : Installer Tableau Server avec Tableau Prep Conductor"
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/prep_conductor_new_install.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/prep_conductor_new_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 198221183b9e1e88843056cea62dda30609d1a4b8b1bba106151887d7badd297
description: Install Tableau Server with Tableau Prep Conductor on a new installation.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# Étape 1 (Nouvelle installation) : Installer Tableau Server avec Tableau Prep Conductor

Cette rubrique décrit comment installer Tableau Prep Conductor sur une nouvelle installation de Tableau Server.

Tableau Prep Conductor est pris en charge uniquement sur les versions 2019.1 ou ultérieures de Tableau Server.

Tableau Prep Conductor est concédé sous licence via Gestion des données, par déploiement. Un déploiement comprend une installation Tableau Server de production sous licence et des installations Tableau Server hors production sous licence qui prennent en charge l’installation de production. Pour plus d’informations sur le déploiement, consultez le [Guide de déploiement de Tableau](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_welcome.htm).

## Avant l’installation

La topologie recommandée pour une installation de production de Tableau Server est un nœud dédié pour l’exécution des flux. Si vous envisagez actuellement une installation Tableau Server sur un seul nœud, il est recommandé d’ajouter un second nœud et de le dédier à l’exécution des flux.

- Examinez les recommandations matérielles pour Tableau Server et Tableau Prep Conductor.
    - [Configuration matérielle minimale requise et recommandée pour Tableau Server sur Windows](https://help.tableau.com/current/server/fr-ca/server_hardware_min.htm).
    - [Configuration matérielle minimale requise et recommandée pour Tableau Server sur Linux](https://help.tableau.com/current/server-linux/fr-ca/server_hardware_min.htm).

## Installer Tableau Server et activer Tableau Prep Conductor

Suivez les instructions décrites dans les rubriques suivantes pour installer Tableau Server.

[Windows : Installer Tableau Server](https://help.tableau.com/current/server/fr-ca/jumpstart.htm)

[Linux : Installer Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/jumpstart.htm)

Lorsque vous accédez à l’étape **Activer**, utilisez les clés produit Tableau Server pour activer Tableau Server.

Toutes les clés produit sont disponibles via le [Portail client](http://customer.tableau.com/).

### Configurer les paramètres de passerelle publique

Si Tableau Server est configuré avec l’une des options suivantes :

- Équilibreur de charge pour répartir les demandes entre les passerelles.
- Proxy inverse pour authentifier les demandes des clients externes (Internet) et déchargement de chiffrement basé sur SSL.

Vous devez configurer les paramètres de passerelle publique suivants :

`tsm configuration set -k gateway.public.host -v <name>` (ce doit être l’URL que vos utilisateurs utilisent pour accéder à Tableau Server)

`tsm configuration set -k gateway.public.port -v 443`

Pour plus d’informations sur la configuration des paramètres de passerelle, reportez-vous à la rubrique [Configuration des proxy pour Tableau Server](https://help.tableau.com/current/server/fr-ca/proxy.htm#configure-tableau-server-to-work-with-a-reverse-proxy-server).

### Activer Tableau Prep Conductor

Procédez comme suit pour ajouter la clé produit Gestion des données à votre Tableau Server. Ce processus nécessite le redémarrage de Tableau Server.

**Remarque :** Lorsque vous utilisez des licences basées sur les cœurs, vous devez appliquer à la fois la clé produit Gestion des données et la clé produit Resource Core à votre déploiement Tableau. La première clé permet d’exécuter les flux sur Tableau Server par le biais de Tableau Prep Conductor et la seconde clé ajoute les cœurs supplémentaires pour les nœuds Tableau Prep Conductor. Toutes les clés produit sont disponibles via le [Portail client](http://customer.tableau.com/).

1. Si l’ordinateur sur lequel vous exécutez Tableau Server a été configuré pour se connecter à Internet par un serveur proxy de transfert, suivez la procédure décrite dans la rubrique [Configurer les opérations de clé produit avec un serveur proxy de transfert](https://help.tableau.com/current/server/fr-ca/activate_proxy.htm) avant de continuer.
2. Ouvrez TSM dans un navigateur :
    
    `https://<tsm-computer-name>:8850`
3. Cliquez sur Licences dans l’onglet Configuration puis cliquez sur Activer la licence.
4. Entrez ou collez votre **Gestion des donnéesclé produit** , puis cliquez sur **Activer**.
5. Dans la page S’enregistrer, entrez votre information dans les champs et cliquez sur S’enregistrer.
6. Suivez les invites et redémarrez Tableau Server une fois l’enregistrement terminé.

### Vérifier Tableau Prep Conductor est activé et en cours d’exécution

Lorsque vous activez la clé produit Gestion des données, une seule instance de Tableau Prep Conductor est automatiquement activée sur tout nœud sur lequel le gestionnaire de processus en arrière-plan est activé.

**Utiliser la procédure suivante pour vérifier qu’il est activé et en cours d’exécution :**

1. Ouvrez un navigateur et entrez l’URL de Tableau Server, puis ajoutez le port d’interface utilisateur Web TSM dédié. Voici quelques exemples possibles de l’URL :
    
    https://localhost :8850/ (si vous travaillez directement sur l’ordinateur serveur)
    
    https://MarketingServer :8850/ (si vous connaissez le nom du serveur)
    
    https://10.0.0.2 :8850/ (si vous connaissez l’adresse IP du serveur)
    
    Dans la page de connexion qui s’affiche, entrez votre nom d’utilisateur administrateur et votre mot de passe.
    
    **Remarque :** Tableau Server crée et configure un certificat autosigné lors du processus d’installation. Ce certificat sert à chiffrer le trafic vers l’interface utilisateur Web TSM. Étant donné qu’il s’agit d’un certificat autosigné, votre navigateur ne lui fera pas confiance par défaut. Par conséquent, votre navigateur affiche un avertissement concernant la fiabilité du certificat avant de vous permettre de vous connecter.
2. Dans l’interface Web de Tableau Services Manager, cliquez sur l’onglet **État** pour afficher l’état.
    
    - S’il est activé et en cours d’exécution, Tableau Prep Conductor devrait s’afficher comme **Actif** dans la liste des processus sur au moins un nœud. Si Tableau Prep Conductor n’est pas activé, Tableau Prep Conductor s’affichera dans la liste des processus, mais sans informations d’état pour aucun des nœuds.
        
        **Tableau Prep Conductor n’est pas activé :**
        
        ![Tableau Prep Conductor n’est pas activé](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_conductor_TPC_disabled_multinode.png)
    
    **Tableau Prep Conductor est activé et en cours d’exécution. Dans l’image ci-dessous, Tableau Prep Conductor est activé sur le nœud 1 et le nœud 3 :**
    
    ![L’onglet État de l’interface Web de Tableau Services Manager indiquant que Tableau Prep Conductor est activé et en cours d’exécution.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_conductor_TPC_enabled_multinode.png)

## Dédier un nœud à Tableau Prep Conductor

Sur le nœud que vous prévoyez de consacrer à l’exécution des flux, activez le processus du gestionnaire de processus en arrière-plan s’il n’est pas déjà activé. Il est recommandé de ne pas exécuter d’autres processus tels que VizQL Server sur ce nœud.

Puisque vous consacrez ce nœud à l’exécution de flux, vous devez configurer le gestionnaire de processus en arrière-plan de manière à ce qu’il n’exécute que des tâches de flux. Par défaut, le processus du gestionnaire de processus en arrière-plan exécute des tâches de tous types, y compris les flux, les actualisations d’extraits et les abonnements. Pour plus d’informations, consultez [Rôles des nœuds dans Tableau Server](https://help.tableau.com/current/server/fr-ca/server_node_roles.htm).

Exécutez les commandes tsm suivantes sur ce nœud dédié pour exécuter uniquement des tâches de flux :

1. Exécutez la commande suivante pour autoriser les gestionnaires de processus en arrière-plan de ce nœud à exécuter uniquement des tâches de flux.
    
    `tsm topology set-node-role -n node1 -r flows`
2. Configurez le rôle de nœud sur le nœud initial sur Aucun flux. Le gestionnaire de processus en arrière-plan sur ce nœud exécutera toutes les tâches à l’exception des flux :
    
    `tsm topology set-node-role -n node1 -r no-flows`
3. Appliquez les modifications et redémarrez Tableau Server :
    
    `tsm pending-changes apply`

### Installations distribuées

Si votre installation Tableau Server comporte plus de 2 nœuds, vous pouvez choisir de configurer d’autres nœuds pour exécuter toutes les tâches autres que les flux :

1. Limiter un nœud de manière à ne pas autoriser les flux. Cette commande supprime Tableau Prep Conductor de ce nœud, et les gestionnaires de processus en arrière-plan de ce nœud n’exécuteront pas les tâches de flux.
    
    `tsm topology set-node-role -n node1 -r no-flows`
2. Appliquez les modifications et redémarrez Tableau Server :
    
    `tsm pending-changes apply`

## Étape suivante

[Étape 2 : Configurer les paramètres de flux pour Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/prep_conductor_configure_server_site_settings.htm)

### Qui peut le faire?

Les administrateurs de serveur peuvent installer Tableau Server et activer Tableau Prep Conductor.