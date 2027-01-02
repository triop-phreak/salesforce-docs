---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 803a7de47e11f128f21839f8c50bedcea5dddfa36e7064876ec431015f2d49a5
title: Gérer les tâches
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/task.md
canonical_url: https://help.tableau.com/current/server/fr-fr/task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 081c2926aaf7501482fb4a667ba440cdb04f99ddc8b4619f141fbbf73ff0d33b
description: Manage scheduled extract refreshes and flow tasks on a site.
---
[Passer au contenu principal](#main-content)

# Gérer les tâches

Les administrateurs peuvent modifier la priorité des actualisations d’extraits programmées par rapport à d’autres tâches de serveur, actualiser manuellement des extraits ou supprimer les programmations. Ils peuvent également modifier la priorité des programmations de flux.

## Gérer des tâches d’actualisation

1. Connectez-vous au site contenant les programmations que vous souhaitez gérer, puis cliquez sur Tâches.
2. Sélectionnez une ou plusieurs actualisations d’extraits programmées.
3. Depuis le menu Actions, effectuez l’une des actions suivantes :
    
    - Sélectionnez Modifier la programmation et sélectionnez une nouvelle programmation dans la liste.
    - Sélectionnez Exécuter maintenant pour lancer l’actualisation manuellement.
        
        **Remarque :** Si un extrait ne dispose d’une actualisation programmée, vous pouvez l’actualiser à la demande depuis la page Connexion aux données.
    - Sélectionnez Modifier la priorité et entrez un nombre compris entre 1 et 100 pour faire monter ou descendre l’extrait dans la liste des priorités.
        
        ![Une boîte de dialogue permettant de modifier la priorité d’actualisation d’un extrait sélectionné.](/tableau/current/fr-fr/server/fr-fr/Img/sched5.png)
    - Sélectionnez Supprimer pour supprimer complètement la programmation pour les sources de données sélectionnées.

## Gérer des tâches de flux

Les administrateurs peuvent modifier la fréquence d’une programmation de flux, modifier la priorité, et également modifier une programmation pour un flux ou exécuter manuellement le flux, le tout depuis la page Tâches.

1. Connectez-vous au site contenant les programmations que vous souhaitez gérer, puis cliquez sur Tâches.
2. Dans l’onglet Flux , sélectionnez un ou plusieurs flux que vous souhaitez gérer.
3. Depuis le menu Actions, effectuez l’une des actions suivantes :
    
    - Cliquez sur Exécuter maintenant pour exécuter le flux manuellement.
    - Sélectionnez Modifier la tâche pour modifier la tâche de flux.
    - Sélectionnez Modifier la programmation, sélectionnez une nouvelle programmation dans la liste, puis sélectionnez Modifier la fréquence.
    - Sélectionnez Modifier la priorité et entrez un nombre compris entre 1 et 100 pour faire monter ou descendre le flux dans la liste des priorités.
        
        ![Boîte de dialogue Modifier la priorité.](/tableau/current/fr-fr/server/fr-fr/Img/prep_schedule_tasks_change_priority.png)
    - Sélectionnez Supprimer pour supprimer complètement la programmation pour les flux sélectionnés.

## Voir également

[Activer la programmation d’actualisation d’extrait et la notification d’échec](https://help.tableau.com/current/server/fr-fr/schedule_enable.htm)