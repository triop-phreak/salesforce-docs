---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8bbb5f477d242b5543e71f73bb4fb6445f0693d871bf92efb2d3d63ad64b96f2
title: Maintenance de la base de données
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/blueprint/bp_database_maintenance.md
canonical_url: https://help.tableau.com/current/blueprint/fr-ca/bp_database_maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 38075fea87f574b39a72b716205adeb2693e70d45cd0337480f3b53316eb75d1
description: Blueprint guidance on Tableau Server database maintenance to free disk space by clearing old files.
---
[Passer au contenu principal](#main-content)

# Maintenance de la base de données

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité vous permettant d’approfondir et d’améliorer la façon dont votre organisation utilise les données pour générer de l’impact. Pour commencer votre voyage, faites notre [évaluation](https://www.tableau.com/fr-ca/learn/webinars/tableaus-blueprint-self-assessment).

Remarque : Cet article s’applique uniquement à Tableau Server.

La maintenance de la base de données permet de libérer de l’espace dans le déploiement de Tableau Server en supprimant les fichiers obsolètes, y compris les fichiers journaux, les fichiers temporaires et les lignes de la table http\_requests. Si vous exécutez Tableau Server sur un déploiement distribué, exécutez la [commande tsm Maintenance Cleanup](https://help.tableau.com/current/server/fr-ca/cli_maintenance_tsm.htm#tsm-maintenance-cleanup) sur le nœud qui exécute le processus TSM Controller. Par défaut, le contrôleur est sur le nœud initial du groupement ([Windows](https://help.tableau.com/current/server/fr-ca/cli_maintenance_tsm.htm) | [Linux](https://help.tableau.com/current/server-linux/fr-ca/cli_maintenance_tsm.htm)).

Remarque : Si vous avez besoin de données historiques dans http\_requests pour l’analyse de vérification, transférez les données de la table http\_requests à une autre base de données avant d’exécuter les commandes de nettoyage. Si les commandes de nettoyage font partie de votre script de sauvegarde, les données de la table http\_requests sont tronquées.