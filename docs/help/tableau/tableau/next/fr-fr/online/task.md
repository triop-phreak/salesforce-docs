---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 05559d3b8578da71731129412ce1a1115fce96f4f69c56e0fa85db8e4ef1c01d
title: Gérer les tâches
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/online/task.md
canonical_url: https://help.tableau.com/v0.0/online/fr-fr/task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2f92e9935c6b463839b9dc5e5067be221da48cae546e280fc038723d0e260d7b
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

[Notifier les propriétaires en cas d’échec de l’actualisation d’extrait](https://help.tableau.com/v0.0/online/fr-fr/to_refresh_enable_emails.htm)