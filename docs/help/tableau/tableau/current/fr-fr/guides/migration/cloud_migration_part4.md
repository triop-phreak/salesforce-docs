---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 41111f29aaac24bc164e1b0abcb456948cebc899bcba2c83c7c3547d8475a561
title: Recréer des programmations d’actualisation pour Tableau Cloud
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/guides/migration/cloud_migration_part4.md
canonical_url: https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part4.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 247bb1f356db87e5a28ea865f6718f54859383a4e33b68f5336e2a7811b66271
description: Vous êtes dans le Guide de migration manuelle de Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Recréer des programmations d’actualisation pour Tableau Cloud

Vous êtes dans le [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/emg_intro.htm). Ce guide décrit comment migrer manuellement les déploiements Tableau Server avec moins de 100 utilisateurs vers Tableau Cloud.

## Établir de nouvelles programmations d’actualisation pour les sources de données d’extraits

- Pour les sources de données d’extraits, accédez à la source de données publiée ou intégrée dans Tableau Cloud. Sélectionnez Actualisations d’extraits > Nouvelle actualisation d’extrait > Sélectionnez une planification d’extrait .
    
    Pour les sources de données nécessitant Tableau Bridge, assurez-vous que Bridge est configuré pour la connexion avant d’établir des actualisations d’extraits. Voir [Utiliser Bridge pour les données cloud privées](https://help.tableau.com/current/online/fr-fr/to_bridge_vpc.htm).

## Établir de nouvelles programmations d’actualisation pour les flux Tableau Prep

La programmation des flux est disponible uniquement pour les clients de Data Management.

- Si vous souhaitez configurer de nouvelles programmations d’actualisation pour le flux Tableau Prep, accédez au flux dans Tableau Cloud. Sélectionnez Tâches planifiées > Nouvelle tâche > Sélectionnez et configurez la programmation. Faites de même pour toutes les tâches liées. Pour plus d’informations, consultez [Planifier des tâches de flux](https://help.tableau.com/current/online/fr-fr/prep_conductor_schedule_flow_task.htm).

Les programmations personnalisées des flux ne sont pas prises en charge dans Tableau Cloud.

## Workflow de migration

Ce guide est organisé selon un processus par étapes pour migrer vers Tableau Cloud :

1. [Planifier votre migration](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part1.htm)
2. [Créer et configurer un site Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part2.htm)
3. [Migrer des connexions virtuelles](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part2-5.htm)
4. [Migrer des sources de données, des classeurs et des flux vers Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part3.htm)
5. **Vous êtes à cette étape** : Recréer des programmations d’actualisation pour Tableau Cloud
6. [Configurer l’autorisation et l’accès au contenu pour les utilisateurs migrés](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part5.htm)
7. [Ajouter des utilisateurs restants à Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part6.htm)
8. [Liste de contrôle pour la migration des utilisateurs](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part7.htm)