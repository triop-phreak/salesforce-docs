---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2eff20d392cccf327289f58a8b0f49351c689cc7f1202345642c2c48ef007403
title: Répertoire de fichiers externe Tableau Server
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/server_external_filestore_storage.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/server_external_filestore_storage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e41a92557b55d2517b624c62612073c8ce8be0da3e45a1c716caee80a8d7283a
description: Overview of Tableau Server External File Store for storing extracts on a network share.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Répertoire de fichiers externe Tableau Server

Cette rubrique fournit une vue d’ensemble du répertoire de fichiers externe Tableau Server.

Le répertoire de fichiers Tableau Server stocke les extraits et les révisions des classeurs. Typiquement, le répertoire de fichiers de Tableau Server est un processus intégré de Tableau Server qui est installé localement sur Tableau Server. Depuis Tableau Server 2020.1, vous pouvez configurer Tableau Server de manière à utiliser un stockage externe pour stocker les données du répertoire de fichiers. Le stockage externe doit être un partage réseau, à savoir un stockage de fichiers dédié qui permet à plusieurs utilisateurs et à des périphériques clients hétérogènes de récupérer des données à partir d’une capacité de disque centralisée. Il peut s’agir d’un Server Message Block (SMB) pour Windows ou d’un Network File System (NFS) pour les installations Linux. Les utilisateurs d’un réseau local (LAN) accèdent au stockage partagé via une connexion Ethernet standard.

Avec cette nouvelle fonctionnalité, Tableau Server peut maintenant être configuré de deux façons :

- Installez le répertoire de fichiers localement, ce qui signifie que ce répertoire est installé sur les nœuds de Tableau Server.
- Utilisez le répertoire de fichiers externe (à partir de la version 2020.1).

## Pourquoi utiliser un répertoire de fichiers externe ?

L’utilisation d’un stockage externe présente les principaux avantages suivants par rapport à une installation locale du répertoire de fichiers :

- **Emplacement centralisé :** lorsque le répertoire de fichiers est installé localement, les données doivent être répliquées sur plusieurs nœuds du répertoire de fichiers, ce qui consomme de la bande passante réseau. Le déplacement des données vers un emplacement centralisé évite de devoir exécuter le répertoire de fichiers sur plusieurs nœuds d’un cluster de Tableau et évite la réplication entre les nœuds. Cela contribue également à diminuer les exigences en espace disque sur un nœud individuel ainsi que l’utilisation de la bande passante du réseau étant donné que les données ne seront pas répliquées sur plusieurs nœuds.
- **Amélioration du temps de sauvegarde :** les technologies de sauvegarde des instantanées sont efficaces, mais en utilisant une sauvegarde instantanée des données Tableau, vous pouvez compter sur une réduction considérable de la durée nécessaire à l’exécution d’une sauvegarde Tableau.

## Gestion du répertoire de fichiers externe

### Gestion des licences

Pour configurer le répertoire de fichiers externe, vous devez disposer des fonctionnalités Advanced Management pour Tableau Server. Pour plus d’informations, consultez [À propos de Tableau Advanced Management sur Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/itm_intro.htm). Si vous ne disposez pas des fonctionnalités Advanced Management, vous constaterez le comportement suivant :

- Si vous essayez de configurer Tableau Server de manière à utiliser un répertoire de fichiers externe pendant l’installation, un message d’erreur s’affiche, mais vous pouvez continuer l’installation et le répertoire de fichiers Tableau Server sera installé localement.
- Si vous utilisez déjà le répertoire de fichiers externe et que la licence Advanced Management n’est plus disponible pour votre installation, vous verrez le comportement suivant :
    - Le serveur échouera au redémarrage.
    - Les sauvegardes échoueront.
    - Si vous ne disposez plus des fonctionnalités Advanced Management, mais que vous avez une licence Tableau Server valide, vous pouvez migrer le répertoire de fichiers externe vers le répertoire de fichiers local, afin que votre serveur soit à nouveau opérationnel. Pour plus d’informations sur la migration du référentiel externe vers le référentiel local, voir [Reconfigurer le répertoire de fichiers](https://help.tableau.com/current/server-linux/fr-fr/server_external_filestore_storage_reconfigure.htm).

### Scénarios de migration pris en charge

- Le déplacement du répertoire de fichiers installé localement sur Tableau Server vers un stockage externe géré (stockage NAS).
- Déplacement du répertoire de fichiers d’un stockage externe géré vers Tableau Server.

### Sauvegarde et restauration

La sauvegarde sur Tableau Server avec le répertoire de fichiers externe diffère de la création d’une sauvegarde lorsque le répertoire de fichiers est installé localement. Pour plus d’informations sur la sauvegarde et la restauration sur Tableau Server avec le répertoire de fichiers externe, consultez [Sauvegarde et restauration avec un répertoire de fichiers externe](https://help.tableau.com/current/server-linux/fr-fr/server_external_filestore_storage_backup_restore.htm).

### Considérations sur la mise à niveau

Aucune étape particulière n’est nécessaire lors de la mise à niveau de Tableau Server configuré avec un répertoire de fichiers externe. Vous pouvez suivre le processus de mise à niveau normal.

### Considérations sur la haute disponibilité

Tableau Server ne gère ni ne configure la haute disponibilité du répertoire de fichiers externe. Votre stockage géré peut avoir des solutions pour prendre en charge la redondance et la haute disponibilité.

## Topologie

Lorsque vous configurez Tableau Server avec un répertoire de fichiers externe, vous n’exécutez plus le répertoire de fichiers localement. La page d’état du serveur indique que le processus Répertoire de fichiers se trouve sur un nœud externe.

Lorsque le répertoire de fichiers est configuré en externe à Tableau Server, le moteur de données et le répertoire de fichiers ne coexistent plus. Pendant l’installation, le moteur de données continue à être automatiquement installé avec d’autres processus comme décrit dans [Moteur de données Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/data_engine2_intro.htm), à l’exception du répertoire de fichiers. Cependant, lorsque Tableau Server est configuré avec le répertoire de fichiers externe, vous pourrez installer le moteur de données sur un nœud séparé sans aucun autre processus.

Lorsque le répertoire de fichiers est configuré en externe, le moteur de données accède aux données (extraits) du répertoire de fichiers sur le système de stockage à travers le réseau. Pour vous assurer que votre système global fonctionne selon vos besoins, vous devez tenir compte de quelques éléments relatifs à votre réseau et votre système de stockage. Pour plus d’informations, consultez [Considérations sur les performances en cas d’utilisation d’un répertoire de fichiers externe](https://help.tableau.com/current/server-linux/fr-fr/server_external_filestore_performance.htm).

**Le diagramme ci-dessous est une version résumée de la topologie de Tableau Server avec un répertoire de fichiers externe.**

![Diagramme d’un cluster Tableau Server avec un équilibreur de charge externe, trois nœuds avec différents processus du serveur et un nœud externe pour le stockage de fichiers.](/tableau/current/fr-fr/server-linux/fr-fr/Img/tableau-server-external-filestore-topology-summary.png)

**Le diagramme ci-dessous est une version détaillée de la topologie de Tableau Server avec un répertoire de fichiers externe et montre tous les processus installés sur chaque nœud.**

![Un diagramme qui montre l’architecture d’un déploiement Tableau Server.](/tableau/current/fr-fr/server-linux/fr-fr/Img/tableau-server-external-filestore-topology-detailed.png)

## Suivant

[Installer Tableau Server avec un répertoire de fichiers externe](https://help.tableau.com/current/server-linux/fr-fr/server_external_filestore_storage_new_install.htm)

## Autres articles de cette section