---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a18e8715c274a0d04938b0ffcf3ec7e20c6bb55096101ded1da2c968c21db6a
title: Gérer les tâches
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/task.md
canonical_url: https://help.tableau.com/current/online/fr-fr/task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b5c324dd51acb9404cb3d44fd3edd07c097a9da3cda6d82aa9ad2d7737960764
description: Manage scheduled extract refreshes and flow tasks on a site.
---
[Passer au contenu principal](#main-content)

# Gérer les tâches

Les administrateurs peuvent actualiser manuellement les extraits ou supprimer leurs programmations. Pour les flux Tableau Prep, les administrateurs peuvent exécuter manuellement des flux, modifier et supprimer des programmations.

1. Connectez-vous au site contenant les programmations que vous souhaitez gérer, puis cliquez sur Tâches.
2. Sélectionnez une ou plusieurs actualisations d’extraits programmées.
3. Depuis le menu Actions, effectuez l’une des actions suivantes :
    
    - Sélectionnez Modifier la programmation et sélectionnez une nouvelle programmation dans la liste.
    - Sélectionnez Exécuter maintenant pour lancer l’actualisation manuellement.
        
        **Remarque :** Si un extrait ne dispose d’une actualisation programmée, vous pouvez l’actualiser à la demande depuis la page Connexion aux données.
    - Sélectionnez Supprimer pour supprimer complètement la programmation pour les sources de données sélectionnées.

## Gérer des tâches de flux

Les administrateurs peuvent modifier la fréquence d’une programmation de flux, modifier la priorité, et également modifier une programmation pour un flux ou exécuter manuellement le flux, le tout depuis la page Tâches.

1. Connectez-vous au site contenant les programmations que vous souhaitez gérer, puis cliquez sur Tâches.
2. Dans l’onglet Flux , sélectionnez un ou plusieurs flux que vous souhaitez gérer.
3. Depuis le menu Actions, effectuez l’une des actions suivantes :
    
    - Cliquez sur Exécuter maintenant pour exécuter le flux manuellement.
    - Sélectionnez Modifier la tâche pour modifier la tâche de flux.
    - Sélectionnez Modifier la programmation, sélectionnez une nouvelle programmation dans la liste, puis sélectionnez Modifier la fréquence.
    - Sélectionnez Supprimer pour supprimer complètement la programmation pour les flux sélectionnés.

## Voir également

[Notifier les propriétaires en cas d’échec de l’actualisation d’extrait](https://help.tableau.com/current/online/fr-fr/to_refresh_enable_emails.htm)