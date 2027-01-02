---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 40fd779c6b4c6022007bd7ab419196269e23b019c34e07c3342b1e43fcdb8c2f
title: "Étape 1 (Installation existante) : Tableau Prep Conductor"
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/prep_conductor_add_to_existing_install.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/prep_conductor_add_to_existing_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5a2fd2a037a68056754e4a8c833aae8552fba85f5310d12b7b68aa6de14b539f
description: Enable Tableau Prep Conductor on an existing Tableau Server installation.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# Étape 1 (Installation existante) : Tableau Prep Conductor

Cette rubrique décrit comment activer Tableau Prep Conductor sur votre installation existante de Tableau Server.

Tableau Prep Conductor est pris en charge uniquement sur les versions 2019.1 ou ultérieures de Tableau Server. Si vous utilisez Tableau Server 2018.3 ou une version antérieure, vous devez d’abord mettre à niveau votre version de Tableau Server à 2019.1 avant d’activer Tableau Prep Conductor sur votre installation Tableau Server.

La licence Tableau Prep Conductor est octroyée par le biais de Gestion des données, pour un déploiement individuel qui est basé sur les utilisateurs ou basé sur les cœurs. Un déploiement comprend une installation Tableau Server de production sous licence et des installations Tableau Server hors production sous licence qui prennent en charge l’installation de production. Pour plus d’informations sur le déploiement, consultez le [Guide de déploiement de Tableau](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_welcome.htm).

Cette rubrique décrit comment activer Tableau Prep Conductor sur votre installation existante de Tableau Server.

## Avant la mise à niveau

### Préparer la mise à niveau :

