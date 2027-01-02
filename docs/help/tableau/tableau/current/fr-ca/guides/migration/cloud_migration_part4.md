---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b549db8ca399a7de701b3194bb5983f7292e9cbfa1d5dd4c7402a4be33eb9cc1
title: Recréer des programmations d’actualisation pour Tableau Cloud
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/guides/migration/cloud_migration_part4.md
canonical_url: https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part4.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db428a4e7e4a7ed3880a3d8815348e679a7a954ac1ae1e23cbddd3fd8a328f67
description: Vous êtes dans le Guide de migration manuelle de Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Recréer des programmations d’actualisation pour Tableau Cloud

Vous êtes dans le [Guide de migration manuelle de Tableau Cloud.](https://help.tableau.com/current/guides/migration/fr-ca/emg_intro.htm) Ce guide décrit comment migrer manuellement les déploiements Tableau Server avec moins de 100 utilisateurs vers Tableau Cloud.

## Établir de nouvelles programmations d’actualisation pour les sources de données d’extraction

- Pour extraire des sources de données, accédez à la source de données publiée ou intégrée dans Tableau Cloud. Sélectionnez Actualisations d’extrait > Nouvelle actualisation d’extrait > Sélectionnez une planification d’extrait .
    
    Pour les sources de données nécessitant Tableau Bridge, assurez-vous que Bridge est configuré pour la connexion avant d’établir des actualisations d’extraits. Consultez [Utiliser Bridge pour les données dans le nuage privé.](https://help.tableau.com/current/online/fr-ca/to_bridge_vpc.htm)

## Établir de nouvelles programmations d’actualisation pour les flux Tableau Prep

Les flux de programmation sont disponibles uniquement pour les clients de Gestion des données.

- Pour établir de nouvelles programmations d’actualisation pour le flux Tableau Prep, accédez au flux dans Tableau Cloud. Sélectionnez Tâches planifiées > Nouvelle tâche > Sélectionnez et configurez la programmation. Procédez de la même façon pour toutes les tâches liées. Pour en savoir plus, consultez [Programmer des tâches de flux](https://help.tableau.com/current/online/fr-ca/prep_conductor_schedule_flow_task.htm).

Les programmations personnalisées des flux ne sont pas prises en charge dans Tableau Cloud.

## Flux de migration

Ce guide est organisé selon un processus par étapes pour migrer vers Tableau Cloud :

1. [Planifier votre migration](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part1.htm)
2. [Créer et configurer un site Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part2.htm)
3. [Migrer des connexions virtuelles](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part2-5.htm)
4. [Migrer des sources de données, des classeurs et des flux Tableau Prep vers Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part3.htm)
5. **Vous êtes dirigé(e) ici** : Recréer des programmations d’actualisation pour Tableau Cloud
6. [Configurer l’autorisation et l’accès au contenu pour les utilisateurs migrés](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part5.htm)
7. [Ajouter les utilisateurs restants à Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part6.htm)
8. [Liste de contrôle pour la migration de l’utilisateur final](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part7.htm)