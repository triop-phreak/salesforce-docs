---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b4a47ad5d16a6a8c200f4915afd5491c35f5da9d8d1ea1f6bf56f136b87df007
title: "Étape 3 : Créer des programmations pour les tâches de flux"
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/prep_conductor_create_schedule_definitions.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/prep_conductor_create_schedule_definitions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 60e406d58a4ac2008078128531682884d87141f4670ad3478c7c6bbaf9f3e52b
description: Create schedules for flow tasks on Tableau Server.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# Étape 3 : Créer des programmations pour les tâches de flux

## Créer une nouvelle programmation :

1. Sous l’onglet **Programmations**, cliquez sur **Nouvelle programmation.**
    
    ![L’onglet Programmations dans Tableau Server ou Tableau Cloud affiche le bouton Nouvelles programmations.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_conductor_schedules.png)
2. Entrez les renseignements suivants dans la boîte de dialogue **Nouvelle programmation** et cliquez sur **Créer**.
    
    - **Nom :** Entrez un nom descriptif pour la programmation. Il inclut en général la description de la fréquence de programmation.
    - **Type :** sélectionnez Flux comme type de tâche.
    - **Priorité :** vous pouvez définir une priorité par défaut entre 1 et 100, où 1 est la priorité la plus élevée. Cette valeur sera attribuée aux tâches par défaut. Si deux tâches sont en attente dans la file d’attente, celle dont la priorité est la plus élevée s’exécute en premier. Si aucune priorité de tâche n’est attribuée, la valeur par défaut est 0, ce qui correspond à la priorité la plus élevée. Seuls les administrateurs peuvent modifier la priorité des tâches. Pour plus d’informations, consultez [Hiérarchisation des tâches serveur planifiées](https://help.tableau.com/current/server/fr-ca/task_prioritization.htm).
    - **Exécution :** indiquez si une programmation doit être exécutée en parallèle ou en série. Les programmations exécutées en parallèle le sont sur tous les processus du gestionnaire de processus en arrière-plan disponibles pour pouvoir se terminer plus rapidement.
    - Tâches liées (version 2021.3 et ultérieures) : cochez la case si la programmation peut être utilisée pour planifier des flux à exécuter l’un après l’autre. Les tâches liées nécessitent une méthode d’exécution parallèle.
        
        À partir de la version 2022.1, cette option est activée par défaut. Dans les versions antérieures, l’administrateur de serveur doit d’abord activer les tâches liées pour le serveur avant de pouvoir configurer des planifications pour prendre en charge les tâches liées. Pour plus d’informations, consultez [Étape 2 : Configurer les paramètres de flux pour Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/prep_conductor_configure_server_site_settings.htm).
    - **Fréquence :** vous pouvez définir une programmation horaire, quotidienne, hebdomadaire ou mensuelle.
        
        ![La boîte de dialogue Créer une programmation sur Tableau Server.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_conductor_new_schedule.png)

## Étape suivante

[Étape 4 : Liste autorisée des emplacements d’entrée et de sortie](https://help.tableau.com/current/server-linux/fr-ca/prep_conductor_configure_network_shares.htm)

### Qui peut le faire?

Les administrateurs Tableau Server peuvent créer et modifier des programmations. Les programmations sont créées au niveau du serveur et s’appliquent à tous les sites d’un serveur.