- [Avant de mettre à niveau](https://help.tableau.com/current/server/fr-ca/upgrade_know_before.htm)
- [Licences Tableau Prep Conductor](https://help.tableau.com/current/prep/fr-ca/prep_conductor_licensing.htm)
- [Configuration matérielle requise et recommandée pour Tableau Server](https://help.tableau.com/current/server/fr-ca/server_hardware_min.htm)

### Configurer les paramètres de passerelle publique

Si Tableau Server est configuré avec l’une des options suivantes :

- Équilibreur de charge pour répartir les demandes entre les passerelles.
- Proxy inverse pour authentifier les demandes des clients externes (Internet) et déchargement de chiffrement basé sur SSL.

Vous devez configurer les paramètres de passerelle publique suivants :

`tsm configuration set -k gateway.public.host -v <name>` (ce doit être l’URL que vos utilisateurs utilisent pour accéder à Tableau Server)

`tsm configuration set -k gateway.public.port -v 443`

Pour plus d’informations sur la configuration des paramètres de passerelle, reportez-vous à la rubrique [Configuration des proxy pour Tableau Server](https://help.tableau.com/current/server/fr-ca/proxy.htm#configure-tableau-server-to-work-with-a-reverse-proxy-server).

## Installations Tableau Server avec des licences basées sur les utilisateurs

La topologie recommandée pour une installation de production de Tableau Server est un nœud dédié pour l’exécution des flux. Pour plus d’informations, consultez [Configuration matérielle minimale requise et recommandée pour Tableau Server](https://help.tableau.com/current/server/fr-ca/server_hardware_min.htm).

### Installations Tableau Server sur un seul nœud

Si vous disposez actuellement d’une installation Tableau Server sur un seul nœud, il est recommandé d’ajouter un second nœud et de le dédier à l’exécution des flux.

1. Exécutez la mise à niveau sur votre installation Tableau Server actuelle à l’aide des informations contenues dans les rubriques ci-dessous :
    
    - [Windows](https://help.tableau.com/current/server/fr-ca/upgrade.htm)
    - [Linux](https://help.tableau.com/current/server-linux/fr-ca/upgrade.htm)
        
        Lorsque vous accédez à l’étape **Activer**, utilisez les clés produit Tableau Server pour activer Tableau Server.
        
        Toutes les clés produit sont disponibles via le [Portail client](http://customer.tableau.com/).
2. À la fin de l’installation, ajoutez la clé produit de Gestion des données pour activer Tableau Prep Conductor sur votre nœud. La clé produit Gestion des données, comme vos autres clés de serveur, sont disponibles via le [Portail client](http://customer.tableau.com/).
    
    - Dans l’interface Web de Tableau Services Manager, cliquez sur **Licences** sous l’onglet **Configuration** et cliquez sur **Activer la licence**.
    - Entrez ou collez votre clé produit, puis cliquez sur **Activer**.
    - Dans la page **S’enregistrer**, entrez votre information dans les champs et cliquez sur **S’enregistrer**.
3. Vous serez invité à redémarrer le serveur. Redémarrez le serveur et vérifiez que Tableau Prep Conductor est activé et en cours d’exécution.
    
    - Dans l’interface Web de Tableau Services Manager, cliquez sur l’onglet **État** pour afficher l’état. S’il est activé et en cours d’exécution, Tableau Prep Conductor devrait s’afficher comme **Actif** dans la liste des processus. Si Tableau Prep Conductor n’est pas activé, Tableau Prep Conductor s’affichera dans la liste des processus, mais sans informations d’état.
        
        **Tableau Prep Conductor n’est pas activé :**
        
        ![L’onglet État de l’interface Web de Tableau Services Manager indiquant que Tableau Prep Conductor n’est pas activé.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_conductor_TPC_disabled_singlenode.png)
        
        **Tableau Prep Conductor est activé et en cours d’exécution :**
        
        ![L’onglet État de l’interface Web de Tableau Services Manager indiquant que Tableau Prep Conductor est activé et en cours d’exécution.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_conductor_TPC_enabled_singlenode.png)
4. Ajoutez un deuxième nœud à votre installation Tableau Server. Le programme d’installation activera certains processus requis comme le contrôleur de grappe. Activez le processus du gestionnaire de processus en arrière-plan dessus comme nécessaire pour exécuter des tâches de flux planifiées. Lorsque vous activez le processus du gestionnaire de processus en arrière-plan, le programme d’installation active automatiquement une seule instance du moteur de données et de Tableau Prep Conductor sur le nœud. N’ajoutez pas d’autres processus sur ce nœud.
5. Exécutez les commandes suivantes pour dédier ce nœud aux tâches de flux uniquement. Pour plus d’informations sur les rôles des nœuds, consultez [Rôles des nœuds dans Tableau Server](https://help.tableau.com/current/server/fr-ca/server_node_roles.htm).
    
    - Obtenez le nodeID de votre nœud dédié pour voir la liste des services sur chaque nœud :
        
        `tsm topology list-nodes -v`.
    - Définissez le rôle de nœud du nœud dédié en utilisant le nodeID que vous avez reçu lors de l’exécution de la commande décrite ci-dessus :
        
        `tsm topology set-node-role -n <nodeID> -r flows`.
    - Appliquez les modifications et redémarrez le serveur :
        
        `tsm pending-changes apply`.
    - Vérifiez l’état pour vous assurer que tous les processus sont opérationnels et configurés correctement :
        
        `tsm status -v`.

Vous avez ajouté avec succès Tableau Prep Conductor à votre installation Tableau Server.

### Installations distribuées de Tableau Server

1. Exécutez la mise à niveau sur votre installation Tableau Server actuelle à l’aide des informations contenues dans les rubriques ci-dessous :
    
    - [Windows](https://help.tableau.com/current/server/fr-ca/upgrade.htm)
    - [Linux](https://help.tableau.com/current/server-linux/fr-ca/upgrade.htm)
        
        Lorsque vous accédez à l’étape **Activer**, utilisez les clés produit Tableau Server pour activer Tableau Server.
        
        Toutes les clés produit sont disponibles via le [Portail client](http://customer.tableau.com/).
2. Une fois l’installation terminée, ajoutez la clé produit Gestion des données pour activer Tableau Prep Conductor. Tableau Prep Conductor est automatiquement activé sur les nœuds sur lesquels vous avez déjà activé le processus du gestionnaire de processus en arrière-plan. La clé produit Gestion des données, comme vos autres clés de serveur, sont disponibles via le [Portail client](http://customer.tableau.com/).
    
    - Dans l’interface Web de Tableau Services Manager, cliquez sur **Licences** sous l’onglet **Configuration** et cliquez sur **Activer la licence**.
    - Entrez ou collez votre clé produit, puis cliquez sur **Activer**.
    - Dans la page **S’enregistrer**, entrez votre information dans les champs et cliquez sur **S’enregistrer**.
3. Vous serez invité à redémarrer le serveur. Redémarrez le serveur et vérifiez que Tableau Prep Conductor est activé et en cours d’exécution.
    
    - Dans l’interface Web de Tableau Services Manager, cliquez sur l’onglet **État** pour afficher l’état de tous les processus. S’il est activé et en cours d’exécution, Tableau Prep Conductor devrait s’afficher comme **Actif** dans la liste des processus. Si Tableau Prep Conductor n’est pas activé, Tableau Prep Conductor s’affichera dans la liste des processus, mais sans informations d’état.
        
        **Tableau Prep Conductor n’est pas activé :**
        
        ![L’onglet État de l’interface Web de Tableau Services Manager indiquant que Tableau Prep Conductor n’est pas activé.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_conductor_TPC_disabled_multinode.png)
        
        **Tableau Prep Conductor est activé et en cours d’exécution :**
        
        ![L’onglet État de l’interface Web de Tableau Services Manager indiquant que Tableau Prep Conductor est activé et en cours d’exécution.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_conductor_TPC_enabled_multinode.png)
4. Ajoutez un nouveau nœud à votre installation Tableau Server. Le programme d’installation activera certains processus requis comme le contrôleur de grappe. Activez le processus du gestionnaire de processus en arrière-plan dessus comme nécessaire pour exécuter des tâches de flux planifiées. Lorsque vous activez le processus du gestionnaire de processus en arrière-plan, le programme d’installation active automatiquement une seule instance du moteur de données et de Tableau Prep Conductor sur le nœud. N’ajoutez pas d’autres processus sur ce nœud.
    
    **Remarque :** le nœud dédié est comptabilisé dans le total de l’ensemble du service de coordination. Vous devrez peut-être déployer un service de coordination sur le nouveau nœud en fonction du nombre total de nœuds inclus dans votre groupement, y compris le nouveau nœud dédié. Pour plus d’informations, consultez [Déployer un ensemble de service de coordination](https://help.tableau.com/current/server/fr-ca/distrib_ha_zk.htm).
5. Exécutez la commande suivante pour dédier ce nœud uniquement aux opérations liées au flux. Pour plus d’informations sur les rôles des nœuds, consultez [Rôles des nœuds dans Tableau Server](https://help.tableau.com/current/server/fr-ca/server_node_roles.htm).
    
    - Obtenez le nodeID de votre nœud dédié pour voir la liste des services sur chaque nœud :
    - `tsm topology list-nodes -v`.
    - Définissez le rôle de nœud du nœud dédié en utilisant le nodeID que vous avez reçu lors de l’exécution de la commande décrite ci-dessus :
    - `tsm topology set-node-role -n <nodeID> -r flows`.
    - Appliquez les modifications et redémarrez le serveur :
    - `tsm pending-changes apply`.
    - Vérifiez l’état pour vous assurer que tous les processus sont opérationnels et configurés correctement :
    - `tsm status -v`.
6. À ce stade, Tableau Prep Conductor sera peut-être activé sur d’autres nœuds. Par défaut, le processus du gestionnaire de processus en arrière-plan sur un nœud effectue toutes les tâches de tous les types, y compris les tâches de flux. Pour isoler les tâches Tableau Prep Conductor et les tâches de flux sur certains nœuds seulement, vous pouvez configurer les gestionnaires de processus en arrière-plan pour effectuer l’une des opérations suivantes :

- Exécuter uniquement les tâches de flux : `tsm topology set-node-role -n <nodeID> -r flows`.
- Exécuter toutes les autres tâches, à l’exception des flux : `tsm topology set-node-role -n <nodeID> -r no-flows`.

Vous avez ajouté avec succès Tableau Prep Conductor à votre installation Tableau Server.

## Installations Tableau Server avec des licences basées sur les cœurs

La topologie recommandée pour une installation de production de Tableau Server est un nœud dédié pour l’exécution des flux. Pour plus d’informations, consultez [Configuration matérielle minimale requise et recommandée pour Tableau Server](https://help.tableau.com/current/server/fr-ca/server_hardware_min.htm).

Gestion des données pour les licences basées sur les cœurs inclut les clés produit qui activent Tableau Prep Conductor pour votre Tableau Server, et les cœurs Tableau Prep Conductor qui sont groupés par unités de quatre. Les cœurs Tableau Prep Conductor doivent être appliquées au nœud dédié à l’exécution des flux. Ces clés produit, comme vos autres clés de serveur, sont disponibles via le [Portail client](http://customer.tableau.com/).

Pour en savoir plus sur la licence Tableau Prep Conductor, consultez [Gestion des licences Tableau Prep Conductor pour Tableau Server](https://help.tableau.com/current/prep/fr-ca/prep_conductor_licensing.htm).

### Installations Tableau Server sur un seul nœud

Si vous disposez actuellement d’une installation Tableau Server sur un seul nœud, il est recommandé d’ajouter un second nœud et de le dédier à l’exécution des flux.

1. Exécutez la mise à niveau sur votre installation Tableau Server actuelle à l’aide des informations contenues dans les rubriques ci-dessous :
    
    - [Windows](https://help.tableau.com/current/server/fr-ca/upgrade.htm)
    - [Linux](https://help.tableau.com/current/server-linux/fr-ca/upgrade.htm)
2. Activez les clés produit. Tableau Prep Conductor sera ainsi activé sur les nœuds où vous avez déjà activé le processus du gestionnaire de processus en arrière-plan. Lorsque vous utilisez des licences basées sur les cœurs, vous devez appliquer à la fois la clé produit Gestion des données et la clé produit Resource Core à votre déploiement Tableau. La première clé permet d’exécuter les flux sur Tableau Server par le biais de Tableau Prep Conductor et la seconde clé ajoute les cœurs supplémentaires pour les nœuds Tableau Prep Conductor. Toutes les clés produit sont disponibles via le [Portail client](http://customer.tableau.com/).
    
    - Dans l’interface Web de Tableau Services Manager, cliquez sur **Licences** sous l’onglet **Configuration** et cliquez sur **Activer la licence**.
    - Entrez ou collez votre clé produit, puis cliquez sur **Activer**.
    - Dans la page **S’enregistrer**, entrez votre information dans les champs et cliquez sur **S’enregistrer**.
3. Vous serez invité à redémarrer le serveur. Redémarrez le serveur et vérifiez que Tableau Prep Conductor est activé et en cours d’exécution.
    
    - Dans l’interface Web de Tableau Services Manager, cliquez sur l’onglet **État** pour afficher l’état. S’il est activé et en cours d’exécution, Tableau Prep Conductor devrait s’afficher comme **Actif** dans la liste des processus. Si Tableau Prep Conductor n’est pas activé, Tableau Prep Conductor s’affichera dans la liste des processus, mais sans informations d’état.
        
        **Tableau Prep Conductor n’est pas activé :**
        
        ![L’onglet État de l’interface Web de Tableau Services Manager indiquant que Tableau Prep Conductor n’est pas activé.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_conductor_TPC_disabled_singlenode.png)
        
        **Tableau Prep Conductor est activé et en cours d’exécution :**
        
        ![L’onglet État de l’interface Web de Tableau Services Manager indiquant que Tableau Prep Conductor est activé et en cours d’exécution.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_conductor_TPC_enabled_singlenode.png)
4. Ajoutez un deuxième nœud à votre installation Tableau Server. Le programme d’installation activera certains processus requis comme le contrôleur de grappe. Activez le processus du gestionnaire de processus en arrière-plan dessus comme nécessaire pour exécuter des tâches de flux planifiées. Lorsque vous activez le processus du gestionnaire de processus en arrière-plan, le programme d’installation active automatiquement une seule instance du moteur de données et de Tableau Prep Conductor sur le nœud. N’ajoutez pas d’autres processus sur ce nœud.
    
    > [!IMPORTANT]
    > 
    > **Important :** le nombre de cœurs physiques sur cette machine doit être égal ou inférieur aux cœurs Tableau Prep Conductor que vous avez achetés. Par exemple, si vous avez acheté quatre cœurs Tableau Prep Conductor, votre nœud ne peut avoir que quatre cœurs physiques au maximum. Pour comprendre le fonctionnement des licences Tableau Prep Conductor, consultez [Gestion des licences Tableau Prep Conductor pour Tableau Server](https://help.tableau.com/current/prep/fr-ca/prep_conductor_licensing.htm).
5. Exécutez les commandes suivantes pour dédier ce nœud à des tâches de flux uniquement. Pour plus d’informations sur les rôles des nœuds, consultez [Rôles des nœuds dans Tableau Server](https://help.tableau.com/current/server/fr-ca/server_node_roles.htm).
    
    - Obtenez le nodeID de votre nœud dédié pour voir la liste des services sur chaque nœud :
        
        `tsm topology list-nodes -v`.
    - Définissez le rôle de nœud du nœud dédié en utilisant le nodeID que vous avez reçu lors de l’exécution de la commande décrite ci-dessus :
        
        `tsm topology set-node-role -n <nodeID> -r flows`.
    - Appliquez les modifications et redémarrez le serveur : `tsm pending-changes apply`.
    - Vérifiez l’état pour vous assurer que tous les processus sont opérationnels et configurés correctement :
        
        `tsm status -v`.

Vous avez ajouté avec succès Tableau Prep Conductor à votre installation Tableau Server.

### Installations distribuées de Tableau Server

1. Exécutez la mise à niveau sur votre installation Tableau Server actuelle à l’aide des informations contenues dans les rubriques ci-dessous :
    
    - [Windows](https://help.tableau.com/current/server/fr-ca/upgrade.htm)
    - [Linux](https://help.tableau.com/current/server-linux/fr-ca/upgrade.htm)
2. Activez les clés produit. Tableau Prep Conductor sera ainsi activé sur les nœuds où vous avez déjà activé le processus du gestionnaire de processus en arrière-plan. Lorsque vous utilisez des licences basées sur les cœurs, vous devez appliquer à la fois la clé produit Gestion des données et la clé produit Resource Core à votre déploiement Tableau. La première clé permet d’exécuter les flux sur Tableau Server par le biais de Tableau Prep Conductor et la seconde clé ajoute les cœurs supplémentaires pour les nœuds Tableau Prep Conductor. Toutes les clés produit sont disponibles via le [Portail client](http://customer.tableau.com/).
    
    - Dans l’interface Web de Tableau Services Manager, cliquez sur **Licences** sous l’onglet **Configuration** et cliquez sur **Activer la licence**.
    - Entrez ou collez votre clé produit, puis cliquez sur **Activer**.
    - Dans la page **S’enregistrer**, entrez votre information dans les champs et cliquez sur **S’enregistrer**.
3. Vous serez invité à redémarrer le serveur. Redémarrez le serveur et vérifiez que Tableau Prep Conductor est activé et en cours d’exécution.
    
    - Dans l’interface Web de Tableau Services Manager, cliquez sur l’onglet **État** pour afficher l’état. S’il est activé et en cours d’exécution, Tableau Prep Conductor devrait s’afficher comme **Actif** dans la liste des processus. Si Tableau Prep Conductor n’est pas activé, Tableau Prep Conductor s’affichera dans la liste des processus, mais sans informations d’état.
        
        **Tableau Prep Conductor n’est pas activé :**
        
        ![L’onglet État de l’interface Web de Tableau Services Manager indiquant que Tableau Prep Conductor n’est pas activé.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_conductor_TPC_disabled_multinode.png)
        
        **Tableau Prep Conductor est activé et en cours d’exécution :**
        
        ![L’onglet État de l’interface Web de Tableau Services Manager indiquant que Tableau Prep Conductor est activé et en cours d’exécution.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_conductor_TPC_enabled_multinode.png)
4. Ajoutez un nouveau nœud à votre installation Tableau Server. Un nœud dédié pour exécuter des opérations liées au flux est recommandé pour les installations de production de Tableau Server. Le programme d’installation activera certains processus requis comme le contrôleur de grappe. Activez le processus du gestionnaire de processus en arrière-plan dessus comme nécessaire pour exécuter des tâches de flux planifiées. Lorsque vous activez le processus du gestionnaire de processus en arrière-plan, le programme d’installation active automatiquement une instance unique du moteur de données sur le nœud. N’ajoutez pas d’autres processus sur ce nœud.
    
    **Remarque :** le nœud dédié est comptabilisé dans le total de l’ensemble du service de coordination. Vous devrez peut-être déployer un service de coordination sur le nouveau nœud en fonction du nombre total de nœuds inclus dans votre groupement, y compris le nouveau nœud dédié. Pour plus d’informations, consultez [Déployer un ensemble de service de coordination](https://help.tableau.com/current/server/fr-ca/distrib_ha_zk.htm).
    
    > [!IMPORTANT]
    > 
    > **Important :**  
    > Le nombre de cœurs physiques sur cette machine doit être égal ou inférieur aux cœurs Tableau Prep Conductor que vous avez achetés. Par exemple, si vous avez acheté quatre cœurs Tableau Prep Conductor, votre nœud ne peut avoir que quatre cœurs physiques au maximum. Pour comprendre le fonctionnement des licences Tableau Prep Conductor, consultez [Gestion des licences Tableau Prep Conductor pour Tableau Server](https://help.tableau.com/current/prep/fr-ca/prep_conductor_licensing.htm).
5. Exécutez les commandes suivantes pour dédier ce nœud à des tâches de flux uniquement. Ceci activera Tableau Prep Conductor sur votre nouveau nœud. Pour plus d’informations, consultez [Rôles des nœuds dans Tableau Server](https://help.tableau.com/current/server/fr-ca/server_node_roles.htm).
    
    - Obtenez le nodeID de votre nœud dédié pour voir la liste des services sur chaque nœud :
        
        `tsm topology list-nodes -v`.
    - Définissez le rôle de nœud du nœud dédié en utilisant le nodeID que vous avez reçu lors de l’exécution de la commande décrite ci-dessus :
        
        `tsm topology set-node-role -n nodeID -r flows`.
    - Appliquez les modifications et redémarrez le serveur :
        
        `tsm pending-changes apply`.
    - Vérifiez l’état pour vous assurer que tous les processus sont opérationnels et configurés correctement :
        
        `tsm status -v`.
6. À ce stade, Tableau Prep Conductor sera peut-être activé sur d’autres nœuds exécutant le processus du gestionnaire de processus en arrière-plan. Par défaut, le processus du gestionnaire de processus en arrière-plan sur un nœud effectue toutes les tâches de tous les types, y compris les tâches de flux. Pour isoler les tâches Tableau Prep Conductor et les tâches de flux sur certains nœuds seulement, vous pouvez configurer les gestionnaires de processus en arrière-plan de manière à ce qu’ils effectuent l’une des opérations suivantes :
    
    - Exécuter uniquement les tâches de flux :
        
        `tsm topology set-node-role -n <nodeID> -r flows`.
    - Exécuter toutes les autres tâches, à l’exception des flux :
        
        `tsm topology set-node-role -n <nodeID> -r no-flows`.

## Étape suivante

[Étape 2 : Configurer les paramètres de flux pour Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/prep_conductor_configure_server_site_settings.htm).

### Qui peut le faire?

Les administrateurs Tableau Server peuvent installer ou mettre à niveau Tableau Server et activer Tableau Prep Conductor sur Tableau Server.