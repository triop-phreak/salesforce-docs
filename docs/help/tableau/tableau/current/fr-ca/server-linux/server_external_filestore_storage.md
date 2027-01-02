---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 561fa3857c0a7b1878b17dc332651c3171655fbd77ca287fe9df6c358adf72c8
title: Stockage de fichiers externe Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/server_external_filestore_storage.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/server_external_filestore_storage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5e7a7c98547137b5db5acb82a76ec06ec5a40add412129bde04caf8484436eb2
description: Overview of Tableau Server External File Store for storing extracts on a network share.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Stockage de fichiers externe Tableau Server

Cette rubrique fournit une vue d’ensemble du stockage de fichiers externe Tableau Server.

Le stockage de fichiers Tableau Server stocke les extraits et les révisions des classeurs. Typiquement, le stockage de fichiers de Tableau Server est un processus intégré de Tableau Server qui est installé localement sur Tableau Server. Depuis Tableau Server 2020.1, vous pouvez configurer Tableau Server de manière à utiliser un stockage externe pour stocker les données du stockage de fichiers. Le stockage externe doit être un partage réseau, à savoir un stockage de fichiers dédié qui permet à plusieurs utilisateurs et à des périphériques clients hétérogènes de récupérer des données à partir d’une capacité de disque centralisée. Il peut s’agir d’un Server Message Block (SMB) pour Windows ou d’un Network File System (NFS) pour les installations Linux. Les utilisateurs d’un réseau local (LAN) accèdent au stockage partagé via une connexion Ethernet standard.

Avec cette nouvelle fonctionnalité, Tableau Server peut maintenant être configuré de deux façons :

- Installez le stockage de fichiers localement, ce qui signifie que ce répertoire est installé sur les nœuds de Tableau Server.
- Utilisez le stockage de fichiers externe (à partir de la version 2020.1).

## Pourquoi utiliser un stockage de fichiers externe?

L’utilisation d’un stockage externe présente les principaux avantages suivants par rapport à une installation locale du stockage de fichiers :

- **Emplacement centralisé :** lorsque le stockage de fichiers est installé localement, les données doivent être répliquées sur plusieurs nœuds du stockage de fichiers, ce qui consomme de la bande passante réseau. Le déplacement des données vers un emplacement centralisé évite de devoir exécuter le stockage de fichiers sur plusieurs nœuds d’un groupement de Tableau et évite la réplication entre les nœuds. Cela contribue également à diminuer les exigences en espace disque sur un nœud individuel ainsi que l’utilisation de la bande passante du réseau étant donné que les données ne seront pas répliquées sur plusieurs nœuds.
- **Amélioration du temps de sauvegarde :** les technologies de sauvegarde des instantanées sont efficaces, mais en utilisant une sauvegarde instantanée des données Tableau, vous pouvez compter sur une réduction considérable de la durée nécessaire à l’exécution d’une sauvegarde Tableau.

## Gestion du stockage de fichiers externe

### Gestion des licences

Pour configurer le stockage de fichiers externe, vous devez avoir les capacités Advanced Management pour Tableau Server. Pour plus d’informations, consultez [À propos de Tableau Advanced Management sur Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/itm_intro.htm). Si vous n'avez pas les capacités Advanced Management, vous verrez le comportement suivant :

- Si vous essayez de configurer Tableau Server de manière à utiliser un stockage de fichiers externe pendant l’installation, un message d’erreur s’affiche, mais vous pouvez continuer l’installation et le stockage de fichiers Tableau Server sera installé localement.
- Si vous utilisez déjà le stockage de fichiers externe, et que Advanced Management n’est plus disponible pour votre installation, vous verrez le comportement suivant :
    - Le serveur échouera au redémarrage.
    - Les sauvegardes échoueront.
    - Si vous n’avez plus les capacités Advanced Management, mais que vous disposez d’une licence valide pour Tableau Server, vous pouvez migrer le stockage de fichiers externe vers le stockage de fichiers local, pour que votre serveur soit à nouveau opérationnel. Pour plus d’informations sur la migration du référentiel externe vers le référentiel local, consultez [Reconfigurer le stockage de fichiers](https://help.tableau.com/current/server-linux/fr-ca/server_external_filestore_storage_reconfigure.htm).

### Scénarios de migration pris en charge

- Le déplacement du stockage de fichiers installé localement sur Tableau Server vers un stockage externe géré (stockage NAS).
- Déplacement du stockage de fichiers d’un stockage externe géré vers Tableau Server.

### Sauvegarde et restauration

La sauvegarde sur Tableau Server avec le stockage de fichiers externe diffère de la création d’une sauvegarde lorsque le stockage de fichiers est installé localement. Pour plus d’informations sur la sauvegarde et la restauration sur Tableau Server avec le stockage de fichiers externe, consultez [Sauvegarde et restauration avec un stockage de fichiers externe](https://help.tableau.com/current/server-linux/fr-ca/server_external_filestore_storage_backup_restore.htm).

### Considérations de mise à niveau

Aucune étape particulière n’est nécessaire lors de la mise à niveau de Tableau Server configuré avec un magasin de fichiers externe. Vous pouvez suivre le processus de mise à niveau normal.

### Considérations relatives à la haute disponibilité

Tableau Server ne gère ni ne configure la haute disponibilité du stockage de fichiers externe. Votre stockage géré peut avoir des solutions pour prendre en charge la redondance et la haute disponibilité.

## Topologie

Lorsque vous configurez Tableau Server avec un stockage de fichiers externe, vous n’exécutez plus le stockage de fichiers localement. La page d’état du serveur indique que le processus stockage de fichiers se trouve sur un nœud externe.

Lorsque le stockage de fichiers est configuré en externe à Tableau Server, le moteur de données et le stockage de fichiers ne coexistent plus. Pendant l’installation, le moteur de données continue à être automatiquement installé avec d’autres processus comme décrit dans [Moteur de données Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/data_engine2_intro.htm), à l’exception du stockage de fichiers. Cependant, lorsque Tableau Server est configuré avec le stockage de fichiers externe, vous pourrez installer le moteur de données sur un nœud séparé sans aucun autre processus.

Lorsque le stockage de fichiers est configuré en externe, le moteur de données accède aux données (extraits) du stockage de fichiers sur le système de stockage à travers le réseau. Pour vous assurer que votre système global fonctionne selon vos besoins, vous devez tenir compte de quelques éléments relatifs à votre réseau et votre système de stockage. Pour plus d’informations, consultez [Considérations sur les performances en cas d’utilisation d’un stockage de fichiers externe](https://help.tableau.com/current/server-linux/fr-ca/server_external_filestore_performance.htm).

**Le diagramme ci-dessous est une version résumée de la topologie de Tableau Server avec un stockage de fichiers externe.**

![Diagramme d’une grappe Tableau Server avec un équilibreur de charge externe, trois nœuds avec différents processus serveur et un nœud externe pour le stockage de fichiers.](/tableau/current/fr-ca/server-linux/fr-ca/Img/tableau-server-external-filestore-topology-summary.png)

**Le diagramme ci-dessous est une version détaillée de la topologie de Tableau Server avec un stockage de fichiers externe et montre tous les processus installés sur chaque nœud.**

![Un diagramme qui montre l’architecture d’un déploiement Tableau Server.](/tableau/current/fr-ca/server-linux/fr-ca/Img/tableau-server-external-filestore-topology-detailed.png)

## Suivant

[Installer Tableau Server avec un stockage de fichiers externe](https://help.tableau.com/current/server-linux/fr-ca/server_external_filestore_storage_new_install.htm)

## Autres articles de cette section