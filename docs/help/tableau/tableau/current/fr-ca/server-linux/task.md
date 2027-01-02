---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3e2ec01e17f04330b6950f9cebd8b07afbb22e6ab6a3a9182eb83eceedaf0fb1
title: Gérer les tâches
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/task.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fc2b7fd10f6e872cf8c3186b406e5bb6ef29deddf101401d4114f09fb3393bfb
description: Manage scheduled extract refreshes and flow tasks on a site.
---
[Passer au contenu principal](#main-content)

# Gérer les tâches

Les administrateurs peuvent modifier la priorité des actualisations d’extraits programmées par rapport à d’autres tâches de serveur, actualiser manuellement des extraits ou supprimer les programmations. Ils peuvent également modifier la priorité des programmations de flux.

## Gérer les tâches d’actualisation

1. Connectez-vous au site contenant les programmations que vous souhaitez gérer, puis cliquez sur Tâches.
2. Sélectionnez une ou plusieurs actualisations d’extraits programmées.
3. Depuis le menu Actions, effectuez l’une des actions suivantes :
    
    - Sélectionnez Modifier la programmation et sélectionnez une nouvelle programmation dans la liste.
    - Sélectionnez Exécuter maintenant pour lancer l’actualisation manuellement.
        
        **Remarque :** Si un extrait ne dispose d’une actualisation programmée, vous pouvez l’actualiser à la demande depuis la page Connexion aux données.
    - Sélectionnez Modifier la priorité et entrez un nombre compris entre 1 et 100 pour faire monter ou descendre l’extrait dans la liste des priorités.
        
        ![Une boîte de dialogue permettant de modifier la priorité d’une actualisation d’extrait sélectionnée.](/tableau/current/fr-ca/server-linux/fr-ca/Img/sched5.png)
    - Sélectionnez Supprimer pour supprimer complètement la programmation pour les sources de données sélectionnées.

## Gérer des tâches de flux

Les administrateurs peuvent modifier la fréquence d’une programmation de flux, modifier la priorité, et modifier la programmation d’un flux ou exécuter manuellement le flux, le tout à partir de la page Tâches.

1. Connectez-vous au site contenant les programmations que vous souhaitez gérer, puis cliquez sur Tâches.
2. Dans l’onglet Flux, sélectionnez un ou plusieurs flux que vous souhaitez gérer.
3. Depuis le menu Actions, effectuez l’une des actions suivantes :
    
    - Cliquez sur Exécuter maintenant. pour exécuter les flux manuellement.
    - Cliquez sur Modifier la tâche pour modifier la tâche de flux.
    - Cliquez sur Modifier la programmation, sélectionnez une nouvelle programmation dans la liste, puis cliquez sur Modifier la fréquence.
    - Cliquez sur Modifier la priorité et entrez un nombre compris entre 1 et 100 pour faire monter ou descendre le flow dans la liste des priorités.
        
        ![Boîte de dialogue Priorité de la modification.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_schedule_tasks_change_priority.png)
    - Cliquez sur Supprimer pour supprimer complètement la programmation des flux sélectionnés.

## Voir également

[Activer la programmation d’actualisation d’extrait et la notification d’échec](https://help.tableau.com/current/server-linux/fr-ca/schedule_enable.htm)