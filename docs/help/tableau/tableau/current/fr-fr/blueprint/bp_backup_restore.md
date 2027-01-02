---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5b911251efd8e9e64213ead99ee7bbf559cc0aa8805f28cdd04c84d7a72fc477
title: Sauvegarde et restauration
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/blueprint/bp_backup_restore.md
canonical_url: https://help.tableau.com/current/blueprint/fr-fr/bp_backup_restore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 680e9d84b376d973c08d22adc2eeaaf99d396b60e986816b475320bdc7912d9f
description: Blueprint guidance on performing daily Tableau Server backups to ensure reliable recovery.
---
[Passer au contenu principal](#main-content)

# Sauvegarde et restauration

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité qui vous permet de réaliser une évaluation approfondie et d’améliorer la manière dont votre organisation utilise les données pour générer un impact. Pour commencer votre parcours, répondez aux questions de notre [évaluation](https://www.tableau.com/fr-fr/learn/webinars/tableaus-blueprint-self-assessment).

Remarque : cette rubrique s'applique uniquement à Tableau Server.

Un administrateur Tableau Server doit effectuer quotidiennement des sauvegardes de Tableau Server et des données que le serveur contient. Cela permet de réduire au minimum les risques de perte. Vous pouvez utiliser l'outil en ligne de commande Tableau Services Manager (TSM) pour sauvegarder et restaurer les données Tableau, y compris la base de données PostgreSQL de Tableau Server, qui stocke les classeurs et les métadonnées des utilisateurs, les fichiers des extraits de données, les données de configuration du serveur et les fichiers journaux ([Windows](https://help.tableau.com/current/server/fr-fr/db.htm) | [Linux](https://help.tableau.com/current/server-linux/fr-fr/db.htm)). À partir de la version 2018.2, la version Windows et la version Linux de Tableau Server utilisent toutes les deux TSM.