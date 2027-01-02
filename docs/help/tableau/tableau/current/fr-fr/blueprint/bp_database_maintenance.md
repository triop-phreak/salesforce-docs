---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d77bd9492880ab2da45290adbc799459ecd8e27d4b589167d8108ed35a27b603
title: Maintenance de la base de données
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/blueprint/bp_database_maintenance.md
canonical_url: https://help.tableau.com/current/blueprint/fr-fr/bp_database_maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b797e64e70d0c36f7f974b41ba214641a7e645ad3046cb726507e60176c5784c
description: Blueprint guidance on Tableau Server database maintenance to free disk space by clearing old files.
---
[Passer au contenu principal](#main-content)

# Maintenance de la base de données

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité qui vous permet de réaliser une évaluation approfondie et d’améliorer la manière dont votre organisation utilise les données pour générer un impact. Pour commencer votre parcours, répondez aux questions de notre [évaluation](https://www.tableau.com/fr-fr/learn/webinars/tableaus-blueprint-self-assessment).

Remarque : cette rubrique s'applique uniquement à Tableau Server.

La maintenance de la base de données permet de libérer de l'espace dans le déploiement Tableau Server en supprimant les fichiers obsolètes, y compris les fichiers journaux, les fichiers temporaires et les lignes de la table http\_requests. Si vous utilisez Tableau Server dans un déploiement distribué, exécutez la commande [tsm maintenance cleanup](https://help.tableau.com/current/server/fr-fr/cli_maintenance_tsm.htm#tsm-maintenance-cleanup) sur le nœud qui exécute le processus du contrôleur TSM. Par défaut, le contrôleur se trouve sur le nœud initial du cluster ([Windows](https://help.tableau.com/current/server/fr-fr/cli_maintenance_tsm.htm) | [Linux](https://help.tableau.com/current/server-linux/fr-fr/cli_maintenance_tsm.htm)).

Remarque : si vous avez besoin de données historiques dans http\_requests pour une analyse d'audit, préparez les données de la table http\_requests pour les basculer vers une autre base de données avant d'exécuter les commandes de nettoyage. Si les commandes de nettoyage font partie de votre script de sauvegarde, les données dans la table http\_requests seront tronquées.