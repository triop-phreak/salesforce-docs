---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c762dd7f7fc8b4f74e250b5dde4cedb48e6b5fe53bc990a934da39152f052d58
title: Gérer les tâches
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/online/task.md
canonical_url: https://help.tableau.com/v0.0/online/fr-ca/task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 82be404be1354fa7eaef85147980876f7ab85e0c774e014e0c8c9c914eb2e32f
description: Manage scheduled extract refreshes and flow tasks on a site.
---
[Passer au contenu principal](#main-content)

# Gérer les tâches

Les administrateurs peuvent actualiser manuellement les extraits ou supprimer leurs programmations. Pour les flux Tableau Prep, les administrateurs peuvent exécuter manuellement des flux, puis modifier et supprimer des programmations.

1. Connectez-vous au site contenant les programmations que vous souhaitez gérer, puis cliquez sur Tâches.
2. Sélectionnez une ou plusieurs actualisations d’extraits programmées.
3. Depuis le menu Actions, effectuez l’une des actions suivantes :
    
    - Sélectionnez Modifier la programmation et sélectionnez une nouvelle programmation dans la liste.
    - Sélectionnez Exécuter maintenant pour lancer l’actualisation manuellement.
        
        **Remarque :** Si un extrait ne dispose d’une actualisation programmée, vous pouvez l’actualiser à la demande depuis la page Connexion aux données.
    - Sélectionnez Supprimer pour supprimer complètement la programmation pour les sources de données sélectionnées.

## Gérer des tâches de flux

Les administrateurs peuvent modifier la fréquence d’une programmation de flux, modifier la priorité, et modifier la programmation d’un flux ou exécuter manuellement le flux, le tout à partir de la page Tâches.

1. Connectez-vous au site contenant les programmations que vous souhaitez gérer, puis cliquez sur Tâches.
2. Dans l’onglet Flux, sélectionnez un ou plusieurs flux que vous souhaitez gérer.
3. Depuis le menu Actions, effectuez l’une des actions suivantes :
    
    - Cliquez sur Exécuter maintenant. pour exécuter les flux manuellement.
    - Cliquez sur Modifier la tâche pour modifier la tâche de flux.
    - Cliquez sur Modifier la programmation, sélectionnez une nouvelle programmation dans la liste, puis cliquez sur Modifier la fréquence.
    - Cliquez sur Supprimer pour supprimer complètement la programmation des flux sélectionnés.

## Voir également

[Notifier les propriétaires en cas d’échec de l’actualisation d’extrait](https://help.tableau.com/v0.0/online/fr-ca/to_refresh_enable_emails.htm)