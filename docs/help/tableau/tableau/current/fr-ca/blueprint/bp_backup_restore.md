---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc588d386ce96df9f7032ed6f272de50be9d1b0650f8c6b158e267d62aa7b185
title: Sauvegarde et restauration
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/blueprint/bp_backup_restore.md
canonical_url: https://help.tableau.com/current/blueprint/fr-ca/bp_backup_restore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac4b0a3c16ac8a5e0637e705f5165778a09ccd74bc9e762f0c79e7c5ae2d61f9
description: Blueprint guidance on performing daily Tableau Server backups to ensure reliable recovery.
---
[Passer au contenu principal](#main-content)

# Sauvegarde et restauration

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité vous permettant d’approfondir et d’améliorer la façon dont votre organisation utilise les données pour générer de l’impact. Pour commencer votre voyage, faites notre [évaluation](https://www.tableau.com/fr-ca/learn/webinars/tableaus-blueprint-self-assessment).

Remarque : Cet article s’applique uniquement à Tableau Server.

Un administrateur de Tableau Server doit effectuer des sauvegardes quotidiennes de Tableau Server et de ses données. Ces étapes peuvent vous aider à vous assurer que Tableau Server fonctionne avec un minimum de pertes. Utilisez l’outil en ligne de commande Tableau Services Manager (TSM) pour sauvegarder et restaurer les données Tableau, y compris la base de données PostregSQL de Tableau Server qui stocke les classeurs et les métadonnées des utilisateurs, les fichiers des extraits de données, les données de configuration du serveur et les fichiers journaux ([Windows](https://help.tableau.com/current/server/fr-ca/db.htm) | [Linux](https://help.tableau.com/current/server-linux/fr-ca/db.htm)). Depuis la version 2018.2, les versions Windows et Linux de Tableau Server utilisent TSM.