---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 706d804366dcdb7e059b5bc011440b6500c5b8dc842da8fc69260c24b5253f57
title: Créer ou modifier une programmation
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/schedule_manage_create.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/schedule_manage_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d291b272525c0a615950102c7a8ecb01016713f7bcd1d4bd7c4e500f01232ff0
description: Create or modify schedules for extract refreshes and subscriptions on Tableau Server.
products:
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Créer ou modifier une programmation

Seuls les administrateurs Tableau Server peuvent accéder à la page Programmations. Elle affiche une liste des programmations, notamment leur nom, type, portée, nombre de tâches, comportement (traitement simultané ou en série), ainsi que le moment planifié de leur exécution.

**Remarque :** Si vous activez les programmations personnalisées pour les abonnements sur un ou plusieurs sites, les utilisateurs contrôleront les programmations pour leurs abonnements sur ces sites. Pour en savoir plus, consultez [Activer les programmations personnalisées pour les abonnements](https://help.tableau.com/current/server-linux/fr-ca/schedule_enable_custom.htm).

## Pour créer une nouvelle programmation

1. Dans un site, cliquez sur Programmations.
2. Cliquez sur **Nouvelle programmation**.

![Une boîte de dialogue de création de programmation avec l’état du site, l’analyse et les paramètres. Une liste d’options d’état du site, notamment un tableau de bord du gestionnaire de processus en arrière-plan, des statistiques sur le contenu inutilisé, et l’utilisation des licences basées sur la connexion.](/tableau/current/fr-ca/server-linux/fr-ca/Img/new-schedule-create.png)

4. Spécifiez un nom descriptif pour la programmation.
5. Sélectionnez un **Type de tâche** que la programmation va traiter : actualisation d’extrait, exécution de flux ou envoi d’abonnements.
6. Vous avez aussi la possibilité de définir une priorité comprise entre 1 et 100, où 1 est la priorité la plus élevée. Il s’agit de la priorité qui sera affectée aux tâches par défaut. Si deux tâches sont en attente dans la file d’attente, le gestionnaire de processus en arrière-plan évaluera la priorité de tâche pour les actualisations d’extraits et les flux, et la priorité des programmations pour les abonnements afin de déterminer lequel est exécuté en premier. Pour plus d’informations, consultez [Hiérarchisation des tâches serveur planifiées](https://help.tableau.com/current/server-linux/fr-ca/task_prioritization.htm).
7. Exécution : choisissez si une programmation s’exécutera en parallèle ou en série. Les programmations exécutées en parallèle le sont sur tous les processus du gestionnaire de processus en arrière-plan disponibles pour pouvoir se terminer plus rapidement.
    
    **Remarque :** les programmations d’un même classeur seront toujours exécutées en série, même si vous définissez cette option sur Parallèle.
8. Terminez la définition de la programmation. Vous pouvez définir une programmation horaire, quotidienne, hebdomadaire ou mensuelle. La **Fréquence** est automatiquement renseignée en fonction de vos sélections.
    
    ![Un menu de navigation avec l’état du site, l’analyse et les paramètres. Une liste d’options d’état du site, notamment un tableau de bord du gestionnaire de processus en arrière-plan, des statistiques sur le contenu inutilisé, et l’utilisation des licences basées sur la connexion.](/tableau/current/fr-ca/server-linux/fr-ca/Img/new-schedule-monthly.png)
9. Cliquez sur Créer.

## Pour modifier une programmation existante

1. Naviguer vers la page Programmations.
2. Sélectionnez une programmation existante, cliquez sur la flèche déroulante Actions, puis sélectionnez **Modifier les paramètres**.
    
    ![Une liste d’actualisations d’extraits programmées, avec les options Modifier les paramètres, Exécuter maintenant, Renommer ou Supprimer.](/tableau/current/fr-ca/server-linux/fr-ca/Img/sched8.png)
3. Terminez la modification de la programmation, et cliquez sur Enregistrer.

## Règles pour la création ou la modification des programmations

Voici les règles que vous devez suivre lors de la création de nouvelles programmations ou de modification des programmations existantes.

**Remarque :** si certaines de vos programmations existantes ne respectent pas ces règles, vous devez les modifier en conséquence. Si vous ne le faites pas, il peut en résulter un comportement inattendu et les tâches peuvent ne pas s’exécuter à l’heure programmée.

- Les programmations qui s’exécutent toutes les 15 ou 30 minutes doivent avoir des heures de début et de fin qui sont sur l’heure même. Exemples d’heure : 5h00 à 18h00.

- Les programmations quotidiennes pour toute récurrence doivent avoir la même minute de début et de fin. Par exemple, de 10 h 35 à 16 h 35. L’heure peut être différente. Toutefois, si la programmation quotidienne est configurée pour s’exécuter une seule fois par jour, seule une heure de début est nécessaire, et non une heure de fin.

## Voir également

[Gérer les tâches](https://help.tableau.com/current/server-linux/fr-ca/task.htm)

[Programmer des actualisations d’extraits](https://help.tableau.com/current/server-linux/fr-ca/publish.htm)

[Programmer des tâches de flux](https://help.tableau.com/current/server-linux/fr-ca/prep_conductor_schedule_flow_task.htm)